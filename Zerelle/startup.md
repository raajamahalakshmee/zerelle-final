# Zerelle - Frontend & Backend Connection Guide

## Prerequisites

1. **Node.js** (v16 or higher)
2. **MongoDB** (local installation or MongoDB Atlas)
3. **npm** or **yarn**

## Quick Start

### 1. Backend Setup

```bash
cd backend

# Install dependencies
npm install

# Create .env file (copy from config.env)
cp config.env .env

# Start MongoDB (if running locally)
# Make sure MongoDB is running on localhost:27017

# Seed the database with sample data
npm run seed

# Start the backend server
npm run dev
```

The backend will run on `http://localhost:5000`

### 2. Frontend Setup

```bash
cd frontend

# Install dependencies
npm install

# Start the frontend development server
npm start
```

The frontend will run on `http://localhost:3000`

## API Endpoints

### Authentication
- `POST /api/auth/signup` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user profile
- `PUT /api/auth/profile` - Update user profile

### Products
- `GET /api/products` - Get all products
- `GET /api/products/:id` - Get product by ID
- `GET /api/products/recommendations` - Get personalized recommendations
- `GET /api/products/search` - Search products
- `GET /api/products/categories/list` - Get product categories
- `GET /api/products/skin-types/list` - Get skin types
- `GET /api/products/concerns/list` - Get skin concerns

### Quiz & Preferences
- `POST /api/quiz/submit` - Submit skin quiz
- `GET /api/quiz/history` - Get quiz history
- `POST /api/preferences` - Save user preferences
- `GET /api/preferences` - Get user preferences
- `POST /api/preferences/quiz-results` - Save quiz results

## Test User

After running the seed script, you can use these credentials:
- Email: `test@example.com`
- Password: `password123`

## Troubleshooting

### Backend Issues
1. **MongoDB Connection Error**: Make sure MongoDB is running
2. **Port Already in Use**: Change PORT in .env file
3. **JWT Secret**: Update JWT_SECRET in .env for production

### Frontend Issues
1. **API Connection Error**: Check if backend is running on port 5000
2. **CORS Error**: Backend CORS is configured for localhost:3000
3. **Build Errors**: Clear node_modules and reinstall dependencies

### Database Issues
1. **No Products**: Run `npm run seed` in backend directory
2. **Connection Failed**: Check MongoDB connection string in .env

## Environment Variables

### Backend (.env)
```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/zerelle
JWT_SECRET=your-secret-key
JWT_EXPIRE=30d
CORS_ORIGIN=http://localhost:3000
```

### Frontend (.env)
```
REACT_APP_API_URL=http://localhost:5000/api
```

## Features Working

✅ User Authentication (Signup/Login)  
✅ Product Listing & Search  
✅ Skin Quiz Submission  
✅ User Preferences  
✅ Product Recommendations  
✅ Responsive UI  
✅ API Integration  

## Next Steps

1. Add more products to the database
2. Implement advanced recommendation algorithms
3. Add user reviews and ratings
4. Implement shopping cart functionality
5. Add payment integration
6. Deploy to production
