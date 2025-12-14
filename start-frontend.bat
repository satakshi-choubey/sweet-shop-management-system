@echo off
echo ========================================
echo Starting Frontend Server
echo ========================================
cd frontend
echo.
echo Frontend will start on: http://localhost:5173
echo.
echo Installing dependencies if needed...
call npm install
echo.
echo Starting development server...
npm run dev



