import { Component, signal, computed } from '@angular/core';
import { PhishingReport } from './report.model';
import { ReportList } from './report-list/report-list';
import { MOCK_REPORTS } from './mock-reports';


@Component({
  selector: 'app-root',
  imports: [ReportList],
  templateUrl: './app.html',
  styleUrl: './app.css',

})


export class App { 
  protected reports = signal<PhishingReport[]>(MOCK_REPORTS);
  protected selected = signal<PhishingReport | null>(null)

  // computed:从其他 signal 派生出来的值,依赖变了会自动重新计算
  protected newCount = computed(
    ()=>this.reports().filter((r)=>r.status==='new').length
  );

  protected onSelect(report: PhishingReport){
    this.selected.set(report);
  }
}
