import { z } from "zod";

export const analysisSchema = z.object({
  redacted_text: z.string(),

  urgency_score: z.number().min(0).max(100),

  urgency_level: z.enum([
    "LOW",
    "MEDIUM",
    "HIGH",
    "CRITICAL",
  ]),

  reason: z.string(),
});