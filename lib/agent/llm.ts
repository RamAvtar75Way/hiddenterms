const BASE_URL = process.env.AI_API_BASE || 'https://api.groq.com/openai/v1';
const API_KEY = process.env.AI_API_KEY;

export async function chatCompletion(systemPrompt: string, userPrompt: string, model: string = 'llama-3.1-8b-instant') {
    if (!API_KEY) {
        console.warn("Missing AI_API_KEY. Using mock response.");
        return "This is a mock response because AI_API_KEY is missing. The system detected valid input but cannot call the LLM.";
    }

    try {
        const response = await fetch(`${BASE_URL}/chat/completions`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${API_KEY}`
            },
            body: JSON.stringify({
                model,
                messages: [
                    { role: 'system', content: systemPrompt },
                    { role: 'user', content: userPrompt }
                ],
                temperature: 0.1,
                max_completion_tokens: 1024
            })
        });

        if (!response.ok) {
            const err = await response.text();
            console.error("AI API Error:", err);
            throw new Error(`AI API Error: ${err}`);
        }

        const json = await response.json();
        return json.choices[0]?.message?.content || "";
    } catch (e) {
        console.error("LLM Call Failed", e);
        throw e;
    }
}
