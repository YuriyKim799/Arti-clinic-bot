import TelegramBot from 'node-telegram-bot-api';

export const handleContact =
  (bot: TelegramBot) => async (msg: TelegramBot.Message) => {
    const chatId = msg.chat.id;

    const contactMessage = `
📞 <b>Контактная информация</b>

<b>🏥 Медицинский центр "Арти Клиник"</b>

<b>📍 Адрес:</b>
г. Москва, ул. 1812 года, д. 3 (вход со двора)
(м. Парк Победы, 4 выход, 5 минут пешком)

<b>📞 Телефоны:</b>
• Ресепшн: +7 (499) 148-17-24
• Ресепшн моб.: +7 (999) 831-06-36

<b>📧 Email:</b>
• articlinicmoscow@gmail.com

<b>🕒 Режим работы:</b>
• Понедельник - Пятница: 09:00 - 20:00
• Суббота: 10:00 - 18:00
• Воскресенье: 10:00 - 18:00

<b>🚗 Как добраться:</b>
• На метро: станция "Парк Победы" (4 выход)

<b>💳 Способы оплаты:</b>
• Наличные
• Банковские карты

Для записи на прием используйте кнопку "Записаться на прием" или позвоните на ресепшн.
  `;

    const keyboard = {
      inline_keyboard: [
        [{ text: '📅 Записаться на прием', callback_data: 'appointment' }],
        [{ text: '🏥 Наши услуги', callback_data: 'services' }],
        [{ text: '👨‍⚕️ Наши врачи', callback_data: 'doctors' }],
        [{ text: '🔙 Главное меню', callback_data: 'start' }],
      ],
    };

    try {
      await bot.sendMessage(chatId, contactMessage, {
        reply_markup: keyboard,
        parse_mode: 'HTML',
      });
    } catch (error) {
      console.error('Ошибка при отправке контактной информации:', error);
    }
  };
