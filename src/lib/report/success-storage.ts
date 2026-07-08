export interface ReportCredential {
  reportCode: string;
  pseudonym: string;
  authCode: string;
}

const STORAGE_KEY = "report_credentials";

export function saveReportCredential(
  credential: ReportCredential
) {
  sessionStorage.setItem(
    STORAGE_KEY,
    JSON.stringify(credential)
  );
}

export function getReportCredential() {
  const item = sessionStorage.getItem(STORAGE_KEY);

  if (!item) return null;

  return JSON.parse(item) as ReportCredential;
}

export function clearReportCredential() {
  sessionStorage.removeItem(STORAGE_KEY);
}