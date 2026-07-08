export default function ActivityTimeline({
  activities,
}: any) {
  return (
    <div className="rounded-2xl border bg-white p-6">

      <h2 className="mb-6 text-lg font-semibold">
        Activity Timeline
      </h2>

      <div className="space-y-6">

        {activities.map((activity: any) => (
          <div
            key={activity.id}
            className="border-l-2 border-[#6E8567] pl-4"
          >
            <p className="font-medium">
              {activity.description}
            </p>

            <p className="mt-1 text-sm text-neutral-500">
              {new Date(
                activity.createdAt
              ).toLocaleString()}
            </p>

          </div>
        ))}

      </div>

    </div>
  );
}