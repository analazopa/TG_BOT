import { Bot } from "grammy";
import { initDatabase } from "./db/database.js";
import { startCommand } from "./commands/start.js";
import { helpCommand } from "./commands/help.js";
import { infoCommand } from "./commands/info.js";
import { setProfileCommand, handleProfileInput, isInProfileSetup } from "./commands/setProfile.js";
import { myProfileCommand } from "./commands/myProfile.js";
import { addMealCommand, handleMealInput, isInMealInput } from "./commands/addMeal.js";
import { todayCommand } from "./commands/today.js";
import { handleTextMessage } from "./handlers/messages.js";

// Ініціалізуємо базу даних
initDatabase();

// Отримуємо токен з .env файлу
const BOT_TOKEN = process.env.BOT_TOKEN;

if (!BOT_TOKEN) {
  throw new Error("BOT_TOKEN не знайдено! Перевірте .env файл.");
}

// Створюємо екземпляр бота
const bot = new Bot(BOT_TOKEN);

// Реєструємо команди
bot.command("start", startCommand);
bot.command("help", helpCommand);
bot.command("info", infoCommand);
bot.command("set_profile", setProfileCommand);
bot.command("my_profile", myProfileCommand);
bot.command("add_meal", addMealCommand);
bot.command("today", todayCommand);

// Обробник текстових повідомлень
bot.on("message:text", async (ctx) => {
  const userId = ctx.from?.id;
  
  if (!userId) return;
  
  // Якщо користувач в процесі налаштування профілю
  if (isInProfileSetup(userId)) {
    await handleProfileInput(ctx);
  } 
  // Якщо користувач в процесі додавання прийому їжі
  else if (isInMealInput(userId)) {
    await handleMealInput(ctx);
  } 
  // Звичайна обробка текстових повідомлень
  else {
    await handleTextMessage(ctx);
  }
});

// Запускаємо бота
bot.start();

console.log("🤖 Бот успішно запущено!");
