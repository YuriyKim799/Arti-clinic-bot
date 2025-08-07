# 🤖 Telegram Бот для Медицинского Центра

Telegram бот для автоматизации записи на прием и предоставления информации о медицинском центре.

## 🚀 Возможности

- 📅 Запись на прием к врачу
- 🏥 Информация об услугах медицинского центра
- 👨‍⚕️ Список врачей и их специализации
- 📞 Контактная информация
- 💬 Интерактивное меню с кнопками
- 🔄 Обработка callback запросов

## 📋 Требования

- Node.js 16+ 
- npm или yarn
- Telegram Bot Token (получить у @BotFather)

## 🛠 Установка

1. **Клонируйте репозиторий или перейдите в папку бота:**
   ```bash
   cd medical-center/telegram-bot
   ```

2. **Установите зависимости:**
   ```bash
   npm install
   ```

3. **Создайте файл с переменными окружения:**
   ```bash
   cp env.example .env
   ```

4. **Отредактируйте файл .env:**
   ```env
   BOT_TOKEN=your_bot_token_here
   PORT=3000
   NODE_ENV=development
   ```

## 🔑 Получение Telegram Bot Token

1. Откройте Telegram и найдите @BotFather
2. Отправьте команду `/newbot`
3. Следуйте инструкциям для создания бота
4. Скопируйте полученный токен в файл `.env`

## 🏃‍♂️ Запуск

### Режим разработки:
```bash
npm run dev
```

### Продакшн режим:
```bash
npm run build
npm start
```

### Режим наблюдения (автоперезапуск):
```bash
npm run watch
```

## 📁 Структура проекта

```
telegram-bot/
├── src/
│   ├── handlers/
│   │   ├── startHandler.ts      # Обработчик команды /start
│   │   ├── servicesHandler.ts   # Обработчик услуг
│   │   ├── doctorsHandler.ts    # Обработчик врачей
│   │   ├── contactHandler.ts    # Обработчик контактов
│   │   └── appointmentHandler.ts # Обработчик записи
│   └── index.ts                 # Главный файл бота
├── dist/                        # Скомпилированные файлы
├── package.json
├── tsconfig.json
├── env.example
├── DEPLOYMENT.md               # Подробная инструкция по деплою
├── deploy.sh                   # Скрипт для автоматического деплоя
├── deploy.bat                  # Скрипт для Windows
├── Dockerfile                  # Конфигурация Docker
├── ecosystem.config.js         # Конфигурация PM2
└── README.md
```

## 🎯 Команды бота

- `/start` - Главное меню
- `/services` - Информация об услугах
- `/doctors` - Список врачей
- `/contact` - Контактная информация
- `/appointment` - Запись на прием

## 🚀 Деплой

### Быстрый деплой

#### Linux/Mac:
```bash
# Деплой на VPS (по умолчанию)
./deploy.sh

# Деплой на Heroku
./deploy.sh heroku

# Деплой с Docker
./deploy.sh docker
```

#### Windows:
```bash
# Деплой на VPS (по умолчанию)
deploy.bat

# Деплой на Heroku
deploy.bat heroku

# Деплой с Docker
deploy.bat docker
```

### Подробные инструкции по деплою

📖 **Полная документация по деплою:** [DEPLOYMENT.md](./DEPLOYMENT.md)

#### 🌐 Популярные платформы:

1. **Heroku** (Рекомендуется для начинающих)
   - Бесплатный тариф
   - Простая настройка
   - Автоматический деплой из GitHub

2. **Railway**
   - Современная платформа
   - Простая интеграция с GitHub
   - Автоматическое масштабирование

3. **VPS/Сервер**
   - Полный контроль
   - Низкая стоимость
   - Требует настройки

4. **Docker**
   - Контейнеризация
   - Легкий перенос между платформами
   - Изоляция окружения

### 🔧 Настройка для продакшена

#### Переменные окружения для продакшена:
```env
BOT_TOKEN=your_actual_bot_token_here
NODE_ENV=production
PORT=3000
```

#### Мониторинг с PM2:
```bash
# Установка PM2
npm install -g pm2

# Запуск бота
pm2 start ecosystem.config.js --env production

# Мониторинг
pm2 status
pm2 logs telegram-bot

# Автозапуск
pm2 startup
pm2 save
```

## 🔧 Настройка

### Добавление новых команд

1. Создайте новый обработчик в папке `src/handlers/`
2. Импортируйте его в `src/index.ts`
3. Добавьте обработчик команды

Пример:
```typescript
// src/handlers/newHandler.ts
import TelegramBot from 'node-telegram-bot-api';

export const handleNew = (bot: TelegramBot) => async (msg: TelegramBot.Message) => {
  const chatId = msg.chat.id;
  await bot.sendMessage(chatId, 'Новое сообщение');
};

// src/index.ts
import { handleNew } from './handlers/newHandler';
bot.onText(/\/new/, handleNew(bot));
```

### Изменение сообщений

Все сообщения находятся в соответствующих обработчиках в папке `src/handlers/`. Вы можете изменить текст, добавить новые кнопки или изменить форматирование.

## 🐛 Отладка

Для отладки используйте:
```bash
npm run dev
```

Логи будут выводиться в консоль. Для продакшена рекомендуется настроить логирование в файл.

## 🔒 Безопасность

- Никогда не публикуйте токен бота в открытом доступе
- Используйте переменные окружения для конфиденциальных данных
- Регулярно обновляйте зависимости
- Настройте логирование для мониторинга

## 🤝 Вклад в проект

1. Форкните репозиторий
2. Создайте ветку для новой функции
3. Внесите изменения
4. Создайте Pull Request

## 📄 Лицензия

MIT License

## 📞 Поддержка

Если у вас есть вопросы или проблемы:
- 📖 Документация: [DEPLOYMENT.md](./DEPLOYMENT.md)
- 🐛 Issues: GitHub Issues
- 📝 Логи: `logs/bot.log`

---

**Удачного использования! 🎉** 