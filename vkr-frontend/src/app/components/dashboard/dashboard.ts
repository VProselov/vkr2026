import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../../services/api';
import { DailySummary } from '../../models/daily-summary';
import { FoodEntryRequest } from '../../models/food-entry-request';
import { Product } from '../../models/product';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './dashboard.html',
  styleUrls: ['./dashboard.scss']
})
export class DashboardComponent implements OnInit {

  dailySummary: DailySummary | null = null;
  loading = true;
  userId = 1;

  // Форма добавления
  products: Product[] = [];
  searchQuery = '';
  selectedProductId: number | null = null;
  selectedMealType: string = 'BREAKFAST';
  weightGrams: number = 100;

  mealTypes = [
    { value: 'BREAKFAST', label: 'Завтрак' },
    { value: 'LUNCH', label: 'Обед' },
    { value: 'DINNER', label: 'Ужин' },
    { value: 'SNACK', label: 'Перекус' }
  ];

  constructor(private apiService: ApiService) {}

  ngOnInit(): void {
    this.loadTodaySummary();
    this.loadProducts();
  }

  loadTodaySummary(): void {
    this.loading = true;
    this.apiService.getTodaySummary(this.userId).subscribe({
      next: (data) => {
        this.dailySummary = data;
        this.loading = false;
      },
      error: (err) => {
        console.error(err);
        this.loading = false;
      }
    });
  }

  loadProducts(): void {
    this.apiService.getAllProducts().subscribe({
      next: (data) => this.products = data,
      error: (err) => console.error('Ошибка загрузки продуктов', err)
    });
  }

  searchProducts(): void {
    if (this.searchQuery.length < 2) {
      this.loadProducts();
      return;
    }
    this.apiService.searchProducts(this.searchQuery).subscribe({
      next: (data) => this.products = data
    });
  }

  addFoodEntry(): void {
    if (!this.selectedProductId || !this.weightGrams) {
      alert("Выберите продукт и укажите вес!");
      return;
    }

    const request: FoodEntryRequest = {
      productId: this.selectedProductId,
      mealType: this.selectedMealType as any,
      weightGrams: this.weightGrams
    };

    this.apiService.addFoodEntry(this.userId, request).subscribe({
      next: () => {
        alert("Запись добавлена!");
        this.resetForm();
        this.loadTodaySummary(); // обновляем сводку
      },
      error: (err) => {
        console.error(err);
        alert("Ошибка при добавлении записи");
      }
    });
  }

  resetForm(): void {
    this.selectedProductId = null;
    this.weightGrams = 100;
    this.searchQuery = '';
  }
}
