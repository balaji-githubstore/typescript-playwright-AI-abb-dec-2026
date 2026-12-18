import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: "" });

const interaction = await ai.interactions.create({
  model: "gemini-3.5-flash-lite",
  system_instruction: "Respond with valid JSON only. Do not include markdown formatting, code fences, or any extra text.",
  input: "Prepare 5 json data with key as name, age, mobilnumber, occupation",
  generation_config: {
    temperature: 0.7
  },
});
// console.log(interaction.output_text);

if (typeof interaction.output_text === "string") {
  const jsonObj = JSON.parse(interaction.output_text);
  console.log(jsonObj)
  console.log(jsonObj[0])
}
