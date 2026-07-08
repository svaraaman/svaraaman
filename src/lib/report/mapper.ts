import { Prisma, Report } from "@/generated/prisma/client";

import { AdminReportListItem } from "./dto";
import { AdminReportDetailDTO } from "./detail.dto";

type ReportDetail =
  Prisma.ReportGetPayload<{
    include: {
      evidences: true;
      activities: true;
      messages: true;
      revealRequest: true;
    };
  }>;

export function toAdminReportListItem(
  report: Report
): AdminReportListItem {
  return {
    id: report.id,

    reportCode: report.reportCode,

    pseudonym: report.pseudonym,

    category: report.category,

    platform: report.platform,

    urgency: report.urgency,

    status: report.status,

    createdAt: report.createdAt,
  };
}

export function toAdminReportDetail(
  report: ReportDetail
): AdminReportDetailDTO {
  return {
    id: report.id,

    reportCode: report.reportCode,

    pseudonym: report.pseudonym,

    category: report.category,

    platform: report.platform,

    description: report.description,

    urgency: report.urgency,

    aiRedacted: report.aiRedacted,

    aiSummary: report.aiSummary,

    status: report.status,

    revealStatus: report.revealStatus,

    createdAt: report.createdAt,

    updatedAt: report.updatedAt,

    evidences: report.evidences.map((e) => ({
      id: e.id,
      fileName: e.fileName,
      fileUrl: e.fileUrl,
      mimeType: e.mimeType,
      createdAt: e.createdAt,
    })),

    activities: report.activities.map((a) => ({
      id: a.id,
      type: a.type,
      description: a.description,
      createdAt: a.createdAt,
    })),

    revealRequest: report.revealRequest
      ? {
          id: report.revealRequest.id,
          status: report.revealRequest.status,
          requestedAt: report.revealRequest.requestedAt,
        }
      : null,
  };
}