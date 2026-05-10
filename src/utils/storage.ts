import { UserProfile } from "../utils/calories.js";
import { db } from "../db/database.js";

// Зберігаємо профіль користувача в БД
export function saveUserProfile(userId: number, profile: UserProfile): void {
  const stmt = db.prepare(`
    INSERT OR REPLACE INTO users (telegram_id, age, weight, height, sex, activity_level, bmr, tdee)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?)
  `);
  
  stmt.run(
    userId,
    profile.age,
    profile.weight,
    profile.height,
    profile.sex,
    profile.activity,
    profile.bmr,
    profile.tdee
  );
}

// Отримуємо профіль користувача з БД
export function getUserProfile(userId: number): UserProfile | undefined {
  const stmt = db.prepare(`
    SELECT * FROM users WHERE telegram_id = ?
  `);
  
  const row = stmt.get(userId) as any;
  
  if (!row) {
    return undefined;
  }
  
  return {
    age: row.age,
    weight: row.weight,
    height: row.height,
    sex: row.sex,
    activity: row.activity_level,
    bmr: row.bmr,
    tdee: row.tdee,
  };
}

// Перевіряємо чи є профіль користувача
export function hasUserProfile(userId: number): boolean {
  const stmt = db.prepare(`
    SELECT COUNT(*) as count FROM users WHERE telegram_id = ?
  `);
  
  const result = stmt.get(userId) as any;
  return result.count > 0;
}

// Зберігаємо прийом їжі
export function saveMeal(userId: number, rawText: string, caloriesEstimated: number = 0, notes?: string): void {
  const stmt = db.prepare(`
    INSERT INTO meals (user_id, raw_text, calories_estimated, notes)
    VALUES (?, ?, ?, ?)
  `);
  
  stmt.run(userId, rawText, caloriesEstimated, notes || null);
}

// Отримуємо всі прийоми їжі за сьогодні
export function getTodayMeals(userId: number): Array<{
  id: number;
  raw_text: string;
  calories_estimated: number;
  notes: string | null;
  timestamp: string;
}> {
  const stmt = db.prepare(`
    SELECT id, raw_text, calories_estimated, notes, timestamp
    FROM meals
    WHERE user_id = ? AND DATE(timestamp) = DATE('now')
    ORDER BY timestamp DESC
  `);
  
  return stmt.all(userId) as any[];
}
