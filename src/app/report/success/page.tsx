"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";


import {
  getReportCredential,
  type ReportCredential,
} from "@/lib/report/success-storage";
import CredentialCard from "@/components/ui/CredentialCard";

export default function SuccessPage() {
  const router = useRouter();

  const [credential, setCredential] =
    useState<ReportCredential | null>(null);

  useEffect(() => {
    const data = getReportCredential();

    if (!data) {
      router.replace("/report");
      return;
    }

    setCredential(data);
  }, [router]);

  if (!credential) return null;

  return (
    <main className="mx-auto max-w-2xl space-y-6 p-8">
      <div>
        <h1 className="text-3xl font-bold">
          Report Submitted
        </h1>

        <p className="mt-2 text-gray-600">
          Save these credentials. They are
          required to access your report.
        </p>
      </div>

      <CredentialCard
        label="Report Code"
        value={credential.reportCode}
      />

      <CredentialCard
        label="Anonymous Name"
        value={credential.pseudonym}
      />

      <CredentialCard
        label="Authentication Code"
        value={credential.authCode}
      />

      <div className="rounded-lg border border-yellow-300 bg-yellow-50 p-4 text-yellow-800">
        <strong>Important:</strong> This
        authentication code cannot be
        recovered if lost.
      </div>
    </main>
  );
}