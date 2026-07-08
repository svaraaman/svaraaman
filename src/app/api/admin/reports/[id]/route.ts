import { ApiError } from "@/lib/api/api-error";
import { ApiResponse } from "@/lib/api/api-response";

import { reportService } from "@/lib/report/report.service";

export async function GET(
  _: Request,
  {
    params,
  }: {
    params: Promise<{ id: string }>;
  }
) {
  try {
    const { id } = await params;

    const report =
      await reportService.getDetail(Number(id));

    return ApiResponse.success(report);
  } catch (error) {
    return ApiError.internal(error);
  }
}