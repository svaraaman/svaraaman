import { auth } from "@/auth";

export default async function Header() {
  const session = await auth();

  return (
    <header
      className="
      sticky
      top-0
      z-30
      flex
      h-20
      items-center
      justify-between
      border-b
      border-[#E5DED0]
      bg-[#F7F4EC]/90
      px-8
      backdrop-blur
    "
    >
      <div>
        <h1 className="text-xl font-bold">
          Admin Dashboard
        </h1>

        <p className="text-sm text-neutral-500">
          Monitor anonymous reports
        </p>
      </div>

      <div className="text-right">
        <p className="font-medium">
          {session?.user?.name}
        </p>

        <p className="text-sm text-neutral-500">
          {session?.user?.email}
        </p>
      </div>
    </header>
  );
}