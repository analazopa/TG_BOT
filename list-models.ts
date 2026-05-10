const GEMINI_API_KEY = process.env.GEMINI_API_KEY;

if (!GEMINI_API_KEY) {
  console.error("GEMINI_API_KEY не знайдено! Перевірте .env файл.");
  process.exit(1);
}

async function listModels() {
  try {
    console.log("Отримую список доступних моделей...\n");
    
    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models?key=${GEMINI_API_KEY}`
    );
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    const data = await response.json();
    
    console.log("Доступні моделі:\n");
    
    if (data.models && Array.isArray(data.models)) {
      for (const model of data.models) {
        console.log(`Назва: ${model.name}`);
        console.log(`Відображувана назва: ${model.displayName}`);
        console.log(`Підтримувані методи: ${model.supportedGenerationMethods?.join(", ")}`);
        console.log("---");
      }
    } else {
      console.log("Моделі не знайдено");
    }
  } catch (error) {
    console.error("Помилка при отриманні списку моделей:", error);
  }
}

listModels();
