// Типи для профілю користувача
export interface UserProfile {
  age: number;
  height: number;
  weight: number;
  sex: 'male' | 'female';
  activity: number;
  bmr?: number;
  tdee?: number;
}

// Рівні активності
export const activityLevels = {
  low: 1.2,
  light: 1.375,
  medium: 1.55,
  high: 1.725,
} as const;

export type ActivityLevel = keyof typeof activityLevels;

// Формула Mifflin-St Jeor для розрахунку BMR
export function calculateBMR(
  weight: number,
  height: number,
  age: number,
  sex: 'male' | 'female'
): number {
  const baseBMR = 10 * weight + 6.25 * height - 5 * age;
  
  if (sex === 'male') {
    return baseBMR + 5;
  } else {
    return baseBMR - 161;
  }
}

// Розрахунок TDEE (Total Daily Energy Expenditure)
export function calculateTDEE(bmr: number, activity: number): number {
  return bmr * activity;
}

// Валідація віку
export function validateAge(age: number): boolean {
  return age >= 10 && age <= 100;
}

// Валідація зросту
export function validateHeight(height: number): boolean {
  return height >= 100 && height <= 250;
}

// Валідація ваги
export function validateWeight(weight: number): boolean {
  return weight >= 30 && weight <= 300;
}
