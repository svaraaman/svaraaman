export default function EvidenceCard({
  evidences,
}: any) {
  return (
    <div className="rounded-2xl border bg-white p-6">

      <h2 className="mb-5 text-lg font-semibold">
        Evidence
      </h2>

      {evidences.length === 0 ? (
        <p className="text-neutral-500">
          No evidence uploaded.
        </p>
      ) : (
        <div className="space-y-3">

          {evidences.map((e: any) => (
            <div
              key={e.id}
              className="rounded-xl border p-3"
            >
              {e.fileName}
            </div>
          ))}

        </div>
      )}

    </div>
  );
}