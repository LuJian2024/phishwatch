import { AsyncPipe } from '@angular/common';
import { Component, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import {
  catchError, combineLatest, debounceTime, distinctUntilChanged,
  forkJoin, map, Observable, of, startWith, switchMap,
} from 'rxjs';
import { LoadState } from '../load-state';
import { ReportApi } from '../report-api';
import { ReportList } from '../report-list/report-list';
import { PAGE_SIZE, parseQuery } from '../report-query';
import {
  Page, PhishingReport, REPORT_STATUSES, ReportQuery, Stats,
} from '../report.model';

type ListState = LoadState<Page<PhishingReport>>;
type Meta = { brands: string[]; stats: Stats | null };

@Component({
  selector: 'app-reports-page',
  imports: [ReportList, AsyncPipe, ReactiveFormsModule],
  templateUrl: './reports-page.html',
  styleUrl: './reports-page.css',
})
export class ReportsPage {
  private api = inject(ReportApi);
  private route = inject(ActivatedRoute);
  private router = inject(Router);

  protected readonly statuses = REPORT_STATUSES;
  protected selected = signal<PhishingReport | null>(null);

  // Anfangswert des Suchfelds kommt aus der URL (z. B. nach einem Reload)
  protected searchControl = new FormControl(
    this.route.snapshot.queryParamMap.get('q') ?? '',
    { nonNullable: true },
  );

  // 1) Die URL ist die einzige Quelle der Wahrheit
  private query$: Observable<ReportQuery> =
    this.route.queryParamMap.pipe(map(parseQuery));

  // 2) Liste: bei jeder neuen Query neu laden, eine laufende Anfrage wird abgebrochen
  private list$: Observable<ListState> = this.query$.pipe(
    switchMap((query) =>
      this.api.getReports(query).pipe(
        map((data): ListState => ({ kind: 'ready', data })),
        startWith<ListState>({ kind: 'loading' }),
        catchError((): Observable<ListState> =>
          of({ kind: 'error', message: 'Die Meldungen konnten nicht geladen werden.' }),
        ),
      ),
    ),
  );

  // 3) Marken und Statistik: einmal, parallel
  private meta$: Observable<Meta> = forkJoin({
    brands: this.api.getBrands(),
    stats: this.api.getStats(),
  }).pipe(
    startWith<Meta>({ brands: [], stats: null }),
    catchError((): Observable<Meta> => of({ brands: [], stats: null })),
  );

  // 4) Ein View-Model für das Template: nur EINE Subscription (| async)
  protected vm$ = combineLatest({
    list: this.list$,
    query: this.query$,
    meta: this.meta$,
  });

  constructor() {
    // Eingabe → URL (erst nach 300 ms Pause, nur bei echter Änderung)
    this.searchControl.valueChanges
      .pipe(debounceTime(300), distinctUntilChanged(), takeUntilDestroyed())
      .subscribe((text) => this.updateQuery({ q: text.trim() || null, page: null }));
  }

  protected updateQuery(changes: Record<string, string | number | null>): void {
    this.router.navigate([], {
      relativeTo: this.route,
      queryParams: changes,
      queryParamsHandling: 'merge',   // andere Parameter bleiben, null entfernt einen Parameter
    });
  }

  protected goToPage(page: number): void {
    this.updateQuery({ page: page <= 1 ? null : page });
  }

  protected pageCount(total: number): number {
    return Math.max(1, Math.ceil(total / PAGE_SIZE));
  }

  protected onSelect(report: PhishingReport): void {
    this.selected.set(report);
  }
}