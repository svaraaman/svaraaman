import { provider } from "./provider";

import type {
  AnalyzeReportRequest,
  AnalysisResult,
} from "./types";

export class AIService {
  analyze(
    request: AnalyzeReportRequest
  ): Promise<AnalysisResult> {
    return provider.analyze(request);
  }
}

export const aiService = new AIService();