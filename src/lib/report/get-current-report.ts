import { prisma } from "@/lib/prisma";

export async function getCurrentReport(
  reportId: number
) {
  return prisma.report.findUnique({
    where: {
      id: reportId,
    },
    include: {
      activities: {
        orderBy: {
          createdAt: "asc",
        },
      },
    },
  });
}