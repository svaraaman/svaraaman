import { prisma } from "@/lib/prisma";
import { verifyAuthCode } from "./verify-auth-code";
import { createReportSession } from "./session";
import type { AccessReportInput } from "@/schemas/access-report.schema";

export async function accessReport(
  input: AccessReportInput
) {
  const report = await prisma.report.findUnique({
    where: {
      reportCode: input.reportCode,
    },
  });

  if (!report) {
    throw new Error("REPORT_NOT_FOUND");
  }

  const valid = await verifyAuthCode(
    input.authCode,
    report.authCodeHash
  );

  if (!valid) {
    throw new Error("INVALID_AUTH_CODE");
  }

  await createReportSession(report.id);

  return {
    reportCode: report.reportCode,
    pseudonym: report.pseudonym,
  };
}