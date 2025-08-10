import TelegramBot from 'node-telegram-bot-api';
import { handleStart } from '../handlers/startHandler';
import { handleServices } from '../handlers/servicesHandler';
import { handleDoctors } from '../handlers/doctorsHandler';
import { handleContact } from '../handlers/contactHandler';
import { handleAppointment } from '../handlers/appointmentHandler';
import { setupAdminRelay } from './adminRelay';

let initialized = false;
let botId: number | null = null;

export function getBotId() {
  return botId;
}

export async function setupHandlers(bot: TelegramBot) {
  if (initialized) return;

  bot
    .getMe()
    .then((me) => {
      botId = me.id;
      console.log(`ID бота: ${botId}`);
    })
    .catch((e) => {
      console.error('Ошибка получения ID бота (не критично):', e);
    });

  // Команды
  bot.onText(/\/start/, handleStart(bot));
  bot.onText(/\/services/, handleServices(bot));
  bot.onText(/\/doctors/, handleDoctors(bot));
  bot.onText(/\/contact/, handleContact(bot));
  bot.onText(/\/appointment/, handleAppointment(bot));

  // Кнопки
  bot.on('callback_query', async (callbackQuery: TelegramBot.CallbackQuery) => {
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
            '📞 Ресепшн: +7 (499) 148-17-24\n\n⏰ Пн–Пт: 09:00–20:00\nСб–Вс: 10:00–18:00'
          );
          break;
        case 'go_to_website':
          await bot.sendMessage(
            chatId,
            '🌐 https://articlinic.ru\n📧 articlinicmoscow@gmail.com\n📍 Москва, ул. 1812 года, д. 3 (вход со двора)'
          );
          break;
        default:
          await bot.sendMessage(chatId, 'Неизвестная команда');
      }
    } catch (err) {
      console.error('Ошибка callback:', err);
      try {
        await bot.sendMessage(chatId, 'Произошла ошибка. Попробуйте позже.');
      } catch {}
    }
  });

  // Релэй админ ↔ пользователи
  setupAdminRelay(bot, () => botId);

  // Ошибки SDK
  bot.on('error', (error) => {
    console.error('Ошибка бота:', error);
  });

  initialized = true;
  console.log('✅ Хэндлеры зарегистрированы (serverless).');
}
