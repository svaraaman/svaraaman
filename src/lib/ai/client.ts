import { GoogleGenerativeAI } from "@google/generative-ai";

import { buildPromt } from "./promt";
import { parseGeminiJSON } from "./parser";
import { analysisSchema } from "./validator";

import type {
  AnalyzeReportRequest,
  AnalysisResult,
} from "./types";

const genAI = new GoogleGenerativeAI(
  process.env.GEMINI_API_KEY!
);

const model = genAI.getGenerativeModel({
  model: "gemini-2.5-flash",
});

export async function analyzeWithGemini(
  request: AnalyzeReportRequest
): Promise<AnalysisResult> {
  const result = await model.generateContent(
    buildPromt(request.description)
  );

  const text = result.response.text();

    console.log("========== GEMINI RESPONSE ==========");
    console.log(text);
    console.log("=====================================");
  const parsed = parseGeminiJSON(text);
  console.log(parsed);

  return analysisSchema.parse(parsed);
}