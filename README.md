# Telegram Bot

Простий Telegram-бот створений з використанням Bun та grammY.

## Структура проекту

```
telegram-bot/
├── src/
│   ├── bot.ts              # Головний файл бота
│   ├── commands/           # Команди бота
│   │   ├── start.ts        # Команда /start
│   │   ├── help.ts         # Команда /help
│   │   └── info.ts         # Команда /info
│   └── handlers/           # Обробники повідомлень
│       └── messages.ts     # Обробник текстових повідомлень
├── .env                    # Токен бота (не комітити!)
├── .gitignore
├── package.json
└── tsconfig.json
```

## Встановлення

### 1. Встановити Bun

Якщо у вас ще не встановлено Bun, встановіть його:

**Windows (PowerShell):**
```powershell
powershell -c "irm bun.sh/install.ps1|iex"
```

**macOS/Linux:**
```bash
curl -fsSL https://bun.sh/install | bash
```

### 2. Встановити залежності

```bash
bun install
```

## Запуск бота

```bash
bun run dev
```

або

```bash
bun run start
```

## Доступні команди бота

- `/start` - Почати роботу з ботом
- `/help` - Показати список команд
- `/info` - Отримати інформацію про бота

Бот також відповідає на будь-які текстові повідомлення.

## Налаштування

Токен бота зберігається у файлі `.env`:
```
BOT_TOKEN=ваш_токен_тут
```

⚠️ **Важливо:** Ніколи не публікуйте токен бота у відкритому доступі!
