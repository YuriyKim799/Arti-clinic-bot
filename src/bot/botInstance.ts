import TelegramBot from 'node-telegram-bot-api';
import { BOT_TOKEN } from '../utils/env';

let bot: TelegramBot | null = null;

// Получаем singleton бота (без polling/webhook сервера)
export function getBot() {
  if (!bot) {
    bot = new TelegramBot(BOT_TOKEN, { filepath: false });
  }
  return bot;
}
