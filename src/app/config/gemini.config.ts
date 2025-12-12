import { GenerateContentParameters, GoogleGenAI } from "@google/genai";

const DEFAULT_MODEL = 'gemini-2.5-flash';
const ai = new GoogleGenAI({});


const DEFAULT_CONFIG = {
  
  systemInstruction: "You are a helpful, concise, and expert AI assistant.", 
  
  
  temperature: 0.7, 
  
 
  maxOutputTokens: 1024, 
};

export async function systeamAi(
  input: string , 
  config: GenerateContentParameters['config'] = {}
) {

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
  } catch (error) {
    console.error("AI Content Generation Error:", error);
    return "Sorry, I encountered an error generating the response."; 
  }
}




