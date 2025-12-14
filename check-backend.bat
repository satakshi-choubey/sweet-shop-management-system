@echo off
echo ========================================
echo Checking Backend Server Status
echo ========================================
echo.

curl -s http://localhost:8080/api/sweets > nul 2>&1
if %errorlevel% == 0 (
    echo [SUCCESS] Backend is running on http://localhost:8080
) else (
    echo [ERROR] Backend is NOT running!
    echo.
    echo Please start the backend server by:
    echo   1. Opening a terminal in the backend folder
    echo   2. Running: mvn spring-boot:run
    echo   3. Or double-click: start-backend.bat
    echo.
)

pause



