import { GoogleGenAI, Type } from "@google/genai";
import { CacheService } from "./cacheService";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || '' });

// 100K concurrent users means we need a cache-first strategy
export const runAgent = async (agentType: string, businessData: any) => {
  const cacheKey = `agent_${agentType}_${businessData.id}_${JSON.stringify(businessData).slice(0, 50)}`;
  
  const cachedResult = CacheService.get<string>(cacheKey);
  if (cachedResult) {
    console.log(`[Cache] Hit: ${cacheKey}`);
    return cachedResult;
  }

  const prompts: Record<string, string> = {
    marketing: `As a Marketing Agent for "${businessData.name}", create a 30-day growth plan. Focus on ${businessData.targetAudience}.`,
    content: `As a Content Agent for "${businessData.name}", generate 5 viral social media post ideas with hashtags.`,
    research: `As a Research Agent for "${businessData.name}", identify 3 main competitors and their weaknesses.`,
    growth: `As a Growth Architect, analyze "${businessData.name}" and provide 3 high-leverage growth experiments to run this week.`
  };

  try {
    const prompt = `${prompts[agentType] || `Run agent task for ${businessData.name}`}\n\nAt the end of your response, add: "Built with AI Founder OS ⚡"`;
    
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        systemInstruction: `You are an autonomous AI Agent specializing in ${agentType}. Provide structured, actionable output.`
      }
    });

    const result = response.text;
    
    CacheService.set(cacheKey, result);
    return result;
  } catch (error) {
    console.error("[aiProxy] runAgent failed:", error);
    throw error;
  }
};

export const generatePlanWithScaling = async (idea: string) => {
  const cacheKey = `plan_${idea.toLowerCase().trim()}`;
  const cached = CacheService.get<any>(cacheKey);
  if (cached) return cached;

  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: `Generate a comprehensive business plan for this idea: "${idea}"`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          name: { type: Type.STRING },
          description: { type: Type.STRING },
          targetAudience: { type: Type.STRING },
          monetizationPlan: { type: Type.STRING },
          marketingStrategy: { type: Type.STRING },
        },
        required: ["name", "description", "targetAudience", "monetizationPlan", "marketingStrategy"],
      },
    },
  });

  const parsed = JSON.parse(response.text || '{}');
  CacheService.set(cacheKey, parsed);
  return parsed;
};
