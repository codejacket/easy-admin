@echo off
setlocal enabledelayedexpansion

cd ..

set "rootDir=%cd%"
set "targets=node_modules dist .turbo dist.zip debug.log"

call :cleanRecursive "%rootDir%"
echo.
echo Cleanup process completed.
exit /b

:cleanRecursive
for /f "delims=" %%i in ('dir /b /a "%~1" 2^>nul') do (
    set "item=%%i"
    set "itemPath=%~1\%%i"

    :: 判断是否是要删除的目标
    for %%t in (%targets%) do (
        if "%%i"=="%%t" (
            echo Deleting: !itemPath!
            rd /s /q "!itemPath!" 2>nul
            del /f /q "!itemPath!" 2>nul
        )
    )

    :: 递归进入子目录
    if exist "%~1\%%i\" (
        call :cleanRecursive "%~1\%%i"
    )
)
goto :eof
