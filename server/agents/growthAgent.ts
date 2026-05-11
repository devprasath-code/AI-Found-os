import { GoogleGenAI, Type } from "@google/genai";
import { Businesses, Logs, Tasks } from "../models/db";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || '' });

export const runGrowthAgent = async (businessId: string, userId: string) => {
  const business = Businesses.getById(businessId);
  if (!business) return null;

  const prompt = `
    As a Growth Engineering Agent for "${business.name}", analyze the current business data:
    Description: ${business.description}
    Target Audience: ${business.targetAudience}
    
    Tasks:
    1. Generate 3 viral marketing ideas for today.
    2. Draft a Twitter/X thread (5 posts) to generate buzz.
    3. Suggest a LinkedIn authority post.
    4. Outline a Product Hunt launch strategy.
    
    Return the response in a structured JSON format.
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            marketingIdeas: { type: Type.ARRAY, items: { type: Type.STRING } },
            twitterThread: { type: Type.ARRAY, items: { type: Type.STRING } },
            linkedInPost: { type: Type.STRING },
            productHuntStrategy: { type: Type.STRING }
          },
          required: ["marketingIdeas", "twitterThread", "linkedInPost", "productHuntStrategy"]
        }
      }
    });

    const result = JSON.parse(response.text);
    
    // Store task result
    Tasks.create({
      userId,
      businessId,
      type: 'growth',
      status: 'completed',
      result: response.text,
      createdAt: new Date().toISOString()
    });

    Logs.create({
      userId,
      message: `Growth Agent executed successfully for ${business.name}`,
      level: 'info',
      timestamp: new Date().toISOString()
    });

    return result;
  } catch (error) {
    console.error("Growth Agent Error:", error);
    return null;
  }
};
