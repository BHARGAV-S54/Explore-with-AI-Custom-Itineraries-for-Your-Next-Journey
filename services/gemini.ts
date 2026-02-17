import { GoogleGenAI, GenerateContentResponse } from "@google/genai";
import { ItineraryRequest, Persona, TravelResult } from "../types";

/**
 * Sanitizes keys to handle common copy-paste issues.
 */
const sanitizeKey = (key: string | undefined): string => {
  if (!key) return "";
  return key.replace(/['"`\s]/g, '').trim();
};

/**
 * Checks if a key is a real key or just a placeholder.
 */
const isRealKey = (key: string): boolean => {
  const sanitized = sanitizeKey(key);
  const placeholders = [
    "your_gemini_key_here",
    "your_groq_key_here",
    "your_google_gemini_api_key_here",
    "your_google_api_key_here"
  ];
  
  return (
    sanitized !== "" && 
    !placeholders.some(p => sanitized.toLowerCase().includes(p.toLowerCase()))
  );
};

const getAIClient = () => {
  const rawKey = process.env.API_KEY;
  if (!rawKey || !isRealKey(rawKey)) {
    return null;
  }
  return new GoogleGenAI({ apiKey: sanitizeKey(rawKey) });
};

/**
 * Fallback to Groq API (Llama 3.3 70B).
 */
const callGroqFallback = async (prompt: string, systemInstruction?: string): Promise<TravelResult> => {
  const rawGroqKey = (process.env as any).GROQ_API_KEY;
  const groqKey = sanitizeKey(rawGroqKey);
  
  if (!isRealKey(groqKey)) {
    throw new Error("No valid API keys found in .env. Please replace 'your_groq_key_here' with your actual key from console.groq.com and RESTART your dev server.");
  }

  try {
    const response = await fetch("https://api.groq.com/openai/v1/chat/completions", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${groqKey}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        model: "llama-3.3-70b-versatile",
        messages: [
          { 
            role: "system", 
            content: systemInstruction || "You are a world-class travel planner." 
          },
          { 
            role: "user", 
            content: prompt 
          }
        ],
        temperature: 0.7,
        max_tokens: 4000
      })
    });

    const data = await response.json();

    if (!response.ok) {
      const errorMsg = data.error?.message || response.statusText || "Connection refused";
      if (response.status === 401) {
        throw new Error("The Groq API key in your .env file is invalid. Please copy a new key from your dashboard and restart the server.");
      }
      throw new Error(`Groq API Error: ${errorMsg}`);
    }

    return {
      content: data.choices[0].message.content + "\n\n*(Itinerary generated via Sanchari Fallback Service)*",
      groundingLinks: [] 
    };
  } catch (err: any) {
    throw new Error(err.message || "Failed to communicate with fallback AI.");
  }
};

async function runGeminiTask(
  modelName: string,
  prompt: string,
  config: any,
  retries = 2
): Promise<TravelResult> {
  const ai = getAIClient();
  
  if (!ai) {
    return await callGroqFallback(prompt, config.systemInstruction);
  }

  try {
    const response: GenerateContentResponse = await ai.models.generateContent({
      model: modelName,
      contents: prompt,
      config: config
    });

    if (!response.text) {
      throw new Error("Empty response from primary AI.");
    }

    return {
      content: response.text,
      groundingLinks: (response.candidates?.[0]?.groundingMetadata?.groundingChunks || []) as TravelResult['groundingLinks']
    };
  } catch (error: any) {
    if (retries > 0 && (error.status === 429 || error.status >= 500)) {
      await new Promise(r => setTimeout(r, 2000));
      return runGeminiTask(modelName, prompt, config, retries - 1);
    }
    return await callGroqFallback(prompt, config.systemInstruction);
  }
}

export const resolveLocationWithAI = async (lat: number, lng: number): Promise<string> => {
  const model = "gemini-3-flash-preview";
  const prompt = `Convert these coordinates into a readable location name: ${lat}, ${lng}. Return ONLY the name.`;
  try {
    const res = await runGeminiTask(model, prompt, { tools: [{ googleSearch: {} }] });
    return res.content.trim();
  } catch (e) {
    return `${lat.toFixed(4)}, ${lng.toFixed(4)}`;
  }
};

export const searchHotels = async (location: string, latLng?: { latitude: number, longitude: number }): Promise<TravelResult> => {
  const model = "gemini-2.5-flash"; 
  const config: any = {
    systemInstruction: `Find 5-7 verified hotels in ${location}. Format with ### [Hotel Name].`,
    tools: [{ googleMaps: {} }, { googleSearch: {} }]
  };
  if (latLng) {
    config.toolConfig = { retrievalConfig: { latLng } };
  }
  return await runGeminiTask(model, `Research the best hotels in ${location}.`, config);
};

export const generateTravelPlan = async (request: ItineraryRequest): Promise<TravelResult> => {
  const model = "gemini-2.5-flash"; 
  const prompt = `Create a ${request.duration}-day travel itinerary for ${request.destination}. Origin: ${request.origin}. Interests: ${request.interests.join(', ')}.`;
  return await runGeminiTask(model, prompt, {
    systemInstruction: "You are a world-class travel guide.",
    tools: [{ googleSearch: {} }, { googleMaps: {} }]
  });
};