@echo off
chcp 65001 >nul
title Colossal Cave Adventure (1977 · 350-Point Classic)
cd /d "%~dp0"
echo.
echo   正在启动《巨洞冒险》（1977 经典 350 分完整版）复古终端服务...
echo   启动后将自动在浏览器打开 http://127.0.0.1:1977/
echo   关闭本窗口即可停止服务。
echo.
node server.js
pause
