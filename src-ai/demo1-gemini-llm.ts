import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({apiKey:""});

const interaction = await ai.interactions.create({
  model: "gemini-3.5-flash-lite",
  input: "Explain how AI works in a few words",
});

console.log(interaction.output_text);