@echo off
echo 🚀 Starting Zerelle Deployment...

REM Build and start with Docker Compose
echo 📦 Building Docker containers...
docker-compose build

echo 🔧 Starting services...
docker-compose up -d

echo ⏳ Waiting for services to be ready...
timeout /t 10

REM Health check
echo 🏥 Performing health check...
curl -f http://localhost:8000/health
if %errorlevel% == 0 (
    echo ✅ Deployment successful!
    echo 📖 API Documentation: http://localhost:8000/docs
    echo 🔄 Alternative docs: http://localhost:8000/redoc
    echo 🌐 Application: http://localhost:8000
) else (
    echo ❌ Deployment failed - health check failed
    docker-compose logs
    exit /b 1
)

pause