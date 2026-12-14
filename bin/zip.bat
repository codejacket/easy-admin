@echo off
chcp 65001 >nul
setlocal enabledelayedexpansion

cd ..

for /f "tokens=2 delims=:," %%i in ('findstr /C:"\"version\"" package.json') do set "v=%%i"
set "v=%v: =%"
set "v=%v:"=%"
set "zipName=hsoj-ui-%v%.zip"
set "exclude=node_modules .turbo dist dist.zip *.zip"

tar -acf "%zipName%" --exclude=%exclude% *

echo.
echo ✅ 打包完成：%cd%\%zipName%
pause