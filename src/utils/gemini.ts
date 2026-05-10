import { GoogleGenerativeAI } from "@google/generative-ai";

const GEMINI_API_KEY = process.env.GEMINI_API_KEY;

if (!GEMINI_API_KEY) {
  throw new Error("GEMINI_API_KEY не знайдено! Перевірте .env файл.");
}

const genAI = new GoogleGenerativeAI(GEMINI_API_KEY);
const model = genAI.getGenerativeModel({ model: "gemini-3-flash" });

// Типи для відповіді AI
export interface FoodItem {
  name: string;
  grams: number;
  calories: number;
}

export interface CaloriesEstimate {
  items: FoodItem[];
  total_calories: number;
  confidence: number;
}

// Функція для оцінки калорій
export async function estimateCalories(mealText: string): Promise<CaloriesEstimate | null> {
  try {
    const prompt = `Ти - експерт з харчування. Проаналізуй наступний опис їжі та поверни ТІЛЬКИ валідний JSON без додаткового тексту.

Опис їжі: "${mealText}"

Формат відповіді (ТІЛЬКИ JSON):
{
  "items": [
    {
      "name": "назва продукту",
      "grams": приблизна вага в грамах,
      "calories": калорії
    }
  ],
  "total_calories": загальна сума калорій,
  "confidence": рівень впевненості від 0 до 1
}

Правила:
- Розбий на окремі продукти
- Оціни вагу кожного продукту в грамах
- Розрахуй калорії для кожного продукту
- Порахуй загальну суму калорій
- Вкажи рівень впевненості (0.0 - 1.0)
- Поверни ТІЛЬКИ JSON, без markdown, без пояснень`;

    const result = await model.generateContent(prompt);
    const response = await result.response;
    const text = response.text();

    // Видаляємо можливі markdown блоки
    let jsonText = text.trim();
    if (jsonText.startsWith("```json")) {
      jsonText = jsonText.replace(/```json\n?/g, "").replace(/```\n?/g, "");
    } else if (jsonText.startsWith("```")) {
      jsonText = jsonText.replace(/```\n?/g, "");
    }

    // Парсимо JSON
    const data = JSON.parse(jsonText);

    // Валідація відповіді
    if (!validateCaloriesEstimate(data)) {
      console.error("Невалідна відповідь від AI:", data);
      return null;
    }

    return data;
  } catch (error) {
    console.error("Помилка при оцінці калорій:", error);
    return null;
  }
}

// Валідація відповіді від AI
function validateCaloriesEstimate(data: any): data is CaloriesEstimate {
  if (!data || typeof data !== "object") {
    return false;
  }

  if (!Array.isArray(data.items)) {
    return false;
  }

  if (typeof data.total_calories !== "number") {
    return false;
  }

  if (typeof data.confidence !== "number" || data.confidence < 0 || data.confidence > 1) {
    return false;
  }

  // Перевіряємо кожен елемент масиву items
  for (const item of data.items) {
    if (
      typeof item.name !== "string" ||
      typeof item.grams !== "number" ||
      typeof item.calories !== "number"
    ) {
      return false;
    }
  }

  return true;
}
