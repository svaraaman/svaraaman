export default function AIAnalysisCard({
  report,
}: any) {
  return (
    <div className="rounded-2xl border bg-white p-6">

      <h2 className="text-lg font-semibold">
        AI Smart Triage
      </h2>

      <div className="mt-6 grid grid-cols-2 gap-6">

        <div>

          <p className="text-sm text-neutral-500">
            Urgency
          </p>

          <p className="text-xl font-bold">
            {report.urgency}
          </p>

        </div>

        <div>

          <p className="text-sm text-neutral-500">
            Summary
          </p>

          <p>
            {report.aiSummary ?? "-"}
          </p>

        </div>

      </div>

      <div className="mt-8">

        <h3 className="font-semibold">
          PII Redacted Text
        </h3>

        <div className="mt-3 rounded-xl bg-neutral-50 p-4 whitespace-pre-wrap">

          {report.aiRedacted}

        </div>

      </div>

    </div>
  );
}