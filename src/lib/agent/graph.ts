import { Annotation, StateGraph, START, END } from "@langchain/langgraph";
import { NBACard } from "../schema";
import { validateFile } from "./nodes/validateFile";
import { validateCardContent } from "./nodes/validateCard";
import { classifyCard } from "./nodes/classifyCard";
import { describeCard } from "./nodes/describeCard";
import { embedAndStore } from "./nodes/embedAndStore";

const AgentState = Annotation.Root({
  file: Annotation<File>(), // Accept File object
  hint: Annotation<string>(), // user hint string
  labels: Annotation<NBACard>(), // card object validation
  validation: Annotation<{ isValid: boolean; reason?: string }>(),

  certification: Annotation<{ certified: boolean; details?: string }>(),
  enriched: Annotation<{
    description: string;
    extraFacts?: Record<string, any>;
  }>(),
  embeddings: Annotation<{
    textEmbedding: number[];
    imageEmbedding: number[];
    clipTextEmbedding?: number[];
  }>(),

  persistResult: Annotation<any>(),
  error: Annotation<{ message: string; step: string }>(),
});

export type AgentStateType = Partial<typeof AgentState.State>;

// Define a new graph
const workflow = new StateGraph(AgentState)
  .addNode("validateFile", validateFile)
  .addNode("validateCardContent", validateCardContent)
  .addNode("classifyCard", classifyCard)
  .addNode("describeCard", describeCard)
  .addNode("embedAndStore", embedAndStore)

  .addEdge(START, "validateFile")
  .addEdge("validateFile", "validateCardContent")
  .addEdge("validateCardContent", "classifyCard")
  .addEdge("classifyCard", "describeCard")
  .addEdge("describeCard", "embedAndStore")
  .addEdge("embedAndStore", END);

export const agentGraph = workflow.compile(); 