interface Props {
  status: string;
}

const colors: Record<string, string> = {
  PENDING:
    "bg-yellow-100 text-yellow-700",

  IN_REVIEW:
    "bg-blue-100 text-blue-700",

  RESOLVED:
    "bg-green-100 text-green-700",

  CLOSED:
    "bg-neutral-200 text-neutral-700",
};

export default function StatusBadge({
  status,
}: Props) {
  return (
    <span
      className={`rounded-full px-3 py-1 text-xs font-semibold ${
        colors[status] ??
        "bg-neutral-100 text-neutral-700"
      }`}
    >
      {status.replaceAll("_", " ")}
    </span>
  );
}