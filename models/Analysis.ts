import mongoose, { Schema, Model } from "mongoose";

export interface IRisk {
    riskLevel: "LOW" | "MEDIUM" | "HIGH";
    description: string;
    clauseId?: string;
}

export interface IClauseBreakdown {
    original: string;
    simplified: string;
    risk: "LOW" | "MEDIUM" | "HIGH";
    explanation: string;
}

export interface IAnalysis {
    docId: mongoose.Types.ObjectId;
    summary: string;
    keyPoints: string[];
    risks: IRisk[];
    obligations: string[];
    riskScore: number;
    simplifiedText: string;
    clauseBreakdown: IClauseBreakdown[];
    modelUsed: string;
    version: number;
}

const AnalysisSchema = new Schema<IAnalysis>({
    docId: { type: Schema.Types.ObjectId, ref: "Document", required: true, index: true },
    summary: { type: String, required: true },
    keyPoints: [{ type: String }],
    risks: [{
        riskLevel: { type: String, enum: ["LOW", "MEDIUM", "HIGH"] },
        description: { type: String },
        clauseId: { type: String }
    }],
    obligations: [{ type: String }],
    riskScore: { type: Number, min: 0, max: 100 },
    simplifiedText: { type: String },
    clauseBreakdown: [{
        original: String,
        simplified: String,
        risk: { type: String, enum: ["LOW", "MEDIUM", "HIGH"] },
        explanation: String
    }],
    modelUsed: { type: String },
    version: { type: Number, default: 1 },
}, { timestamps: true });

export const AnalysisModel = (mongoose.models.Analysis as Model<IAnalysis>) || mongoose.model<IAnalysis>("Analysis", AnalysisSchema);
