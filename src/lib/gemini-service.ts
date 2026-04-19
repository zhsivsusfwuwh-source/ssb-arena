import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export async function getStoryFeedback(story: string, type: 'TAT' | 'PPDT') {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      config: {
        systemInstruction: `You are an SSB Psychologist. Evaluate the user's ${type} story. 
        Focus on:
        1. Officer Like Qualities (OLQs) demonstrated.
        2. Clarity of thought.
        3. Practicality of the solution.
        4. Positivity of the outcome.
        Provide constructive feedback in bullet points. Keep it professional and encouraging.`,
      },
      contents: `Evaluate this story: "${story}"`,
    });

    return response.text;
  } catch (error) {
    console.error("Gemini Error:", error);
    return "Feedback unavailable. Please focus on your own evaluation based on official OLQs.";
  }
}

export async function getSrtEvaluation(situation: string, reaction: string) {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      config: {
        systemInstruction: "You are an SSB Interviewer. Evaluate the user's reaction to a situation in SRT. Check for decisiveness, courage, and responsibility.",
      },
      contents: `Situation: ${situation}\nUser's Reaction: ${reaction}`,
    });

    return response.text;
  } catch (error) {
    return "Evaluation unavailable.";
  }
}
