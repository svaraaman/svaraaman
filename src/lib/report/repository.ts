import { Prisma } from "@/generated/prisma/client";

import { prisma } from "@/lib/prisma";
import { REPORT_ORDER_BY } from "@/types/repository.constants";
import { FindManyReportsParams } from "@/types/repository.types";

export class ReportRepository {
  async findMany(params: FindManyReportsParams) {
    const {
      page,
      limit,
      search,
      status,
      urgency,
      category,
      platform,
      sort = "priority",
    } = params;

    const where: Prisma.ReportWhereInput = {
      ...(status && {
        status,
      }),

      ...(urgency && {
        urgency,
      }),

      ...(category && {
        category,
      }),

      ...(platform && {
        platform,
      }),

      ...(search && {
        OR: [
          {
            reportCode: {
              contains: search,
              mode: "insensitive",
            },
          },
          {
            pseudonym: {
              contains: search,
              mode: "insensitive",
            },
          },
        ],
      }),
    };

    const [items, total] = await prisma.$transaction([
      prisma.report.findMany({
        where,

        orderBy: REPORT_ORDER_BY[sort],

        skip: (page - 1) * limit,

        take: limit,

        include: {
          activities: {
            take: 1,
            orderBy: {
              createdAt: "desc",
            },
          },
        },
      }),

      prisma.report.count({
        where,
      }),
    ]);

    return {
      items,
      total,
    };
  }

  async findById(id: string) {
    return prisma.report.findUnique({
      where: {
        id,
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

  async findByReportCode(reportCode: string) {
    return prisma.report.findUnique({
      where: {
        reportCode,
      },
    });
  }

  async findDetailById(id: number) {
    return prisma.report.findUnique({
      where: {
        id,
      },

      include: {
        evidences: {
          orderBy: {
            createdAt: "asc",
          },
        },

        messages: {
          orderBy: {
            createdAt: "asc",
          },
        },

        activities: {
          orderBy: {
            createdAt: "asc",
          },
        },

        revealRequest: true,
      },
    });
  }
}

export const reportRepository = new ReportRepository();