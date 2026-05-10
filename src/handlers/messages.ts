import { Context } from "grammy";

export async function handleTextMessage(ctx: Context) {
  const userMessage = ctx.message?.text || "";
  await ctx.reply(`Я отримав твоє повідомлення: ${userMessage}`);
}
