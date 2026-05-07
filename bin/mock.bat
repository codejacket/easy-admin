@echo off
echo.
echo mock
echo.

%~d0
cd %~dp0

cd ..
pnpm mock

pause