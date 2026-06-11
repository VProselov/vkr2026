export interface FoodEntryResponse {
  id: number;
  productId: number;
  productName: string;
  mealType: string;
  weightGrams: number;
  calories: number;
  protein: number;
  fat: number;
  carbs: number;
  entryDate: string;
}
