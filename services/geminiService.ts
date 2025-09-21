
import { GoogleGenAI } from "@google/genai";

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  throw new Error("API_KEY environment variable is not set.");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

export async function generateReportJustification(channelUrl: string, reportReason: string): Promise<string> {
  const prompt = `
    You are an AI assistant designed to help users draft reports for online content that violates community guidelines.
    A user wants to report the following YouTube channel: ${channelUrl}
    The reason for the report is: "${reportReason}".

    Based on this information, please generate a concise, objective, and specific justification for the report.
    The justification should be written from the perspective of a user filling out a report form.
    Focus on the potential violation of YouTube's community guidelines related to the stated reason.
    Do not include any personal opinions, inflammatory language, or assumptions.
    Only provide the text for the justification field. Do not add any introductory or concluding phrases like "Here is the justification:".

    Example for "Spam or misleading": "The channel consistently uploads videos with deceptive thumbnails and titles that are unrelated to the video content, a practice commonly known as clickbait. The video descriptions are filled with irrelevant keywords and links to suspicious third-party websites."

    Generate the justification now.
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });
    
    const text = response.text;
    if (!text) {
        throw new Error("AI returned an empty justification.");
    }
    return text.trim();
  } catch (error) {
    console.error("Error generating justification for " + channelUrl, error);
    if (error instanceof Error) {
        throw new Error(`AI service error: ${error.message}`);
    }
    throw new Error("An unknown error occurred while contacting the AI service.");
  }
}
