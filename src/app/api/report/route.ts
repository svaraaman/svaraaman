import { NextRequest, NextResponse } from "next/server";
import { createReport } from "@/lib/report/create-report";
import { createReportSchema } from "@/schemas/report.schema";
import { ApiResponse } from "@/lib/api/api-response";
import { ApiError } from "@/lib/api/api-error";
import { aiService } from "@/lib/ai/service";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();

    const validated = createReportSchema.parse(body);
    const { description } = validated
    const analysis = await aiService.analyze({
      description,
    });

    const report = await createReport(
      validated,
      analysis
    );

    return ApiResponse.created(
        report,
        "Laporan berhasil terkirim"
    )
  } catch (error: any) {
    console.error(error);

    return ApiError.internal();
  }

}