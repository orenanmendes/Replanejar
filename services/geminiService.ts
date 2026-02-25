import { GoogleGenAI } from "@google/genai";

let aiClient: GoogleGenAI | null = null;

export const getAiClient = () => {
  if (!aiClient) {
    aiClient = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
  }
  return aiClient;
};

// Global Archetype Context
let globalArchetypeContext = "The Magician: Visionary, charismatic, and transformative.";

export const setArchetypeContext = (context: string) => {
  globalArchetypeContext = context;
};

export const getArchetypeContext = () => globalArchetypeContext;

export const generateEmailContent = async (topic: string, tone: string): Promise<string> => {
  try {
    const ai = getAiClient();
    const model = 'gemini-3-flash-preview';
    const prompt = `
      Brand Archetype Context: ${globalArchetypeContext}
      
      Write a professional email about "${topic}" with a "${tone}" tone. Keep it concise and formatted with HTML <p> tags only, no markdown blocks. Ensure the email reflects the Brand Archetype Context.
    `;
    
    const response = await ai.models.generateContent({
      model,
      contents: prompt,
    });

    return response.text || "Could not generate email.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Error generating content. Please check your API key.";
  }
};

export const generateSocialCaption = async (topic: string): Promise<string> => {
  try {
    const ai = getAiClient();
    const model = 'gemini-3-flash-preview';
    const prompt = `
      Brand Archetype Context: ${globalArchetypeContext}
      
      Write an engaging social media caption about "${topic}". The caption MUST reflect the emotional triggers and tone of voice of the Brand Archetype Context. Include relevant emojis and 3-5 hashtags. Do not use markdown blocks.
    `;
    
    const response = await ai.models.generateContent({
      model,
      contents: prompt,
    });

    return response.text || "Could not generate caption.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Error generating caption. Please check your API key.";
  }
};

export const queryMemory = async (context: string, query: string): Promise<string> => {
  try {
    const ai = getAiClient();
    const model = 'gemini-3-flash-preview';
    const prompt = `
      Brand Archetype Context: ${globalArchetypeContext}

      Context:
      ${context}

      User Query: ${query}

      Answer the user query based STRICTLY on the provided context, while maintaining the persona of the Brand Archetype. If the answer is not in the context, say so politely in character.
    `;
    
    const response = await ai.models.generateContent({
      model,
      contents: prompt,
    });

    return response.text || "No answer found.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Error processing your request.";
  }
};