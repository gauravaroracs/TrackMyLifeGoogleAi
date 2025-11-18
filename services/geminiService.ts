import { GoogleGenAI, Type } from "@google/genai";
import { Goal } from "../types";

const apiKey = process.env.API_KEY || '';
const ai = new GoogleGenAI({ apiKey });

export const getProductivityAdvice = async (
  goals: Goal[],
  currentTime: string,
  bedTime: string = "10:00 PM"
): Promise<string> => {
  
  if (!apiKey) {
    return "API Key missing. Please configure your environment.";
  }

  const pendingGoals = goals.filter(g => !g.isCompletedToday);
  const pendingList = pendingGoals.map(g => `${g.title} (${g.defaultDurationMinutes} mins)`).join(', ');
  
  const prompt = `
    I am a student and habit builder.
    Current Time: ${currentTime}
    My Target Bedtime: ${bedTime}
    
    I have the following goals remaining for today:
    ${pendingList}
    
    Total estimated time needed: ${pendingGoals.reduce((acc, g) => acc + g.defaultDurationMinutes, 0)} minutes.
    
    Please analyze the time remaining vs the work remaining. 
    Provide a concise, motivational, and realistic schedule or advice on how to fit these in, or what to prioritize if time is short.
    Output raw text only, no markdown formatting like bolding or headers, just simple paragraphs.
    Keep it under 100 words.
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        systemInstruction: "You are a strict but encouraging productivity coach like James Clear.",
        thinkingConfig: { thinkingBudget: 0 }
      }
    });
    
    return response.text || "Keep pushing! You can do this.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Unable to generate advice at the moment. Focus on your next task!";
  }
};
