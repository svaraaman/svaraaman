import { ReportActivity } from "@/generated/prisma/client";

interface TimelineProps {
  activities: ReportActivity[];
}

function formatDate(date: Date) {
  return new Intl.DateTimeFormat("id-ID", {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(date);
}

export default function Timeline({
  activities,
}: TimelineProps) {
  return (
    <div className="space-y-6">
      {activities.map((activity) => (
        <div
          key={activity.id}
          className="flex gap-4"
        >
          <div className="mt-1 flex h-6 w-6 items-center justify-center rounded-full bg-blue-600 text-xs text-white">
            ✓
          </div>

          <div className="flex-1 border-b pb-6 last:border-none">
            <h3 className="font-semibold">
              {activity.title}
            </h3>

            {activity.description && (
              <p className="mt-1 text-gray-600">
                {activity.description}
              </p>
            )}

            <p className="mt-2 text-xs text-gray-400">
              {formatDate(activity.createdAt)}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
}