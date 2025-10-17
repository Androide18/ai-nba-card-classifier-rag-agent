import { ALLOWED_MIME_TYPES, MAX_FILE_SIZE } from "@/lib/const";
import { AgentStateType } from "../graph";

// ----------------------------------------------------------------------------
// Node: Validate file presence, size, and type
// ----------------------------------------------------------------------------

export const validateFile: (
  state: AgentStateType
) => Promise<Partial<AgentStateType>> = async (state) => {
  if (!state.file) {
    return { error: { message: "No file provided", step: "validateFile" } };
  }
  if (state.file.size > MAX_FILE_SIZE) {
    return {
      error: {
        message: `File size exceeds ${MAX_FILE_SIZE / 1024 / 1024}MB limit`,
        step: "validateFile",
      },
    };
  }
  if (!ALLOWED_MIME_TYPES.includes(state.file.type)) {
    return {
      error: {
        message: `Unsupported file type: ${state.file.type}`,
        step: "validateFile",
      },
    };
  }
  return { validation: { isValid: true } };
};
