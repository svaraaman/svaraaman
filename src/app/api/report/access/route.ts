import { ApiError } from "@/lib/api/api-error";
import { ApiResponse } from "@/lib/api/api-response";
import { accessReport } from "@/lib/report/access-report";
import { accessReportSchema } from "@/schemas/access-report.schema";

export async function POST(request: Request) {
  try {
    const body = await request.json();

    const validated =
      accessReportSchema.safeParse(body);

    if (!validated.success) {
      return ApiError.validation(validated.error);
    }

    const result = await accessReport(
      validated.data
    );

    return ApiResponse.success(
      result,
      "Access granted."
    );
  } catch (error) {
    if (
      error instanceof Error &&
      error.message === "REPORT_NOT_FOUND"
    ) {
      return ApiError.notFound(
        "Report not found."
      );
    }

    if (
      error instanceof Error &&
      error.message === "INVALID_AUTH_CODE"
    ) {
      return ApiError.unauthorized(
        "Invalid authentication code."
      );
    }

    console.error(error);

    return ApiError.internal();
  }
}