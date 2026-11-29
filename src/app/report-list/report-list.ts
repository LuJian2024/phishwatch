import { Component, input, output } from '@angular/core';
import { DatePipe } from '@angular/common';
import { PhishingReport } from '../report.model';

@Component({
  imports: [DatePipe],
  selector: 'app-report-list',
  styleUrl: './report-list.css',
  templateUrl: './report-list.html',
})
export class ReportList {
  // 输入:父组件传进来的数据(相当于 React 的 props)
   reports=input.required<PhishingReport[]>();
  

  // 输出:向父组件发事件(相当于 React 里传下来的回调 props)
  reportSelected=output<PhishingReport>();
}
