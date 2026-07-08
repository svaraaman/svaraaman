import { reportRepository } from "./repository";

import {
  AdminReportListResponse,
} from "./dto";

import {
    toAdminReportDetail,
  toAdminReportListItem,
} from "./mapper";
import { ReportListQuery } from "@/schemas/report-ist.schema";

export class ReportService {

  async findMany(
    query: ReportListQuery
  ): Promise<AdminReportListResponse> {

    const result =
      await reportRepository.findMany(query);

    const totalPages = Math.ceil(
      result.total / query.limit
    );

    return {

      items: result.items.map(
        toAdminReportListItem
      ),

      pagination: {

        page: query.page,

        limit: query.limit,

        total: result.total,

        totalPages,

        hasNext:
          query.page < totalPages,

        hasPrevious:
          query.page > 1,
      },
    };
  }

    async getDetail(id: number) {
        const report =
            await reportRepository.findDetailById(id);

        if (!report) {
            throw new Error("Report not found");
        }

        return toAdminReportDetail(report);
    }
}

export const reportService =
  new ReportService();