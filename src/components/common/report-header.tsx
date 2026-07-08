import Link from "next/link";
import UrgencyBadge from "../shared/urgency-badge";
import StatusBadge from "../shared/status-badge";

export default function ReportHeader({
  report,
}: any) {
  return (
    <div className="rounded-2xl border bg-white p-6">

      <Link
        href="/admin/reports"
        className="text-sm text-neutral-500 hover:underline"
      >
        ← Back to reports
      </Link>

      <div className="mt-4 flex items-start justify-between">

        <div>

          <h1 className="text-3xl font-bold">
            {report.reportCode}
          </h1>

          <p className="mt-2 text-neutral-500">
            {report.pseudonym}
          </p>

        </div>

        <div className="flex gap-2">

          <UrgencyBadge urgency={report.urgency} />

          <StatusBadge status={report.status} />

        </div>

      </div>

    </div>
  );
}