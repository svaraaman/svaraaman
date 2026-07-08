import { AuthNavbar } from "@/components/shared/AuthNavbar";

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <AuthNavbar />

      <main className="min-h-[calc(100vh-64px)]">
        {children}
      </main>
    </>
  );
}