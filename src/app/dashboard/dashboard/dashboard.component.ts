import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NgChartsModule } from 'ng2-charts';
import { ChartConfiguration, ChartOptions } from 'chart.js';
import { NgxDatatableModule } from '@swimlane/ngx-datatable';
import * as dashboardData from '../dashboaedData.json';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, NgChartsModule, NgxDatatableModule],
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss'],
})
export class DashboardComponent implements OnInit {
  dashboard = (dashboardData as any).dashboard;
  capacityFactor = 1;
  weatherForecast = [
    {
      period: 'Next 7 Days',
      avgIrradiance: 4.5,
      predictedKWh: 4.5 * this.capacityFactor,
    },
    {
      period: 'Next 15 Days',
      avgIrradiance: 4.2,
      predictedKWh: 4.2 * this.capacityFactor,
    },
    {
      period: 'Next Month',
      avgIrradiance: 3.8,
      predictedKWh: 3.8 * this.capacityFactor,
    },
    {
      period: 'Next 3 Months',
      avgIrradiance: 4.0,
      predictedKWh: 4.0 * this.capacityFactor,
    },
  ];

  weather = {
    temperature: 27,
    condition: 'Mostly Cloudy',
  };

  page = {
    offset: 0,
    limit: 5,
  };

  siteTableRows = this.dashboard.sites;
  pagedSiteTableRows = [...this.siteTableRows].slice(0, this.page.limit);

  onPage({ offset }: { offset: number }) {
    this.page.offset = offset;
    const start = offset * this.page.limit;
    const end = start + this.page.limit;
    this.pagedSiteTableRows = this.siteTableRows.slice(start, end);
  }

  weatherChartData: ChartConfiguration<'line'>['data'] = {
    labels: [
      'Jan',
      'Feb',
      'Mar',
      'Apr',
      'May',
      'Jun',
      'Jul',
      'Aug',
      'Sep',
      'Oct',
      'Nov',
      'Dec',
    ],
    datasets: [
      {
        label: 'Temperature (°C)',
        data: [
          25.2, 26.1, 28.4, 30.1, 32.0, 31.4, 30.8, 30.0, 29.2, 27.0, 26.3,
          25.5,
        ],
        borderColor: '#42A5F5',
        backgroundColor: 'rgba(66, 165, 245, 0.2)',
        fill: true,
        tension: 0.3,
      },
      {
        label: 'Humidity (%)',
        data: [65, 60, 58, 55, 52, 68, 75, 78, 70, 65, 66, 68],
        borderColor: '#66BB6A',
        backgroundColor: 'rgba(102, 187, 106, 0.2)',
        fill: true,
        tension: 0.3,
      },
      {
        label: 'Rainfall (mm)',
        data: [12, 8, 15, 22, 80, 160, 220, 210, 150, 50, 20, 10],
        borderColor: '#FFA726',
        backgroundColor: 'rgba(255, 167, 38, 0.2)',
        fill: true,
        tension: 0.3,
        yAxisID: 'y1',
      },
    ],
  };

  yieldHistoryTableRows = this.dashboard.yield_history_Data.map(
    (entry: any) => ({
      date: entry.date,
      pv_generation_kWh: entry.pv_generation_kWh,
      irradiance_kWh_m2: entry['irradiance_kWh/m2'],
    })
  );

  yieldHistoryChartData: ChartConfiguration<'line'>['data'] = {
    labels: this.dashboard.yield_history_Data.map((entry: any) => entry.date),
    datasets: [
      {
        label: 'PV Generation (kWh)',
        data: this.dashboard.yield_history_Data.map(
          (entry: any) => entry.pv_generation_kWh
        ),
        borderColor: '#42A5F5',
        backgroundColor: 'rgba(66, 165, 245, 0.2)',
        fill: true,
        tension: 0.3,
      },
      {
        label: 'Irradiance (kWh/m²)',
        data: this.dashboard.yield_history_Data.map(
          (entry: any) => entry['irradiance_kWh/m2']
        ),
        borderColor: '#FFA726',
        backgroundColor: 'rgba(255, 167, 38, 0.2)',
        fill: true,
        tension: 0.3,
      },
    ],
  };

  weatherForecastPieData = {
    labels: ['Next 7 Days', 'Next 15 Days', 'Next Month', 'Next 3 Months'],
    datasets: [
      {
        label: 'Predicted Generation (kWh)',
        data: [4.5 * 7 * 100, 4.2 * 15 * 100, 3.8 * 30 * 100, 4.0 * 90 * 100],
        backgroundColor: ['#42A5F5', '#66BB6A', '#FFA726', '#AB47BC'],
      },
    ],
  };

  chartOptions: ChartOptions = {
    responsive: true,
    plugins: {
      legend: {
        display: true,
        position: 'top',
                labels: {
          color: '#111',
        },
      },
    },
  };

  barChartData: ChartConfiguration<'bar'>['data'] = {
    labels: ['Today', 'This Month', 'This Year', 'To Date'],
    datasets: [
      {
        label: 'PV Generation (kWh)',
        data: [
          this.dashboard.pv_generation.today_kWh,
          this.dashboard.pv_generation.this_month_kWh,
          this.dashboard.pv_generation.this_year_MWh * 1000,
          this.dashboard.pv_generation.to_date_MWh * 1000,
        ],
        backgroundColor: ['#42A5F5'],
      },
    ],
  };

  lineChartData: ChartConfiguration<'line'>['data'] = {
    labels: ['Total Gen', 'Export', 'Consumption'],
    datasets: [
      {
        label: 'Current Gen (kW)',
        data: [
          this.dashboard.current_generation.total_generation_kW,
          this.dashboard.current_generation.export_kW,
          this.dashboard.current_generation.consumption_kW,
        ],
        borderColor: '#4CAF50',
        fill: false,
      },
    ],
  };

  doughnutChartData: ChartConfiguration<'doughnut'>['data'] = {
    labels: ['Consumed', 'To Grid', 'Stored'],
    datasets: [
      {
        label: 'Power Distribution',
        data: [
          this.dashboard.overall_summary.total_power_consumed_kW,
          this.dashboard.overall_summary.total_power_sent_to_grid_kW,
          this.dashboard.overall_summary.total_power_stored_kWh,
        ],
        backgroundColor: ['#FF6384', '#36A2EB', '#FFCE56'],
      },
    ],
  };

  pieChartData: ChartConfiguration<'pie'>['data'] = {
    labels: this.dashboard.sites.map(
      (site: { site_name: any }) => site.site_name
    ),
    datasets: [
      {
        label: 'Site Generation',
        data: this.dashboard.sites.map(
          (site: { summary: { power_generated_kW: any } }) =>
            site.summary.power_generated_kW
        ),
        backgroundColor: ['#FF6384', '#4BC0C0'],
      },
    ],
  };

  weatherForecastPieOptions: ChartOptions<'pie'> = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: true,
        position: 'right',
                labels: {
          color: '#111',
        },
      },
    },
  };

  doughnutChartOptions: ChartOptions<'doughnut'> = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: true,
        position: 'right',
        labels: {
          color: '#111',
        },
      },
    },
  };

  constructor() {}
  ngOnInit(): void {}
}
