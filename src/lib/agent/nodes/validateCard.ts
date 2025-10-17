import { generateText } from "ai";
import { AgentStateType } from "../graph";
import { MODEL } from "@/lib/const";

// ----------------------------------------------------------------------------
// Node: Validate image content (PSA-graded NBA card) via AI `generateText`
// ----------------------------------------------------------------------------

export const validateCardContent: (
  state: AgentStateType
) => Promise<Partial<AgentStateType>> = async (state) => {
  if (!state.file) {
    return {
      error: { message: "No file to validate", step: "validateCardContent" },
    };
  }
  // Convert File to base64 data URL
  const buffer = await state.file.arrayBuffer();
  const base64 = Buffer.from(buffer).toString("base64");
  const dataUrl = `data:${state.file.type};base64,${base64}`;

  const { text } = await generateText({
    model: MODEL,
    messages: [
      {
        role: "user",
        content: [
          {
            type: "text",
            text: `Does this image contain a PSA-graded NBA trading card? Respond only with "yes" or "no". Then, on a new line, explain your reasoning briefly.`,
          },
          {
            type: "image",
            image: dataUrl,
          },
        ],
      },
    ],
  });

  const normalized = text.trim().toLowerCase();
  const isValidCard = normalized.startsWith("yes");

  if (!isValidCard) {
    const reason = text.trim().split("\n").slice(1).join(" ").trim();
    return {
      validation: {
        isValid: false,
        reason: reason || "Not a PSA-graded NBA card",
      },
      error: {
        message: "Image not recognized as PSA card",
        step: "validateCardContent",
      },
    };
  }

  return { validation: { isValid: true } };
};
