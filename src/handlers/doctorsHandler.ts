import TelegramBot from 'node-telegram-bot-api';

export const handleDoctors = (bot: TelegramBot) => async (msg: TelegramBot.Message) => {
  const chatId = msg.chat.id;

  const doctorsMessage = `
👨‍⚕️ <b>Наши специалисты</b>

В нашем медицинском центре работают высококвалифицированные врачи:

<b>🏥 Главный врач</b>
• <b>Доктор Тян Виктория Николаевна</b>
• Доктор медицинских наук
• Стаж работы: более 40 лет
• Специализация: Неврология, рефлексотерапия, мануальная терапия.

<b>🫀 Невролог</b>
• <b>Доктор Ким Алина Александровна</b>
• Врач невролог
• Стаж работы: более 10 лет
• Специализация: Неврология, рефлексотерапия, мануальная терапия.

Все наши специалисты регулярно проходят повышение квалификации и используют современные методы диагностики и лечения.
  `;

  const keyboard = {
    inline_keyboard: [
      [{ text: '📅 Записаться к врачу', callback_data: 'appointment' }],
      [{ text: '🏥 Наши услуги', callback_data: 'services' }],
      [{ text: '📞 Контакты', callback_data: 'contact' }],
      [{ text: '🔙 Главное меню', callback_data: 'start' }]
    ]
  };

  try {
    await bot.sendMessage(chatId, doctorsMessage, {
      reply_markup: keyboard,
      parse_mode: 'HTML'
    });
  } catch (error) {
    console.error('Ошибка при отправке информации о врачах:', error);
  }
}; 