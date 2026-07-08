import {
  Platform,
  ReportCategory,
  ReportStatus,
  Urgency,
} from "@/generated/prisma/client";

export interface FindManyReportsParams {
  page: number;
  limit: number;

  search?: string;

  status?: ReportStatus;
  urgency?: Urgency;
  category?: ReportCategory;
  platform?: Platform;

  sort?: "priority" | "newest" | "oldest";
}