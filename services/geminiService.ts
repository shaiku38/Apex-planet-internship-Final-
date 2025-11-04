
import { GoogleGenAI } from "@google/genai";

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  console.warn("API_KEY environment variable not set. AI features will not work.");
}

const ai = new GoogleGenAI({ apiKey: API_KEY! });

export const generateTaskDescription = async (title: string): Promise<string> => {
  if (!API_KEY) {
    return Promise.resolve("AI description generation is unavailable. Please configure your API key.");
  }
  
  try {
    const prompt = `Generate a detailed and professional task description for the following task title: "${title}". The description should be concise, clear, and actionable. Focus on the key objectives and expected outcomes. Do not use markdown formatting.`;
    
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });
    
    return response.text;
  } catch (error) {
    console.error("Error generating task description:", error);
    return "Failed to generate AI description. Please try again.";
  }
};
