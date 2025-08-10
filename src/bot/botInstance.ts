import TelegramBot from 'node-telegram-bot-api';
import { BOT_TOKEN } from '../utils/env';

let bot: TelegramBot | null = null;

export function getBot() {
  if (!bot) {
    // Берём токен в локальную переменную и жёстко валидируем
    const token = BOT_TOKEN ?? process.env.BOT_TOKEN ?? '';
    if (!token) {
      throw new Error('BOT_TOKEN is missing');
    }
    bot = new TelegramBot(token, { filepath: false });
  }
  return bot!;
}
