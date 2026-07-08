export function generateReportCode(id: number): string {
  return `SVR-${id.toString().padStart(6, "0")}`;
}