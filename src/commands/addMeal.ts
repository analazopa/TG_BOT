import { Context } from "grammy";
import { saveMeal } from "../utils/storage.js";

// Стани для збору даних про прийом їжі
const mealStates = new Map<number, {
  step: 'waiting_for_meal';
}>();

export async function addMealCommand(ctx: Context) {
  const userId = ctx.from?.id;
  if (!userId) return;

  // Ініціалізуємо стан користувача
  mealStates.set(userId, {
    step: 'waiting_for_meal'
  });

  await ctx.reply("🍽️ Що ви їли? Опишіть ваш прийом їжі:");
}

export async function handleMealInput(ctx: Context) {
  const userId = ctx.from?.id;
  const text = ctx.message?.text;
  
  if (!userId || !text) return;

  const state = mealStates.get(userId);
  if (!state) return;

  // Зберігаємо прийом їжі в БД
  saveMeal(userId, text, 0);

  // Видаляємо стан
  mealStates.delete(userId);

  // Підтверджуємо збереження
  await ctx.reply("✅ Прийом їжі збережено!");
}

export function isInMealInput(userId: number): boolean {
  return mealStates.has(userId);
}
