import { GoogleGenAI, Type } from "@google/genai";
import { AnalysisResult, IssueCategory, Severity } from "../types";

const MODEL_NAME = 'gemini-3-pro-preview';

const getClient = () => {
  const apiKey = process.env.API_KEY;
  if (!apiKey) {
    throw new Error("API Key not found in environment variables.");
  }
  return new GoogleGenAI({ apiKey });
};

const analysisSchema = {
  type: Type.OBJECT,
  properties: {
    summary: {
      type: Type.STRING,
      description: "A high-level executive summary of the codebase quality and main risks.",
    },
    qualityScore: {
      type: Type.INTEGER,
      description: "A generic quality score from 0 (unusable) to 100 (perfect).",
    },
    language: {
      type: Type.STRING,
      description: "The detected programming language.",
    },
    issues: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          id: { type: Type.STRING },
          line: { type: Type.INTEGER, description: "Approximate line number where the issue starts." },
          snippet: { type: Type.STRING, description: "The exact code snippet that is problematic." },
          severity: { type: Type.STRING, enum: ["High", "Medium", "Low"] },
          category: { type: Type.STRING, enum: ["Security", "Logic", "Performance", "Maintainability", "Deprecation"] },
          description: { type: Type.STRING, description: "Concise description of the bug or issue." },
          suggestedFix: { type: Type.STRING, description: "The corrected code snippet or specific action to take." },
          rationale: { type: Type.STRING, description: "Why this is an issue and why the fix works." },
        },
        required: ["line", "severity", "category", "description", "suggestedFix"],
      },
    },
  },
  required: ["summary", "qualityScore", "issues", "language"],
};

export const analyzeLegacyCode = async (code: string): Promise<AnalysisResult> => {
  try {
    const ai = getClient();
    
    // We use a robust system instruction to guide the model's persona
    const response = await ai.models.generateContent({
      model: MODEL_NAME,
      contents: `Analyze the following code snippet for bugs, security vulnerabilities, performance bottlenecks, and legacy code smells. 
      
      Code to Analyze:
      \`\`\`
      ${code}
      \`\`\`
      `,
      config: {
        systemInstruction: `You are a Senior Principal Software Engineer and Security Researcher specializing in legacy code modernization. 
        Your job is to audit code, find critical bugs (logic errors, race conditions, memory leaks), security flaws (SQLi, XSS, buffer overflows), and modernization opportunities.
        Be extremely critical but constructive. If line numbers are not explicit, estimate them based on the provided text snippet context.`,
        responseMimeType: "application/json",
        responseSchema: analysisSchema,
      },
    });

    const text = response.text;
    if (!text) throw new Error("No response from Gemini.");

    const parsed = JSON.parse(text);
    
    // Enrich with timestamp client-side
    return {
      ...parsed,
      timestamp: new Date().toISOString(),
    };

  } catch (error) {
    console.error("Gemini Analysis Error:", error);
    throw error;
  }
};
