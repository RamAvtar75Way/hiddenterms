import { create } from 'zustand';

export type InputMode = 'text' | 'url' | 'upload';

interface AnalysisResult {
    summary: string;
    score: number;
    risks: { riskLevel: string; description: string }[];
    breakdown: any[];
    docId: string;
    createdAt?: Date;
}

interface DocState {
    inputMode: InputMode;
    inputText: string;
    inputUrl: string;
    isAnalyzing: boolean;
    analysisResult: AnalysisResult | null;

    setInputMode: (mode: InputMode) => void;
    setInputText: (text: string) => void;
    setInputUrl: (url: string) => void;
    startAnalysis: () => void;
    setAnalysisResult: (result: AnalysisResult | null) => void;
    reset: () => void;
}

export const useDocStore = create<DocState>((set) => ({
    inputMode: 'text',
    inputText: '',
    inputUrl: '',
    isAnalyzing: false,
    analysisResult: null,

    setInputMode: (mode) => set({ inputMode: mode }),
    setInputText: (text) => set({ inputText: text }),
    setInputUrl: (url) => set({ inputUrl: url }),
    startAnalysis: () => set({ isAnalyzing: true, analysisResult: null }),
    setAnalysisResult: (result) => set({ analysisResult: result, isAnalyzing: false }),
    reset: () => set({
        inputText: '',
        inputUrl: '',
        isAnalyzing: false,
        analysisResult: null
    }),
}));
