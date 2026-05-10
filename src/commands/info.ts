import { Context } from "grammy";

export async function infoCommand(ctx: Context) {
  await ctx.reply(
    "ℹ️ Інформація про бота:\n\n" +
    "🤖 Назва: Simple Telegram Bot\n" +
    "📅 Версія: 1.0.0\n" +
    "⚙️ Технології: Bun + grammY\n" +
    "👨‍💻 Створено для виконання домашнього завдання\n\n" +
    "Цей бот демонструє базові можливості роботи з Telegram Bot API."
  );
}
