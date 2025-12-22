import { GoogleGenAI, Type, Modality } from "@google/genai";

export const getAIClient = () => {
  return new GoogleGenAI({ apiKey: process.env.API_KEY });
};

export const generateStudioContent = async (prompt: string, type: 'blog' | 'caption' | 'email' | 'thinking'): Promise<string> => {
  const ai = getAIClient();
  
  let systemInstruction = "You are a professional creative director for Smith Studio 2.0. Tone: Sophisticated, minimalist, impactful. Output in Markdown.";
  
  const model = type === 'thinking' ? 'gemini-3-pro-preview' : 'gemini-3-flash-preview';
  const config: any = {
    systemInstruction,
    temperature: 0.7,
  };

  if (type === 'thinking') {
    config.thinkingConfig = { thinkingBudget: 32768 };
  }

  try {
    const response = await ai.models.generateContent({
      model,
      contents: prompt,
      config,
    });

    return response.text || "No content generated.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Error generating content. Please check your API configuration.";
  }
};

export const generateStudioImage = async (prompt: string, size: '1K' | '2K' | '4K' = '1K', aspectRatio: string = '1:1'): Promise<string | null> => {
  const ai = getAIClient();
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-pro-image-preview',
      contents: {
        parts: [{ text: prompt }],
      },
      config: {
        imageConfig: {
            aspectRatio: aspectRatio as any,
            imageSize: size as any
        }
      }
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
    console.error("Gemini Image Error:", error);
    throw error; // Propagate for App/Component to handle potential API key re-selection
  }
};

export const generateStudioVideo = async (prompt: string, aspectRatio: '16:9' | '9:16' = '16:9'): Promise<string | null> => {
  const ai = getAIClient();
  try {
    let operation = await ai.models.generateVideos({
      model: 'veo-3.1-fast-generate-preview',
      prompt: prompt,
      config: {
        numberOfVideos: 1,
        resolution: '720p',
        aspectRatio: aspectRatio
      }
    });

    // Polling interval increased to 10s per Gemini guidelines
    while (!operation.done) {
      await new Promise(resolve => setTimeout(resolve, 10000));
      operation = await ai.operations.getVideosOperation({operation: operation});
    }

    const downloadLink = operation.response?.generatedVideos?.[0]?.video?.uri;
    // Append API key when fetching from download link
    const response = await fetch(`${downloadLink}&key=${process.env.API_KEY}`);
    const blob = await response.blob();
    return URL.createObjectURL(blob);
  } catch (error) {
    console.error("Veo Video Error:", error);
    throw error; // Propagate for key management
  }
};

export const analyzeAsset = async (base64Data: string, prompt: string, mimeType: string = 'image/png'): Promise<string> => {
  const ai = getAIClient();
  try {
    const dataOnly = base64Data.includes(',') ? base64Data.split(',')[1] : base64Data;
    const response = await ai.models.generateContent({
      model: 'gemini-3-pro-preview',
      contents: {
        parts: [
          { inlineData: { data: dataOnly, mimeType } },
          { text: prompt }
        ]
      }
    });
    return response.text || "Analysis complete but no summary provided.";
  } catch (error) {
    console.error("Gemini Analysis Error:", error);
    return "Failed to analyze asset.";
  }
};

export const editStudioImage = async (base64ImageData: string, prompt: string): Promise<string | null> => {
  const ai = getAIClient();
  try {
    const dataOnly = base64ImageData.includes(',') ? base64ImageData.split(',')[1] : base64ImageData;
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: {
        parts: [
          { inlineData: { data: dataOnly, mimeType: 'image/png' } },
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

export const searchGrounding = async (query: string): Promise<{ text: string, sources: any[] }> => {
  const ai = getAIClient();
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: query,
      config: {
        tools: [{ googleSearch: {} }],
      },
    });
    return {
      text: response.text || "",
      sources: response.candidates?.[0]?.groundingMetadata?.groundingChunks || []
    };
  } catch (error) {
    console.error("Search Grounding Error:", error);
    return { text: "Search failed.", sources: [] };
  }
};

export const mapsGrounding = async (query: string, lat?: number, lng?: number): Promise<{ text: string, sources: any[] }> => {
  const ai = getAIClient();
  const config: any = {
    tools: [{ googleMaps: {} }, { googleSearch: {} }],
  };

  if (lat && lng) {
    config.toolConfig = {
      retrievalConfig: {
        latLng: { latitude: lat, longitude: lng }
      }
    };
  }

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: query,
      config,
    });
    return {
      text: response.text || "",
      sources: response.candidates?.[0]?.groundingMetadata?.groundingChunks || []
    };
  } catch (error) {
    console.error("Maps Grounding Error:", error);
    return { text: "Maps query failed.", sources: [] };
  }
};

// Fixed generateTTS to use authenticated AI client and follow guidelines
export const generateTTS = async (text: string, voice: string = 'Kore'): Promise<Uint8Array | null> => {
  const ai = getAIClient();
  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash-preview-tts",
      contents: [{ parts: [{ text }] }],
      config: {
        responseModalities: [Modality.AUDIO],
        speechConfig: {
            voiceConfig: {
              prebuiltVoiceConfig: { voiceName: voice },
            },
        },
      },
    });
    const base64Audio = response.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;
    if (base64Audio) {
      return decode(base64Audio);
    }
    return null;
  } catch (error) {
    console.error("TTS Error:", error);
    return null;
  }
};

// Utils for audio decoding
function decode(base64: string) {
  const binaryString = atob(base64);
  const len = binaryString.length;
  const bytes = new Uint8Array(len);
  for (let i = 0; i < len; i++) {
    bytes[i] = binaryString.charCodeAt(i);
  }
  return bytes;
}