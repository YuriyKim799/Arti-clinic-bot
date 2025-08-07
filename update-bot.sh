#!/bin/bash

echo "🔄 Обновление Telegram бота..."

# Проверяем наличие Node.js
if ! command -v node &> /dev/null; then
    echo "❌ Node.js не установлен"
    exit 1
fi

# Проверяем наличие .env файла
if [ ! -f .env ]; then
    echo "❌ Файл .env не найден. Создайте его из env.example"
    exit 1
fi

# Останавливаем существующие процессы
echo "⏹️  Останавливаем существующие процессы..."
pkill -f "node.*telegram-bot" 2>/dev/null || true
pm2 stop telegram-bot 2>/dev/null || true
pm2 delete telegram-bot 2>/dev/null || true

# Очищаем старые файлы
echo "🧹 Очищаем старые файлы..."
rm -rf dist/

# Устанавливаем зависимости (если нужно)
echo "📦 Проверяем зависимости..."
npm install

# Пересобираем проект
echo "🔨 Пересобираем проект..."
npm run build

# Запускаем бота в режиме разработки
echo "▶️  Запускаем бота..."
npm run dev &

echo "✅ Бот обновлен и запущен!"
echo "🤖 Проверьте бота в Telegram"
echo "📝 Для остановки нажмите Ctrl+C" 