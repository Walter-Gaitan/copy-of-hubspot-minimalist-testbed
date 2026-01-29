
import { GoogleGenAI, Type } from "@google/genai";
import { CopySuggestion } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export async function generateMarketingCopy(productName: string, targetAudience: string): Promise<CopySuggestion> {
  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: `Generate high-converting marketing copy for a product named "${productName}" targeting "${targetAudience}".`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          headline: { type: Type.STRING },
          subheadline: { type: Type.STRING },
          cta: { type: Type.STRING },
        },
        required: ["headline", "subheadline", "cta"],
      },
    },
  });

  const text = response.text || "{}";
  return JSON.parse(text) as CopySuggestion;
}
