import { getBot } from './bot/botInstance';
import { setupHandlers } from './bot/setupHandlers';
import { messageStore } from './store/messageStore';
import { parseUpdate } from './utils/parseUpdate';
import { BOT_TOKEN } from './utils/env';

let ready = false;
let initInProgress = false;

async function ensureReady(): Promise<boolean> {
  if (ready) return true;
  if (initInProgress) {
    // дождёмся первой инициализации (короткий цикл ожидания)
    while (initInProgress && !ready) {
      await new Promise((r) => setTimeout(r, 25));
    }
    return ready;
  }

  if (!BOT_TOKEN) {
    console.error('BOT_TOKEN is missing — bot will not start.');
    return false;
  }

  initInProgress = true;
  try {
    const bot = getBot(); // бросит ошибку, если токена нет
    await setupHandlers(bot); // регистрируем все onText/handlers один раз
    ready = true;
    console.log('✅ Bot handlers initialized');
  } catch (err) {
    console.error('Init failed:', err);
    ready = false;
  } finally {
    initInProgress = false;
  }
  return ready;
}

// Entry point для Yandex Cloud Functions
export const handler = async (event: any) => {
  const ok = await ensureReady();
  if (!ok) {
    // не падаем — просто отвечаем 500, чтобы не было "Initialization exited with code: 1"
    return { statusCode: 500, body: 'BOT_TOKEN is missing' };
  }

  // Лёгкая уборка хранилища на каждом вызове
  messageStore.cleanup();

  const update = parseUpdate(event);
  if (!update) {
    return { statusCode: 400, body: 'Bad Request' };
  }

  try {
    await getBot().processUpdate(update);
    return { statusCode: 200, body: 'OK' };
  } catch (e) {
    console.error('processUpdate error:', e);
    return { statusCode: 500, body: 'Internal Error' };
  }
};
