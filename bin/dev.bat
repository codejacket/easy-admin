@echo off
chcp 65001 >nul
setlocal enabledelayedexpansion

%~d0
cd %~dp0
cd ..

echo.
echo dev
echo.

pnpm dev

pause