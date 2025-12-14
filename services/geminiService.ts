import { GoogleGenAI } from "@google/genai";
import { WeatherData } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

// Helper to extract JSON from Markdown code blocks
const extractJson = (text: string): any => {
  const match = text.match(/```json\n([\s\S]*?)\n```/);
  if (match && match[1]) {
    try {
      return JSON.parse(match[1]);
    } catch (e) {
      console.error("Failed to parse JSON from Markdown", e);
    }
  }
  // Fallback: try to find the first '{' and last '}'
  const start = text.indexOf('{');
  const end = text.lastIndexOf('}');
  if (start !== -1 && end !== -1) {
    try {
      return JSON.parse(text.substring(start, end + 1));
    } catch (e) {
      console.error("Failed to parse loose JSON", e);
    }
  }
  return null;
};

export const fetchWeatherWithGemini = async (location: string): Promise<WeatherData> => {
  const modelId = "gemini-2.5-flash"; // Using 2.5 Flash for speed + tools
  
  const prompt = `
    I need the current weather and forecast for ${location}.
    Use Google Search to find the latest, most accurate real-time data, including the Air Quality Index (AQI).
    
    After searching, structure the answer EXACTLY as a JSON object inside a markdown code block.
    The JSON structure must match this TypeScript interface:
    
    interface WeatherData {
      current: {
        location: string; // The resolved full city name/country
        temp: number; // in Celsius
        condition: string; // e.g., "Sunny", "Partly Cloudy", "Rain"
        humidity: number; // percentage
        windSpeed: string; // e.g., "15 km/h"
        feelsLike: number; // in Celsius
        uvIndex: number;
        aqi: number; // Air Quality Index value
      };
      hourly: Array<{
        time: string; // e.g., "2 PM", "14:00" - next 12 hours
        temp: number; // Celsius
        condition: string;
        chanceOfRain: number; // percentage
      }>;
      daily: Array<{
        day: string; // e.g., "Monday" - next 5 days
        maxTemp: number; // Celsius
        minTemp: number; // Celsius
        condition: string;
        description: string; // Short summary
      }>;
      insight: {
        summary: string; // A brief natural language overview of the weather right now.
        clothingRecommendation: string; // What should I wear?
        activitySuggestion: string; // A fun activity based on the weather.
      };
    }
    
    ENSURE the data is realistic and based on the search results.
  `;

  try {
    const response = await ai.models.generateContent({
      model: modelId,
      contents: prompt,
      config: {
        tools: [{ googleSearch: {} }],
        // responseMimeType: 'application/json' is NOT supported with googleSearch, 
        // so we rely on the prompt to request JSON in markdown.
      },
    });

    const text = response.text || "";
    console.log("Gemini Raw Response:", text); // Debugging

    const parsedData = extractJson(text);

    if (!parsedData) {
        throw new Error("Could not parse weather data from AI response.");
    }

    // Extract grounding sources if available
    const sources = response.candidates?.[0]?.groundingMetadata?.groundingChunks
      ?.map((chunk: any) => chunk.web)
      .filter((web: any) => web && web.uri && web.title)
      .map((web: any) => ({ title: web.title, uri: web.uri })) || [];

    return {
      ...parsedData,
      sources
    };

  } catch (error) {
    console.error("Gemini API Error:", error);
    throw new Error("Failed to fetch weather data. Please try again.");
  }
};