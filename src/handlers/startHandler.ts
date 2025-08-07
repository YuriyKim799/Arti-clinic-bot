import TelegramBot from 'node-telegram-bot-api';

export const handleStart = (bot: TelegramBot) => async (msg: TelegramBot.Message) => {
  const chatId = msg.chat.id;
  const userName = msg.from?.first_name || 'пользователь';

  const welcomeMessage = `
🏥 Добро пожаловать в медицинский центр Арти Клиник!

Здравствуйте, ${userName}! 

Я - ваш персональный помощник для записи на прием и получения информации о наших услугах.

Что вас интересует?
  `;

  const keyboard = {
    inline_keyboard: [
      [
        { text: '🏥 Наши услуги', callback_data: 'services' },
        { text: '👨‍⚕️ Наши врачи', callback_data: 'doctors' }
      ],
      [
        { text: '📞 Контакты', callback_data: 'contact' },
        { text: '📅 Записаться на прием', callback_data: 'appointment' }
      ]
    ]
  };

  try {
    await bot.sendMessage(chatId, welcomeMessage, {
      reply_markup: keyboard,
      parse_mode: 'HTML'
    });
  } catch (error) {
    console.error('Ошибка при отправке приветственного сообщения:', error);
  }
}; 