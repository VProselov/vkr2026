export interface UserProfile {
  id?: number;
  age?: number;
  heightCm?: number;
  weightKg?: number;
  gender?: 'MALE' | 'FEMALE';
  activityLevel?: string;
  goal?: string;
  targetCalories?: number;
}
