import { GoogleGenAI } from "@google/genai";

const getClient = () => {
  const apiKey = process.env.API_KEY;
  if (!apiKey) {
    throw new Error("API Key not found in environment variables");
  }
  return new GoogleGenAI({ apiKey });
};

export const generateOptimizationAdvice = async (location: string, currentCharge: number): Promise<string> => {
  try {
    const ai = getClient();
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: `I am at ${location} and my EV battery is at ${currentCharge}%. 
      Give me a very short, 2-sentence futuristic advice on optimizing my charge time considering grid load and green energy availability. 
      Sound like a helpful AI assistant.`,
    });
    return response.text || "Unable to optimize at this moment.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "System offline. Manual override engaged.";
  }
};

export const chatWithAI = async (history: {role: string, text: string}[], message: string): Promise<string> => {
  try {
    const ai = getClient();
    const chat = ai.chats.create({
      model: 'gemini-2.5-flash',
      config: {
        systemInstruction: "You are GreenCharge AI, an advanced system managing a futuristic EV charging network. You are helpful, concise, and focused on sustainability and efficiency. Keep answers short."
      },
      history: history.map(h => ({
        role: h.role,
        parts: [{ text: h.text }]
      }))
    });

    const result = await chat.sendMessage({ message });
    return result.text;
  } catch (error) {
    console.error("Chat Error:", error);
    return "Communication link unstable.";
  }
};
