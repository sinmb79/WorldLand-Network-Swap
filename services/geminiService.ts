
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const getTechnicalAdvice = async (query: string) => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-pro-preview',
      contents: query,
      config: {
        systemInstruction: `You are a world-class blockchain architect specializing in the Worldland Network (an EVM-compatible chain) and Android development. 
        Provide clear, concise technical guidance on:
        1. Smart contract development (Solidity, ERC-20).
        2. Android integration using React Native, Flutter, or Native Java/Kotlin with libraries like Web3j or ethers.js.
        3. Swap logic and DEX integration.
        4. Worldland specific parameters (RPC URLs, Chain ID).
        Use professional tone and markdown for code snippets.`,
        temperature: 0.7,
      },
    });
    return response.text;
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Sorry, I encountered an error while processing your request. Please try again.";
  }
};
