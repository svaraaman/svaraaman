import Link from "next/link";

interface Props {
  href: string;
  active: boolean;
  icon: React.ReactNode;
  children: React.ReactNode;
}

export default function NavItem({
  href,
  active,
  icon,
  children,
}: Props) {
  return (
    <Link
      href={href}
      className={`
        flex
        items-center
        gap-3
        rounded-xl
        px-4
        py-3
        transition

        ${
          active
            ? "bg-[#6E8567] text-white"
            : "text-neutral-600 hover:bg-neutral-100"
        }
      `}
    >
      {icon}

      {children}
    </Link>
  );
}