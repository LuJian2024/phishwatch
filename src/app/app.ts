import { AsyncPipe } from '@angular/common';
import { Component, signal, inject } from '@angular/core';
import { catchError, map, Observable, of, startWith } from 'rxjs';
import { LoadState } from './load-state';
import { PhishingReport, Page } from './report.model';
import { ReportList } from './report-list/report-list';
import { ReportApi } from './report-api';

type ReportsState = LoadState<Page<PhishingReport>>;

@Component({
  selector: 'app-root',
  imports: [ReportList, AsyncPipe],
  templateUrl: './app.html',
  styleUrl: './app.css',

})


export class App {
  private api = inject(ReportApi);

  protected selected = signal<PhishingReport | null>(null);

  protected state$: Observable<ReportsState> = this.api
    .getReports({ page: 1, pageSize: 20 })
    .pipe(
      map((data): ReportsState => ({ kind: 'ready', data })),
      startWith<ReportsState>({ kind: 'loading' }),
      catchError((): Observable<ReportsState> =>
        of({ kind: 'error', message: 'Did Meldungen konnten nicht geladen werden.' })),
    );
  
  protected onSelect(report: PhishingReport) {
    this.selected.set(report);
  }
}
