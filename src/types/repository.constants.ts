import { Prisma } from "@/generated/prisma/client";

export const REPORT_ORDER_BY: Record<
  "priority" | "newest" | "oldest",
  Prisma.ReportOrderByWithRelationInput[]
> = {
  priority: [
    {
      urgency: "desc",
    },
    {
      createdAt: "desc",
    },
  ],

  newest: [
    {
      createdAt: "desc",
    },
  ],

  oldest: [
    {
      createdAt: "asc",
    },
  ],
};