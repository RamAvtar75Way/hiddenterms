import { chatCompletion } from './llm';

interface RiskResult {
    risk: "LOW" | "MEDIUM" | "HIGH";
    explanation: string;
}

export async function analyzeRisk(clauseText: string): Promise<RiskResult> {
    const system = `You are an expert legal aide. Your job is to assess the risk of a specific clause in a Terms of Service or Contract for a regular user.
    Risk Levels:
    - LOW: Standard, expected, harmless (e.g. "Governing Law is California", "Service provided as is").
    - MEDIUM: Limit on liability, arbitration clause, minor privacy sharing, auto-renewal with notice.
    - HIGH: Selling data to 3rd parties, aggressive indemnity, weird hidden fees, immediate termination without cause, class action waiver, tracking user location.
    
    Output format: VALID JSON object { "risk": "LOW"|"MEDIUM"|"HIGH", "explanation": "very brief explanation (max 10 words)" }
    Do not output markdown code blocks. Just the raw JSON.`;

    try {
        const res = await chatCompletion(system, `Clause: "${clauseText}"`);
        // Basic cleanup if model adds markdown
        const clean = res.replace(/```json/g, '').replace(/```/g, '').trim();
        const json = JSON.parse(clean);
        return {
            risk: json.risk || "LOW",
            explanation: json.explanation || "No risks detected."
        };
    } catch (e) {
        console.error("Risk analysis failed", e);
        return { risk: 'LOW', explanation: 'Generic analysis.' };
    }
}
