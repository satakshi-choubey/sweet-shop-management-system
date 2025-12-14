@echo off
echo ========================================
echo Sweet Shop Management System
echo Starting Backend and Frontend
echo ========================================
echo.

echo [1/3] Checking prerequisites...
java -version >nul 2>&1
if %errorlevel% neq 0 (
    echo ERROR: Java is not installed or not in PATH
    echo Please install Java 17 or higher
    pause
    exit /b 1
)

echo Java: OK

mysql --version >nul 2>&1
if %errorlevel% neq 0 (
    echo WARNING: MySQL command not found in PATH
    echo Please ensure MySQL is running manually
) else (
    echo MySQL: Found
)

echo.
echo [2/3] Starting Backend Server...
echo This will open in a new window.
echo Please wait for "Started SweetShopApplication" message.
echo.

start "Backend Server - Port 8080" cmd /k "cd /d %~dp0backend && echo ======================================== && echo BACKEND SERVER && echo Port: http://localhost:8080 && echo ======================================== && echo. && echo Starting Spring Boot... && echo Please wait 30-60 seconds for startup. && echo. && mvn spring-boot:run"

timeout /t 10 /nobreak > nul

echo [3/3] Starting Frontend Server...
echo This will open in a new window.
echo.

start "Frontend Server - Port 5173" cmd /k "cd /d %~dp0frontend && echo ======================================== && echo FRONTEND SERVER && echo Port: http://localhost:5173 && echo ======================================== && echo. && echo Starting React/Vite... && echo. && npm run dev"

timeout /t 15 /nobreak > nul

echo.
echo ========================================
echo SERVERS STARTING
echo ========================================
echo.
echo Backend:  http://localhost:8080
echo Frontend: http://localhost:5173
echo.
echo Opening browser in 5 seconds...
echo.
timeout /t 5 /nobreak > nul

start "" "http://localhost:5173"

echo.
echo ========================================
echo SETUP COMPLETE
echo ========================================
echo.
echo Both servers are starting in separate windows.
echo Please wait 30-60 seconds for both to fully start.
echo.
echo Check the backend window for:
echo   - "Started SweetShopApplication" message
echo   - Any MySQL connection errors
echo.
echo Check the frontend window for:
echo   - "Local: http://localhost:5173" message
echo.
echo The browser should open automatically.
echo If you see connection errors, wait a bit longer.
echo.
pause



