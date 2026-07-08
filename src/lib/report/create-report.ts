import { prisma } from "@/lib/prisma";

import {
  generateAuthCode,
  generatePseudonym,
  generateReportCode,
  hashAuthCode,
} from ".";
import { CreateReportInput } from "@/schemas/report.schema";


export async function createReport(data: CreateReportInput) {
  const pseudonym = generatePseudonym();

  const authCode = generateAuthCode();

  const authCodeHash = await hashAuthCode(authCode);

  const result = await prisma.$transaction(async (tx) => {
    const report = await tx.report.create({
      data: {
        pseudonym,
        authCodeHash,

        category: data.category,
        platform: data.platform,
        description: data.description,
      },
    });

    const reportCode = generateReportCode(report.id);

    await tx.report.update({
      where: {
        id: report.id,
      },

      data: {
        reportCode,
      },
    });

    await tx.reportActivity.create({
        data: {
            reportId: report.id,
            actor: "SYSTEM",
            type: "REPORT_CREATED",
            title: "Laporan Terkirim",
            description:
            "Laporan Berhasil dikirim ke sistem.",
        },
    });

    return {
      reportCode,
    };
  });

  return {
    reportCode: result.reportCode,
    pseudonym,
    authCode,
  };
}