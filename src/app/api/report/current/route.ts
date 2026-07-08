import { verifyReportSession } from "@/lib/report/session";
import { ApiResponse } from "@/lib/api/api-response";
import { ApiError } from "@/lib/api/api-error";
import { getCurrentReport } from "@/lib/report/get-current-report";

export async function GET() {
    const session =
        await verifyReportSession();

    if (!session)
        return ApiError.unauthorized();

    const report =
        await getCurrentReport(session.reportId);

    if (!report)
        return ApiError.notFound();

    return ApiResponse.success(report);
}