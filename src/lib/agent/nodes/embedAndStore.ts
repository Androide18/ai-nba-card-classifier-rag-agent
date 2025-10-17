import {
  generateImageEmbedding,
  generateTextEmbedding,
} from "@/lib/embeddings";
import { AgentStateType } from "../graph";
import { query } from "@/lib/db";

// ----------------------------------------------------------------------------
// Node: Generate embeddings and insert into DB
// ----------------------------------------------------------------------------

export const embedAndStore: (
  state: AgentStateType
) => Promise<Partial<AgentStateType>> = async (state) => {
  if (!state.labels || !state.file) {
    return {
      error: {
        message: "Missing card labels or file for embeddings",
        step: "embedAndStore",
      },
    };
  }

  const buffer = await state.file.arrayBuffer();

  // Compose the metadata text for text embedding
  const metaText = `
    Player: ${state.labels.player}
    Team: ${state.labels.team}
    Year: ${state.labels.year}
    Grade: ${state.labels.grade}
    Rarity: ${state.labels.rarity}
    Type: ${state.labels.type}
    Subtype: ${state.labels.subtype}
    Description: ${state.labels.description}
  `;

  // Generate text embedding
  const textEmbedding = await generateTextEmbedding(metaText);

  // Generate image embedding (using raw buffer)
  const imageEmbedding = await generateImageEmbedding(buffer);

  // Convert embeddings to DB string format (Postgres vector)
  const textEmbeddingStr = `[${textEmbedding.join(",")}]`;
  const imageEmbeddingStr = `[${imageEmbedding.join(",")}]`;

  // Insert into your database (adjust table and columns accordingly)
  const insertSQL = `
    INSERT INTO nba_cards (
      player, team, year, grade, rarity, type, subtype,
      description, confidence, processing_time, model_version,
      notes, warnings, disclaimer, image_url,
      text_embedding, image_embedding
    ) VALUES (
      $1, $2, $3, $4, $5, $6, $7,
      $8, $9, $10, $11, $12, $13, $14, $15,
      $16::vector, $17::vector
    )
  `;

  // Prepare image as base64 data URL (or adjust if you store elsewhere)
  const imageDataUrl = `data:${state.file.type};base64,${Buffer.from(
    buffer
  ).toString("base64")}`;

  await query(insertSQL, [
    state.labels.player,
    state.labels.team,
    state.labels.year,
    state.labels.grade,
    state.labels.rarity,
    state.labels.type,
    state.labels.subtype,
    state.labels.description,
    state.labels.confidence,
    state.labels.processing_time,
    state.labels.model_version,
    state.labels.notes,
    state.labels.warnings,
    state.labels.disclaimer,
    imageDataUrl,
    textEmbeddingStr,
    imageEmbeddingStr,
  ]);

  return {
    embeddings: {
      textEmbedding,
      imageEmbedding,
    },
  };
};
