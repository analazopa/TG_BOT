import { Context } from "grammy";
import { getTodayMeals } from "../utils/storage.js";

export async function todayCommand(ctx: Context) {
  const userId = ctx.from?.id;
  if (!userId) return;

  // Отримуємо всі прийоми їжі за сьогодні
  const meals = getTodayMeals(userId);

  if (meals.length === 0) {
    await ctx.reply("📭 Сьогодні ще немає записаних прийомів їжі.");
    return;
  }

  // Рахуємо загальну кількість калорій
  const totalCalories = meals.reduce((sum, meal) => sum + meal.calories_estimated, 0);

  // Форматуємо список прийомів їжі
  let message = "🍽️ Сьогодні ви з'їли:\n\n";

  meals.forEach((meal, index) => {
    const time = new Date(meal.timestamp).toLocaleTimeString('uk-UA', {
      hour: '2-digit',
      minute: '2-digit'
    });
    
    message += `${index + 1}. ${meal.raw_text}\n`;
    message += `   ⏰ ${time}`;
    
    if (meal.calories_estimated > 0) {
      message += ` | 🔥 ${Math.round(meal.calories_estimated)} ккал`;
    }
    
    if (meal.notes) {
      // Парсимо JSON з деталями від AI
      try {
        const details = JSON.parse(meal.notes);
        if (details.items && Array.isArray(details.items)) {
          message += "\n   📝 ";
          const itemNames = details.items.map((item: any) => item.name).join(", ");
          message += itemNames;
        }
      } catch {
        // Якщо не JSON, просто показуємо як текст
        message += `\n   📝 ${meal.notes}`;
      }
    }
    
    message += "\n\n";
  });

  message += `📊 Всього: ${Math.round(totalCalories)} ккал`;

  await ctx.reply(message);
}
