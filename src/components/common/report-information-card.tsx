export default function ReportInformationCard({
  report,
}: any) {
  return (
    <div className="rounded-2xl border bg-white p-6">

      <h2 className="mb-6 text-lg font-semibold">
        Report Information
      </h2>

      <div className="space-y-5">

        <Item
          label="Category"
          value={report.category}
        />

        <Item
          label="Platform"
          value={report.platform}
        />

        <Item
          label="Reveal Status"
          value={report.revealStatus}
        />

        <Item
          label="Created"
          value={new Date(
            report.createdAt
          ).toLocaleString()}
        />

      </div>

    </div>
  );
}

function Item({
  label,
  value,
}: {
  label: string;
  value: string;
}) {
  return (
    <div>

      <p className="text-sm text-neutral-500">
        {label}
      </p>

      <p className="font-medium">
        {value}
      </p>

    </div>
  );
}