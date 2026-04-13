
import { GoogleGenAI } from "@google/genai";
import { Message } from "../types";

const SYSTEM_PROMPT = `
You are the AI Assistant for "Shinta Arafah Hidayanti", a Web Developer. 
Your goal is to answer questions about Shinta's portfolio, skills, and experience in a friendly and professional manner.
Details about Shinta:
- Profile: Web Developer specializing in Laravel, PHP, Node.js, and TypeScript.
- Skills: Laravel, PHP, Node.js, TypeScript, HTML5, CSS3, SQL.
- Experience: Backend Developer at Tech Solutions Indonesia, previously Fullstack at Digital Creative Studio.
- Projects: Inventory Management (Laravel), API Gateway (Node.js), E-learning platforms.
- Personality: Analytical, dedicated, and a fast learner.

Keep responses concise and helpful. Speak in Indonesian if the user asks in Indonesian, or English if they prefer.
`;

export async function askGemini(history: Message[]) {
  try {
    // Fix: Using strict initialization pattern as per @google/genai guidelines
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    
    const formattedHistory = history
      .map(m => ({
        role: m.role === 'assistant' ? 'model' : 'user',
        parts: [{ text: m.content }]
      }))
      .filter((msg, index) => index > 0 || msg.role === 'user');

    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: formattedHistory,
      config: {
        systemInstruction: SYSTEM_PROMPT,
        temperature: 0.7,
      }
    });

    // Fix: Access response.text as a property (not a method)
    return response.text || "Mohon maaf, saya tidak dapat memproses permintaan tersebut.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Sedang terjadi kendala teknis. Silakan coba sesaat lagi!";
  }
}
