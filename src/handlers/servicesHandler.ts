import TelegramBot from 'node-telegram-bot-api';

export const handleServices =
  (bot: TelegramBot) => async (msg: TelegramBot.Message) => {
    const chatId = msg.chat.id;

    const servicesMessage = `
🏥 <b>Наши услуги</b>

Мы предоставляем широкий спектр медицинских услуг:

<b>Неврология</b>
• Консультации невролога
• Диагностика заболеваний
• Лечение
• Профилактические осмотры

<b>Мануальная терапия</b>
• Консультации мануального терапевта
• Лечение мягкими мануальными техниками

<b>Рефлексотерапия</b>
• Консультации рефлексотерапевта
• Лечение иглоукалыванием

Для записи на прием используйте кнопку "Записаться на прием" или позвоните нам.
  `;

    const keyboard = {
      inline_keyboard: [
        [{ text: '📅 Записаться на прием', callback_data: 'appointment' }],
        [{ text: '👨‍⚕️ Наши врачи', callback_data: 'doctors' }],
        [{ text: '📞 Контакты', callback_data: 'contact' }],
        [{ text: '🔙 Главное меню', callback_data: 'start' }],
      ],
    };

    try {
      await bot.sendMessage(chatId, servicesMessage, {
        reply_markup: keyboard,
        parse_mode: 'HTML',
      });
    } catch (error) {
      console.error('Ошибка при отправке информации об услугах:', error);
    }
  };
