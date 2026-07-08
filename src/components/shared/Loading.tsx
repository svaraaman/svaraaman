export default function Loading() {
  return (
    <div className="space-y-6">
      <div className="h-8 w-56 animate-pulse rounded bg-neutral-200" />

      <div className="rounded-2xl border bg-white">
        <div className="divide-y">
          {Array.from({ length: 8 }).map((_, index) => (
            <div
              key={index}
              className="flex items-center gap-6 px-6 py-5"
            >
              <div className="h-5 w-28 animate-pulse rounded bg-neutral-200" />

              <div className="h-5 w-24 animate-pulse rounded bg-neutral-200" />

              <div className="h-5 w-20 animate-pulse rounded bg-neutral-200" />

              <div className="h-5 w-20 animate-pulse rounded bg-neutral-200" />

              <div className="ml-auto h-9 w-20 animate-pulse rounded-lg bg-neutral-200" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}