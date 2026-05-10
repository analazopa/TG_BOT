import { Context } from "grammy";
import { getUserProfile } from "../utils/storage.js";
import { activityLevels } from "../utils/calories.js";

export async function myProfileCommand(ctx: Context) {
  const userId = ctx.from?.id;
  if (!userId) return;

  const profile = getUserProfile(userId);

  if (!profile) {
    await ctx.reply(
      "❌ У тебе ще немає профілю!\n\n" +
      "Використовуй /set_profile щоб створити профіль."
    );
    return;
  }

  // Знаходимо назву рівня активності
  let activityName = 'unknown';
  for (const [key, value] of Object.entries(activityLevels)) {
    if (value === profile.activity) {
      activityName = key;
      break;
    }
  }

  await ctx.reply(
    "👤 Твій профіль:\n\n" +
    `📅 Вік: ${profile.age} років\n` +
    `📏 Зріст: ${profile.height} см\n` +
    `⚖️ Вага: ${profile.weight} кг\n` +
    `⚧ Стать: ${profile.sex === 'male' ? 'чоловіча' : 'жіноча'}\n` +
    `🏃 Рівень активності: ${activityName}\n\n` +
    `🔥 BMR (базовий метаболізм): ${Math.round(profile.bmr!)} ккал/день\n` +
    `💪 TDEE (денна норма калорій): ${Math.round(profile.tdee!)} ккал/день\n\n` +
    "Щоб оновити профіль, використовуй /set_profile"
  );
}
