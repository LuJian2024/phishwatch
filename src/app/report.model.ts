export type ReportStatus=
| 'new'
| 'in_review'
| 'confirmed'
| 'false_positive'
| 'taken_down';

export type ReportSource='citizen'|'company'|'authority';

export interface PhishingReport{
    id: number;
    url: string; // fake doment with .example
    targetBrand: string;
    status:ReportStatus;
    source:ReportSource;
    reportedAt: string; // ISO Date String

}

export interface Page<T>{
    items: T[];
    total: number;
    page: number;
    pageSize: number;
}

export interface ReportQuery{
    page?: number;
    pageSize?:number;
    sort?: 'id' | 'url' | 'targetBrand' | 'status' | 'reportedAt';
    order?: 'asc' |'desc';
    q?: string;
    status?: ReportStatus;
    brand?: string;
}