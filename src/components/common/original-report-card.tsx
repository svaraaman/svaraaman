export default function OriginalReportCard({
  report,
}: any) {
  return (
    <div className="rounded-2xl border bg-white p-6">

      <h2 className="mb-4 text-lg font-semibold">
        Original Report
      </h2>

      <p className="leading-7 whitespace-pre-wrap">
        {report.description}
      </p>

    </div>
  );
}