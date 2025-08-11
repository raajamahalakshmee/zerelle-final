from typing import List, Dict, Any
from sqlalchemy.orm import Session
import models
import schemas


class RecommendationEngine:
    """AI-powered recommendation engine for skincare products"""
    
    def __init__(self, db: Session):
        self.db = db
    
    def process_skin_quiz(self, quiz_data: schemas.SkinQuizCreate) -> schemas.QuizRecommendation:
        """Process skin quiz and return personalized recommendations"""
        
        # Analyze skin profile
        skin_analysis = self._analyze_skin_profile(quiz_data)
        
        # Get product recommendations
        recommendations = self._get_product_recommendations(quiz_data, skin_analysis)
        
        # Generate routine suggestions
        routine_suggestions = self._generate_routine_suggestions(quiz_data, recommendations)
        
        return schemas.QuizRecommendation(
            recommendations=recommendations,
            skin_analysis=skin_analysis,
            routine_suggestions=routine_suggestions
        )
    
    def _analyze_skin_profile(self, quiz_data: schemas.SkinQuizCreate) -> Dict[str, Any]:
        """Analyze skin profile based on quiz answers"""
        analysis = {
            "skin_type": quiz_data.skin_type,
            "primary_concerns": quiz_data.skin_concerns[:3] if quiz_data.skin_concerns else [],
            "sensitivity_level": self._assess_sensitivity(quiz_data.skin_sensitivity),
            "climate_impact": self._assess_climate_impact(quiz_data.climate),
            "lifestyle_factors": quiz_data.lifestyle_factors or [],
            "recommended_focus": self._determine_focus_areas(quiz_data)
        }
        return analysis
    
    def _assess_sensitivity(self, sensitivity: str) -> str:
        """Assess skin sensitivity level"""
        if not sensitivity:
            return "moderate"
        
        sensitivity_map = {
            "very_sensitive": "high",
            "sensitive": "high",
            "moderately_sensitive": "moderate",
            "not_sensitive": "low"
        }
        return sensitivity_map.get(sensitivity, "moderate")
    
    def _assess_climate_impact(self, climate: str) -> Dict[str, str]:
        """Assess climate impact on skincare needs"""
        if not climate:
            return {"humidity": "moderate", "temperature": "moderate"}
        
        climate_impacts = {
            "dry_cold": {"humidity": "low", "temperature": "cold"},
            "dry_hot": {"humidity": "low", "temperature": "hot"},
            "humid_hot": {"humidity": "high", "temperature": "hot"},
            "humid_cold": {"humidity": "high", "temperature": "cold"},
            "moderate": {"humidity": "moderate", "temperature": "moderate"}
        }
        return climate_impacts.get(climate, {"humidity": "moderate", "temperature": "moderate"})
    
    def _determine_focus_areas(self, quiz_data: schemas.SkinQuizCreate) -> List[str]:
        """Determine focus areas based on quiz answers"""
        focus_areas = []
        
        if quiz_data.goals:
            for goal in quiz_data.goals:
                if "anti-aging" in goal.lower():
                    focus_areas.append("anti_aging")
                elif "acne" in goal.lower():
                    focus_areas.append("acne_treatment")
                elif "brightening" in goal.lower() or "hyperpigmentation" in goal.lower():
                    focus_areas.append("brightening")
                elif "hydration" in goal.lower():
                    focus_areas.append("hydration")
        
        return focus_areas
    
    def _get_product_recommendations(self, quiz_data: schemas.SkinQuizCreate, 
                                   skin_analysis: Dict[str, Any]) -> List[schemas.ProductRecommendation]:
        """Get personalized product recommendations"""
        recommendations = []
        
        # Get all active products
        products = self.db.query(models.Product).filter(models.Product.is_active == True).all()
        
        for product in products:
            match_score = self._calculate_match_score(product, quiz_data, skin_analysis)
            
            if match_score > 0.3:  # Only recommend products with decent match
                reasoning = self._generate_reasoning(product, quiz_data, skin_analysis)
                
                recommendations.append(schemas.ProductRecommendation(
                    product=product,
                    match_score=match_score,
                    reasoning=reasoning
                ))
        
        # Sort by match score and return top recommendations
        recommendations.sort(key=lambda x: x.match_score, reverse=True)
        return recommendations[:10]  # Return top 10 recommendations
    
    def _calculate_match_score(self, product: models.Product, quiz_data: schemas.SkinQuizCreate,
                             skin_analysis: Dict[str, Any]) -> float:
        """Calculate how well a product matches the user's needs"""
        score = 0.0
        
        # Skin type matching (40% weight)
        if product.skin_type and product.skin_type.lower() == quiz_data.skin_type.lower():
            score += 0.4
        elif product.skin_type and "all" in product.skin_type.lower():
            score += 0.3
        
        # Skin concerns matching (30% weight)
        if product.skin_concerns and quiz_data.skin_concerns:
            common_concerns = set(product.skin_concerns) & set(quiz_data.skin_concerns)
            if common_concerns:
                score += 0.3 * (len(common_concerns) / len(quiz_data.skin_concerns))
        
        # Category relevance (20% weight)
        category_priority = self._get_category_priority(quiz_data, skin_analysis)
        if product.category in category_priority:
            score += 0.2 * category_priority[product.category]
        
        # Rating bonus (10% weight)
        if product.rating:
            score += 0.1 * (product.rating / 5.0)
        
        return min(score, 1.0)  # Cap at 1.0
    
    def _get_category_priority(self, quiz_data: schemas.SkinQuizCreate, 
                             skin_analysis: Dict[str, Any]) -> Dict[str, float]:
        """Get category priority based on skin profile"""
        priorities = {
            "cleanser": 0.8,
            "moisturizer": 0.9,
            "serum": 0.7,
            "sunscreen": 0.6,
            "toner": 0.5,
            "mask": 0.4,
            "exfoliant": 0.3
        }
        
        # Adjust based on skin type
        if quiz_data.skin_type.lower() == "oily":
            priorities["cleanser"] += 0.1
            priorities["toner"] += 0.1
        elif quiz_data.skin_type.lower() == "dry":
            priorities["moisturizer"] += 0.1
            priorities["serum"] += 0.1
        
        # Adjust based on concerns
        if quiz_data.skin_concerns:
            if "acne" in quiz_data.skin_concerns:
                priorities["cleanser"] += 0.1
                priorities["serum"] += 0.1
            if "aging" in quiz_data.skin_concerns:
                priorities["serum"] += 0.1
                priorities["moisturizer"] += 0.1
        
        return priorities
    
    def _generate_reasoning(self, product: models.Product, quiz_data: schemas.SkinQuizCreate,
                           skin_analysis: Dict[str, Any]) -> str:
        """Generate reasoning for product recommendation"""
        reasons = []
        
        if product.skin_type and product.skin_type.lower() == quiz_data.skin_type.lower():
            reasons.append(f"Perfect for {quiz_data.skin_type} skin")
        
        if product.skin_concerns and quiz_data.skin_concerns:
            common_concerns = set(product.skin_concerns) & set(quiz_data.skin_concerns)
            if common_concerns:
                concerns_str = ", ".join(common_concerns)
                reasons.append(f"Targets your concerns: {concerns_str}")
        
        if product.rating and product.rating >= 4:
            reasons.append(f"Highly rated ({product.rating}/5 stars)")
        
        if not reasons:
            reasons.append("Good general option for your skin type")
        
        return " | ".join(reasons)
    
    def _generate_routine_suggestions(self, quiz_data: schemas.SkinQuizCreate,
                                    recommendations: List[schemas.ProductRecommendation]) -> List[str]:
        """Generate routine suggestions based on recommendations"""
        suggestions = []
        
        # Categorize products
        cleansers = [r for r in recommendations if r.product.category.lower() == "cleanser"]
        moisturizers = [r for r in recommendations if r.product.category.lower() == "moisturizer"]
        serums = [r for r in recommendations if r.product.category.lower() == "serum"]
        sunscreens = [r for r in recommendations if r.product.category.lower() == "sunscreen"]
        
        # Morning routine suggestions
        morning_steps = []
        if cleansers:
            morning_steps.append("Gentle cleanser")
        if serums:
            morning_steps.append("Targeted serum")
        if moisturizers:
            morning_steps.append("Moisturizer")
        if sunscreens:
            morning_steps.append("SPF protection")
        
        if morning_steps:
            suggestions.append(f"Morning: {' → '.join(morning_steps)}")
        
        # Evening routine suggestions
        evening_steps = []
        if cleansers:
            evening_steps.append("Double cleanse")
        if serums:
            evening_steps.append("Treatment serum")
        if moisturizers:
            evening_steps.append("Night moisturizer")
        
        if evening_steps:
            suggestions.append(f"Evening: {' → '.join(evening_steps)}")
        
        # Special suggestions based on concerns
        if quiz_data.skin_concerns and "acne" in quiz_data.skin_concerns:
            suggestions.append("Consider spot treatment for active breakouts")
        
        if quiz_data.skin_concerns and "aging" in quiz_data.skin_concerns:
            suggestions.append("Add retinol gradually (2-3 times per week)")
        
        return suggestions
