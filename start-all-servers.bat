@echo off
echo Starting Zerelle Platform...
echo ========================

echo Starting MongoDB (if not running)...
start "MongoDB" cmd /k "mongod --dbpath data/db"

timeout /t 3

echo Starting Node.js Backend Server...
start "Node Backend" cmd /k "cd Zerelle\backend && npm run dev"

timeout /t 5

echo Starting Python FastAPI Server...
start "Python Backend" cmd /k "cd Zerelle\backend && python main.py"

timeout /t 5

echo Starting React Frontend...
start "React Frontend" cmd /k "cd Zerelle\frontend && npm start"

echo All servers are starting...
echo Check the individual terminal windows for status.
echo Frontend will be available at: http://localhost:3000
echo Node.js API at: http://localhost:5000
echo Python API at: http://localhost:8000

pause