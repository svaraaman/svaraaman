import { ApiError } from "@/lib/api/api-error";
import { ApiResponse } from "@/lib/api/api-response";
import { parseQuery } from "@/lib/api/parse-query";

import { reportService } from "@/lib/report/report.service";

import { reportListQuerySchema } from "@/schemas/report-ist.schema";

import { ZodError } from "zod";

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);

    const query = parseQuery(
      searchParams,
      reportListQuerySchema
    );

    const result =
      await reportService.findMany(query);

    return ApiResponse.success(result);

  } catch (error) {
    if (error instanceof ZodError) {
      return ApiError.validation(error);
    }

    return ApiError.internal();
  }
}