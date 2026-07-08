import { redirect } from "next/navigation";

import { verifyReportSession } from "@/lib/report/session";
import { getCurrentReport } from "@/lib/report/get-current-report";
import ReportInfoCard from "@/components/ui/ReportInfoCard";
import Timeline from "@/components/ui/Timeline";


export default async function ReportViewPage() {
  const session = await verifyReportSession();

  if (!session) {
    redirect("/report/status");
  }

  const report = await getCurrentReport(session.reportId);

  if (!report) {
    redirect("/report/status");
  }

  return (
    <main className="mx-auto max-w-5xl space-y-8 p-8">
      <div>
        <h1 className="text-3xl font-bold">
          Anonymous Report
        </h1>

        <p className="mt-2 text-gray-600">
          Track the progress of your report.
        </p>
      </div>

      <ReportInfoCard report={report} />

      <section className="rounded-xl border bg-white p-6 shadow-sm">
        <h2 className="mb-4 text-xl font-semibold">
          Description
        </h2>

        <p className="whitespace-pre-wrap text-gray-700">
          {report.description}
        </p>
      </section>

      <section className="rounded-xl border bg-white p-6 shadow-sm">
        <h2 className="mb-6 text-xl font-semibold">
          Timeline
        </h2>

        <Timeline activities={report.activities} />
      </section>

      <section className="rounded-xl border border-dashed bg-gray-50 p-6">
        <h2 className="text-xl font-semibold">
          Anonymous Chat
        </h2>

        <p className="mt-2 text-gray-500">
          This feature will be available in the next phase.
        </p>
      </section>
    </main>
  );
}