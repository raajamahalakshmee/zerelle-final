# Zerelle - AI-Powered Skincare Personalization Platform

A modern web application that provides personalized skincare recommendations using AI and user preferences.

## 🚀 Features

- **🤖 AI-Powered Skin Analysis**: Advanced skin analysis using multiple AI models (OpenAI GPT-4, Google Cloud Vision, Clarifai, Azure)
- **📸 Image-Based Analysis**: Upload or capture skin images for real-time AI analysis
- **🌤️ Weather-Based Recommendations**: Location-aware skincare suggestions based on local weather
- **📊 Progress Tracking**: AI-powered skin progress monitoring and comparison
- **🧪 Ingredient Analysis**: AI analysis of skincare ingredients for safety and effectiveness
- **🎯 Personalized Routines**: AI-generated morning and evening skincare routines
- **📱 Camera Integration**: Built-in camera capture for skin analysis
- **🔄 Routine Optimization**: AI-powered routine adjustments based on progress
- **Product Database**: Curated skincare products with detailed information
- **User Authentication**: Secure signup/login with JWT tokens
- **Responsive Design**: Modern UI that works on all devices
- **Real-time Search**: Find products by name, brand, or ingredients
- **User Preferences**: Save and manage your skincare preferences

## 🛠️ Tech Stack

### Frontend
- **React 18** - Modern UI framework
- **React Router** - Client-side routing
- **Axios** - HTTP client for API calls
- **Tailwind CSS** - Utility-first CSS framework
- **Framer Motion** - Smooth animations
- **React Hook Form** - Form handling
- **React Hot Toast** - User notifications

### Backend
- **Node.js** - JavaScript runtime
- **Express.js** - Web framework
- **MongoDB** - NoSQL database
- **Mongoose** - MongoDB ODM
- **JWT** - Authentication tokens
- **bcryptjs** - Password hashing
- **Multer** - File uploads
- **Express Validator** - Input validation
- **OpenAI GPT-4** - Advanced AI analysis and recommendations
- **Google Cloud Vision** - Image analysis and object detection
- **Clarifai** - Skin condition detection
- **Azure Computer Vision** - Detailed image analysis
- **OpenWeatherMap** - Weather-based recommendations

## 📋 Prerequisites

Before running this application, make sure you have:

- **Node.js** (v16 or higher)
- **npm** or **yarn**
- **MongoDB** (local installation or MongoDB Atlas)

## 🚀 Quick Start

### 1. Clone the Repository

```bash
git clone <repository-url>
cd Zerelle
```

### 2. Backend Setup

```bash
cd backend

# Install dependencies
npm install

# Create environment file
cp config.env .env

# Start MongoDB (if running locally)
# Make sure MongoDB is running on localhost:27017

# Seed the database with sample data
npm run seed

# Start the development server
npm run dev
```

The backend will be available at `http://localhost:5000`

### 3. Frontend Setup

```bash
cd frontend

# Install dependencies
npm install

# Start the development server
npm start
```

The frontend will be available at `http://localhost:3000`

### 4. Test the API

```bash
cd backend
npm run test-api
```

## 🔧 Configuration

### Backend Environment Variables (.env)

```env
# Server Configuration
PORT=5000
MONGODB_URI=mongodb://localhost:27017/zerelle
JWT_SECRET=your-super-secret-jwt-key-change-in-production
JWT_EXPIRE=30d
CORS_ORIGIN=http://localhost:3000

# AI Service API Keys
OPENAI_API_KEY=your-openai-api-key-here
GOOGLE_CLOUD_VISION_API_KEY=your-google-cloud-vision-api-key-here
CLARIFAI_API_KEY=your-clarifai-api-key-here
AZURE_COMPUTER_VISION_KEY=your-azure-computer-vision-key-here
AZURE_COMPUTER_VISION_ENDPOINT=your-azure-computer-vision-endpoint-here

# AI Model Configuration
AI_MODEL_PROVIDER=openai
SKIN_ANALYSIS_MODEL=gpt-4
IMAGE_ANALYSIS_MODEL=vision
RECOMMENDATION_ENGINE=enhanced

# External APIs
WEATHER_API_KEY=your-openweathermap-api-key-here
INGREDIENT_SAFETY_API_KEY=your-ingredient-safety-api-key-here
PRODUCT_DATABASE_API_KEY=your-product-database-api-key-here
```

### Frontend Environment Variables (.env)

```env
REACT_APP_API_URL=http://localhost:5000/api
```

## 📚 API Documentation

### Authentication Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/signup` | Register new user |
| POST | `/api/auth/login` | Login user |
| GET | `/api/auth/me` | Get current user profile |
| PUT | `/api/auth/profile` | Update user profile |

### Product Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/products` | Get all products |
| GET | `/api/products/:id` | Get product by ID |
| GET | `/api/products/recommendations` | Get personalized recommendations |
| GET | `/api/products/search` | Search products |
| GET | `/api/products/categories/list` | Get product categories |

### Quiz & Preferences Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/quiz/submit` | Submit skin quiz |
| GET | `/api/quiz/history` | Get quiz history |
| POST | `/api/preferences` | Save user preferences |
| GET | `/api/preferences` | Get user preferences |

### AI-Powered Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/ai/analyze-skin` | AI skin image analysis |
| POST | `/api/ai/submit-ai` | AI-powered quiz submission |
| GET | `/api/ai/recommendations` | Get AI recommendations |
| POST | `/api/ai/track-progress` | Track skin progress |
| POST | `/api/ai/analyze-ingredients` | Analyze ingredients |
| POST | `/api/ai/optimize-routine` | Optimize skincare routine |

## 🧪 Testing

### API Testing

```bash
cd backend
npm run test-api
```

### Database Seeding

```bash
cd backend
npm run seed
```

This will create:
- Sample skincare products
- Test user (email: `test@example.com`, password: `password123`)

## 📁 Project Structure

```
Zerelle/
├── backend/
│   ├── models/          # MongoDB schemas
│   ├── routes/          # API routes
│   ├── middlewares/     # Express middlewares
│   ├── server.js        # Main server file
│   ├── seedData.js      # Database seeding
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── components/  # React components
│   │   ├── pages/       # Page components
│   │   ├── utils/       # Utilities and API
│   │   └── styles/      # CSS styles
│   └── package.json
└── README.md
```

## 🔐 Security Features

- **JWT Authentication**: Secure token-based authentication
- **Password Hashing**: bcrypt for secure password storage
- **Input Validation**: Express validator for API inputs
- **CORS Protection**: Configured for frontend domain
- **Rate Limiting**: Protection against abuse

## 🎨 UI/UX Features

- **Responsive Design**: Works on desktop, tablet, and mobile
- **Smooth Animations**: Framer Motion for engaging interactions
- **Modern Design**: Clean, professional skincare aesthetic
- **Loading States**: User feedback during API calls
- **Error Handling**: Graceful error messages
- **Form Validation**: Real-time input validation

## 🚀 Deployment

### Backend Deployment

1. Set up MongoDB Atlas or your preferred database
2. Update environment variables for production
3. Deploy to Heroku, Vercel, or your preferred platform

### Frontend Deployment

1. Update API URL in environment variables
2. Build the application: `npm run build`
3. Deploy to Netlify, Vercel, or your preferred platform

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📝 License

This project is licensed under the MIT License.

## 🆘 Troubleshooting

### Common Issues

1. **MongoDB Connection Error**
   - Ensure MongoDB is running
   - Check connection string in .env

2. **Port Already in Use**
   - Change PORT in backend .env file
   - Kill processes using the port

3. **CORS Errors**
   - Verify CORS_ORIGIN in backend .env
   - Check frontend API URL configuration

4. **Build Errors**
   - Clear node_modules and reinstall
   - Check Node.js version compatibility

### Getting Help

- Check the console for error messages
- Verify all environment variables are set
- Ensure all dependencies are installed
- Test API endpoints individually

## 🎯 Next Steps

- [ ] Add more products to the database
- [ ] Implement advanced recommendation algorithms
- [ ] Add user reviews and ratings
- [ ] Implement shopping cart functionality
- [ ] Add payment integration
- [ ] Deploy to production
- [ ] Add unit and integration tests
- [ ] Implement real-time notifications
