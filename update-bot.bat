@echo off
chcp 65001 >nul
echo 🔄 Обновление Telegram бота...

REM Проверяем наличие Node.js
node --version >nul 2>&1
if errorlevel 1 (
    echo ❌ Node.js не установлен. Установите Node.js 18+
    pause
    exit /b 1
)

REM Проверяем наличие npm
npm --version >nul 2>&1
if errorlevel 1 (
    echo ❌ npm не установлен
    pause
    exit /b 1
)

REM Проверяем наличие .env файла
if not exist .env (
    echo ⚠️  Файл .env не найден. Создаем из примера...
    copy env.example .env
    echo 📝 Отредактируйте .env файл и добавьте ваш BOT_TOKEN
    pause
    exit /b 1
)

REM Проверяем токен бота
findstr "your_bot_token_here" .env >nul
if not errorlevel 1 (
    echo ❌ Замените your_bot_token_here на ваш реальный токен в .env файле
    pause
    exit /b 1
)

echo ✅ Проверки пройдены

REM Останавливаем все процессы Node.js
echo ⏹️  Останавливаем все процессы Node.js...
taskkill /f /im node.exe 2>nul
if errorlevel 1 (
    echo ℹ️  Процессы Node.js не найдены
) else (
    echo ✅ Процессы Node.js остановлены
)

REM Ждем немного для полной остановки
timeout /t 2 /nobreak >nul

REM Останавливаем существующие процессы PM2
pm2 stop telegram-bot 2>nul
pm2 delete telegram-bot 2>nul

REM Очищаем старые файлы
echo 🧹 Очищаем старые файлы...
if exist dist rmdir /s /q dist

REM Устанавливаем зависимости (если нужно)
echo 📦 Проверяем зависимости...
npm install

REM Пересобираем проект
echo 🔨 Пересобираем проект...
npm run build

REM Запускаем бота в режиме разработки
echo ▶️  Запускаем бота...
start "Telegram Bot" cmd /k "npm run dev"

echo ✅ Бот обновлен и запущен!
echo 🤖 Проверьте бота в Telegram
echo 📝 Для остановки закройте окно терминала
pause 