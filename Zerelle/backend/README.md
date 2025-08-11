# Zerelle Backend API

A secure and scalable FastAPI backend for the Zerelle skincare AI platform.

## Features

- **Secure Authentication**: JWT-based authentication with password hashing
- **User Management**: User registration, login, and profile management
- **Skin Quiz Processing**: AI-powered skin analysis and product recommendations
- **Product Database**: Comprehensive skincare product management
- **Routine Management**: Personalized skincare routine creation and management
- **CORS Support**: Cross-origin resource sharing for frontend integration
- **Modular Architecture**: Organized using FastAPI routers and blueprints

## Tech Stack

- **Framework**: FastAPI
- **Database**: SQLite (can be easily switched to PostgreSQL/MySQL)
- **Authentication**: JWT with bcrypt password hashing
- **ORM**: SQLAlchemy
- **Validation**: Pydantic
- **Documentation**: Auto-generated OpenAPI/Swagger docs

## Installation

1. **Clone the repository**
   ```bash
   cd Zerelle/backend
   ```

2. **Create virtual environment**
   ```bash
   python -m venv venv
   source venv/bin/activate  # On Windows: venv\Scripts\activate
   ```

3. **Install dependencies**
   ```bash
   pip install -r requirements.txt
   ```

4. **Set up environment variables**
   ```bash
   # Copy and modify the example environment file
   cp .env.example .env
   ```

5. **Initialize database and seed data**
   ```bash
   python main.py  # This will create the database
   python seed_data.py  # This will populate with sample products
   ```

6. **Run the server**
   ```bash
   uvicorn main:app --reload --host 0.0.0.0 --port 8000
   ```

## API Documentation

Once the server is running, you can access:

- **Interactive API Docs**: http://localhost:8000/docs
- **ReDoc Documentation**: http://localhost:8000/redoc
- **OpenAPI Schema**: http://localhost:8000/openapi.json

## API Endpoints

### Authentication (`/api/v1/auth`)
- `POST /signup` - Register a new user
- `POST /login` - Login and get access token
- `GET /me` - Get current user information
- `PUT /me` - Update user profile

### Products (`/api/v1/products`)
- `GET /` - Get all products with filtering
- `GET /{product_id}` - Get specific product
- `POST /` - Create new product (admin)
- `PUT /{product_id}` - Update product (admin)
- `DELETE /{product_id}` - Delete product (admin)
- `GET /categories/list` - Get all categories
- `GET /skin-types/list` - Get all skin types
- `GET /concerns/list` - Get all skin concerns

### Skin Quiz (`/api/v1/quiz`)
- `POST /submit` - Submit skin quiz and get recommendations
- `GET /history` - Get user's quiz history
- `GET /{quiz_id}` - Get specific quiz details
- `GET /recommendations/{quiz_id}` - Get recommendations for quiz

### Routines (`/api/v1/routines`)
- `GET /` - Get user's routines
- `GET /{routine_id}` - Get specific routine
- `POST /` - Create new routine
- `PUT /{routine_id}` - Update routine
- `DELETE /{routine_id}` - Delete routine
- `POST /{routine_id}/activate` - Activate routine
- `GET /active` - Get active routine

## Database Schema

### Users
- User registration and authentication
- Profile information including skin type and concerns
- Relationship to routines and quiz history

### Products
- Comprehensive skincare product database
- Categorization by type, skin type, and concerns
- Pricing, ratings, and ingredient information

### Skin Quizzes
- User quiz submissions with detailed skin analysis
- Stored for recommendation history and improvement

### Routines
- Personalized skincare routines
- Product combinations and usage order
- Active routine management

## AI Recommendation Engine

The backend includes an intelligent recommendation system that:

1. **Analyzes Skin Profile**: Processes quiz answers to understand skin type, concerns, and goals
2. **Matches Products**: Uses weighted scoring to match products to user needs
3. **Generates Routines**: Suggests morning and evening routines based on recommendations
4. **Provides Reasoning**: Explains why each product is recommended

### Scoring Algorithm
- **Skin Type Matching** (40%): Direct compatibility with user's skin type
- **Concern Targeting** (30%): How well product addresses user's specific concerns
- **Category Relevance** (20%): Importance of product category for user's needs
- **Rating Bonus** (10%): Product popularity and user satisfaction

## Security Features

- **JWT Authentication**: Secure token-based authentication
- **Password Hashing**: bcrypt for secure password storage
- **CORS Protection**: Configurable cross-origin resource sharing
- **Input Validation**: Pydantic models for request/response validation
- **SQL Injection Protection**: SQLAlchemy ORM with parameterized queries

## Development

### Project Structure
```
backend/
├── main.py                 # FastAPI application entry point
├── config.py              # Configuration settings
├── database.py            # Database connection and session
├── models.py              # SQLAlchemy models
├── schemas.py             # Pydantic schemas
├── auth.py                # Authentication utilities
├── recommendation_engine.py # AI recommendation logic
├── seed_data.py           # Database seeding
├── requirements.txt        # Python dependencies
├── routers/               # API route modules
│   ├── __init__.py
│   ├── auth.py           # Authentication routes
│   ├── products.py       # Product management routes
│   ├── quiz.py           # Skin quiz routes
│   └── routines.py       # Routine management routes
└── README.md             # This file
```

### Adding New Features

1. **Create Models**: Add new SQLAlchemy models in `models.py`
2. **Define Schemas**: Create Pydantic schemas in `schemas.py`
3. **Add Routes**: Create new router files in `routers/`
4. **Update Main**: Include new routers in `main.py`

### Testing

```bash
# Run tests (when implemented)
pytest

# Test specific endpoint
curl -X GET "http://localhost:8000/api/v1/products/"
```

## Deployment

### Production Considerations

1. **Database**: Switch to PostgreSQL or MySQL for production
2. **Environment Variables**: Set proper SECRET_KEY and database URL
3. **CORS**: Configure allowed origins for your frontend domain
4. **HTTPS**: Use reverse proxy (nginx) with SSL certificates
5. **Process Management**: Use Gunicorn with Uvicorn workers

### Docker Deployment

```dockerfile
FROM python:3.11-slim

WORKDIR /app
COPY requirements.txt .
RUN pip install -r requirements.txt

COPY . .
EXPOSE 8000

CMD ["uvicorn", "main:app", "--host", "0.0.0.0", "--port", "8000"]
```

## Contributing

1. Follow the existing code structure and patterns
2. Add proper error handling and validation
3. Include docstrings for all functions
4. Test new endpoints thoroughly
5. Update documentation as needed

## License

This project is part of the Zerelle skincare platform.
