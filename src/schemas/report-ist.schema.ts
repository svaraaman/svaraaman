import { z } from "zod";
import {
  ReportCategory,
  ReportStatus,
  Platform,
  Urgency,
} from "@/generated/prisma/client";

export const reportSortValues = [
  "priority",
  "newest",
  "oldest",
] as const;

export type ReportSort =
  (typeof reportSortValues)[number];

export const reportListQuerySchema = z.object({
  page: z.coerce
    .number()
    .int()
    .min(1)
    .default(1),

  limit: z.coerce
    .number()
    .int()
    .min(1)
    .max(100)
    .default(10),

  search: z
    .string()
    .trim()
    .default(""),

  status: z.nativeEnum(ReportStatus).optional(),

  urgency: z.nativeEnum(Urgency).optional(),

  category: z.nativeEnum(ReportCategory).optional(),

  platform: z.nativeEnum(Platform).optional(),

  sort: z
    .enum(reportSortValues)
    .default("priority"),
});

export type ReportListQuery = z.infer<
  typeof reportListQuerySchema
>;