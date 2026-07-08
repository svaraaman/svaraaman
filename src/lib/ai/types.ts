import { Urgency} from "@/generated/prisma/client";

export interface AnalyzeReportRequest {
    description: string;
}

export interface AnalysisResult {
    redacted_text: string;
    urgency_score: number;
    urgency_level: Urgency;
    reason: string;
    description: string;
}

export interface AIProvider {
    analyze (
        request: AnalyzeReportRequest
    ): Promise<AnalysisResult>;
}