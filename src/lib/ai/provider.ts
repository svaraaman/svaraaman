import { analyzeWithGemini } from "./client";

import type {
  AIProvider,
  AnalyzeReportRequest,
} from "./types";

export const provider: AIProvider = {
  analyze(
    request: AnalyzeReportRequest
  ) {
    return analyzeWithGemini(request);
  },
};