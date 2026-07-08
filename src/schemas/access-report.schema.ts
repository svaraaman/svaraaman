import { z } from "zod";

export const accessReportSchema = z.object({
  reportCode: z
    .string()
    .trim()
    .min(1),

  authCode: z
    .string()
    .trim()
    .min(1),
});

export type AccessReportInput = z.infer<typeof accessReportSchema>;