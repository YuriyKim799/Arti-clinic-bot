#!/bin/bash

# Скрипт для деплоя Telegram бота
# Использование: ./deploy.sh [platform]
# Платформы: heroku, railway, vps, docker

set -e

echo "🚀 Начинаем деплой Telegram бота..."

# Проверяем наличие Node.js
if ! command -v node &> /dev/null; then
    echo "❌ Node.js не установлен. Установите Node.js 18+"
    exit 1
fi

# Проверяем наличие npm
if ! command -v npm &> /dev/null; then
    echo "❌ npm не установлен"
    exit 1
fi

# Проверяем наличие .env файла
if [ ! -f .env ]; then
    echo "⚠️  Файл .env не найден. Создаем из примера..."
    cp env.example .env
    echo "📝 Отредактируйте .env файл и добавьте ваш BOT_TOKEN"
    exit 1
fi

# Проверяем токен бота
if grep -q "your_bot_token_here" .env; then
    echo "❌ Замените your_bot_token_here на ваш реальный токен в .env файле"
    exit 1
fi

echo "✅ Проверки пройдены"

# Устанавливаем зависимости
echo "📦 Устанавливаем зависимости..."
npm install

# Собираем проект
echo "🔨 Собираем проект..."
npm run build

# Выбираем платформу для деплоя
PLATFORM=${1:-"vps"}

case $PLATFORM in
    "heroku")
        echo "🌐 Деплой на Heroku..."
        if ! command -v heroku &> /dev/null; then
            echo "❌ Heroku CLI не установлен. Установите: https://devcenter.heroku.com/articles/heroku-cli"
            exit 1
        fi
        
        # Проверяем логин в Heroku
        if ! heroku auth:whoami &> /dev/null; then
            echo "🔐 Войдите в Heroku..."
            heroku login
        fi
        
        # Создаем приложение если не существует
        if [ -z "$HEROKU_APP_NAME" ]; then
            echo "📝 Создаем новое приложение Heroku..."
            heroku create
        else
            echo "🔗 Подключаемся к существующему приложению: $HEROKU_APP_NAME"
            heroku git:remote -a $HEROKU_APP_NAME
        fi
        
        # Добавляем переменные окружения
        echo "⚙️  Настраиваем переменные окружения..."
        heroku config:set NODE_ENV=production
        
        # Деплой
        echo "🚀 Отправляем код на Heroku..."
        git add .
        git commit -m "Deploy to Heroku"
        git push heroku main
        
        # Запускаем приложение
        echo "▶️  Запускаем приложение..."
        heroku ps:scale web=1
        
        echo "✅ Деплой на Heroku завершен!"
        echo "🔗 URL: https://$(heroku info -s | grep web_url | cut -d= -f2)"
        ;;
        
    "railway")
        echo "🚂 Деплой на Railway..."
        echo "📝 Перейдите на https://railway.app и создайте новый проект"
        echo "🔗 Подключите ваш GitHub репозиторий"
        echo "⚙️  Добавьте переменные окружения:"
        echo "   - BOT_TOKEN: ваш токен бота"
        echo "   - NODE_ENV: production"
        ;;
        
    "vps")
        echo "🖥️  Деплой на VPS..."
        
        # Проверяем наличие PM2
        if ! command -v pm2 &> /dev/null; then
            echo "📦 Устанавливаем PM2..."
            npm install -g pm2
        fi
        
        # Создаем папку для логов
        mkdir -p logs
        
        # Останавливаем существующий процесс
        pm2 stop telegram-bot 2>/dev/null || true
        pm2 delete telegram-bot 2>/dev/null || true
        
        # Запускаем с PM2
        echo "▶️  Запускаем бота с PM2..."
        pm2 start ecosystem.config.js --env production
        
        # Сохраняем конфигурацию
        pm2 save
        
        echo "✅ Деплой на VPS завершен!"
        echo "📊 Статус: pm2 status"
        echo "📝 Логи: pm2 logs telegram-bot"
        ;;
        
    "docker")
        echo "🐳 Деплой с Docker..."
        
        if ! command -v docker &> /dev/null; then
            echo "❌ Docker не установлен"
            exit 1
        fi
        
        # Останавливаем существующий контейнер
        docker stop telegram-bot 2>/dev/null || true
        docker rm telegram-bot 2>/dev/null || true
        
        # Собираем образ
        echo "🔨 Собираем Docker образ..."
        docker build -t telegram-bot .
        
        # Запускаем контейнер
        echo "▶️  Запускаем контейнер..."
        docker run -d \
            --name telegram-bot \
            --restart unless-stopped \
            -e BOT_TOKEN=$(grep BOT_TOKEN .env | cut -d= -f2) \
            -e NODE_ENV=production \
            telegram-bot
        
        echo "✅ Деплой с Docker завершен!"
        echo "📊 Статус: docker ps"
        echo "📝 Логи: docker logs telegram-bot"
        ;;
        
    *)
        echo "❌ Неизвестная платформа: $PLATFORM"
        echo "Доступные платформы: heroku, railway, vps, docker"
        exit 1
        ;;
esac

echo "🎉 Деплой завершен успешно!"
echo "🤖 Ваш бот должен быть доступен в Telegram" 