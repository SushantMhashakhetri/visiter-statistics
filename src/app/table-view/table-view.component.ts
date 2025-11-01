import { Component, OnInit } from '@angular/core';
import { DayData } from '../models/visitor-datal.model';
import { VisitorDataService } from '../services/visiter-data.service';

@Component({
  selector: 'app-table-view',
  templateUrl: './table-view.component.html',
  styleUrls: ['./table-view.component.css'],
})
export class TableViewComponent implements OnInit {
  visitorData: DayData[] = [];

  constructor(private visitorService: VisitorDataService) {}

  ngOnInit(): void {
    this.visitorData = this.visitorService.getData();
  }

  getHourIndices(): number[] {
    return this.visitorData[0]?.hours.map((val, index) => index) || [];
  }

  formatHour(index: number): string {
    const hour = this.visitorData[0]?.hours[index]?.hour || '';
    const hourNum = parseInt(hour.split(':')[0]);
    const period = hourNum >= 12 ? 'PM' : 'AM';
    const hour12 = hourNum > 12 ? hourNum - 12 : hourNum === 0 ? 12 : hourNum;
    return `${hour12}:00 ${period}`;
  }

  isAboveThreshold(count: number, day: DayData): boolean {
    return count > 1.15 * (day.visistorCounts / day.hours.length);
  }

  getHourlyAverage(hourIndex: number): string {
    const sum = this.visitorData.reduce((acc, day) => {
      return acc + day.hours[hourIndex].visitorCounts;
    }, 0);
    const avg = sum / this.visitorData.length;
    return avg.toFixed(2);
  }

  formatDailyAverage(day: DayData): string {
    const avg = day.visistorCounts / day.hours.length;
    return avg.toFixed(2);
  }
}
