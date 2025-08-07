# 🚀 Деплой Telegram бота

## 📋 Подготовка к деплою

### 1. Подготовка кода

```bash
# Убедитесь, что все изменения закоммичены
git add .
git commit -m "Подготовка к деплою"

# Соберите проект
npm run build
```

### 2. Переменные окружения

Создайте файл `.env` на сервере со следующими переменными:

```env
# Telegram Bot Token (обязательно)
BOT_TOKEN=your_actual_bot_token_here

# Режим работы (production для продакшена)
NODE_ENV=production

# Порт (опционально)
PORT=3000
```

## 🌐 Варианты деплоя

### 1. Heroku (Рекомендуется для начинающих)

#### Подготовка
1. Создайте аккаунт на [Heroku](https://heroku.com)
2. Установите [Heroku CLI](https://devcenter.heroku.com/articles/heroku-cli)

#### Деплой
```bash
# Логин в Heroku
heroku login

# Создайте приложение
heroku create your-bot-name

# Добавьте переменные окружения
heroku config:set BOT_TOKEN=your_bot_token_here
heroku config:set NODE_ENV=production

# Деплой
git push heroku main

# Запустите приложение
heroku ps:scale web=1
```

#### Файлы для Heroku
Создайте `Procfile` в корне проекта:
```
web: npm start
```

### 2. Railway

#### Подготовка
1. Создайте аккаунт на [Railway](https://railway.app)
2. Подключите GitHub репозиторий

#### Деплой
1. Нажмите "New Project" → "Deploy from GitHub repo"
2. Выберите ваш репозиторий
3. Добавьте переменные окружения в настройках проекта:
   - `BOT_TOKEN`: ваш токен бота
   - `NODE_ENV`: production

### 3. VPS/Сервер (Ubuntu/Debian)

#### Подготовка сервера
```bash
# Обновите систему
sudo apt update && sudo apt upgrade -y

# Установите Node.js
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt-get install -y nodejs

# Установите PM2 для управления процессами
sudo npm install -g pm2

# Установите Git
sudo apt install git -y
```

#### Деплой на сервер
```bash
# Клонируйте репозиторий
git clone https://github.com/your-username/telegram-bot.git
cd telegram-bot

# Установите зависимости
npm install

# Соберите проект
npm run build

# Создайте .env файл
cp env.example .env
nano .env  # Отредактируйте токен

# Запустите с PM2
pm2 start dist/index.js --name "telegram-bot"

# Настройте автозапуск
pm2 startup
pm2 save
```

### 4. Docker

#### Создание Dockerfile
Создайте `Dockerfile` в корне проекта:

```dockerfile
FROM node:18-alpine

WORKDIR /app

COPY package*.json ./
RUN npm ci --only=production

COPY . .
RUN npm run build

EXPOSE 3000

CMD ["npm", "start"]
```

#### Создание .dockerignore
```
node_modules
npm-debug.log
.env
.git
.gitignore
README.md
```

#### Деплой с Docker
```bash
# Соберите образ
docker build -t telegram-bot .

# Запустите контейнер
docker run -d \
  --name telegram-bot \
  -e BOT_TOKEN=your_bot_token_here \
  -e NODE_ENV=production \
  telegram-bot
```

### 5. Vercel

#### Подготовка
1. Создайте аккаунт на [Vercel](https://vercel.com)
2. Установите Vercel CLI: `npm i -g vercel`

#### Деплой
```bash
# Логин в Vercel
vercel login

# Деплой
vercel

# Добавьте переменные окружения
vercel env add BOT_TOKEN
vercel env add NODE_ENV
```

## 🔧 Настройка для продакшена

### 1. Логирование

Добавьте логирование в `src/index.ts`:

```typescript
import fs from 'fs';
import path from 'path';

// Создайте папку для логов
const logDir = path.join(__dirname, '../logs');
if (!fs.existsSync(logDir)) {
  fs.mkdirSync(logDir);
}

// Функция логирования
const log = (message: string) => {
  const timestamp = new Date().toISOString();
  const logMessage = `[${timestamp}] ${message}\n`;
  
  console.log(logMessage);
  fs.appendFileSync(path.join(logDir, 'bot.log'), logMessage);
};
```

### 2. Мониторинг

Используйте PM2 для мониторинга:

```bash
# Просмотр логов
pm2 logs telegram-bot

# Мониторинг процессов
pm2 monit

# Перезапуск приложения
pm2 restart telegram-bot
```

### 3. SSL/HTTPS (для веб-хуков)

Если используете веб-хуки вместо polling:

```typescript
// В src/index.ts
const bot = new TelegramBot(token, { 
  webHook: {
    port: process.env.PORT || 3000,
    host: '0.0.0.0'
  }
});

// Установите веб-хук
const url = 'https://your-domain.com';
bot.setWebHook(`${url}/bot${token}`);
```

## 🚨 Безопасность

### 1. Переменные окружения
- Никогда не коммитьте `.env` файл
- Используйте секреты в CI/CD
- Регулярно обновляйте токены

### 2. Ограничения доступа
```bash
# Настройте firewall
sudo ufw allow 22
sudo ufw allow 80
sudo ufw allow 443
sudo ufw enable
```

### 3. Мониторинг
- Настройте алерты при падении бота
- Логируйте все ошибки
- Регулярно проверяйте логи

## 📊 Мониторинг и поддержка

### 1. Health Check
Добавьте endpoint для проверки здоровья:

```typescript
import express from 'express';

const app = express();
const port = process.env.PORT || 3000;

app.get('/health', (req, res) => {
  res.json({ 
    status: 'ok', 
    timestamp: new Date().toISOString(),
    uptime: process.uptime()
  });
});

app.listen(port, () => {
  console.log(`Health check server running on port ${port}`);
});
```

### 2. Автоматический перезапуск
Настройте PM2 для автоматического перезапуска:

```bash
# Создайте ecosystem.config.js
pm2 ecosystem
```

```javascript
// ecosystem.config.js
module.exports = {
  apps: [{
    name: 'telegram-bot',
    script: 'dist/index.js',
    instances: 1,
    autorestart: true,
    watch: false,
    max_memory_restart: '1G',
    env: {
      NODE_ENV: 'production'
    }
  }]
};
```

## 🔄 CI/CD Pipeline

### GitHub Actions
Создайте `.github/workflows/deploy.yml`:

```yaml
name: Deploy Bot

on:
  push:
    branches: [ main ]

jobs:
  deploy:
    runs-on: ubuntu-latest
    
    steps:
    - uses: actions/checkout@v2
    
    - name: Setup Node.js
      uses: actions/setup-node@v2
      with:
        node-version: '18'
        
    - name: Install dependencies
      run: npm ci
      
    - name: Build
      run: npm run build
      
    - name: Deploy to Heroku
      uses: akhileshns/heroku-deploy@v3.12.12
      with:
        heroku_api_key: ${{ secrets.HEROKU_API_KEY }}
        heroku_app_name: ${{ secrets.HEROKU_APP_NAME }}
        heroku_email: ${{ secrets.HEROKU_EMAIL }}
```

## 📞 Поддержка

### Полезные команды
```bash
# Проверка статуса бота
pm2 status

# Просмотр логов
pm2 logs telegram-bot --lines 100

# Перезапуск бота
pm2 restart telegram-bot

# Обновление кода
git pull
npm install
npm run build
pm2 restart telegram-bot
```

### Контакты для поддержки
- Документация: README.md
- Issues: GitHub Issues
- Логи: `logs/bot.log` 