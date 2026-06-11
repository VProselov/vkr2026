import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Product } from '../models/product';
import { FoodEntryRequest } from '../models/food-entry-request';
import { FoodEntryResponse } from '../models/food-entry-response';
import { DailySummary } from '../models/daily-summary';
import { UserProfile } from '../models/user-profile';
import { UserRegisterRequest } from '../models/user-register-request';

@Injectable({
  providedIn: 'root'
})
export class ApiService {

  private baseUrl = '/api';

  constructor(private http: HttpClient) { }

  // ==================== AUTH ====================
  register(request: UserRegisterRequest): Observable<any> {
    return this.http.post(`${this.baseUrl}/users/register`, request);
  }

  // ==================== PRODUCTS ====================
  getAllProducts(): Observable<Product[]> {
    return this.http.get<Product[]>(`${this.baseUrl}/products`);
  }

  searchProducts(query: string): Observable<Product[]> {
    return this.http.get<Product[]>(`${this.baseUrl}/products/search`, {
      params: new HttpParams().set('query', query)
    });
  }
  // ==================== ADMIN - PRODUCTS ====================
  createProduct(product: any): Observable<Product> {
    return this.http.post<Product>(`${this.baseUrl}/products`, product);
  }

  // ==================== FOOD ENTRIES ====================
  addFoodEntry(userId: number, request: FoodEntryRequest): Observable<FoodEntryResponse> {
    return this.http.post<FoodEntryResponse>(`${this.baseUrl}/food-entries?userId=${userId}`, request);
  }

  getTodayEntries(userId: number): Observable<FoodEntryResponse[]> {
    return this.http.get<FoodEntryResponse[]>(`${this.baseUrl}/food-entries/today?userId=${userId}`);
  }

  // ==================== DAILY SUMMARY ====================
  getTodaySummary(userId: number): Observable<DailySummary> {
    return this.http.get<DailySummary>(`${this.baseUrl}/summary/today?userId=${userId}`);
  }

  // ==================== USER PROFILE ====================
  getUserProfile(userId: number): Observable<UserProfile> {
    return this.http.get<UserProfile>(`${this.baseUrl}/users/${userId}/profile`);
  }

  updateUserProfile(userId: number, profile: UserProfile): Observable<UserProfile> {
    return this.http.put<UserProfile>(`${this.baseUrl}/users/${userId}/profile`, profile);
  }

  // ==================== WEIGHT ====================
  addWeight(userId: number, weightKg: number): Observable<any> {
    return this.http.post(`${this.baseUrl}/weight?userId=${userId}&weightKg=${weightKg}`, {});
  }
  getSummaryByDate(userId: number, date: string): Observable<DailySummary> {
    return this.http.get<DailySummary>(`${this.baseUrl}/summary/date?userId=${userId}&date=${date}`);
  }
  // Обновление продукта
  updateProduct(id: number, productData: any): Observable<Product> {
    return this.http.put<Product>(`${this.baseUrl}/products/${id}`, productData);
  }

  // Удаление продукта
  deleteProduct(id: number): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/products/${id}`);
  }
}
