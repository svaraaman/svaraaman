import { auth } from "@/auth";
import { redirect } from "next/navigation";

export default async function DashboardPage() {
  const session = await auth();

  if (!session) {
    redirect("/admin/login");
  }

  return (
    <main className="p-10">
      <h1 className="text-3xl font-bold">
         Dashboard Konselor
      </h1>

      <p className="mt-4">
        Welcome Konselor, {session.user?.name}
      </p>
    </main>
  );
}