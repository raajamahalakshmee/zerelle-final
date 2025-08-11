from typing import List
from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from database import get_db
from services.ai_service import AIService
# from auth import get_current_active_user  # Temporarily disabled for testing
# from recommendation_engine import RecommendationEngine  # Temporarily disabled for testing
import models
import schemas

router = APIRouter(tags=["skin quiz"])

# Initialize AI service for product recommendations
ai_service = AIService()


def map_frontend_to_backend_quiz_data(frontend_data: dict) -> dict:
    """Map frontend quiz data format to backend schema format"""
    mapping = {
        'skin_type': frontend_data.get('skinType'),
        'skin_concerns': frontend_data.get('concerns', []),
        'skin_sensitivity': frontend_data.get('skinSensitivity'),
        'climate': frontend_data.get('climate'),
        'lifestyle_factors': frontend_data.get('lifestyleFactors', []),
        'current_routine': frontend_data.get('currentRoutine'),
        'goals': frontend_data.get('goals', [])
    }
    
    # Add additional fields that might be useful
    if 'skinTone' in frontend_data:
        mapping['skin_tone'] = frontend_data['skinTone']
    if 'undertone' in frontend_data:
        mapping['undertone'] = frontend_data['undertone']
    if 'faceShape' in frontend_data:
        mapping['face_shape'] = frontend_data['faceShape']
    if 'piercings' in frontend_data:
        mapping['piercings'] = frontend_data['piercings']
    if 'age' in frontend_data:
        mapping['age'] = frontend_data['age']
    if 'budget' in frontend_data:
        mapping['budget'] = frontend_data['budget']
    
    return mapping


@router.get("/test")
def test_quiz_endpoint():
    """Test endpoint to verify quiz router is working"""
    return {"message": "Quiz router is working!", "status": "success"}


@router.post("/submit")
async def submit_skin_quiz(
    quiz_data: dict,
    # current_user: models.User = Depends(get_current_active_user),  # Temporarily disabled
    # db: Session = Depends(get_db)  # Temporarily disabled
):
    """Submit skin quiz and get personalized recommendations with product suggestions"""
    
    try:
        # Map frontend data to backend format
        mapped_data = map_frontend_to_backend_quiz_data(quiz_data)

        # Prepare user context for AI analysis
        user_context = {
            'age': mapped_data.get('age'),
            'skin_type': mapped_data.get('skin_type'),
            'goals': mapped_data.get('goals', []),
            'skin_concerns': mapped_data.get('skin_concerns', []),
            'budget': mapped_data.get('budget', 'medium'),
            'climate': mapped_data.get('climate'),
            'skin_sensitivity': mapped_data.get('skin_sensitivity'),
            'lifestyle_factors': mapped_data.get('lifestyle_factors', []),
            'skin_tone': mapped_data.get('skin_tone'),
            'undertone': mapped_data.get('undertone'),
            'face_shape': mapped_data.get('face_shape'),
            'piercings': mapped_data.get('piercings'),
        }

        # Convert concerns to the format expected by AI service
        skin_conditions = [
            {
                'condition': concern,
                'confidence': 0.9,
                'description': f'Quiz identified concern: {concern}',
                'severity': 'moderate'
            }
            for concern in mapped_data.get('skin_concerns', [])
        ]

        # Get AI-powered product recommendations
        product_recommendations = await ai_service.get_product_recommendations(skin_conditions, mapped_data.get('budget', 'medium'))

        # Get AI-powered routine and recommendations (using GPT analysis)
        # We'll use the mock image_analysis and weather_data as empty, since we don't have image/location here
        image_analysis = {'skin_conditions': skin_conditions}
        weather_data = {}
        gpt_result = await ai_service.analyze_skin_with_gpt(image_analysis, weather_data, user_context)
        gpt_analysis = gpt_result.get('gpt_analysis', {})

        # Extract recommendations and routine from GPT analysis if available
        recommendations = gpt_analysis.get('recommendations')
        routine = gpt_analysis.get('routine')
        # Fallback if not present
        if not recommendations:
            recommendations = [
                "Use a gentle cleanser for your skin type",
                "Apply moisturizer twice daily",
                "Use sunscreen with SPF 30+ every day",
                "Consider a serum for your specific concerns"
            ]
        if not routine:
            routine = [
                {"name": "Morning Cleanse", "description": "Use a gentle cleanser to remove overnight buildup"},
                {"name": "Apply Moisturizer", "description": "Hydrate your skin with a suitable moisturizer"},
                {"name": "Sunscreen Protection", "description": "Apply broad-spectrum SPF 30+ sunscreen"},
                {"name": "Evening Cleanse", "description": "Remove makeup and daily impurities"},
                {"name": "Treatment Products", "description": "Apply serums or treatments for specific concerns"},
                {"name": "Night Moisturizer", "description": "Use a nourishing night cream or moisturizer"}
            ]

        return {
            "status": "success",
            "message": "Quiz submitted successfully",
            "data": mapped_data,
            "recommendations": recommendations,
            "routine": routine,
            "product_recommendations": product_recommendations
        }

    except Exception as e:
        print(f"Quiz submission error: {str(e)}")  # Add logging
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Failed to submit quiz: {str(e)}"
        )


@router.get("/history")
def get_quiz_history(
    # current_user: models.User = Depends(get_current_active_user),  # Temporarily disabled
    # db: Session = Depends(get_db)  # Temporarily disabled
):
    """Get user's quiz history"""
    # For now, return mock data
    return [
        {
            "id": 1,
            "skin_type": "Combination",
            "created_at": "2025-08-09T10:00:00Z"
        }
    ]


@router.get("/{quiz_id}")
def get_quiz_details(
    quiz_id: int,
    # current_user: models.User = Depends(get_current_active_user),  # Temporarily disabled
    # db: Session = Depends(get_db)  # Temporarily disabled
):
    """Get specific quiz details"""
    # For now, return mock data
    return {
        "id": quiz_id,
        "skin_type": "Combination",
        "created_at": "2025-08-09T10:00:00Z"
    }


@router.get("/recommendations/{quiz_id}")
def get_quiz_recommendations(
    quiz_id: int,
    # current_user: models.User = Depends(get_current_active_user),  # Temporarily disabled
    # db: Session = Depends(get_db)  # Temporarily disabled
):
    """Get recommendations for a specific quiz"""
    # For now, return mock recommendations as an array for frontend compatibility
    return {
        "quiz_id": quiz_id,
        "recommendations": [
            "Product 1",
            "Product 2",
            "Morning: Cleanse, Moisturize",
            "Evening: Cleanse, Treat, Moisturize",
            "Stay hydrated",
            "Use sunscreen daily",
            "Avoid harsh products"
        ]
    }
