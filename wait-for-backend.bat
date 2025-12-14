@echo off
echo ========================================
echo Waiting for Backend to be Ready
echo ========================================
echo.

set MAX_ATTEMPTS=30
set ATTEMPT=0

:CHECK_LOOP
set /a ATTEMPT+=1
echo [Attempt %ATTEMPT%/%MAX_ATTEMPTS%] Checking backend...

curl -s http://localhost:8080/api/health >nul 2>&1
if %errorlevel% == 0 (
    echo.
    echo ========================================
    echo SUCCESS! Backend is running!
    echo ========================================
    echo.
    exit /b 0
)

if %ATTEMPT% geq %MAX_ATTEMPTS% (
    echo.
    echo ========================================
    echo TIMEOUT: Backend did not start
    echo ========================================
    echo.
    echo Please check:
    echo   1. MySQL is running
    echo   2. Backend window shows no errors
    echo   3. Port 8080 is not in use
    echo.
    pause
    exit /b 1
)

timeout /t 2 /nobreak >nul
goto CHECK_LOOP



