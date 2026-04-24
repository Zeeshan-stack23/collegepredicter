import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || "" });

export interface CollegeRecommendation {
  name: string;
  location: string;
  estimatedCutoff: string;
  chances: 'High' | 'Moderate' | 'Low';
  highlights: string[];
  description: string;
}

export async function getCollegeRecommendations(score: number): Promise<CollegeRecommendation[]> {
  if (!process.env.GEMINI_API_KEY) {
    throw new Error("Gemini API key is not configured. Please add it to your secrets.");
  }

  const prompt = `Act as an expert CUET PG admission counselor. 
  A student has scored ${score} out of 300 in CUET PG SCQP09 (Computer Science and Information Technology).
  Based on typical trends and historical cut-offs (estimated), provide a list of top and middle-tier universities/colleges they might get admission into.
  
  Please provide the response in a structured JSON format.
  Include about 5-8 recommendations.
  Consider Central Universities, State Universities, and other participating institutions in CUET PG.
  Focus specifically on the SCQP09 paper code.`;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              name: { type: Type.STRING, description: "Full name of the University/College" },
              location: { type: Type.STRING, description: "City and State" },
              estimatedCutoff: { type: Type.STRING, description: "Estimated safe score range or typical cutoff" },
              chances: { 
                type: Type.STRING, 
                enum: ["High", "Moderate", "Low"],
                description: "Likelihood of getting admission with the current score" 
              },
              highlights: { 
                type: Type.ARRAY, 
                items: { type: Type.STRING },
                description: "3-4 bullet points about the college (placement, ranking, campus, etc.)"
              },
              description: { type: Type.STRING, description: "A brief summary of why this college is a good fit" }
            },
            required: ["name", "location", "estimatedCutoff", "chances", "highlights", "description"]
          }
        }
      }
    });

    const result = response.text;
    if (!result) return [];
    return JSON.parse(result);
  } catch (error) {
    console.error("Error fetching recommendations:", error);
    throw error;
  }
}
