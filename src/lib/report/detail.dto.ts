export interface AdminReportDetailDTO {
  id: number;

  reportCode: string;

  pseudonym: string;

  category: string;

  platform: string;

  description: string;

  urgency: string;

  urgencyScore: number | null;

  aiRedacted: string | null;

  aiSummary: string | null;

  status: string;

  revealStatus: string;

  createdAt: Date;

  updatedAt: Date;

  evidences: {
    id: number;
    fileName: string;
    fileUrl: string;
    mimeType: string;
    createdAt: Date;
  }[];

  activities: {
    id: number;
    type: string;
    description: string;
    createdAt: Date;
  }[];

  revealRequest: {
    id: number;
    status: string;
    requestedAt: Date;
  } | null;
}