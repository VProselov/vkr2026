import { FoodEntryResponse } from './food-entry-response';

export interface DailySummary {
  date: string;
  totalCalories: number;
  totalProtein: number;
  totalFat: number;
  totalCarbs: number;
  caloriesGoal?: number;
  entries: FoodEntryResponse[];
}
