import { Context } from "grammy";

export async function startCommand(ctx: Context) {
  await ctx.reply(
    "👋 Привіт! Я простий Telegram-бот.\n\n" +
    "Я можу:\n" +
    "• Відповідати на твої повідомлення\n" +
    "• Показувати список команд\n" +
    "• Надавати корисну інформацію\n\n" +
    "Використовуй /help щоб побачити всі доступні команди."
  );
}
