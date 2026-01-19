# Инструкция по установке Backend

## Быстрая установка

### Шаг 1: Установите зависимости

В корне проекта выполните:

```bash
npm install express cors dotenv axios
```

### Шаг 2: Создайте файл .env

Создайте файл `.env` в корне проекта (рядом с `package.json`) со следующим содержимым:

```
TELEGRAM_BOT_TOKEN=8068040934:AAHhlOtRhMGJGjmDLqaR8dhrUnM_M8VEgww
TELEGRAM_CHAT_ID=7327298814
PORT=3001
```

### Шаг 3: Запустите сервер

В одном терминале запустите backend:

```bash
node server.js
```

В другом терминале запустите frontend:

```bash
npm run dev
```

## Проверка работы

1. Backend должен показать:
   ```
   🚀 Server is running on http://localhost:3001
   📱 Telegram Bot Token: ✅ Настроен
   💬 Telegram Chat ID: ✅ Настроен
   ```

2. Откройте сайт и оформите тестовый заказ

3. Проверьте Telegram - должно прийти сообщение с заказом

## Решение проблем

### Ошибка "Cannot find module"
Убедитесь, что установлены все зависимости:
```bash
npm install express cors dotenv axios
```

### Ошибка при отправке в Telegram
- Проверьте, что токен бота правильный
- Убедитесь, что бот запущен
- Проверьте Chat ID через: https://api.telegram.org/bot8068040934:AAHhlOtRhMGJGjmDLqaR8dhrUnM_M8VEgww/getUpdates

### CORS ошибка
Backend уже настроен с CORS, но если возникают проблемы, проверьте что сервер запущен на порту 3001




