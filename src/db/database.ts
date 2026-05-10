import { Database } from "bun:sqlite";

// Створюємо або відкриваємо базу даних
export const db = new Database("bot.db");

// Ініціалізація бази даних
export function initDatabase() {
  // Створюємо таблицю users
  db.exec(`
    CREATE TABLE IF NOT EXISTS users (
      telegram_id INTEGER PRIMARY KEY,
      age INTEGER NOT NULL,
      weight REAL NOT NULL,
      height INTEGER NOT NULL,
      sex TEXT NOT NULL CHECK(sex IN ('male', 'female')),
      activity_level REAL NOT NULL,
      bmr REAL NOT NULL,
      tdee REAL NOT NULL
    )
  `);

  // Створюємо таблицю meals
  db.exec(`
    CREATE TABLE IF NOT EXISTS meals (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      user_id INTEGER NOT NULL,
      raw_text TEXT NOT NULL,
      calories_estimated INTEGER DEFAULT 0,
      notes TEXT,
      timestamp DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (user_id) REFERENCES users(telegram_id)
    )
  `);

  console.log("✅ База даних ініціалізована");
}

// Закриття бази даних при завершенні програми
process.on("exit", () => {
  db.close();
});

process.on("SIGINT", () => {
  db.close();
  process.exit(0);
});
