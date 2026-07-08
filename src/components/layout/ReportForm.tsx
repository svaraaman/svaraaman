"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import {
  createReportSchema,
  type CreateReportInput,
} from "@/schemas/report.schema";

import { saveReportCredential } from "@/lib/report/success-storage";

export default function ReportForm() {
  const router = useRouter();

  const [loading, setLoading] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<CreateReportInput>({
    resolver: zodResolver(createReportSchema),
  });

  async function onSubmit(data: CreateReportInput) {
    try {
      setLoading(true);

      const response = await fetch("/api/report", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });

      const result = await response.json();

      if (!response.ok) {
        alert(result.message);
        return;
      }

      saveReportCredential(result.data);

      router.push("/report/success");
    } catch {
      alert("Failed to submit report.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="space-y-6"
    >
      <div>
        <label className="block mb-2 font-medium">
          Category
        </label>

        <select
          {...register("category")}
          className="w-full rounded border p-3"
        >
          <option value="">Select Category</option>
          <option value="CYBERBULLYING">
            Cyberbullying
          </option>
          <option value="SEXUAL_HARASSMENT">
            Sexual Harassment
          </option>
          <option value="OTHER">Other</option>
        </select>

        <p className="text-red-500 text-sm">
          {errors.category?.message}
        </p>
      </div>

      <div>
        <label className="block mb-2 font-medium">
          Platform
        </label>

        <select
          {...register("platform")}
          className="w-full rounded border p-3"
        >
          <option value="">Select Platform</option>
          <option value="INSTAGRAM">Instagram</option>
          <option value="WHATSAPP">WhatsApp</option>
          <option value="TELEGRAM">Telegram</option>
          <option value="TIKTOK">TikTok</option>
          <option value="FACEBOOK">Facebook</option>
          <option value="X">X</option>
          <option value="DISCORD">Discord</option>
          <option value="OTHER">Other</option>
        </select>

        <p className="text-red-500 text-sm">
          {errors.platform?.message}
        </p>
      </div>

      <div>
        <label className="block mb-2 font-medium">
          Description
        </label>

        <textarea
          rows={8}
          {...register("description")}
          className="w-full rounded border p-3"
        />

        <p className="text-red-500 text-sm">
          {errors.description?.message}
        </p>
      </div>

      <button
        disabled={loading}
        className="w-full rounded bg-black py-3 text-white disabled:opacity-50"
      >
        {loading ? "Submitting..." : "Submit Report"}
      </button>
    </form>
  );
}