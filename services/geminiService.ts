
import { GoogleGenAI, Type } from "@google/genai";
import type { AnalysisReport } from '../types';

if (!process.env.API_KEY) {
  throw new Error("API_KEY environment variable not set.");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const analysisSchema = {
  type: Type.OBJECT,
  properties: {
    classification: { 
      type: Type.STRING, 
      enum: ["Safe", "Phishing", "Malicious", "Suspicious"],
      description: 'Classify the URL as "Phishing", "Malicious", "Suspicious", or "Safe".' 
    },
    riskScore: { 
      type: Type.INTEGER, 
      description: 'A risk score from 0 (Safe) to 100 (Critical Threat).' 
    },
    explanation: { 
      type: Type.STRING, 
      description: 'A concise, one-paragraph explanation of why the URL was classified this way.' 
    },
    detectedFeatures: {
      type: Type.ARRAY,
      items: { type: Type.STRING },
      description: 'A list of 3-5 specific technical features found in the URL that influenced the decision (e.g., "Contains @ symbol", "Long subdomain", "Uses IP address", "Suspicious TLD", "Keyword stuffing").'
    }
  },
  required: ["classification", "riskScore", "explanation", "detectedFeatures"],
};

export const analyzeUrl = async (url: string): Promise<AnalysisReport> => {
  const systemInstruction = `
You are a highly advanced cybersecurity analyst AI. Your specialty is analyzing URLs for potential phishing or malicious threats.
Emulate the process of a machine learning model trained on datasets like PhishTank and CICIDS 2017.
When given a URL, analyze its structure (protocol, subdomains, domain, TLD, path, query parameters) and content indicators.
Provide a classification, a risk score, a detailed explanation, and a list of the specific technical features that led to your conclusion.
You must respond only with a valid JSON object matching the provided schema. Do not add any extra text or markdown formatting.
  `;

  const prompt = `Please analyze the following URL: ${url}`;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        systemInstruction: systemInstruction,
        responseMimeType: "application/json",
        responseSchema: analysisSchema,
        temperature: 0.1,
      },
    });

    const jsonText = response.text.trim();
    // Basic validation in case the response is not perfect JSON
    if (!jsonText.startsWith('{') || !jsonText.endsWith('}')) {
        throw new Error("Received an invalid non-JSON response from the API.");
    }
    const parsedJson = JSON.parse(jsonText);
    return parsedJson as AnalysisReport;
  } catch (error) {
    console.error("Gemini API call failed:", error);
    throw new Error("Failed to get analysis from AI service.");
  }
};
