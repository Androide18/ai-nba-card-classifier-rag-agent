import { generateText } from "ai";
import { AgentStateType } from "../graph";
import { MODEL } from "@/lib/const";

// ----------------------------------------------------------------------------
// Node: Describe the NBA card with enriched text via AI `generateText`
// ----------------------------------------------------------------------------

export const describeCard: (
  state: AgentStateType
) => Promise<Partial<AgentStateType>> = async (state) => {
  if (!state.labels) {
    return {
      error: {
        message: "Missing card labels for description",
        step: "describeCard",
      },
    };
  }

  const card = state.labels;

  const prompt = `
    You are a helpful assistant that creates collector-friendly descriptions for NBA trading cards.

    Given this card info:
    Player: ${card.player}
    Team: ${card.team}
    Year: ${card.year}
    Grade: ${card.grade}
    Rarity: ${card.rarity}
    Type: ${card.type}
    Subtype: ${card.subtype}
    Description: ${card.description}

    Write a detailed, engaging description aimed at collectors highlighting the card's significance and appeal.
  `;

  const { text } = await generateText({
    model: MODEL,
    messages: [
      {
        role: "user",
        content: prompt,
      },
    ],
  });

  return {
    enriched: {
      description: text.trim(),
    },
  };
};
