@echo off
echo Starting Zerelle Application...

echo Starting Backend Server...
cd backend
start "Backend Server" python start_server.py

echo Starting Frontend Server...
cd ../frontend
start "Frontend Server" npm start

echo Servers are starting...
echo Backend: http://localhost:8000
echo Frontend: http://localhost:3000
echo.
echo Press any key to exit...
pause
