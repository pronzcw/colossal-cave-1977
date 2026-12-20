@echo off
chcp 65001 >nul
title Colossal Cave Adventure (1977 - 350-Point Classic)
cd /d "%~dp0"
echo.
echo   Starting Colossal Cave Adventure (1977 - 350-Point Classic)...
echo   Opening http://127.0.0.1:1977/ in your default browser.
echo   Close this window or press Ctrl+C to stop the local server.
echo.
node server.js
pause
