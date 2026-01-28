
import { GoogleGenAI } from "@google/genai";

export const getGeminiResponse = async (userPrompt: string) => {
  // Always use process.env.API_KEY directly when initializing the GoogleGenAI client
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  const model = "gemini-3-flash-preview";

  const systemInstruction = `
    Du är en pedagogisk expert på Windows-teknik. 
    Din uppgift är att svara på frågor om Windows Hello på ett enkelt, vänligt och tydligt sätt.
    Använd metaforer (som "digitalt kassaskåp" för TPM) för att förklara komplexa koncept.
    Svara alltid på svenska. Håll svaren korta och koncisa.
    Om användaren frågar om något som inte rör Windows Hello eller IT-säkerhet, påminn dem vänligt att du är här för att prata om just Windows Hello.
  `;

  try {
    // Use ai.models.generateContent to query GenAI with the model name and prompt
    const response = await ai.models.generateContent({
      model: model,
      contents: userPrompt,
      config: {
        systemInstruction: systemInstruction,
        temperature: 0.7,
      },
    });

    // Access the .text property directly (not a method) to extract the generated response
    return response.text || "Tyvärr kunde jag inte generera ett svar just nu.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Ett fel uppstod vid kommunikation med AI:n. Kontrollera din internetanslutning.";
  }
};