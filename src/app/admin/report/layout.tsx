import Header from "@/components/common/header";
import Sidebar from "@/components/common/sidebar";

export default async function AdminLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {

  return (
    <div className="min-h-screen bg-[#F7F4EC]">
      <Sidebar />

      <div className="ml-72">
        <Header />

        <main className="p-8">{children}</main>
      </div>
    </div>
  );
}