import { ParamMap } from '@angular/router';
import { REPORT_STATUSES, ReportQuery, ReportStatus } from './report.model';

export const PAGE_SIZE = 20;

// Type Guard (Typprädikat): prüft zur Laufzeit, ob ein String ein gültiger Status ist
function isReportStatus(value: string | null): value is ReportStatus {
  return value !== null && (REPORT_STATUSES as readonly string[]).includes(value);
}

export function parseQuery(params: ParamMap): ReportQuery {
  const page = Number(params.get('page'));
  const status = params.get('status');
  return {
    page: Number.isInteger(page) && page > 0 ? page : 1,
    pageSize: PAGE_SIZE,
    q: params.get('q') ?? undefined,
    status: isReportStatus(status) ? status : undefined,
    brand: params.get('brand') ?? undefined,
  };
}