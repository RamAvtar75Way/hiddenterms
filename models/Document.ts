import mongoose, { Schema, Model } from "mongoose";

export interface IDocument {
    userId?: string;
    title: string;
    sourceType: "url" | "text" | "upload";
    rawText: string;
    hash: string;
    createdAt: Date;
}

const DocumentSchema = new Schema<IDocument>({
    userId: { type: String, required: false, index: true },
    title: { type: String, default: "Untitled Document" },
    sourceType: { type: String, enum: ["url", "text", "upload"], required: true },
    rawText: { type: String, required: true },
    hash: { type: String, required: true, unique: true, index: true }, // SHA256 for caching/lookup
    createdAt: { type: Date, default: Date.now },
});

// Prevent recompilation of model in hot reload
export const DocumentModel = (mongoose.models.Document as Model<IDocument>) || mongoose.model<IDocument>("Document", DocumentSchema);
