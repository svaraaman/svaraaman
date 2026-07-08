import ActivityTimeline from "@/components/common/activity-timeline";
import AIAnalysisCard from "@/components/common/ai-analysis-card";
import EvidenceCard from "@/components/common/evidence-card";
import OriginalReportCard from "@/components/common/original-report-card";
import PageContainer from "@/components/common/page-container";
import ReportHeader from "@/components/common/report-header";
import ReportInformationCard from "@/components/common/report-information-card";
import { notFound } from "next/navigation";

async function getReport(id: string) {
  const res = await fetch(
    `${process.env.NEXT_PUBLIC_APP_URL}/api/admin/reports/${id}`,
    {
      cache: "no-store",
    }
  );

  if (!res.ok) {
    return null;
  }

  const json = await res.json();

  return json.data;
}

export default async function ReportDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const report = await getReport(id);

  if (!report) {
    notFound();
  }

  return (
    <PageContainer title="Report Detail">
      <div className="space-y-6">

        <ReportHeader report={report} />

        <div className="grid gap-6 lg:grid-cols-3">

          <ReportInformationCard report={report} />

          <div className="lg:col-span-2">
            <AIAnalysisCard report={report} />
          </div>

        </div>

        <OriginalReportCard report={report} />

        <div className="grid gap-6 lg:grid-cols-2">

          <EvidenceCard evidences={report.evidences} />

          <ActivityTimeline
            activities={report.activities}
          />

        </div>

      </div>
    </PageContainer>
  );
}