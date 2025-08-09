import TelegramBot from 'node-telegram-bot-api';
import { escape } from 'html-escaper';
import { ADMIN_ID } from '../utils/env';
import { messageStore } from '../store/messageStore';

export function setupAdminRelay(
  bot: TelegramBot,
  getBotId: () => number | null
) {
  bot.on('message', async (msg) => {
    // 1) Ответы администратора (reply на сообщение, отправленное ботом)
    if (ADMIN_ID && msg.chat.id === ADMIN_ID && msg.reply_to_message) {
      const expectedBotId = getBotId();
      if (expectedBotId && msg.reply_to_message.from?.id !== expectedBotId) {
        console.warn('Попытка подделки сообщения!', {
          expectedBotId,
          actualId: msg.reply_to_message.from?.id,
          message: msg,
        });
        return;
      }

      const entry = messageStore.get(msg.reply_to_message.message_id);
      if (entry && msg.text) {
        try {
          await bot.sendMessage(
            entry.userChatId,
            `👨‍⚕️ Администратор: ${escape(msg.text)}`
          );
          messageStore.delete(msg.reply_to_message.message_id);
        } catch (e) {
          console.error('Ошибка при отправке ответа пользователю:', e);
        }
      }
      return;
    }

    // 2) Если ADMIN_ID нет — ничего не делаем
    if (!ADMIN_ID) return;
    // Игнорируем команды и сообщения от самого администратора
    if (msg.text?.startsWith('/')) return;
    if (msg.from?.id === ADMIN_ID) return;

    try {
      await bot.sendChatAction(msg.chat.id, 'typing');
    } catch {}

    const confirmationText =
      '⌛ Ваше сообщение получено! Мы обрабатываем ваш запрос и скоро ответим.';
    let confirmationMessage: TelegramBot.Message | null = null;

    try {
      confirmationMessage = await bot.sendMessage(
        msg.chat.id,
        confirmationText
      );
    } catch (e) {
      console.error('Ошибка подтверждения пользователю:', e);
      return;
    }

    try {
      const username = msg.from?.username
        ? `@${msg.from.username}`
        : 'anonymous';
      const text = msg.text ? escape(msg.text) : '🚫 Нет текста в сообщении';

      const adminMessage = await bot.sendMessage(
        ADMIN_ID,
        `Сообщение от ${username} (${msg.from?.id}):\n${text}`
      );

      messageStore.set(adminMessage.message_id, {
        userChatId: msg.chat.id,
        timestamp: Date.now(),
      });

      // В serverless setTimeout не гарантирован — это best-effort.
      if (confirmationMessage) {
        setTimeout(async () => {
          try {
            await bot.deleteMessage(
              msg.chat.id,
              confirmationMessage!.message_id
            );
          } catch (err) {
            console.error('Не удалось удалить подтверждение:', err);
          }
        }, 5000);
      }
    } catch (e) {
      console.error('Ошибка пересылки админу:', e);
      if (confirmationMessage) {
        try {
          await bot.editMessageText(
            '❌ Не удалось отправить ваше сообщение администратору. ' +
              'Попробуйте позже или позвоните: +7 (499) 148-17-24',
            { chat_id: msg.chat.id, message_id: confirmationMessage.message_id }
          );
        } catch (editErr) {
          console.error('Ошибка обновления подтверждения:', editErr);
        }
      }
    }
  });
}
