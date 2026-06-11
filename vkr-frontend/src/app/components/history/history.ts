import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ApiService } from '../../services/api';
import { DailySummary } from '../../models/daily-summary';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-history',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './history.html',
  styleUrls: ['./history.scss']
})
export class HistoryComponent implements OnInit {

  userId = 1;
  history: DailySummary[] = [];
  loading = true;

  // Фильтры
  selectedPeriod = '7'; // 7, 14, 30, 'all'

  totalCalories = 0;
  totalProtein = 0;
  totalFat = 0;
  totalCarbs = 0;

  constructor(private apiService: ApiService) {}

  ngOnInit(): void {
    this.loadHistory();
  }

  loadHistory(): void {
    this.loading = true;
    this.history = [];

    const days = this.selectedPeriod === 'all' ? 90 : +this.selectedPeriod;

    const today = new Date();
    const promises: Promise<DailySummary>[] = [];

    for (let i = 0; i < days; i++) {
      const date = new Date(today);
      date.setDate(today.getDate() - i);
      const dateStr = date.toISOString().split('T')[0];

      promises.push(
        this.apiService.getSummaryByDate(this.userId, dateStr).toPromise()
          .then(res => res || { date: dateStr, totalCalories: 0, totalProtein: 0, totalFat: 0, totalCarbs: 0, entries: [] } as DailySummary)
      );
    }

    Promise.all(promises).then((results) => {

      this.history = results
        .filter(
          (r): r is DailySummary =>
            r !== undefined &&
            r.entries !== undefined &&
            r.entries.length > 0
        )
        .reverse();

      this.calculateTotals();
      this.loading = false;
    }).catch(err => {
      console.error(err);
      this.loading = false;
    });
  }

  calculateTotals(): void {
    this.totalCalories = this.history.reduce((sum, day) => sum + (day.totalCalories || 0), 0);
    this.totalProtein = this.history.reduce((sum, day) => sum + (day.totalProtein || 0), 0);
    this.totalFat = this.history.reduce((sum, day) => sum + (day.totalFat || 0), 0);
    this.totalCarbs = this.history.reduce((sum, day) => sum + (day.totalCarbs || 0), 0);
  }

  onPeriodChange(): void {
    this.loadHistory();
  }
}
