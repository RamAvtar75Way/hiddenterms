import * as cheerio from 'cheerio';
import axios from 'axios';

export async function extractTextFromUrl(url: string): Promise<string> {
    try {
        const { data } = await axios.get(url, {
            headers: { 'User-Agent': 'Mozilla/5.0 (compatible; HiddenTermsBot/1.0)' },
            timeout: 10000
        });
        const $ = cheerio.load(data);

        // Remove known non-content elements
        $('nav, footer, script, style, header, aside, .cookie-banner, .advertisement, #menu, .menu, .sidebar').remove();

        // Get text
        let text = $('body').text();

        // Clean whitespace: collapse multiple spaces/newlines
        text = text.replace(/\s+/g, ' ').trim();

        if (text.length < 100) {
            throw new Error("Extracted text is too short. Site might be SPAD (Single Page App) or blocked.");
        }

        return text;
    } catch (e) {
        console.error("Extraction failed", e);
        throw new Error("Failed to extract content from URL. Ensure it is accessible.");
    }
}
