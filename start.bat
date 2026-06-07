@echo off
echo Moliya Hisoblagich ishga tushirilmoqda...
echo.
echo 1. Backend server ishga tushirilmoqda (http://localhost:3001)
start "Moliya Backend" cmd /c "cd /d %~dp0server && node index.js"
echo.
timeout /t 2 /nobreak >nul
echo 2. Frontend ishga tushirilmoqda (http://localhost:5173)
start "Moliya Frontend" cmd /c "cd /d %~dp0client && npx vite --open"
echo.
echo Ikkala server ham ishga tushdi.
echo Frontend: http://localhost:5173
echo Backend:  http://localhost:3001
echo.
echo O'chirish uchun oynalarni yoping.
pause
