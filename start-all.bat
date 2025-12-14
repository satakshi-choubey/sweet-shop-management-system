@echo off
echo ========================================
echo Sweet Shop Management System
echo Starting Both Servers
echo ========================================
echo.

start "Backend Server" cmd /k "cd /d %~dp0backend && echo Backend Server - http://localhost:8080 && mvn spring-boot:run"

timeout /t 5 /nobreak > nul

start "Frontend Server" cmd /k "cd /d %~dp0frontend && echo Frontend Server - http://localhost:5173 && npm run dev"

timeout /t 10 /nobreak > nul

start "" "http://localhost:5173"

echo.
echo ========================================
echo Both servers are starting!
echo ========================================
echo.
echo Backend:  http://localhost:8080
echo Frontend: http://localhost:5173
echo.
echo Chrome browser should open automatically.
echo Please wait 30-60 seconds for servers to fully start.
echo.
echo Check the opened windows for startup logs.
echo.
pause



