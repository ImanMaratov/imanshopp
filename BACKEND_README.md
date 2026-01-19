# Backend для SweetNest

## Установка и запуск

### 1. Установите зависимости для backend

```bash
npm install express cors dotenv axios
```

Или используйте готовый package.json:

```bash
# Скопируйте server-package.json в отдельную папку или установите зависимости вручную
npm install express cors dotenv axios
```

### 2. Создайте файл .env

Создайте файл `.env` в корне проекта со следующим содержимым:

```
TELEGRAM_BOT_TOKEN=8068040934:AAHhlOtRhMGJGjmDLqaR8dhrUnM_M8VEgww
TELEGRAM_CHAT_ID=7327298814
PORT=3001
```

### 3. Запустите сервер

```bash
node server.js
```

Или для автоматической перезагрузки при изменениях:

```bash
node --watch server.js
```

Сервер будет доступен на `http://localhost:3001`

## API Endpoints

### POST /api/order

Отправляет заказ в Telegram.

**Request Body:**
```json
{
  "name": "Иван Иванов",
  "email": "ivan@example.com",
  "phone": "+996500123456",
  "product": "Товар: Торт Наполеон x2 (8000 сом)\nАдрес: ул. Ленина 123"
}
```

**Response:**
```json
{
  "success": true
}
```

### GET /api/health

Проверка работоспособности сервера.

**Response:**
```json
{
  "status": "ok",
  "message": "Server is running"
}
```

## Формат сообщения в Telegram

Сообщение будет отправлено в следующем формате:

```
Новый заказ 🛒

Имя: {name}
Email: {email}
Телефон: {phone}
Товар: {product}
```

## Переменные окружения

- `TELEGRAM_BOT_TOKEN` - токен Telegram бота (обязательно)
- `TELEGRAM_CHAT_ID` - ID чата для отправки сообщений (обязательно)
- `PORT` - порт сервера (по умолчанию 3001)

## Примечания

- Убедитесь, что бот запущен и имеет доступ к отправке сообщений
- Chat ID можно получить через `https://api.telegram.org/bot<TOKEN>/getUpdates`
- Для продакшена используйте переменные окружения на сервере, не храните токены в коде




