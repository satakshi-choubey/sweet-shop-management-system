@echo off
echo ========================================
echo Starting Backend Server
echo ========================================
cd backend
echo.
echo Backend will start on: http://localhost:8080
echo.
echo If Maven is installed, it will start automatically.
echo Otherwise, please run: mvn spring-boot:run
echo.
pause
mvn spring-boot:run



