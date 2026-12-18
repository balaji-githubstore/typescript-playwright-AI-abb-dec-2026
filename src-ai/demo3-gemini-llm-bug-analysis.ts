import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: "" });

async function analyzeBug(exceptionDetails: string | Error): Promise<string | undefined> {
  const formattedException =
    exceptionDetails instanceof Error
      ? `${exceptionDetails.name}: ${exceptionDetails.message}\n${exceptionDetails.stack ?? ""}`
      : exceptionDetails;

  const interaction = await ai.interactions.create({
    model: "gemini-3.5-flash-lite",
    system_instruction:
      "You are a software bug analysis assistant. Analyze the provided exception details and respond with valid JSON only (no markdown formatting or code fences) containing keys: rootCause, severity, affectedComponent, and suggestedFix.",
    input: `Analyze the following exception:\n\n${formattedException}`,
    generation_config: {
      temperature: 0.2,
    },
  });

  return interaction.output_text;
}

// Example usage:
try {
  throw new TypeError("Cannot read properties of undefined (reading 'click')");
} catch (error) {
  const analysis = await analyzeBug(error instanceof Error ? error : String(error));
  console.log(analysis);
}