import { NextRequest, NextResponse } from "next/server";
import { createReport } from "@/lib/report/create-report";
import { createReportSchema } from "@/schemas/report.schema";
import { ApiResponse } from "@/lib/api/api-response";
import { ApiError } from "@/lib/api/api-error";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();

    const validated = createReportSchema.parse(body);

    const report = await createReport(validated);

    return ApiResponse.created(
        report,
        "Laporan berhasil terkirim"
    )
  } catch (error: any) {
    console.error(error);

    return ApiError.internal();
  }
}