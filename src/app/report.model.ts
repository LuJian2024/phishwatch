export type ReportStatus=
| 'new'
| 'in_review'
| 'confirmed'
| 'false_positive'
| 'taken_down';

export type ReportSource='citizen'|'company'|'authrity';

export interface PhishingReport{
    id: number;
    url: string; // fake doment with .example
    targetBrand: string;
    status:ReportStatus;
    source:ReportSource;
    reportedAt: string; // ISO Date String

}