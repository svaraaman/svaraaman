import ReportForm from "@/components/layout/ReportForm";


export default function ReportPage() {
  return (
    <main className="mx-auto max-w-3xl p-8">
      <div className="mb-8">
        <h1 className="text-4xl font-bold">
          Anonymous Report
        </h1>

        <p className="mt-2 text-gray-600">
          Submit your report anonymously.
          Your identity will remain hidden
          unless you choose to reveal it.
        </p>
      </div>

      <ReportForm />
    </main>
  );
}