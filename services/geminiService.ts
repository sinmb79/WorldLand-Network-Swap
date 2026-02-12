
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const getTechnicalAdvice = async (query: string) => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-pro-preview',
      contents: query,
      config: {
        systemInstruction: `You are a world-class blockchain architect specializing in the Worldland Network and Android development. 
        Important Worldland Technical Data:
        - Network Name: Worldland
        - RPC URL: https://rpc.worldland.foundation
        - Chain ID: 103
        - Currency Symbol: WLD
        - Consensus: Liberty Proof of Stake (LPoS)
        - Explorer: https://scan.worldland.foundation

        Provide clear, concise technical guidance on:
        1. Deploying Solidity ERC-20 tokens specifically to Worldland Chain ID 103.
        2. Android integration using React Native or Kotlin with ethers.js/Web3j configured for Worldland RPC.
        3. Implementing swap logic on Worldland-based DEXes.
        
        Always confirm that Worldland is EVM-compatible, meaning tools like Hardhat, Remix, and Metamask work perfectly with it.`,
        temperature: 0.7,
      },
    });
    return response.text;
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "죄송합니다. 월드랜드 기술 정보를 불러오는 중 오류가 발생했습니다.";
  }
};
