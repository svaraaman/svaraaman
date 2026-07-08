-- CreateEnum
CREATE TYPE "ActivityActor" AS ENUM ('SYSTEM', 'ADMIN', 'USER');

-- CreateEnum
CREATE TYPE "ActivityType" AS ENUM ('REPORT_CREATED', 'STATUS_CHANGED', 'IDENTITY_REQUESTED', 'IDENTITY_APPROVED', 'IDENTITY_REJECTED', 'CHAT_MESSAGE', 'EVIDENCE_UPLOADED');

-- CreateTable
CREATE TABLE "ReportActivity" (
    "id" TEXT NOT NULL,
    "reportId" INTEGER NOT NULL,
    "actor" "ActivityActor" NOT NULL,
    "type" "ActivityType" NOT NULL,
    "title" TEXT NOT NULL,
    "description" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "ReportActivity_pkey" PRIMARY KEY ("id")
);

-- AddForeignKey
ALTER TABLE "ReportActivity" ADD CONSTRAINT "ReportActivity_reportId_fkey" FOREIGN KEY ("reportId") REFERENCES "Report"("id") ON DELETE CASCADE ON UPDATE CASCADE;
