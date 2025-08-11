#!/bin/bash

# Zerelle Deployment Script

echo "🚀 Starting Zerelle Deployment..."

# Build and start with Docker Compose
echo "📦 Building Docker containers..."
docker-compose build

echo "🔧 Starting services..."
docker-compose up -d

echo "⏳ Waiting for services to be ready..."
sleep 10

# Health check
echo "🏥 Performing health check..."
if curl -f http://localhost:8000/health; then
    echo "✅ Deployment successful!"
    echo "📖 API Documentation: http://localhost:8000/docs"
    echo "🔄 Alternative docs: http://localhost:8000/redoc"
    echo "🌐 Application: http://localhost:8000"
else
    echo "❌ Deployment failed - health check failed"
    docker-compose logs
    exit 1
fi