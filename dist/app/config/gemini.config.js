"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.systeamAi = systeamAi;
const genai_1 = require("@google/genai");
const DEFAULT_MODEL = 'gemini-2.5-flash';
const ai = new genai_1.GoogleGenAI({});
const DEFAULT_CONFIG = {
    systemInstruction: "You are a helpful, concise, and expert AI assistant.",
    temperature: 0.7,
    maxOutputTokens: 1024,
};
async function systeamAi(input, config = {}) {
    const finalConfig = {
        ...DEFAULT_CONFIG,
        ...config,
    };
    try {
        const response = await ai.models.generateContent({
            model: DEFAULT_MODEL,
            contents: input,
            config: finalConfig,
        });
        return response.text;
    }
    catch (error) {
        console.error("AI Content Generation Error:", error);
        return "Sorry, I encountered an error generating the response.";
    }
}
//# sourceMappingURL=gemini.config.js.map