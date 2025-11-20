

import { GoogleGenAI, Type } from "@google/genai";
import { DistortionAnalysisResult, Language, COYAOpportunity } from '../types';

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  console.warn("API_KEY not found in environment variables. Gemini features will be disabled.");
}

const ai = API_KEY ? new GoogleGenAI({ apiKey: API_KEY }) : null;

export const analyzeDistortion = async (
  publicStatement: string,
  sourceOfTruth: string,
  language: string
): Promise<DistortionAnalysisResult> => {
  if (!ai) {
    throw new Error("API Key not configured. Analysis is disabled.");
  }

  const langInstruction = language === 'fr' 
    ? "Le résumé (summary) et les points clés (keyPoints) doivent être en français." 
    : language === 'wo' 
    ? "Le résumé (summary) et les points clés (keyPoints) doivent être en wolof." 
    : "The summary and keyPoints must be in English.";

  const prompt = `
    Analyze the "Public Statement" against the "Source of Truth".
    Your goal is to identify any distortion, exaggeration, or omission.
    Be factual and objective.
    Provide your analysis in the JSON format specified in the schema.

    **Source of Truth:**
    ---
    ${sourceOfTruth}
    ---

    **Public Statement to Analyze:**
    ---
    ${publicStatement}
    ---
  `;

  try {
    const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: prompt,
        config: {
            responseMimeType: "application/json",
            responseSchema: {
                type: Type.OBJECT,
                properties: {
                    summary: {
                        type: Type.STRING,
                        description: `A concise analysis of the statement against the source. ${langInstruction}`,
                    },
                    isDistorted: {
                        type: Type.BOOLEAN,
                        description: "True if there is a significant distortion, exaggeration, or omission. False otherwise.",
                    },
                    distortionIndex: {
                        type: Type.NUMBER,
                        description: "A numerical score from 0 (no distortion) to 100 (complete falsehood).",
                    },
                    keyPoints: {
                        type: Type.ARRAY,
                        items: {
                            type: Type.STRING,
                        },
                        description: `A list of key points highlighting specific discrepancies or alignments. ${langInstruction}`,
                    },
                },
                required: ['summary', 'isDistorted', 'distortionIndex', 'keyPoints']
            }
        }
    });
    
    const resultText = response.text.trim();
    // Gemini sometimes wraps the JSON in markdown backticks, remove them
    const cleanedJsonString = resultText.replace(/^```json\s*|```$/g, '');
    return JSON.parse(cleanedJsonString) as DistortionAnalysisResult;
  } catch (error) {
    console.error("Error analyzing distortion with Gemini:", error);
    throw new Error("Failed to get a valid JSON response from the API.");
  }
};


export const suggestStatement = async (
  sourceOfTruth: string,
  language: string
): Promise<string> => {
    if (!ai) {
        throw new Error("API Key not configured. Suggestion feature is disabled.");
    }
    
    const langInstruction = language === 'fr' 
        ? "Génère la déclaration en français." 
        : language === 'wo' 
        ? "Génère la déclaration en wolof." 
        : "Generate the statement in English.";

    const prompt = `
        Based on the following "Source of Truth", create a short, plausible "Public Statement" that someone might make. 
        This statement could be slightly distorted, simplified, or an accurate summary. 
        The goal is to create a realistic statement for analysis.
        Do NOT add any extra text, just the statement itself.
        ${langInstruction}

        **Source of Truth:**
        ---
        ${sourceOfTruth}
        ---

        **Public Statement:**
    `;

    try {
        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: prompt,
        });
        // Clean the response to remove potential markdown, quotes, etc.
        const cleanedText = response.text.trim().replace(/^"|"$/g, '').replace(/^```(?:\w+\s*)?|```$/g, '').trim();
        return cleanedText;
    } catch (error) {
        console.error("Error suggesting statement with Gemini:", error);
        throw new Error("Failed to get a suggestion from the API.");
    }
};


export const generateApplicationPoints = async (
  opportunity: COYAOpportunity,
  userExperience: string,
  language: Language
): Promise<string[]> => {
    if (!ai) {
        throw new Error("API Key not configured. AI helper is disabled.");
    }

    const langInstruction = language === 'fr' 
        ? "Les points générés doivent être en français." 
        : language === 'wo' 
        ? "Les points générés doivent être en wolof." 
        : "The generated points must be in English.";

    const prompt = `
        **Role:** You are a career coach helping a user draft points for their CV or cover letter.
        
        **Task:** Generate 3-4 concise, impactful bullet points that connect the user's experience with the specific job/training opportunity.
        
        **Opportunity Details:**
        - Title: ${opportunity.title[language]}
        - Type: ${opportunity.typeLabel[language]}
        - Description: ${opportunity.description[language]}
        
        **User's Experience:**
        ---
        ${userExperience}
        ---
        
        **Instructions:**
        1. Analyze the opportunity and the user's experience.
        2. Create points that highlight the overlap and demonstrate the user's suitability.
        3. Use action verbs and focus on results where possible.
        4. ${langInstruction}
        5. Return the points in the specified JSON format.
    `;
    
    try {
        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: prompt,
            config: {
                responseMimeType: "application/json",
                responseSchema: {
                    type: Type.OBJECT,
                    properties: {
                        points: {
                            type: Type.ARRAY,
                            items: { type: Type.STRING },
                            description: `An array of 3-4 bullet points. ${langInstruction}`
                        }
                    },
                    required: ['points']
                }
            }
        });
        const resultText = response.text.trim();
        const cleanedJsonString = resultText.replace(/^```json\s*|```$/g, '');
        const parsed = JSON.parse(cleanedJsonString);
        return parsed.points as string[];
    } catch (error) {
        console.error("Error generating application points with Gemini:", error);
        throw new Error("Failed to get a valid JSON response from the API.");
    }
};