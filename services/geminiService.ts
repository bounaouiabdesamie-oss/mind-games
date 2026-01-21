
import { GoogleGenAI, Type } from "@google/genai";
import { LogicPuzzle } from "../types";

export const generateLogicPuzzles = async (difficulty: 'easy' | 'medium' | 'hard'): Promise<LogicPuzzle[]> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
  
  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: `Generate 5 diverse logic puzzles and brain teasers for a cognitive training game. Difficulty: ${difficulty}. 
    Include lateral thinking, pattern matching, and deductive reasoning.`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.ARRAY,
        items: {
          type: Type.OBJECT,
          properties: {
            question: { type: Type.STRING, description: "The brain teaser or riddle text." },
            options: { 
              type: Type.ARRAY, 
              items: { type: Type.STRING },
              description: "Exactly 4 multiple choice options."
            },
            answerIndex: { type: Type.INTEGER, description: "Index of the correct answer (0-3)." },
            explanation: { type: Type.STRING, description: "Brief explanation of why the answer is correct." }
          },
          required: ["question", "options", "answerIndex", "explanation"],
        }
      }
    }
  });

  try {
    return JSON.parse(response.text);
  } catch (error) {
    console.error("Failed to parse Gemini response", error);
    return [];
  }
};
