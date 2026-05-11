import { GoogleGenAI, Type } from "@google/genai";
import { CacheService } from "../cacheService";
import { Bus } from "../event-bus/bus";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || '' });

export type ModelTier = 'speed' | 'intelligence' | 'balanced';

interface RouterOptions {
  tier?: ModelTier;
  context?: string;
}

class AIRouter {
  private models = {
    speed: "gemini-3-flash-preview",
    intelligence: "gemini-3-flash-preview",
    balanced: "gemini-3-flash-preview"
  };

  async execute(prompt: string, options: RouterOptions = {}) {
    const tier = options.tier || 'balanced';
    const modelName = this.models[tier];
    
    const startTime = Date.now();
    
    // Check Cache
    const cacheKey = `ai_router_${btoa(prompt).substring(0, 20)}`;
    const cached = CacheService.get(cacheKey);
    if (cached) return cached;

    try {
      const response = await ai.models.generateContent({
        model: modelName,
        contents: prompt
      });
      const text = response.text;
      
      const latency = Date.now() - startTime;
      
      // Metric Emission
      Bus.publish('agent.completed', {
        model: modelName,
        latency,
        tokens: Math.floor((text?.length || 0) / 4), // Estimate
        promptSnippet: prompt.slice(0, 50)
      });

      CacheService.set(cacheKey, text);
      return text;
    } catch (error) {
      console.error("[AIRouter] Error:", error);
      throw error;
    }
  }

  // Specialized structured executor
  async executeStructured(prompt: string, schema: any, options: RouterOptions = {}) {
    const response = await ai.models.generateContent({
      model: this.models[options.tier || 'balanced'],
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: schema
      }
    });

    return JSON.parse(response.text || '{}');
  }
}

export const Router = new AIRouter();
