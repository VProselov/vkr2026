export interface FoodEntryRequest {
  productId: number;
  mealType: 'BREAKFAST' | 'LUNCH' | 'DINNER' | 'SNACK';
  weightGrams: number;
}
