import Link from "next/link";

import { AdminReportListItem } from "@/lib/report/dto";

import { PaginationResult } from "@/types/pagination.types";
import UrgencyBadge from "../shared/urgency-badge";
import StatusBadge from "../shared/status-badge";

interface Props {
  reports: AdminReportListItem[];
  pagination: PaginationResult;
}

export default function ReportTable({
  reports,
  pagination,
}: Props) {
  if (reports.length === 0) {
    return (
      <div className="rounded-2xl border bg-white py-20 text-center">
        <h3 className="text-lg font-semibold">
          No reports found
        </h3>

        <p className="mt-2 text-neutral-500">
          There are no anonymous reports matching your filters.
        </p>
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-2xl border bg-white shadow-sm">
      <table className="w-full border-collapse">
        <thead className="bg-neutral-50">
          <tr className="text-left text-sm text-neutral-600">
            <th className="px-6 py-4 font-semibold">Report</th>
            <th className="px-6 py-4 font-semibold">Category</th>
            <th className="px-6 py-4 font-semibold">Platform</th>
            <th className="px-6 py-4 font-semibold">Urgency</th>
            <th className="px-6 py-4 font-semibold">Status</th>
            <th className="px-6 py-4 font-semibold">Created</th>
            <th className="px-6 py-4"></th>
          </tr>
        </thead>

        <tbody>
          {reports.map((report) => (
            <tr
              key={report.id}
              className="border-t hover:bg-neutral-50 transition"
            >
              <td className="px-6 py-5">
                <div className="font-semibold">
                  {report.reportCode}
                </div>

                <div className="mt-1 text-sm text-neutral-500">
                  {report.pseudonym}
                </div>
              </td>

              <td className="px-6 py-5">
                {report.category.replaceAll("_", " ")}
              </td>

              <td className="px-6 py-5">
                {report.platform.replaceAll("_", " ")}
              </td>

              <td className="px-6 py-5">
                <UrgencyBadge urgency={report.urgency} />
              </td>

              <td className="px-6 py-5">
                <StatusBadge status={report.status} />
              </td>

              <td className="px-6 py-5 text-sm text-neutral-500">
                {new Date(report.createdAt).toLocaleDateString("en-US", {
                  day: "numeric",
                  month: "short",
                  year: "numeric",
                })}
              </td>

              <td className="px-6 py-5">
                <Link
                  href={`/admin/report/${report.id}`}
                  className="font-medium text-[#6E8567] hover:underline"
                >
                  View →
                </Link>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <div className="flex items-center justify-between border-t bg-neutral-50 px-6 py-4 text-sm">
        <span className="text-neutral-500">
          Showing {reports.length} of {pagination.total} reports
        </span>

        <span className="font-medium">
          Page {pagination.page} of {pagination.totalPages}
        </span>
      </div>
    </div>
  );
}