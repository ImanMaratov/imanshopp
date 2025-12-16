import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import axios from 'axios';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors());
app.use(express.json());

// POST endpoint для заказов
app.post('/api/order', async (req, res) => {
  try {
    const { name, email, phone, product } = req.body;

    // Валидация
    if (!name || !phone || !product) {
      return res.status(400).json({ 
        success: false, 
        error: 'Поля name, phone и product обязательны' 
      });
    }

    // Получаем переменные окружения
    const TELEGRAM_BOT_TOKEN = process.env.TELEGRAM_BOT_TOKEN;
    const TELEGRAM_CHAT_ID = process.env.TELEGRAM_CHAT_ID;

    if (!TELEGRAM_BOT_TOKEN || !TELEGRAM_CHAT_ID) {
      return res.status(500).json({ 
        success: false, 
        error: 'Telegram Bot Token или Chat ID не настроены' 
      });
    }

    // Формируем сообщение
    const message = `Новый заказ 🛒

👤Клиент: ${name}
✉️Email: ${email || 'Не указан'}
📱Телефон: ${phone}
Товар: ${product}`;

    // Отправляем сообщение в Telegram
    const telegramUrl = `https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}/sendMessage`;
    
    const response = await axios.post(telegramUrl, {
      chat_id: TELEGRAM_CHAT_ID,
      text: message
    });

    if (response.data.ok) {
      return res.json({ success: true });
    } else {
      return res.status(500).json({ 
        success: false, 
        error: 'Ошибка при отправке сообщения в Telegram' 
      });
    }
  } catch (error) {
    console.error('Ошибка при обработке заказа:', error);
    return res.status(500).json({ 
      success: false, 
      error: error.message || 'Внутренняя ошибка сервера' 
    });
  }
});

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'Server is running' });
});

app.listen(PORT, () => {
  console.log(`🚀 Server is running on http://localhost:${PORT}`);
  console.log(`📱 Telegram Bot Token: ${process.env.TELEGRAM_BOT_TOKEN ? '✅ Настроен' : '❌ Не настроен'}`);
  console.log(`💬 Telegram Chat ID: ${process.env.TELEGRAM_CHAT_ID ? '✅ Настроен' : '❌ Не настроен'}`);
});

