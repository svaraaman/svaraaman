import { Report } from "@/generated/prisma/client";

interface ReportInfoCardProps {
  report: Pick<
    Report,
    | "reportCode"
    | "status"
    | "urgency"
    | "category"
    | "platform"
    | "createdAt"
    | "pseudonym"
  >;
}

function formatEnum(value: string) {
  return value
    .toLowerCase()
    .split("_")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}

function formatDate(date: Date) {
  return new Intl.DateTimeFormat("en-US", {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(date);
}

export default function ReportInfoCard({
  report,
}: ReportInfoCardProps) {
  return (
    <div className="rounded-xl border bg-white p-6 shadow-sm">
      <h2 className="mb-6 text-xl font-semibold">
        Report Information
      </h2>

      <div className="grid gap-4 md:grid-cols-2">
        <InfoItem
          label="Report Code"
          value={report.reportCode ?? "-"}
        />

        <InfoItem
          label="Anonymous Name"
          value={report.pseudonym}
        />

        <InfoItem
          label="Status"
          value={formatEnum(report.status)}
        />

        <InfoItem
          label="Urgency"
          value={formatEnum(report.urgency)}
        />

        <InfoItem
          label="Category"
          value={formatEnum(report.category)}
        />

        <InfoItem
          label="Platform"
          value={formatEnum(report.platform)}
        />

        <InfoItem
          label="Submitted"
          value={formatDate(report.createdAt)}
        />
      </div>
    </div>
  );
}

function InfoItem({
  label,
  value,
}: {
  label: string;
  value: string;
}) {
  return (
    <div>
      <p className="text-sm text-gray-500">
        {label}
      </p>

      <p className="mt-1 font-medium">
        {value}
      </p>
    </div>
  );
}