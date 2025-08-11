# Zerelle AI API Documentation

## Overview

Zerelle's AI-powered skincare platform integrates multiple AI services to provide comprehensive skin analysis, personalized recommendations, and advanced skincare insights.

## AI Services Integration

### Supported AI Providers

1. **OpenAI GPT-4** - Advanced skin analysis and personalized recommendations
2. **Google Cloud Vision** - Image analysis and object detection
3. **Clarifai** - Skin condition detection and classification
4. **Azure Computer Vision** - Detailed image analysis and face detection
5. **OpenWeatherMap** - Weather-based skincare recommendations

## API Endpoints

### Base URL
```
http://localhost:5000/api/ai
```

### Authentication
All AI endpoints require JWT authentication. Include the token in the Authorization header:
```
Authorization: Bearer <your-jwt-token>
```

## Endpoints

### 1. AI Skin Analysis

**POST** `/analyze-skin`

Analyzes skin images using multiple AI models for comprehensive skin assessment.

#### Request Body
```json
{
  "imagePath": "path/to/image.jpg",
  "location": "New York",
  "additionalData": {
    "lighting": "natural",
    "angle": "front",
    "zoom": "medium"
  }
}
```

#### Response
```json
{
  "success": true,
  "analysis": {
    "imageAnalysis": {
      "detectedObjects": ["face", "skin", "eyes"],
      "faceAnalysis": {
        "confidence": 0.95,
        "joyLikelihood": "VERY_LIKELY",
        "sorrowLikelihood": "UNLIKELY"
      },
      "colorAnalysis": {
        "dominantColors": [
          {
            "color": { "red": 255, "green": 200, "blue": 150 },
            "score": 0.8,
            "pixelFraction": 0.3
          }
        ]
      }
    },
    "skinConditions": {
      "skinConditions": [
        {
          "condition": "normal",
          "confidence": 0.85
        },
        {
          "condition": "slight_redness",
          "confidence": 0.65
        }
      ]
    },
    "azureAnalysis": {
      "categories": [
        {
          "name": "people_portrait",
          "score": 0.95
        }
      ],
      "description": {
        "tags": ["person", "face", "skin", "portrait"]
      },
      "faces": [
        {
          "age": 25,
          "gender": "Female",
          "faceRectangle": {
            "left": 100,
            "top": 50,
            "width": 200,
            "height": 200
          }
        }
      ]
    },
    "weatherData": {
      "temperature": 22,
      "humidity": 65,
      "weather": "Clear",
      "description": "clear sky",
      "uvIndex": 4
    },
    "timestamp": "2024-01-15T10:30:00Z",
    "userProfile": {
      "age": 25,
      "skinType": "combination",
      "concerns": ["acne", "pigmentation"]
    }
  },
  "message": "Skin analysis completed successfully"
}
```

### 2. AI-Powered Quiz Submission

**POST** `/submit-ai`

Submits comprehensive skin quiz data and generates AI-powered recommendations.

#### Request Body
```json
{
  "skinType": "combination",
  "skinConcerns": ["acne", "pigmentation", "dryness"],
  "skinSensitivity": "moderate",
  "climate": "temperate",
  "lifestyleFactors": ["stress", "pollution", "sun_exposure"],
  "currentRoutine": "basic",
  "goals": ["clear_acne", "even_skin_tone", "hydrate"],
  "location": "New York",
  "imagePath": "data:image/jpeg;base64,...",
  "additionalQuestions": {
    "age": 25,
    "gender": "female",
    "diet": "balanced",
    "sleep": "7_hours",
    "stress_level": "moderate"
  }
}
```

#### Response
```json
{
  "success": true,
  "message": "AI-powered quiz completed successfully",
  "results": {
    "basicRecommendations": {
      "recommendations": ["Gentle cleanser", "Vitamin C serum", "Moisturizer"],
      "routine": {
        "morning": ["Cleanser", "Toner", "Serum", "Moisturizer", "Sunscreen"],
        "evening": ["Cleanser", "Toner", "Serum", "Moisturizer"]
      },
      "products": ["cleanser", "serum", "moisturizer"],
      "timeline": "4-6 weeks"
    },
    "detailedAnalysis": {
      "analysis": "Based on your combination skin type and concerns...",
      "recommendations": ["Use oil-free products", "Incorporate retinol gradually"],
      "routine": {
        "morning": ["Gentle cleanser", "Vitamin C serum", "Lightweight moisturizer"],
        "evening": ["Double cleanse", "Retinol serum", "Rich moisturizer"]
      },
      "tips": ["Stay hydrated", "Use sunscreen daily", "Get adequate sleep"]
    },
    "weatherConsiderations": {
      "temperature": 22,
      "humidity": 65,
      "weather": "Clear",
      "uvIndex": 4
    },
    "imageAnalysis": {
      "detectedObjects": ["face", "skin"],
      "skinConditions": [
        {
          "condition": "normal",
          "confidence": 0.85
        }
      ]
    },
    "personalizedRoutine": {
      "morning": ["Gentle cleanser", "Vitamin C serum", "Lightweight moisturizer", "SPF 30"],
      "evening": ["Double cleanse", "Retinol serum", "Rich moisturizer"]
    },
    "productRecommendations": ["cleanser", "serum", "moisturizer", "sunscreen"],
    "lifestyleTips": ["Stay hydrated", "Use sunscreen daily", "Get adequate sleep"],
    "expectedTimeline": "4-6 weeks",
    "confidence": 0.85
  },
  "quizId": "507f1f77bcf86cd799439011"
}
```

### 3. Get AI Recommendations

**GET** `/recommendations?location=New York`

Retrieves personalized AI recommendations for existing users.

#### Response
```json
{
  "success": true,
  "recommendations": {
    "basicRecommendations": {
      "recommendations": ["Gentle cleanser", "Vitamin C serum"],
      "routine": {
        "morning": ["Cleanser", "Serum", "Moisturizer"],
        "evening": ["Cleanser", "Serum", "Moisturizer"]
      },
      "products": ["cleanser", "serum"],
      "timeline": "4-6 weeks"
    },
    "detailedAnalysis": {
      "analysis": "Your skin shows improvement...",
      "recommendations": ["Continue current routine", "Add exfoliation"],
      "routine": {
        "morning": ["Gentle cleanser", "Vitamin C serum", "Moisturizer"],
        "evening": ["Double cleanse", "Exfoliant", "Moisturizer"]
      },
      "tips": ["Stay consistent", "Monitor progress"]
    },
    "weatherConsiderations": {
      "temperature": 22,
      "humidity": 65,
      "weather": "Clear",
      "uvIndex": 4
    },
    "personalizedRoutine": {
      "morning": ["Gentle cleanser", "Vitamin C serum", "Moisturizer", "SPF 30"],
      "evening": ["Double cleanse", "Exfoliant", "Moisturizer"]
    },
    "productRecommendations": ["cleanser", "serum", "exfoliant", "moisturizer"],
    "lifestyleTips": ["Stay consistent", "Monitor progress"],
    "expectedTimeline": "4-6 weeks",
    "lastUpdated": "2024-01-15T10:30:00Z"
  }
}
```

### 4. Track Progress

**POST** `/track-progress`

Tracks skin progress over time using AI analysis.

#### Request Body
```json
{
  "imagePath": "path/to/current-image.jpg",
  "notes": "Skin feels smoother, reduced redness",
  "concerns": ["still some pigmentation"],
  "improvements": ["texture", "hydration"]
}
```

#### Response
```json
{
  "success": true,
  "progressAnalysis": {
    "currentCondition": {
      "detectedObjects": ["face", "skin"],
      "skinConditions": [
        {
          "condition": "improved_texture",
          "confidence": 0.75
        }
      ]
    },
    "userNotes": "Skin feels smoother, reduced redness",
    "concerns": ["still some pigmentation"],
    "improvements": ["texture", "hydration"],
    "timestamp": "2024-01-15T10:30:00Z",
    "comparison": {
      "hasImproved": true,
      "changes": ["Improved texture", "Reduced redness"],
      "recommendations": "Continue current routine with minor adjustments"
    },
    "recommendations": {
      "recommendations": ["Continue current routine", "Add brightening serum"],
      "routine": {
        "morning": ["Cleanser", "Brightening serum", "Moisturizer"],
        "evening": ["Cleanser", "Retinol", "Moisturizer"]
      }
    }
  },
  "message": "Progress tracking completed successfully"
}
```

### 5. Analyze Ingredients

**POST** `/analyze-ingredients`

Analyzes skincare ingredients for safety and effectiveness.

#### Request Body
```json
{
  "ingredients": ["Salicylic Acid", "Hyaluronic Acid", "Retinol"],
  "skinType": "combination",
  "concerns": ["acne", "aging"]
}
```

#### Response
```json
{
  "success": true,
  "ingredientAnalysis": {
    "analysis": "Based on your combination skin and concerns...",
    "recommendations": ["Salicylic Acid is excellent for acne", "Use Retinol carefully"],
    "routine": {
      "morning": ["Gentle cleanser", "Hyaluronic Acid serum"],
      "evening": ["Cleanser", "Retinol serum", "Moisturizer"]
    },
    "tips": ["Start Retinol slowly", "Always use sunscreen"]
  },
  "message": "Ingredient analysis completed successfully"
}
```

### 6. Optimize Routine

**POST** `/optimize-routine`

Optimizes skincare routine based on current progress and goals.

#### Request Body
```json
{
  "currentRoutine": {
    "morning": ["Cleanser", "Serum", "Moisturizer"],
    "evening": ["Cleanser", "Serum", "Moisturizer"]
  },
  "skinChanges": ["improved_texture", "reduced_redness"],
  "goals": ["clear_acne", "even_skin_tone"],
  "budget": "mid-range"
}
```

#### Response
```json
{
  "success": true,
  "optimizedRoutine": {
    "recommendations": ["Add exfoliation", "Incorporate brightening serum"],
    "routine": {
      "morning": ["Gentle cleanser", "Brightening serum", "Moisturizer", "Sunscreen"],
      "evening": ["Double cleanse", "Exfoliant", "Retinol", "Moisturizer"]
    },
    "products": ["cleanser", "brightening_serum", "exfoliant", "retinol"],
    "timeline": "6-8 weeks"
  },
  "message": "Routine optimization completed successfully"
}
```

## Error Responses

### Common Error Codes

```json
{
  "success": false,
  "message": "Error description",
  "error": "Detailed error message"
}
```

#### Error Codes
- `400` - Bad Request (invalid input)
- `401` - Unauthorized (missing or invalid token)
- `404` - Not Found (resource not found)
- `500` - Internal Server Error (AI service unavailable)

## Rate Limiting

- **Standard Users**: 100 requests per hour
- **Premium Users**: 500 requests per hour
- **AI Analysis**: 10 requests per hour per user

## API Keys Configuration

### Required Environment Variables

```env
# OpenAI Configuration
OPENAI_API_KEY=your-openai-api-key-here
AI_MODEL_PROVIDER=openai
SKIN_ANALYSIS_MODEL=gpt-4

# Google Cloud Vision
GOOGLE_CLOUD_VISION_API_KEY=your-google-cloud-vision-api-key-here

# Clarifai
CLARIFAI_API_KEY=your-clarifai-api-key-here

# Azure Computer Vision
AZURE_COMPUTER_VISION_KEY=your-azure-computer-vision-key-here
AZURE_COMPUTER_VISION_ENDPOINT=your-azure-computer-vision-endpoint-here

# Weather API
WEATHER_API_KEY=your-openweathermap-api-key-here

# Other APIs
INGREDIENT_SAFETY_API_KEY=your-ingredient-safety-api-key-here
PRODUCT_DATABASE_API_KEY=your-product-database-api-key-here
```

## Getting API Keys

### 1. OpenAI
1. Visit [OpenAI Platform](https://platform.openai.com/)
2. Create an account and verify your email
3. Navigate to API Keys section
4. Create a new API key
5. Copy the key to your environment variables

### 2. Google Cloud Vision
1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project or select existing
3. Enable Cloud Vision API
4. Create credentials (API Key)
5. Copy the key to your environment variables

### 3. Clarifai
1. Visit [Clarifai](https://www.clarifai.com/)
2. Sign up for a free account
3. Navigate to Security > API Keys
4. Create a new API key
5. Copy the key to your environment variables

### 4. Azure Computer Vision
1. Go to [Azure Portal](https://portal.azure.com/)
2. Create a Computer Vision resource
3. Get the endpoint URL and API key
4. Copy both to your environment variables

### 5. OpenWeatherMap
1. Visit [OpenWeatherMap](https://openweathermap.org/api)
2. Sign up for a free account
3. Get your API key
4. Copy the key to your environment variables

## Best Practices

### 1. Image Quality
- Use high-resolution images (minimum 1024x1024)
- Ensure good lighting conditions
- Capture images from consistent angles
- Avoid filters or heavy makeup

### 2. API Usage
- Implement proper error handling
- Cache results when possible
- Respect rate limits
- Use appropriate image formats (JPEG, PNG)

### 3. Security
- Never expose API keys in client-side code
- Use HTTPS for all API calls
- Validate input data
- Implement proper authentication

### 4. Performance
- Compress images before upload
- Use async/await for API calls
- Implement loading states
- Cache frequently used data

## Example Usage

### Frontend Integration

```javascript
import { aiAPI } from '../utils/api';

// Analyze skin image
const analyzeSkin = async (imageFile, location) => {
  const formData = new FormData();
  formData.append('image', imageFile);
  formData.append('location', location);
  
  try {
    const response = await aiAPI.analyzeSkin(formData);
    return response.data.analysis;
  } catch (error) {
    console.error('Analysis failed:', error);
    throw error;
  }
};

// Submit AI quiz
const submitAIQuiz = async (quizData) => {
  try {
    const response = await aiAPI.submitAIQuiz(quizData);
    return response.data.results;
  } catch (error) {
    console.error('Quiz submission failed:', error);
    throw error;
  }
};

// Get recommendations
const getRecommendations = async (location) => {
  try {
    const response = await aiAPI.getAIRecommendations(location);
    return response.data.recommendations;
  } catch (error) {
    console.error('Failed to get recommendations:', error);
    throw error;
  }
};
```

## Support

For technical support or questions about the AI API:

1. Check the [GitHub Issues](https://github.com/your-repo/issues)
2. Review the [API Status Page](https://status.zerelle.com)
3. Contact support at support@zerelle.com

## Changelog

### Version 1.0.0 (Current)
- Initial AI API release
- OpenAI GPT-4 integration
- Google Cloud Vision integration
- Clarifai skin condition detection
- Azure Computer Vision integration
- Weather-based recommendations
- Progress tracking
- Ingredient analysis
- Routine optimization
