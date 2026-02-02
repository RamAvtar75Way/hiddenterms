'use server';

import { analyzeDocument } from '@/lib/agent/orchestrator';

export async function analyzeDocAction(input: string, type: 'url' | 'text' | 'upload') {
    try {
        if (type === 'upload') {
            return { success: false, error: 'File upload is currently disabled in this demo.' };
        }
        console.log(`Starting analysis for type: ${type}`);
        const result = await analyzeDocument(input, type);
        return { success: true, data: result };
    } catch (e: any) {
        console.error("Analysis Action Failed:", e);
        return { success: false, error: e.message || 'Failed to analyze document.' };
    }
}
