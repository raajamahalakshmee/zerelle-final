from fastapi import APIRouter, UploadFile, File, Form, HTTPException, Depends, Body
from fastapi.responses import JSONResponse
from typing import Optional, Dict, Any
import asyncio
import logging
from services.ai_service import AIService
from config import settings
from models import User
from auth import get_current_user

# Configure logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

router = APIRouter(prefix="/api/v1/ai", tags=["AI Services"])

@router.post("/chat", response_model=None)
async def zyra_chat(
    message: str = Body(...),
    context: dict = Body(default=None),
    history: list = Body(default=None),
):
    """Zyra chat endpoint using OpenAI if available, with safe fallback."""
    try:
        # Optionally enrich context with live weather if location provided
        if context and isinstance(context, dict):
            loc = None
            if 'location' in context:
                loc = context['location']
            elif isinstance(context.get('userProfile'), dict):
                loc = context.get('userProfile', {}).get('location')
            if loc:
                try:
                    wx = await ai_service.get_weather_data(loc)
                    context['weather'] = wx
                except Exception:
                    pass
        out = await ai_service.zyra_chat(message, history=history or [], context=context or {})
        return JSONResponse(content={ 'response': out })
    except Exception as e:
        logger.error(f"Zyra chat error: {e}")
        raise HTTPException(status_code=500, detail="Failed to process chat")

# Initialize AI service
ai_service = AIService()

@router.post("/analyze-skin", response_model=None)
async def analyze_skin_image(
    image: UploadFile = File(...),
    location: str = Form("New York"),
    analysis_type: str = Form("comprehensive"),
    concern_type: str = Form("general"),
    current_user = None
):
    """
    Analyze skin image for specific concerns like allergies, dark circles, acne, etc.
    """
    try:
        # Validate image file
        if not image.content_type.startswith('image/'):
            raise HTTPException(status_code=400, detail="File must be an image")
        
        # Read image data
        image_data = await image.read()
        
        # Prepare user context
        user_context = {
            'user_id': current_user.id if current_user else None,
            'age': getattr(current_user, 'age', 25) if current_user else 25,
            'gender': getattr(current_user, 'gender', 'not_specified') if current_user else 'not_specified',
            'concern_type': concern_type,
            'analysis_type': analysis_type,
            'budget': 'medium'  # Default budget
        }
        
        # Perform comprehensive analysis
        result = await ai_service.comprehensive_analysis(image_data, location, user_context)
        return JSONResponse(content=result)
        
    except HTTPException:
        raise
    except Exception as e:
        logger.error(f"Error in skin analysis: {e}")
        raise HTTPException(status_code=500, detail="Failed to analyze skin image")

@router.post("/submit-ai", response_model=None)
async def submit_ai_quiz(
    skin_type: str = Form(...),
    concerns: str = Form(...),  # JSON string of concerns
    skin_tone: str = Form(...),
    location: str = Form("New York"),
    age: int = Form(25),
    gender: str = Form("not_specified"),
    current_user = None
):
    """
    Submit AI-powered quiz for comprehensive skin analysis
    """
    try:
        import json
        
        # Parse concerns
        try:
            concerns_list = json.loads(concerns)
        except json.JSONDecodeError:
            concerns_list = [concerns]
        
        # Prepare user context
        user_context = {
            'user_id': current_user.id if current_user else None,
            'age': age,
            'gender': gender,
            'skin_type': skin_type,
            'concerns': concerns_list,
            'skin_tone': skin_tone,
            'location': location
        }
        
        # Get weather data for recommendations
        weather_data = await ai_service.get_weather_data(location)
        
        # Get GPT analysis based on quiz data
        mock_image_analysis = {
            'skin_conditions': [
                {
                    'condition': concern,
                    'confidence': 0.8,
                    'description': f'User reported {concern}',
                    'severity': 'moderate'
                }
                for concern in concerns_list
            ]
        }
        
        gpt_analysis = await ai_service.analyze_skin_with_gpt(
            mock_image_analysis, 
            weather_data, 
            user_context
        )
        
        # Get product recommendations
        products = await ai_service.get_product_recommendations(
            mock_image_analysis['skin_conditions']
        )
        
        from datetime import datetime
        
        result = {
            'quiz_data': user_context,
            'weather': weather_data,
            'gpt_analysis': gpt_analysis,
            'products': products,
            'timestamp': datetime.now().isoformat(),
            'analysis_id': f"quiz_{datetime.now().strftime('%Y%m%d_%H%M%S')}"
        }
        
        return JSONResponse(content=result)
        
    except Exception as e:
        logger.error(f"Error in AI quiz submission: {e}")
        raise HTTPException(status_code=500, detail="Failed to process AI quiz")

@router.get("/status", response_model=None)
async def get_ai_status():
    """Return which AI-related keys are currently loaded (for diagnostics)."""
    try:
        return JSONResponse(content={
            'keys': ai_service.get_key_status()
        })
    except Exception as e:
        logger.error(f"AI status check failed: {e}")
        raise HTTPException(status_code=500, detail="Failed to get AI status")


@router.get("/recommendations", response_model=None)
async def get_recommendations(
    location: str = "New York",
    skin_type: str = "combination",
    concerns: str = "",
    budget: str = "mid-range",
    current_user = None
):
    """
    Get weather-based and concern-specific recommendations
    """
    try:
        # Parse concerns
        concerns_list = concerns.split(',') if concerns else []
        
        # Get weather data
        weather_data = await ai_service.get_weather_data(location)
        
        # Get product recommendations
        skin_conditions = [
            {
                'condition': concern.strip(),
                'confidence': 0.8,
                'description': f'User concern: {concern.strip()}',
                'severity': 'moderate'
            }
            for concern in concerns_list
        ]
        
        products = await ai_service.get_product_recommendations(skin_conditions, budget)
        
        # Generate weather-based recommendations
        weather_recommendations = []
        temp = weather_data.get('temperature', 20)
        humidity = weather_data.get('humidity', 50)
        uv_index = weather_data.get('uv_index', 5)
        
        if temp > 25:
            weather_recommendations.append("Use lightweight, oil-free moisturizers")
            weather_recommendations.append("Increase water intake to stay hydrated")
        elif temp < 10:
            weather_recommendations.append("Use richer, more emollient moisturizers")
            weather_recommendations.append("Consider adding facial oils to your routine")
        
        if humidity < 40:
            weather_recommendations.append("Use products with hyaluronic acid for hydration")
            weather_recommendations.append("Consider using a humidifier")
        elif humidity > 70:
            weather_recommendations.append("Use oil-free and non-comedogenic products")
            weather_recommendations.append("Blot excess oil throughout the day")
        
        if uv_index > 7:
            weather_recommendations.append("Use SPF 50+ sunscreen and reapply every 2 hours")
            weather_recommendations.append("Wear protective clothing and seek shade")
        
        from datetime import datetime
        
        return JSONResponse(content={
            'weather': weather_data,
            'products': products,
            'weather_recommendations': weather_recommendations,
            'skin_conditions': skin_conditions,
            'timestamp': datetime.now().isoformat()
        })
        
    except Exception as e:
        logger.error(f"Error getting recommendations: {e}")
        raise HTTPException(status_code=500, detail="Failed to get recommendations")

@router.post("/track-progress", response_model=None)
async def track_progress(
    analysis_id: str = Form(...),
    progress_data: str = Form(...),  # JSON string
    current_user = None
):
    """
    Track skincare progress over time
    """
    try:
        import json
        
        # Parse progress data
        try:
            progress = json.loads(progress_data)
        except json.JSONDecodeError:
            raise HTTPException(status_code=400, detail="Invalid progress data format")
        
        # Here you would typically save to database
        # For now, return success response
        from datetime import datetime
        
        return JSONResponse(content={
            'message': 'Progress tracked successfully',
            'analysis_id': analysis_id,
            'user_id': current_user.id if current_user else None,
            'timestamp': datetime.now().isoformat()
        })
        
    except HTTPException:
        raise
    except Exception as e:
        logger.error(f"Error tracking progress: {e}")
        raise HTTPException(status_code=500, detail="Failed to track progress")

@router.post("/analyze-ingredients", response_model=None)
async def analyze_ingredients(
    ingredients: str = Form(...),  # Comma-separated ingredients
    skin_type: str = Form("combination"),
    concerns: str = Form(""),
    current_user = None
):
    """
    Analyze product ingredients for compatibility
    """
    try:
        # Parse ingredients
        ingredients_list = [ing.strip() for ing in ingredients.split(',')]
        concerns_list = [c.strip() for c in concerns.split(',')] if concerns else []
        
        # Simple ingredient analysis (in a real app, you'd use a more sophisticated system)
        analysis = {
            'ingredients': ingredients_list,
            'compatibility': {},
            'warnings': [],
            'recommendations': []
        }
        
        # Check for common problematic ingredients
        problematic_ingredients = {
            'fragrance': 'May cause irritation for sensitive skin',
            'alcohol': 'Can be drying, especially for dry skin',
            'parabens': 'Some people prefer paraben-free products',
            'sulfates': 'Can be harsh for sensitive skin'
        }
        
        for ingredient in ingredients_list:
            ingredient_lower = ingredient.lower()
            
            # Check for problematic ingredients
            for problematic, warning in problematic_ingredients.items():
                if problematic in ingredient_lower:
                    analysis['warnings'].append(f"{ingredient}: {warning}")
            
            # Check for beneficial ingredients
            beneficial_ingredients = {
                'hyaluronic acid': 'Great for hydration',
                'niacinamide': 'Good for brightening and oil control',
                'retinol': 'Effective for anti-aging',
                'vitamin c': 'Excellent for brightening and antioxidant protection',
                'ceramides': 'Great for barrier repair',
                'peptides': 'Good for anti-aging and firming'
            }
            
            for beneficial, benefit in beneficial_ingredients.items():
                if beneficial in ingredient_lower:
                    analysis['recommendations'].append(f"{ingredient}: {benefit}")
        
        # Check skin type compatibility
        if skin_type == 'sensitive':
            if any('fragrance' in ing.lower() for ing in ingredients_list):
                analysis['compatibility']['sensitive'] = 'Caution - contains fragrance'
            else:
                analysis['compatibility']['sensitive'] = 'Generally safe'
        
        if skin_type == 'dry':
            if any('alcohol' in ing.lower() for ing in ingredients_list):
                analysis['compatibility']['dry'] = 'May be drying - use with caution'
            else:
                analysis['compatibility']['dry'] = 'Should be fine'
        
        return JSONResponse(content=analysis)
        
    except Exception as e:
        logger.error(f"Error analyzing ingredients: {e}")
        raise HTTPException(status_code=500, detail="Failed to analyze ingredients")

@router.post("/optimize-routine", response_model=None)
async def optimize_routine(
    current_routine: str = Form(...),  # JSON string
    skin_type: str = Form("combination"),
    concerns: str = Form(""),
    budget: str = Form("medium"),
    current_user = None
):
    """
    Optimize skincare routine based on current products and concerns
    """
    try:
        import json
        
        # Parse current routine
        try:
            routine = json.loads(current_routine)
        except json.JSONDecodeError:
            raise HTTPException(status_code=400, detail="Invalid routine format")
        
        # Parse concerns
        concerns_list = [c.strip() for c in concerns.split(',')] if concerns else []
        
        # Generate optimized routine
        optimized_routine = {
            'morning': [],
            'evening': [],
            'recommendations': [],
            'additions': [],
            'removals': []
        }
        
        # Basic routine structure
        basic_morning = ['Cleanser', 'Toner (optional)', 'Serum', 'Moisturizer', 'Sunscreen']
        basic_evening = ['Double Cleanse', 'Toner (optional)', 'Treatment Serum', 'Moisturizer']
        
        # Add products based on concerns
        for concern in concerns_list:
            if concern == 'acne':
                optimized_routine['additions'].append('Salicylic acid cleanser or treatment')
                optimized_routine['recommendations'].append('Use acne treatments in the evening')
            elif concern == 'aging':
                optimized_routine['additions'].append('Retinol (evening only)')
                optimized_routine['additions'].append('Vitamin C serum (morning)')
            elif concern == 'dryness':
                optimized_routine['additions'].append('Hyaluronic acid serum')
                optimized_routine['additions'].append('Rich moisturizer')
            elif concern == 'hyperpigmentation':
                optimized_routine['additions'].append('Vitamin C serum (morning)')
                optimized_routine['additions'].append('Niacinamide serum')
        
        # Set basic routine
        optimized_routine['morning'] = basic_morning
        optimized_routine['evening'] = basic_evening
        
        return JSONResponse(content=optimized_routine)
        
    except HTTPException:
        raise
    except Exception as e:
        logger.error(f"Error optimizing routine: {e}")
        raise HTTPException(status_code=500, detail="Failed to optimize routine")
