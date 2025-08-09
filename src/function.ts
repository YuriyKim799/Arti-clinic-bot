import { getBot } from './bot/botInstance';
import { setupHandlers } from './bot/setupHandlers';
import { messageStore } from './store/messageStore';
import { parseUpdate } from './utils/parseUpdate';

let ready = false;

async function ensureReady() {
  if (ready) return;
  const bot = getBot();
  await setupHandlers(bot);
  ready = true;
}

// Entry point для Yandex Cloud Functions
export const handler = async (event: any) => {
  await ensureReady();

  // Лёгкая очистка хранилища (вместо setInterval в serverless)
  messageStore.cleanup();

  const update = parseUpdate(event);
  if (!update) return { statusCode: 400, body: 'Bad Request' };

  try {
    // Передаём апдейт напрямую в SDK
    await getBot().processUpdate(update);
    return { statusCode: 200, body: 'OK' };
  } catch (e) {
    console.error('processUpdate error:', e);
    return { statusCode: 500, body: 'Internal Error' };
  }
};
