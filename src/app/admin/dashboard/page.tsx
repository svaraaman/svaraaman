import { auth } from "@/auth";
import PageContainer from "@/components/common/page-container";
import { redirect } from "next/navigation";


export default async function DashboardPage() {
  const session = await auth();

  if (!session) {
    redirect("/admin/login");
  }
  return (
    <PageContainer
      title="Dashboard"
      description="Overview of all anonymous reports."
    >
      <div className="rounded-2xl border bg-white p-12 text-center">
        Dashboard Overview (Coming Next)
      </div>
    </PageContainer>
  );
}