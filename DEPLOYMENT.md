# 🚀 Zerelle Deployment Guide

## Quick Start with Docker

### Prerequisites
- Docker and Docker Compose installed
- Git (for cloning)

### 1. Clone and Deploy
```bash
git clone <repository-url>
cd zerelle
./deploy.sh  # Linux/Mac
# OR
deploy.bat   # Windows
```

### 2. Access the Application
- **Application**: http://localhost:8000
- **API Documentation**: http://localhost:8000/docs
- **Alternative Docs**: http://localhost:8000/redoc

## Manual Development Setup

### Backend (Python FastAPI)
```bash
cd Zerelle/backend
pip install -r requirements.txt
python main.py
```

### Frontend (React)
```bash
cd Zerelle/frontend
npm install
npm start
```

## Production Deployment

### With PostgreSQL
```bash
# Start with PostgreSQL
docker-compose --profile production up -d

# Set environment variables
export SECRET_KEY="your-production-secret-key"
export POSTGRES_PASSWORD="secure-password"
```

### Environment Variables
```env
SECRET_KEY=your-super-secret-key
DATABASE_URL=postgresql://user:pass@localhost/zerelle
ALLOWED_ORIGINS=["https://yourdomain.com"]
```

## API Endpoints

### Authentication
- `POST /api/v1/auth/signup` - Register user
- `POST /api/v1/auth/login` - Login user
- `GET /api/v1/auth/me` - Get current user

### Products
- `GET /api/v1/products` - List products
- `GET /api/v1/products/{id}` - Get product details

### Quiz & Routines
- `POST /api/v1/quiz/submit` - Submit skin quiz
- `GET /api/v1/routines` - Get user routines

## Health Check
```bash
curl http://localhost:8000/health
```

## Troubleshooting

### Common Issues
1. **Port conflicts**: Change ports in docker-compose.yml
2. **Database issues**: Check DATABASE_URL environment variable
3. **CORS errors**: Update ALLOWED_ORIGINS in config

### Logs
```bash
docker-compose logs zerelle-app
```