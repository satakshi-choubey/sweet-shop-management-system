@echo off
title Sweet Shop Management System - Startup
color 0A

echo.
echo ========================================
echo  Sweet Shop Management System
echo  Complete Startup Script
echo ========================================
echo.

REM Kill any existing Java processes on port 8080
echo [Step 1/5] Checking for existing backend processes...
for /f "tokens=5" %%a in ('netstat -aon ^| findstr :8080 ^| findstr LISTENING') do (
    echo Found process on port 8080, killing PID: %%a
    taskkill /F /PID %%a >nul 2>&1
)

timeout /t 2 /nobreak >nul

REM Check prerequisites
echo [Step 2/5] Checking prerequisites...
java -version >nul 2>&1
if %errorlevel% neq 0 (
    echo [ERROR] Java is not installed or not in PATH
    pause
    exit /b 1
)
echo [OK] Java found

REM Start backend
echo [Step 3/5] Starting Backend Server...
echo This will open in a new window.
start "Backend Server - http://localhost:8080" cmd /k "cd /d %~dp0backend && title Backend Server && color 0B && echo. && echo ======================================== && echo   BACKEND SERVER && echo ======================================== && echo   Port: http://localhost:8080 && echo   Waiting for MySQL connection... && echo. && mvn spring-boot:run"

REM Wait for backend to start
echo [Step 4/5] Waiting for backend to be ready...
echo This may take 30-60 seconds...
echo.
call wait-for-backend.bat

if %errorlevel% neq 0 (
    echo.
    echo [ERROR] Backend failed to start. Please check the backend window for errors.
    pause
    exit /b 1
)

REM Start frontend
echo [Step 5/5] Starting Frontend Server...
start "Frontend Server - http://localhost:5173" cmd /k "cd /d %~dp0frontend && title Frontend Server && color 0E && echo. && echo ======================================== && echo   FRONTEND SERVER && echo ======================================== && echo   Port: http://localhost:5173 && echo. && npm run dev"

timeout /t 5 /nobreak >nul

echo.
echo ========================================
echo  STARTUP COMPLETE!
echo ========================================
echo.
echo Backend:  http://localhost:8080
echo Frontend: http://localhost:5173
echo.
echo Opening browser in 5 seconds...
timeout /t 5 /nobreak >nul

start "" "http://localhost:5173"

echo.
echo The application should now be running!
echo You can register and login now.
echo.
pause



