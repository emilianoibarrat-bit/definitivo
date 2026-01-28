
import { GoogleGenAI } from "@google/genai";
import { ChatMessage } from "../types";

// Always use process.env.API_KEY directly for initialization.
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const getFinancialAdvice = async (history: ChatMessage[], userQuery: string) => {
  try {
    // Correctly calling generateContent with model and multi-turn contents.
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: [
        ...history.map(msg => ({
          role: msg.role,
          parts: [{ text: msg.text }]
        })),
        { role: 'user', parts: [{ text: userQuery }] }
      ],
      config: {
        systemInstruction: `Eres FINTAL AI, un asesor financiero experto en el mercado mexicano. 
        Tu objetivo es ayudar a los usuarios a entender conceptos de inversión, ahorro y gestión de riqueza.
        Mantén un tono profesional, motivador y claro. Siempre menciona que tus consejos son educativos 
        y que deben consultar con un asesor certificado para decisiones críticas.
        Fomenta el uso de la comunidad FINTAL y la educación continua.`,
        temperature: 0.7,
      }
    });

    // The text property is a getter, do not call it as a function.
    return response.text || "Lo siento, hubo un error procesando tu consulta.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "No pude conectar con el asesor de IA. Por favor, intenta de nuevo más tarde.";
  }
};
