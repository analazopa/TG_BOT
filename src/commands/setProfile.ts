import { Context } from "grammy";
import {
  calculateBMR,
  calculateTDEE,
  validateAge,
  validateHeight,
  validateWeight,
  activityLevels,
  ActivityLevel,
  UserProfile,
} from "../utils/calories.js";
import { saveUserProfile } from "../utils/storage.js";

// Стани для збору даних профілю
const userStates = new Map<number, {
  step: 'age' | 'height' | 'weight' | 'sex' | 'activity';
  data: Partial<UserProfile>;
}>();

export async function setProfileCommand(ctx: Context) {
  const userId = ctx.from?.id;
  if (!userId) return;

  // Ініціалізуємо стан користувача
  userStates.set(userId, {
    step: 'age',
    data: {}
  });

  await ctx.reply(
    "Давай налаштуємо твій профіль! 📝\n\n" +
    "1️⃣ Введи свій вік (10-100 років):"
  );
}

export async function handleProfileInput(ctx: Context) {
  const userId = ctx.from?.id;
  const text = ctx.message?.text;
  
  if (!userId || !text) return;

  const state = userStates.get(userId);
  if (!state) return;

  const { step, data } = state;

  switch (step) {
    case 'age':
      const age = parseInt(text);
      if (isNaN(age) || !validateAge(age)) {
        await ctx.reply("❌ Невірний вік! Введи число від 10 до 100:");
        return;
      }
      data.age = age;
      state.step = 'height';
      await ctx.reply("2️⃣ Введи свій зріст у сантиметрах (100-250 см):");
      break;

    case 'height':
      const height = parseInt(text);
      if (isNaN(height) || !validateHeight(height)) {
        await ctx.reply("❌ Невірний зріст! Введи число від 100 до 250:");
        return;
      }
      data.height = height;
      state.step = 'weight';
      await ctx.reply("3️⃣ Введи свою вагу в кілограмах (30-300 кг):");
      break;

    case 'weight':
      const weight = parseFloat(text);
      if (isNaN(weight) || !validateWeight(weight)) {
        await ctx.reply("❌ Невірна вага! Введи число від 30 до 300:");
        return;
      }
      data.weight = weight;
      state.step = 'sex';
      await ctx.reply("4️⃣ Вкажи свою стать (male / female):");
      break;

    case 'sex':
      const sex = text.toLowerCase();
      if (sex !== 'male' && sex !== 'female') {
        await ctx.reply("❌ Невірна стать! Введи 'male' або 'female':");
        return;
      }
      data.sex = sex as 'male' | 'female';
      state.step = 'activity';
      await ctx.reply(
        "5️⃣ Вибери рівень активності:\n\n" +
        "low - мінімальна активність\n" +
        "light - легка активність (1-3 рази на тиждень)\n" +
        "medium - помірна активність (3-5 разів на тиждень)\n" +
        "high - висока активність (6-7 разів на тиждень)\n\n" +
        "Введи один з варіантів:"
      );
      break;

    case 'activity':
      const activity = text.toLowerCase() as ActivityLevel;
      if (!activityLevels[activity]) {
        await ctx.reply("❌ Невірний рівень активності! Введи: low, light, medium або high:");
        return;
      }
      data.activity = activityLevels[activity];

      // Всі дані зібрані, розраховуємо BMR та TDEE
      const profile: UserProfile = {
        age: data.age!,
        height: data.height!,
        weight: data.weight!,
        sex: data.sex!,
        activity: data.activity!,
      };

      profile.bmr = calculateBMR(profile.weight, profile.height, profile.age, profile.sex);
      profile.tdee = calculateTDEE(profile.bmr, profile.activity);

      // Зберігаємо профіль
      saveUserProfile(userId, profile);

      // Видаляємо стан
      userStates.delete(userId);

      // Відправляємо результат
      await ctx.reply(
        "✅ Профіль успішно збережено!\n\n" +
        "📊 Твої результати:\n" +
        `👤 Вік: ${profile.age} років\n` +
        `📏 Зріст: ${profile.height} см\n` +
        `⚖️ Вага: ${profile.weight} кг\n` +
        `⚧ Стать: ${profile.sex === 'male' ? 'чоловіча' : 'жіноча'}\n` +
        `🏃 Активність: ${activity}\n\n` +
        `🔥 BMR (базовий метаболізм): ${Math.round(profile.bmr)} ккал/день\n` +
        `💪 TDEE (денна норма калорій): ${Math.round(profile.tdee)} ккал/день\n\n` +
        "Використовуй /my_profile щоб переглянути свій профіль."
      );
      break;
  }
}

export function isInProfileSetup(userId: number): boolean {
  return userStates.has(userId);
}
