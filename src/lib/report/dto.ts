export interface AdminReportListItem {
  id: string;
  reportCode: string | null;

  pseudonym: string;

  category: string;
  platform: string;

  urgency: string;
  urgencyScore: number | null;

  status: string;

  createdAt: Date;
}

export interface AdminReportListResponse {
  items: AdminReportListItem[];

  pagination: {
    page: number;
    limit: number;

    total: number;
    totalPages: number;

    hasNext: boolean;
    hasPrevious: boolean;
  };
}