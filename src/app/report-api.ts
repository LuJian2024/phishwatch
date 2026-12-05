import { Service, inject } from '@angular/core';
import { HttpClient } from "@angular/common/http";
import { Observable } from 'rxjs';
import { Page, PhishingReport, ReportQuery,Stats } from './report.model';
import { ValueChangeEvent } from '@angular/forms';

@Service()
export class ReportApi {
    private http = inject(HttpClient);

    getReports(query: ReportQuery = {}): Observable<Page<PhishingReport>> {
        // 去掉未设置的参数
        const params: Record<string, string | number> = {};
        for (const [key, value] of Object.entries(query)) {
            if (value !== undefined && value !== '') {
                params[key] = value;
            }

        }
    return this.http.get<Page<PhishingReport>>('/api/reports', { params });
    }

    getReport(id: number): Observable<PhishingReport> {
        return this.http.get<PhishingReport>('/api/reports/${id}');
    }
    
    getBrands():Observable<string[]>{
        return this.http.get<string[]>('/api/brands');
    }

    getStats():Observable<Stats>{
        return this.http.get<Stats>('/api/stats');
    }
}


