import { GoogleGenAI } from "@google/genai";

const getAIClient = () => {
  return new GoogleGenAI({ apiKey: process.env.API_KEY });
};

export const generateStudioContent = async (prompt: string, type: 'blog' | 'caption' | 'email'): Promise<string> => {
  const ai = getAIClient();
  
  let systemInstruction = "You are a professional creative director and copywriter for Smith Studio 2.0, a high-end digital design agency. Tone: Sophisticated, minimalist, impactful. Output formatted in Markdown.";
  
  if (type === 'blog') {
    systemInstruction += " Write a structured blog post outline.";
  } else if (type === 'caption') {
    systemInstruction += " Write a catchy, modern social media caption with hashtags.";
  } else if (type === 'email') {
    systemInstruction += " Write a professional client communication email.";
  }

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
      config: {
        systemInstruction: systemInstruction,
        temperature: 0.7,
      }
    });

    return response.text || "No content generated.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Error generating content. Please check your API configuration.";
  }
};

export const generateStudioImage = async (prompt: string): Promise<string | null> => {
  const ai = getAIClient();
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: {
        parts: [{ text: prompt }],
      },
      config: {
        imageConfig: {
            aspectRatio: "1:1"
        }
      }
    });
    
    // Iterate through parts to find the image
    if (response.candidates && response.candidates[0].content && response.candidates[0].content.parts) {
        for (const part of response.candidates[0].content.parts) {
            if (part.inlineData) {
                return `data:image/png;base64,${part.inlineData.data}`;
            }
        }
    }
    return null;
  } catch (error) {
    console.error("Gemini Image Error:", error);
    return null;
  }
};

export const editStudioImage = async (base64ImageData: string, prompt: string): Promise<string | null> => {
  const ai = getAIClient();
  try {
    // Extract base64 data if it includes a data URI prefix
    const dataOnly = base64ImageData.includes(',') ? base64ImageData.split(',')[1] : base64ImageData;
    
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: {
        parts: [
          {
            inlineData: {
              data: dataOnly,
              mimeType: 'image/png', 
            },
          },
          { text: prompt },
        ],
      },
    });
    
    if (response.candidates && response.candidates[0].content && response.candidates[0].content.parts) {
        for (const part of response.candidates[0].content.parts) {
            if (part.inlineData) {
                return `data:image/png;base64,${part.inlineData.data}`;
            }
        }
    }
    return null;
  } catch (error) {
    console.error("Gemini Image Edit Error:", error);
    return null;
  }
};