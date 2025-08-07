# 🔄 Callback Data - Документация

## 📋 Обзор

Callback data - это данные, которые отправляются при нажатии на inline кнопки в Telegram боте. Каждая кнопка имеет свой уникальный `callback_data`, который обрабатывается в `src/index.ts`.

## 🎯 Поддерживаемые Callback Data

### Основные команды

| Callback Data | Описание | Обработчик |
|---------------|----------|------------|
| `start` | Главное меню | `handleStart` |
| `services` | Услуги медицинского центра | `handleServices` |
| `doctors` | Список врачей | `handleDoctors` |
| `contact` | Контактная информация | `handleContact` |
| `appointment` | Запись на прием | `handleAppointment` |

### Дополнительные команды

| Callback Data | Описание | Действие |
|---------------|----------|----------|
| `call_registry` | Позвонить в регистратуру | Отправляет номер телефона и время работы |
| `go_to_website` | Перейти на сайт | Отправляет ссылку на сайт и контакты |

## 🔧 Добавление новых Callback Data

### 1. Добавьте кнопку в обработчик

```typescript
// src/handlers/exampleHandler.ts
const keyboard = {
  inline_keyboard: [
    [
      { text: 'Новая кнопка', callback_data: 'new_action' }
    ]
  ]
};
```

### 2. Добавьте обработку в src/index.ts

```typescript
// src/index.ts
bot.on('callback_query', async (callbackQuery) => {
  const data = callbackQuery.data;
  const chatId = callbackQuery.message?.chat.id;

  if (!chatId || !data) return;

  try {
    switch (data) {
      // ... существующие case
      case 'new_action':
        await bot.sendMessage(chatId, 'Новое действие выполнено!');
        break;
      default:
        await bot.sendMessage(chatId, 'Неизвестная команда');
    }
  } catch (error) {
    console.error('Ошибка при обработке callback:', error);
    await bot.sendMessage(chatId, 'Произошла ошибка. Попробуйте позже.');
  }
});
```

## 🐛 Отладка Callback Data

### Проверка callback_data

1. **Включите логирование:**
```typescript
// src/index.ts
bot.on('callback_query', async (callbackQuery) => {
  const data = callbackQuery.data;
  const chatId = callbackQuery.message?.chat.id;

  console.log('Получен callback_data:', data); // Добавьте эту строку

  if (!chatId || !data) return;
  // ...
});
```

2. **Проверьте логи в консоли** при нажатии на кнопки

### Частые проблемы

#### Проблема: "Неизвестная команда"
**Причина:** Callback data не обрабатывается в switch statement
**Решение:** Добавьте соответствующий case в обработчик

#### Проблема: Кнопка не работает
**Причина:** Неправильный callback_data или ошибка в обработчике
**Решение:** 
1. Проверьте правильность callback_data
2. Проверьте логи на ошибки
3. Убедитесь, что обработчик существует

## 📝 Примеры использования

### Простая кнопка
```typescript
const keyboard = {
  inline_keyboard: [
    [{ text: 'Информация', callback_data: 'info' }]
  ]
};
```

### Кнопка с параметрами
```typescript
const keyboard = {
  inline_keyboard: [
    [{ text: 'Записаться к врачу', callback_data: 'appointment_doctor_1' }]
  ]
};
```

### Обработка с параметрами
```typescript
case 'appointment_doctor_1':
  await bot.sendMessage(chatId, 'Запись к врачу №1');
  break;
```

## 🔄 Обновление после изменений

После добавления новых callback_data:

1. **Пересоберите проект:**
```bash
npm run build
```

2. **Перезапустите бота:**
```bash
npm run dev
```

3. **Протестируйте кнопки** в Telegram

## 📞 Поддержка

Если у вас возникли проблемы с callback_data:

1. Проверьте логи в консоли
2. Убедитесь, что callback_data уникален
3. Проверьте синтаксис TypeScript
4. Обратитесь к документации: [HOW_TO_UPDATE_BOT.md](./HOW_TO_UPDATE_BOT.md) 