import { Component, signal,  OnInit, inject } from '@angular/core';
import { PhishingReport } from './report.model';
import { ReportList } from './report-list/report-list';
import { ReportApi } from './report-api';


@Component({
  selector: 'app-root',
  imports: [ReportList],
  templateUrl: './app.html',
  styleUrl: './app.css',

})


export class App implements OnInit {
  private api = inject(ReportApi);

  protected reports = signal<PhishingReport[]>([]);
  protected total =signal(0);
  protected selected = signal<PhishingReport | null>(null)

  ngOnInit(){
    this.api.getReports({page:1, pageSize: 20}).subscribe((page)=>{
      this.reports.set(page.items);
      this.total.set(page.total);
    })
  }
  protected onSelect(report: PhishingReport){
    this.selected.set(report);
  }
}
