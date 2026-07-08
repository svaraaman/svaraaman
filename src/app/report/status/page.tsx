"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";

export default function StatusPage() {
  const router = useRouter();

  const [reportCode, setReportCode] =
    useState("");

  const [authCode, setAuthCode] =
    useState("");

  async function submit(
    e: React.FormEvent
  ) {
    e.preventDefault();

    const res = await fetch(
      "/api/report/access",
      {
        method: "POST",
        headers: {
          "Content-Type":
            "application/json",
        },
        body: JSON.stringify({
          reportCode,
          authCode,
        }),
      }
    );

    if (!res.ok) {
      alert("Invalid credentials");
      return;
    }

    router.push("/report/view");
  }

  return (
    <form
      onSubmit={submit}
      className="max-w-md mx-auto mt-20 space-y-4"
    >
      <input
        placeholder="Report Code"
        className="border p-3 w-full"
        value={reportCode}
        onChange={(e) =>
          setReportCode(e.target.value)
        }
      />

      <input
        placeholder="Authentication Code"
        className="border p-3 w-full"
        value={authCode}
        onChange={(e) =>
          setAuthCode(e.target.value)
        }
      />

      <Button className="w-full p-4">
        Access Report
      </Button>
    </form>
  );
}