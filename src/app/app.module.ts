import { BrowserModule } from '@angular/platform-browser';
import { NgModule } from '@angular/core';
import { AppComponent } from './app.component';
import { CommonModule } from '@angular/common';
import { TableViewComponent } from './table-view/table-view.component';
import { ChartViewComponent } from './chart-view/chart-view.component';
import { VisitorDataService } from './services/visiter-data.service';
import { HighchartsChartModule } from 'highcharts-angular';
import { FormsModule } from '@angular/forms';
@NgModule({
  declarations: [AppComponent, TableViewComponent, ChartViewComponent],
  imports: [BrowserModule, FormsModule, CommonModule, HighchartsChartModule],
  providers: [VisitorDataService],
  bootstrap: [AppComponent],
})
export class AppModule {}
