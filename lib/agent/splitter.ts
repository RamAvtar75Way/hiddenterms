export function splitClauses(text: string): string[] {
    // Basic splitting logic. 
    // In production, use a more sophisticated NLP segmenter or split by specific legal headers.

    // Split by periods that look like end of sentences, but try to group them.
    // For now, simple sentence splitting.
    const sentences = text.match(/[^.!?]+[.!?]+/g) || [text];

    const chunks: string[] = [];
    let currentChunk = "";

    for (const s of sentences) {
        if ((currentChunk + s).length > 500) {
            chunks.push(currentChunk.trim());
            currentChunk = s;
        } else {
            currentChunk += s;
        }
    }
    if (currentChunk) chunks.push(currentChunk.trim());

    // Filter out very short chunks (garbage)
    return chunks.filter(c => c.length > 50);
}
