import TelegramBot from 'node-telegram-bot-api';

export const handleAppointment =
  (bot: TelegramBot) => async (msg: TelegramBot.Message) => {
    const chatId = msg.chat.id;

    const appointmentMessage = `
    📅 <b>Запись на прием</b>

    Для записи на прием выберите удобный для вас способ:

    <b>📞 По телефону:</b>
    • Ресепшн: +7 (499) 148-17-24
    • Время работы: Пн-Пт 09:00-20:00, Сб 10:00-18:00

    <b>📱 Через бота:</b>
    • Отправьте сообщение с вашими данными:
      - ФИО
      - Дата рождения
      - Номер телефона
      - Желаемая дата и время

    <b>📋 Что взять с собой:</b>
    • Паспорт (не обязательно)
    • Результаты предыдущих анализов, снимки мрт (если есть)

    <b>💰 Стоимость приема:</b>
    • Консультация гл.врача: 3500 ₽ (до 30 минут)
    • Консультация гл.врача: 5500 ₽ (более 30 минут)

    <b>⏰ Время приема:</b>
    • Понедельник - Пятница: 09:00 - 20:00
    • Суббота: 10:00 - 18:00
    • Воскресенье: 10:00 - 18:00

    Для записи через бота отправьте сообщение в формате:
    "Запись: Иванов Иван Иванович, 01.01.1990, +7(999)123-45-67, 15.08.2024 14:00, консультация гл.врача"
      `;

    const keyboard = {
      inline_keyboard: [
        [
          {
            text: '📞 Позвонить на ресепшн',
            callback_data: 'call_registry',
          },
        ],
        [{ text: '🌐 Перейти на сайт', callback_data: 'go_to_website' }],
        [{ text: '🏥 Наши услуги', callback_data: 'services' }],
        [{ text: '👨‍⚕️ Наши врачи', callback_data: 'doctors' }],
        [{ text: '🔙 Главное меню', callback_data: 'start' }],
      ],
    };

    try {
      await bot.sendMessage(chatId, appointmentMessage, {
        reply_markup: keyboard,
        parse_mode: 'HTML',
      });
    } catch (error) {
      console.error('Ошибка при отправке информации о записи:', error);
    }
  };
