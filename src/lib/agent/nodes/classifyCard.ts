import { generateObject } from "ai";
import { AgentStateType } from "../graph";
import { MODEL } from "@/lib/const";
import { nbaCardSchema } from "@/lib/schema";
import { SYSTEM_PROMPT } from "@/lib/prompt";

// ----------------------------------------------------------------------------
// Node: Classify the NBA card with `generateObject`
// ----------------------------------------------------------------------------

export const classifyCard: (
  state: AgentStateType
) => Promise<Partial<AgentStateType>> = async (state) => {
  if (!state.file || !state.validation?.isValid) {
    return {
      error: {
        message: "Invalid state for classification",
        step: "classifyCard",
      },
    };
  }

  const buffer = await state.file.arrayBuffer();
  const base64 = Buffer.from(buffer).toString("base64");
  const dataUrl = `data:${state.file.type};base64,${base64}`;

  const { object } = await generateObject({
    model: MODEL,
    schema: nbaCardSchema,
    system: SYSTEM_PROMPT,
    messages: [
      {
        role: "user",
        content: [
          {
            type: "image",
            image: dataUrl,
          },
        ],
      },
    ],
  });

  return { labels: object };
};
