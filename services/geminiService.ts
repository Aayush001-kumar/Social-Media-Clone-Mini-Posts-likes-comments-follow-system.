import { GoogleGenAI } from "@google/genai";

export const generateEnhancedText = async (prompt: string): Promise<string> => {
  if (!process.env.API_KEY) {
    console.warn("Gemini API Key is missing.");
    return "AI enhancement unavailable (Missing API Key)";
  }

  try {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: `Rewrite the following social media post to be more engaging, witty, and exciting for a college audience. Keep it under 280 characters. Use emojis. Input: "${prompt}"`,
    });
    
    return response.text || prompt;
  } catch (error) {
    console.error("Error calling Gemini:", error);
    return prompt; // Fallback to original text on error
  }
};

export const generateBio = async (passions: string[]): Promise<string> => {
   if (!process.env.API_KEY) {
    return "Music lover, tech enthusiast, and coffee addict.";
  }

  try {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: `Write a short, cool, punchy Instagram-style bio for a student interested in: ${passions.join(', ')}. Max 15 words.`,
    });
    return response.text || "Ready to explore the campus!";
  } catch (error) {
    console.error("Error generating bio:", error);
    return "Ready to explore the campus!";
  }
}