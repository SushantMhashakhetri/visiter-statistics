import {
  Component,
  Input,
  OnInit,
  OnChanges,
  ElementRef,
  AfterViewInit,
} from '@angular/core';
import * as Highcharts from 'highcharts';
import { DayData } from '../models/visitor-datal.model';
import { VisitorDataService } from '../services/visiter-data.service';

@Component({
  selector: 'app-chart-view',
  templateUrl: './chart-view.component.html',
  styleUrls: ['./chart-view.component.css'],
})
export class ChartViewComponent implements OnInit, OnChanges, AfterViewInit {
  @Input() chartType = 'line';

  private chart?: Highcharts.Chart;
  visitorData: DayData[] = [];

  constructor(
    private visitorService: VisitorDataService,
    private elRef: ElementRef
  ) {}

  ngOnInit(): void {
    this.visitorData = this.visitorService.getData();
  }

  ngAfterViewInit(): void {
    this.updateChart();
  }

  ngOnChanges(): void {
    if (this.visitorData.length > 0) {
      this.updateChart();
    }
  }

  updateChart(): void {
    const options = this.getChartOptions();
    const chartContainer =
      this.elRef.nativeElement.querySelector('#chartContainer');

    if (this.chart) {
      this.chart.destroy();
    }

    this.chart = Highcharts.chart(chartContainer, options);
  }

  getChartOptions(): Highcharts.Options {
    switch (this.chartType) {
      case 'column':
        return this.getColumnChartOptions();
      case 'pie':
        return this.getPieChartOptions();
      default:
        return this.getLineChartOptions();
    }
  }

  getLineChartOptions(): Highcharts.Options {
    const series = this.visitorData.map((day) => ({
      name: day.dayOfWeek,
      data: day.hours.map((h) => h.visitorCounts),
    }));

    const categories =
      this.visitorData[0]?.hours.map((h) => {
        const hourNum = parseInt(h.hour.split(':')[0]);
        const period = hourNum >= 12 ? 'PM' : 'AM';
        const hour12 =
          hourNum > 12 ? hourNum - 12 : hourNum === 0 ? 12 : hourNum;
        return `${hour12}:00 ${period}`;
      }) || [];

    return {
      chart: { type: 'line' },
      title: { text: 'Visitor Counts by Hour' },
      xAxis: { categories, title: { text: 'Time' } },
      yAxis: { title: { text: 'Visitor Counts' } },
      series: series as any,
      credits: { enabled: false },
      tooltip: { shared: true },
    };
  }

  getColumnChartOptions(): Highcharts.Options {
    const series = this.visitorData.map((day) => ({
      name: day.dayOfWeek,
      data: day.hours.map((h) => h.visitorCounts),
    }));

    const categories =
      this.visitorData[0]?.hours.map((h) => {
        const hourNum = parseInt(h.hour.split(':')[0]);
        const period = hourNum >= 12 ? 'PM' : 'AM';
        const hour12 =
          hourNum > 12 ? hourNum - 12 : hourNum === 0 ? 12 : hourNum;
        return `${hour12}:00 ${period}`;
      }) || [];

    return {
      chart: { type: 'column' },
      title: { text: 'Visitor Counts by Hour' },
      xAxis: { categories, title: { text: 'Time' } },
      yAxis: { title: { text: 'Visitor Counts' } },
      series: series as any,
      credits: { enabled: false },
      tooltip: { shared: true },
      plotOptions: {
        column: { pointPadding: 0.2, borderWidth: 0 },
      },
    };
  }

  getPieChartOptions(): Highcharts.Options {
    const dayTotals = this.visitorData.map((day) => ({
      name: day.dayOfWeek,
      y: day.visistorCounts,
    }));

    return {
      chart: { type: 'pie' },
      title: { text: 'Total Visitors by Day' },
      tooltip: {
        pointFormat:
          '{series.name}: <b>{point.y}</b> ({point.percentage:.1f}%)',
      },
      plotOptions: {
        pie: {
          allowPointSelect: true,
          cursor: 'pointer',
          dataLabels: {
            enabled: true,
            format: '<b>{point.name}</b>: {point.percentage:.1f}%',
          },
        },
      },
      series: [
        {
          name: 'Visitors',
          colorByPoint: true,
          data: dayTotals,
        },
      ] as any,
      credits: { enabled: false },
    };
  }
}
