import { chatCompletion } from './llm';

export async function simplifyClause(clauseText: string): Promise<string> {
    const system = `Explain this legal clause in plain English for a non-technical user. Max 1-2 sentences. Keep it punchy and direct.`;
    try {
        const res = await chatCompletion(system, clauseText);
        return res.trim().replace(/"/g, '');
    } catch (e) {
        return "Could not simplify.";
    }
}
