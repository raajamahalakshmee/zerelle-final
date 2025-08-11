# Zerelle Backend Startup Guide

## Quick Start

### 1. Install Dependencies
```bash
# Install simplified requirements (recommended)
pip install -r requirements-simple.txt

# Or install full requirements
pip install -r requirements.txt
```

### 2. Environment Configuration
- Copy `config.env` to `.env` (optional, config.py will load from config.env)
- Update API keys in `config.env` as needed
- Default port is 8000 (matches frontend configuration)

### 3. Start the Server
```bash
# Option 1: Use the startup script
python start_server.py

# Option 2: Use uvicorn directly
uvicorn main:app --host 0.0.0.0 --port 8000 --reload

# Option 3: Use the main file
python main.py
```

### 4. Test the Backend
```bash
# Test basic functionality
python test_backend.py

# Or test manually
curl http://localhost:8000/health
curl http://localhost:8000/api/v1/quiz/test
```

### 5. Create Demo Data (Optional)
```bash
python create_demo_data.py
```

## Troubleshooting

### Common Issues

1. **Port Already in Use**
   - Change port in `config.py` or `config.env`
   - Kill existing process: `lsof -ti:8000 | xargs kill -9`

2. **Database Issues**
   - Delete `zerelle.db` and restart (will recreate)
   - Check SQLite permissions

3. **Import Errors**
   - Ensure all dependencies are installed
   - Use `requirements-simple.txt` for fewer conflicts

4. **Quiz Submission Fails**
   - Check database connection
   - Verify user authentication
   - Check console logs for specific errors

### API Endpoints

- **Health Check**: `GET /health`
- **Quiz Test**: `GET /api/v1/quiz/test`
- **Quiz Submit**: `POST /api/v1/quiz/submit`
- **API Docs**: `GET /docs`

### Database Schema

The backend uses SQLite with the following main tables:
- `users` - User accounts and profiles
- `products` - Skincare products
- `skin_quizzes` - Quiz submissions and results
- `routines` - User skincare routines

## Frontend Integration

The frontend is configured to connect to:
- **Backend URL**: `http://localhost:8000`
- **API Base**: `/api/v1`

Make sure the frontend is running on port 3000 and the backend on port 8000.

## Next Steps

1. Test quiz submission with demo user
2. Verify AI recommendations are working
3. Test product endpoints
4. Check authentication flow
5. Monitor logs for any errors

## Support

If you encounter issues:
1. Check the console logs
2. Verify all dependencies are installed
3. Ensure database is accessible
4. Test individual endpoints
5. Check frontend-backend connectivity
