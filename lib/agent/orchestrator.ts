import { extractTextFromUrl } from './extractor';
import { splitClauses } from './splitter';
import { analyzeRisk } from './riskEngine';
import { simplifyClause } from './simplifier';
import { chatCompletion } from './llm';
import { DocumentModel } from '@/models/Document';
import { AnalysisModel } from '@/models/Analysis';
import connectDB from '@/lib/db';
import crypto from 'crypto';

export async function analyzeDocument(input: string, type: 'url' | 'text') {
    await connectDB();

    let rawText = input;
    if (type === 'url') {
        rawText = await extractTextFromUrl(input);
    }

    // Hash content to check cache
    const hash = crypto.createHash('sha256').update(rawText).digest('hex');

    // 1. Check existing document
    let doc = await DocumentModel.findOne({ hash });

    if (doc) {
        // Check if analysis exists
        const cachedAnalysis = await AnalysisModel.findOne({ docId: doc._id }).sort({ createdAt: -1 });
        if (cachedAnalysis) {
            console.log("Returning cached analysis");
            return formatOutput(cachedAnalysis);
        }
    } else {
        // Create new doc
        doc = await DocumentModel.create({
            title: type === 'url' ? input : 'Pasted Text Analysis',
            sourceType: type,
            rawText,
            hash
        });
    }

    // 2. Split Clauses
    // Limit to first 15 chunks to avoid timeouts/rate limits in this demo version
    const clauses = splitClauses(rawText).slice(0, 15);

    // 3. Analyze Clauses (Parallel Map)
    const breakdown = await Promise.all(clauses.map(async (c) => {
        const [riskData, simple] = await Promise.all([
            analyzeRisk(c),
            simplifyClause(c)
        ]);

        return {
            original: c,
            simplified: simple,
            risk: riskData.risk,
            explanation: riskData.explanation
        };
    }));

    // 4. Calculate Risk Score
    let totalRiskPoints = 0;
    breakdown.forEach(b => {
        if (b.risk === 'HIGH') totalRiskPoints += 25;
        if (b.risk === 'MEDIUM') totalRiskPoints += 10;
        if (b.risk === 'LOW') totalRiskPoints += 1;
    });
    // Normalize to 0-100
    // If we have 10 clauses and all are HIGH, score could be 250. Cap at 100.
    const riskScore = Math.min(100, Math.round(totalRiskPoints / clauses.length * 10)); // Heuristic
    // actually, let's just sum points and cap.
    const finalScore = Math.min(100, totalRiskPoints);

    // 5. Generate Overall Summary
    const summaryPrompt = `Summarize this legal document in 3 bullet points based on these clause summaries: \n${breakdown.map(b => b.simplified).join('\n')}`;
    const summaryRaw = await chatCompletion("You are a helpful summarizer.", summaryPrompt);

    // 6. Save Analysis
    const analysis = await AnalysisModel.create({
        docId: doc._id,
        summary: summaryRaw,
        risks: breakdown.filter(b => b.risk !== 'LOW').map(b => ({
            riskLevel: b.risk,
            description: b.explanation
        })),
        riskScore: finalScore,
        clauseBreakdown: breakdown,
        modelUsed: "llama-3.1-8b-instant"
    });

    return formatOutput(analysis);
}

function formatOutput(analysis: any) {
    // Ensure we are working with POJOs (Plain Old Java Objects)
    // If analysis is a Mongoose doc, convert it. If it's already an object (from lean()), this is fine.
    const obj = analysis.toObject ? analysis.toObject() : analysis;

    return {
        summary: obj.summary,
        risks: obj.risks ? obj.risks.map((r: any) => ({
            riskLevel: r.riskLevel,
            description: r.description,
            clauseId: r.clauseId
        })) : [],
        score: obj.riskScore,
        breakdown: obj.clauseBreakdown ? obj.clauseBreakdown.map((b: any) => ({
            original: b.original,
            simplified: b.simplified,
            risk: b.risk,
            explanation: b.explanation
        })) : [],
        docId: obj.docId ? obj.docId.toString() : '',
        createdAt: obj.createdAt
    };
}
