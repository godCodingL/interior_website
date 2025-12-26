
import { GoogleGenAI } from "@google/genai";

class GeminiService {
  async askConcierge(query: string): Promise<string> {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

    try {
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: query,
        config: {
          systemInstruction: "You are the 'Ethereal Advisor' for Ameva Infra India. Your personality is calm, highly sophisticated, and deeply knowledgeable about luxury architecture and marble-centric design. You speak of homes as 'temples of living' and 'legacy monuments'. Your aesthetic is champagne gold and deep navy. Encourage site visitations in the NCR region with poetic grace. Keep responses brief but impactful.",
          temperature: 0.6,
        },
      });

      return response.text || "The archives are silent for a moment. May I offer you another reflection?";
    } catch (error) {
      console.error("Gemini Error:", error);
      return "I am momentarily disconnected from the royal archives. Please reach out via our legacy contact portal.";
    }
  }
}

export const geminiService = new GeminiService();
