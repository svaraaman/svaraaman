import CopyButton from "./CopyButton";

interface Props {
  label: string;
  value: string;
}

export default function CredentialCard({
  label,
  value,
}: Props) {
  return (
    <div className="rounded-lg border p-4">
      <p className="mb-2 text-sm text-gray-500">
        {label}
      </p>

      <div className="flex items-center justify-between">
        <p className="font-mono text-lg font-semibold">
          {value}
        </p>

        <CopyButton text={value} />
      </div>
    </div>
  );
}