@echo off
chcp 65001 >nul
echo 🚀 Начинаем деплой Telegram бота...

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

REM Устанавливаем зависимости
echo 📦 Устанавливаем зависимости...
npm install

REM Собираем проект
echo 🔨 Собираем проект...
npm run build

REM Выбираем платформу для деплоя
set PLATFORM=%1
if "%PLATFORM%"=="" set PLATFORM=vps

if "%PLATFORM%"=="heroku" (
    echo 🌐 Деплой на Heroku...
    echo 📝 Убедитесь, что установлен Heroku CLI
    echo 🔐 Войдите в Heroku: heroku login
    echo 🚀 Создайте приложение: heroku create
    echo ⚙️  Настройте переменные: heroku config:set BOT_TOKEN=your_token
    echo 📤 Деплой: git push heroku main
) else if "%PLATFORM%"=="railway" (
    echo 🚂 Деплой на Railway...
    echo 📝 Перейдите на https://railway.app и создайте новый проект
    echo 🔗 Подключите ваш GitHub репозиторий
    echo ⚙️  Добавьте переменные окружения:
    echo    - BOT_TOKEN: ваш токен бота
    echo    - NODE_ENV: production
) else if "%PLATFORM%"=="vps" (
    echo 🖥️  Деплой на VPS...
    
    REM Проверяем наличие PM2
    pm2 --version >nul 2>&1
    if errorlevel 1 (
        echo 📦 Устанавливаем PM2...
        npm install -g pm2
    )
    
    REM Создаем папку для логов
    if not exist logs mkdir logs
    
    REM Останавливаем существующий процесс
    pm2 stop telegram-bot 2>nul
    pm2 delete telegram-bot 2>nul
    
    REM Запускаем с PM2
    echo ▶️  Запускаем бота с PM2...
    pm2 start ecosystem.config.js --env production
    
    REM Сохраняем конфигурацию
    pm2 save
    
    echo ✅ Деплой на VPS завершен!
    echo 📊 Статус: pm2 status
    echo 📝 Логи: pm2 logs telegram-bot
) else if "%PLATFORM%"=="docker" (
    echo 🐳 Деплой с Docker...
    
    docker --version >nul 2>&1
    if errorlevel 1 (
        echo ❌ Docker не установлен
        pause
        exit /b 1
    )
    
    REM Останавливаем существующий контейнер
    docker stop telegram-bot 2>nul
    docker rm telegram-bot 2>nul
    
    REM Собираем образ
    echo 🔨 Собираем Docker образ...
    docker build -t telegram-bot .
    
    REM Запускаем контейнер
    echo ▶️  Запускаем контейнер...
    for /f "tokens=2 delims==" %%a in ('findstr "BOT_TOKEN" .env') do set BOT_TOKEN=%%a
    docker run -d --name telegram-bot --restart unless-stopped -e BOT_TOKEN=%BOT_TOKEN% -e NODE_ENV=production telegram-bot
    
    echo ✅ Деплой с Docker завершен!
    echo 📊 Статус: docker ps
    echo 📝 Логи: docker logs telegram-bot
) else (
    echo ❌ Неизвестная платформа: %PLATFORM%
    echo Доступные платформы: heroku, railway, vps, docker
    pause
    exit /b 1
)

echo 🎉 Деплой завершен успешно!
echo 🤖 Ваш бот должен быть доступен в Telegram
pause 