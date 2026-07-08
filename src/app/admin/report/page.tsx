import { reportService } from "@/lib/report/report.service";

import {
  ReportCategory,
  ReportStatus,
  Platform,
  Urgency,
} from "@/generated/prisma/client";

import PageContainer from "@/components/common/page-container";
import ReportTable from "@/components/layout/report-table";

interface ReportsPageProps {
  searchParams: Promise<{
    page?: string;
    limit?: string;
    search?: string;

    status?: ReportStatus;
    urgency?: Urgency;
    category?: ReportCategory;
    platform?: Platform;

    sort?: "priority" | "newest" | "oldest";
  }>;
}

export default async function ReportsPage({
  searchParams,
}: ReportsPageProps) {
  const params = await searchParams;

  const reports = await reportService.findMany({
    page: Number(params.page ?? 1),

    limit: Number(params.limit ?? 10),

    search: params.search ?? "",

    status: params.status,

    urgency: params.urgency,

    category: params.category,

    platform: params.platform,

    sort: params.sort ?? "priority",
  });

  return (
    <PageContainer
      title="Reports"
      description="Manage anonymous reports submitted by victims."
    >
      <ReportTable
        reports={reports.items}
        pagination={reports.pagination}
      />
    </PageContainer>
  );
}