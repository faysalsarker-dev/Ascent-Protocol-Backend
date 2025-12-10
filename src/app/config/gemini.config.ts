import { GenerateContentParameters, GoogleGenAI } from "@google/genai";

const DEFAULT_MODEL = 'gemini-2.5-flash';
const ai = new GoogleGenAI({});


const DEFAULT_CONFIG = {
  // A reasonable default system instruction for general Q&A
  systemInstruction: "You are a helpful, concise, and expert AI assistant.", 
  
  // A moderate temperature for balance between creativity and accuracy
  temperature: 0.7, 
  
  // Set a maximum response length to save tokens and ensure performance
  maxOutputTokens: 1024, 
};

export async function systeamAi(
  content: string , 
  model: string = DEFAULT_MODEL, 
  config: GenerateContentParameters['config'] = {}
) {
  // Merge the default config with any user-provided config
  const finalConfig = {
    ...DEFAULT_CONFIG,
    ...config,
  };
  
  try {
    const response = await ai.models.generateContent({
      model: model,
      contents: content,
      config: finalConfig,
    });
    
    return response.text;
  } catch (error) {
    console.error("AI Content Generation Error:", error);
    return "Sorry, I encountered an error generating the response."; 
  }
}




