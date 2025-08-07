import TelegramBot from 'node-telegram-bot-api';
import dotenv from 'dotenv';
import express from 'express'; // Добавляем Express
import { handleStart } from './handlers/startHandler';
import { handleServices } from './handlers/servicesHandler';
import { handleDoctors } from './handlers/doctorsHandler';
import { handleContact } from './handlers/contactHandler';
import { handleAppointment } from './handlers/appointmentHandler';
import { escape } from 'html-escaper';

const userStates = new Map<number, boolean>(); // Для отслеживания первого сообщения

// Загружаем переменные окружения
dotenv.config();

// Проверяем наличие токена
const token = process.env.BOT_TOKEN;
if (!token) {
  console.error('Ошибка: BOT_TOKEN не найден в переменных окружения');
  process.exit(1);
}

// Создаем Express приложение
const app = express();
app.use(express.json()); // Для обработки JSON в вебхуках
// Создаем экземпляр бота
// const bot = new TelegramBot(token, { polling: true });
const bot = new TelegramBot(token);

let botId: number;
bot
  .getMe()
  .then((me) => {
    botId = me.id;
    console.log(`ID бота: ${botId}`);
  })
  .catch((error) => {
    console.error('Ошибка получения ID бота:', error);
    process.exit(1);
  });

console.log('🤖 Telegram бот Арти Клиник запущен...');

// Обработчики команд
bot.onText(/\/start/, handleStart(bot));
bot.onText(/\/services/, handleServices(bot));
bot.onText(/\/doctors/, handleDoctors(bot));
bot.onText(/\/contact/, handleContact(bot));
bot.onText(/\/appointment/, handleAppointment(bot));

// Обработчик callback запросов (для inline кнопок)
bot.on('callback_query', async (callbackQuery) => {
  const data = callbackQuery.data;
  const chatId = callbackQuery.message?.chat.id;

  if (!chatId || !data) return;

  try {
    switch (data) {
      case 'start':
        await handleStart(bot)({ chat: { id: chatId } } as any);
        break;
      case 'services':
        await handleServices(bot)({ chat: { id: chatId } } as any);
        break;
      case 'doctors':
        await handleDoctors(bot)({ chat: { id: chatId } } as any);
        break;
      case 'contact':
        await handleContact(bot)({ chat: { id: chatId } } as any);
        break;
      case 'appointment':
        await handleAppointment(bot)({ chat: { id: chatId } } as any);
        break;
      case 'call_registry':
        await bot.sendMessage(
          chatId,
          '📞 Позвоните на ресепшн: +7 (499) 148-17-24\n\n⏰ Время работы:\n• Понедельник - Пятница: 09:00 - 20:00\n• Суббота: 10:00 - 18:00\n• Воскресенье: 10:00 - 18:00'
        );
        break;
      case 'go_to_website':
        await bot.sendMessage(
          chatId,
          '🌐 Наш сайт: https://articlinic.ru\n\n📧 Email: articlinicmoscow@gmail.com\n\n📍 Адрес: г. Москва, ул. 1812 года, д. 3 (вход со двора)'
        );
        break;
      default:
        await bot.sendMessage(chatId, 'Неизвестная команда');
    }
  } catch (error) {
    console.error('Ошибка при обработке callback:', error);
    await bot.sendMessage(chatId, 'Произошла ошибка. Попробуйте позже.');
  }
});

// Обработчик ошибок
bot.on('error', (error) => {
  console.error('Ошибка бота:', error);
});

// Graceful shutdown
const shutdown = () => {
  console.log('🛑 Остановка бота...');
  if (process.env.NODE_ENV === 'production') {
    // Для production закрываем вебхук
    bot.deleteWebHook().then(() => process.exit(0));
  } else {
    // Для development останавливаем polling
    bot.stopPolling();
    process.exit(0);
  }
};

process.on('SIGINT', shutdown);
process.on('SIGTERM', shutdown);

const ADMIN_ID = process.env.ADMIN_ID
  ? parseInt(process.env.ADMIN_ID, 10)
  : null;

if (!ADMIN_ID) {
  console.error(
    '⚠️ ADMIN_ID не указан в .env файле! Пересылка сообщений администратору отключена.'
  );
}

// Хранилище для связи сообщений
const messageStore = new Map<
  number,
  {
    userChatId: number;
    timestamp: number;
  }
>();

// Интервал очистки
setInterval(() => {
  const now = Date.now();
  const oneDay = 24 * 60 * 60 * 1000;
  let count = 0;

  for (const [messageId, { timestamp }] of messageStore.entries()) {
    if (now - timestamp > oneDay) {
      messageStore.delete(messageId);
      count++;
    }
  }

  if (count > 0) {
    console.log(`Очищено ${count} устаревших записей`);
  }
}, 60 * 60 * 1000);

bot.on('message', async (msg) => {
  // Обработка ответов администратора
  if (msg.chat.id === ADMIN_ID && msg.reply_to_message) {
    const userChatId = messageStore.get(msg.reply_to_message.message_id);

    // Защита от подмены
    if (msg.reply_to_message.from?.id !== botId) {
      console.warn('Попытка подделки сообщения!', {
        expectedBotId: botId,
        actualId: msg.reply_to_message.from?.id,
        message: msg,
      });
      return;
    }

    const storeEntry = messageStore.get(msg.reply_to_message.message_id);

    if (storeEntry && msg.text) {
      try {
        await bot.sendMessage(
          storeEntry.userChatId,
          `👨‍⚕️ Администратор: ${escape(msg.text)}`
        );

        // Очистка после отправки
        messageStore.delete(msg.reply_to_message.message_id);
      } catch (error) {
        console.error('Ошибка при отправке ответа:', error);
      }
    }
    return;
  }

  // Если ADMIN_ID не задан - ничего не делаем
  if (!ADMIN_ID) return;
  // игнорируем команды
  if (msg.text?.startsWith('/')) return;
  // Игнорируем сообщения от самого администратора
  if (msg.from?.id === ADMIN_ID) return;
  // Отправляем анимацию "печатает"
  await bot.sendChatAction(msg.chat.id, 'typing');

  // Определяем тип сообщения для кастомизации ответа
  let confirmationText =
    '⌛ Ваше сообщение получено! Мы обрабатываем ваш запрос и скоро ответим.';

  // Отправляем подтверждение получения сообщения
  let confirmationMessage = null;
  try {
    confirmationMessage = await bot.sendMessage(msg.chat.id, confirmationText);
  } catch (error) {
    console.error('Ошибка при отправке подтверждения:', error);
    return; // Не продолжаем, если не удалось отправить подтверждение
  }

  try {
    // Отправляем сообщение администратору
    const adminMessage = await bot.sendMessage(
      ADMIN_ID,
      `Сообщение от @${msg.from?.username || 'anonymous'} (${
        msg.from?.id
      }):\n${escape(msg.text ? escape(msg.text) : '🚫 Нет текста в сообщении')}`
    );

    // Сохраняем связь между сообщением администратора и пользователем

    // При сохранении сообщения:
    messageStore.set(adminMessage.message_id, {
      userChatId: msg.chat.id,
      timestamp: Date.now(),
    });

    setTimeout(async () => {
      try {
        await bot.deleteMessage(msg.chat.id, confirmationMessage.message_id);
      } catch (deleteError) {
        console.error(
          'Не удалось удалить сообщение-подтверждение:',
          deleteError
        );
      }
    }, 5000);
  } catch (error) {
    console.error('Ошибка пересылки:', error);

    try {
      await bot.editMessageText(
        '❌ Не удалось отправить ваше сообщение администратору. Пожалуйста, попробуйте позже или свяжитесь с нами по телефону: +7 (499) 148-17-24',
        {
          chat_id: msg.chat.id,
          message_id: confirmationMessage.message_id,
        }
      );
    } catch (editError) {
      console.error('Ошибка при обновлении подтверждения:', editError);
    }
  }
});

const PORT = process.env.PORT || 3000;

if (process.env.NODE_ENV === 'production') {
  // Режим production: используем вебхуки
  const webhookUrl = `https://${process.env.CONTAINER_URL}/webhook`;

  // Устанавливаем вебхук
  bot
    .setWebHook(webhookUrl)
    .then(() => console.log(`Webhook установлен на ${webhookUrl}`))
    .catch((error) => console.error('Ошибка установки вебхука:', error));

  // Обработчик для вебхука
  app.post('/webhook', (req, res) => {
    bot.processUpdate(req.body);
    res.sendStatus(200);
  });

  // Запускаем сервер
  app.listen(PORT, () => {
    console.log(`Сервер запущен на порту ${PORT}`);
  });
} else {
  // Режим development: используем polling
  bot.startPolling();
  console.log('Режим разработки: запущен polling...');
}
