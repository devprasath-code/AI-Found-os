import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || '' });

export const generateBusinessPlan = async (idea: string) => {
  const cacheKey = `biz_plan_${btoa(idea).substring(0, 16)}`;
  const cached = sessionStorage.getItem(cacheKey);
  if (cached) {
    console.log("[Scale] Plan cache hit");
    return JSON.parse(cached);
  }

  // Requesting from specialized scaling API
  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: `Generate a comprehensive business plan for this idea: "${idea}". 
    Focus on scalability and AI automation opportunities.
    Return the result as a JSON object with the following structure:
    {
      "name": "Catchy Startup Name",
      "description": "Detailed description of the business",
      "targetAudience": "Who are the customers?",
      "monetizationPlan": "How will it make money?",
      "marketingStrategy": "How will it grow?"
    }`,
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

  const parsed = JSON.parse(response.text);
  sessionStorage.setItem(cacheKey, JSON.stringify(parsed));
  return parsed;
};

export const runAgent = async (agentType: string, businessData: any) => {
  const prompts: Record<string, string> = {
    marketing: `As a Marketing Agent for "${businessData.name}", create a 30-day growth plan. Focus on ${businessData.targetAudience}.`,
    content: `As a Content Agent for "${businessData.name}", generate 5 viral social media post ideas with hashtags.`,
    research: `As a Research Agent for "${businessData.name}", identify 3 main competitors and their weaknesses.`,
    growth: `As a Growth Architect, analyze "${businessData.name}" and provide 3 high-leverage growth experiments to run this week.`
  };

  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: `${prompts[agentType] || `Run agent task for ${businessData.name}`}\n\nAt the end of your response, add: "Built with AI Founder OS ⚡"`,
    config: {
      systemInstruction: `You are an autonomous AI Agent specializing in ${agentType}. Provide structured, actionable output.`
    }
  });

  return response.text;
};

export const generateContentItem = async (businessData: any, contentType: string) => {
  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: `Generate a ${contentType} for "${businessData.name}". 
    Include a viral attribution at the end: "Built with AI Founder OS ⚡"
    Return as JSON: { "title": "...", "content": "...", "hashtags": ["...", "..."] }`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          title: { type: Type.STRING },
          content: { type: Type.STRING },
          hashtags: { type: Type.ARRAY, items: { type: Type.STRING } },
        },
        required: ["title", "content", "hashtags"],
      },
    },
  });

  return JSON.parse(response.text);
};
