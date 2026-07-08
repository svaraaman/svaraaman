import Link from "next/link";

export function Logo() {
  return (
    <Link
      href="/"
      className="flex items-center gap-2"
    >
      <div className="flex h-9 w-9 items-center justify-center rounded-full bg-primary text-primary-foreground font-bold">
        S
      </div>

      <span className="font-semibold text-lg">
        SvaraAman
      </span>
    </Link>
  );
}