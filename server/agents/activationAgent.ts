import { GoogleGenAI } from "@google/genai";
import { Users, Logs } from "../models/db";
import { trackEvent } from "../services/analytics";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || '' });

export const activateNewUser = async (userId: string) => {
  const user = Users.getById(userId);
  if (!user) return;

  const prompt = `
    New user signed up: ${user.email}.
    Identify their likely goal based on sign up.
    Generate a 3-step personalized onboarding plan to get them to their first "success moment" (generating a business plan).
    Keep it brief and encouraging.
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        systemInstruction: "You are an Onboarding & Activation Agent. Your goal is to decrease time-to-value for new startup founders."
      }
    });

    // Save activation plan to user profile or logs
    Users.update(userId, { 
      activationPlan: response.text,
      onboardingStep: 1 
    });

    trackEvent(userId, 'activation_milestone', { step: 'onboarding_generated' });

    Logs.create({
      userId,
      message: "Activation Agent generated personalized onboarding for new user.",
      level: 'info',
      timestamp: new Date().toISOString()
    });

    return response.text;
  } catch (error) {
    console.error("Activation Agent Error:", error);
  }
};
