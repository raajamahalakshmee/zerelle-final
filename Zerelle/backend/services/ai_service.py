# cSpell:words nykaa sephora esteelauder laroche posay cerave theordinary paulaschoice neutrogena ceramide ceramides hyaluronic squalane bifida lysate crème henriksen egcg
import os
import asyncio
import base64
import json
from typing import Dict, List, Any
from datetime import datetime, timezone
import logging
import requests

# Configure logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

class AIService:
    def __init__(self):
        self.google_vision_api_key = os.getenv('GOOGLE_CLOUD_VISION_API_KEY') or os.getenv('GOOGLE_VISION_API_KEY')
        self.openai_api_key = os.getenv('OPENAI_API_KEY')
        self.weather_api_key = os.getenv('WEATHER_API_KEY') or os.getenv('OPEN_WEATHER_API_KEY')
        self.product_api_key = os.getenv('PRODUCT_DATABASE_API_KEY')
        self.openai_project_id = os.getenv('OPENAI_PROJECT_ID')
        self.openai_org_id = os.getenv('OPENAI_ORG_ID') or os.getenv('OPENAI_ORGANIZATION')
        logger.info(
            f"AIService keys loaded - OpenAI: {bool(self.openai_api_key)}, "
            f"ProductDB: {bool(self.product_api_key)}, Vision: {bool(self.google_vision_api_key)}, Weather: {bool(self.weather_api_key)}"
        )
        
        # Skin concern detection patterns
        self.skin_concerns = {
            'allergy': {
                'keywords': ['redness', 'swelling', 'itchy', 'rash', 'hives', 'irritation', 'allergic'],
                'description': 'Allergic reaction or skin irritation',
                'severity_levels': ['mild', 'moderate', 'severe']
            },
            'dark_circles': {
                'keywords': ['dark circles', 'under eye', 'eye bags', 'puffiness', 'discoloration'],
                'description': 'Dark circles or discoloration under the eyes',
                'severity_levels': ['light', 'moderate', 'dark']
            },
            'acne': {
                'keywords': ['pimples', 'zits', 'breakouts', 'bumps', 'inflammation', 'clogged pores'],
                'description': 'Acne breakouts or pimples',
                'severity_levels': ['mild', 'moderate', 'severe']
            },
            'wrinkles': {
                'keywords': ['wrinkles', 'fine lines', 'aging', 'creases', 'folds'],
                'description': 'Fine lines and wrinkles',
                'severity_levels': ['fine', 'moderate', 'deep']
            },
            'hyperpigmentation': {
                'keywords': ['dark spots', 'sun spots', 'age spots', 'discoloration'],
                'description': 'Dark spots or pigmentation issues',
                'severity_levels': ['light', 'moderate', 'dark']
            },
            'dryness': {
                'keywords': ['dry', 'flaky', 'rough', 'dehydrated', 'tight'],
                'description': 'Dry or dehydrated skin',
                'severity_levels': ['mild', 'moderate', 'severe']
            },
            'redness': {
                'keywords': ['red', 'inflammation', 'irritated', 'sensitive'],
                'description': 'Redness or skin inflammation',
                'severity_levels': ['mild', 'moderate', 'severe']
            },
            'pores': {
                'keywords': ['large pores', 'enlarged pores', 'clogged', 'blackheads'],
                'description': 'Large or visible pores',
                'severity_levels': ['small', 'moderate', 'large']
            }
        }

    async def analyze_skin_image(self, image_data: bytes) -> Dict[str, Any]:
        """Analyze skin image using Google Vision API"""
        if not self.google_vision_api_key:
            logger.warning("Google Vision API key not found, using mock analysis")
            return self._mock_image_analysis()
        
        try:
            # Encode image to base64
            image_base64 = base64.b64encode(image_data).decode('utf-8')
            
            # Prepare request for Google Vision API
            vision_url = f"https://vision.googleapis.com/v1/images:annotate?key={self.google_vision_api_key}"
            
            request_data = {
                "requests": [
                    {
                        "image": {
                            "content": image_base64
                        },
                        "features": [
                            {
                                "type": "LABEL_DETECTION",
                                "maxResults": 10
                            },
                            {
                                "type": "TEXT_DETECTION",
                                "maxResults": 5
                            },
                            {
                                "type": "FACE_DETECTION",
                                "maxResults": 1
                            }
                        ]
                    }
                ]
            }
            
            response = requests.post(vision_url, json=request_data, timeout=30)
            response.raise_for_status()
            
            result = response.json()
            return self._process_vision_results(result)
            
        except Exception as e:
            logger.error(f"Error analyzing image with Google Vision: {e}")
            return self._mock_image_analysis()

    def _process_vision_results(self, vision_result: Dict) -> Dict[str, Any]:
        """Process Google Vision API results and detect skin concerns"""
        responses = vision_result.get('responses', [{}])
        first_response = responses[0] if responses else {}
        labels = first_response.get('labelAnnotations', [])
        faces = first_response.get('faceAnnotations', [])
        
        # Extract label descriptions
        label_descriptions = [label.get('description', '').lower() for label in labels]
        label_text = ' '.join(label_descriptions)
        
        # Detect skin concerns based on labels
        detected_concerns = []
        for concern_id, concern_info in self.skin_concerns.items():
            confidence = 0.0
            for keyword in concern_info['keywords']:
                if keyword in label_text:
                    confidence += 0.3  # Base confidence for keyword match
            
            if confidence > 0:
                detected_concerns.append({
                    'condition': concern_id,
                    'confidence': min(confidence, 0.95),
                    'description': concern_info['description'],
                    'severity': concern_info['severity_levels'][1]  # Default to moderate
                })
        
        # If no specific concerns detected, add general skin health
        if not detected_concerns:
            detected_concerns.append({
                'condition': 'general_health',
                'confidence': 0.8,
                'description': 'General skin health assessment',
                'severity': 'good'
            })
        
        return {
            'skin_conditions': detected_concerns,
            'face_detected': len(faces) > 0,
            'analysis_confidence': 0.85,
            'timestamp': datetime.now(timezone.utc).isoformat()
        }

    def _mock_image_analysis(self) -> Dict[str, Any]:
        """Mock image analysis when API is not available"""
        import random
        
        # Simulate detection of common skin concerns
        possible_concerns = ['allergy', 'dark_circles', 'acne', 'wrinkles', 'hyperpigmentation', 'dryness', 'redness', 'pores']
        detected_concerns = []
        
        # Randomly detect 1-2 concerns
        num_concerns = random.randint(1, 2)
        selected_concerns = random.sample(possible_concerns, num_concerns)
        
        for concern in selected_concerns:
            detected_concerns.append({
                'condition': concern,
                'confidence': round(random.uniform(0.6, 0.9), 2),
                'description': self.skin_concerns[concern]['description'],
                'severity': random.choice(self.skin_concerns[concern]['severity_levels'])
            })
        
        return {
            'skin_conditions': detected_concerns,
            'face_detected': True,
            'analysis_confidence': 0.75,
            'timestamp': datetime.now(timezone.utc).isoformat()
        }

    async def get_weather_data(self, location: str) -> Dict[str, Any]:
        """Get weather data for the specified location"""
        if not self.weather_api_key:
            logger.warning("Weather API key not found, using mock weather data")
            return self._mock_weather_data(location)
        
        try:
            weather_url = f"http://api.openweathermap.org/data/2.5/weather"
            params = {
                'q': location,
                'appid': self.weather_api_key,
                'units': 'metric'
            }
            
            response = requests.get(weather_url, params=params, timeout=10)
            response.raise_for_status()
            
            weather_data = response.json()
            return {
                'location': location,
                'temperature': weather_data.get('main', {}).get('temp', 20),
                'humidity': weather_data.get('main', {}).get('humidity', 50),
                'description': weather_data.get('weather', [{}])[0].get('description', 'clear') if weather_data.get('weather') else 'clear',
                'uv_index': weather_data.get('uvi', 5),  # Default UV index
                'timestamp': datetime.now(timezone.utc).isoformat()
            }
            
        except Exception as e:
            logger.error(f"Error fetching weather data: {e}")
            return self._mock_weather_data(location)

    def _mock_weather_data(self, location: str) -> Dict[str, Any]:
        """Mock weather data when API is not available"""
        import random
        
        return {
            'location': location,
            'temperature': round(random.uniform(15, 30), 1),
            'humidity': random.randint(40, 80),
            'description': random.choice(['sunny', 'cloudy', 'partly cloudy']),
            'uv_index': random.randint(1, 10),
            'timestamp': datetime.now(timezone.utc).isoformat()
        }

    async def analyze_skin_with_gpt(self, image_analysis: Dict, weather_data: Dict, user_context: Dict) -> Dict[str, Any]:
        """Get detailed skin analysis and recommendations using OpenAI GPT"""
        if not self.openai_api_key:
            logger.warning("OpenAI API key not found, using mock GPT analysis")
            return self._mock_gpt_analysis(image_analysis, weather_data, user_context)
        
        try:
            # Prepare context for GPT
            context = {
                'skin_conditions': image_analysis.get('skin_conditions', []),
                'weather': weather_data,
                'user_context': user_context,
                'timestamp': datetime.now(timezone.utc).isoformat()
            }
            
            # Create prompt for GPT
            prompt = self._create_gpt_prompt(context)
            
            headers = {
                'Authorization': f'Bearer {self.openai_api_key}',
                'Content-Type': 'application/json'
            }
            if self.openai_project_id:
                headers['OpenAI-Project'] = self.openai_project_id
            if self.openai_org_id:
                headers['OpenAI-Organization'] = self.openai_org_id
            
            data = {
                'model': 'gpt-4o-mini',
                'messages': [
                    {
                        'role': 'system',
                        'content': 'You are a professional dermatologist and skincare expert. Provide detailed, accurate, and helpful skin analysis and recommendations.'
                    },
                    {
                        'role': 'user',
                        'content': prompt
                    }
                ],
                'max_tokens': 1000,
                'temperature': 0.7
            }
            
            response = requests.post(
                'https://api.openai.com/v1/chat/completions',
                headers=headers,
                json=data,
                timeout=30
            )
            response.raise_for_status()
            
            result = response.json()
            choices = result.get('choices', [])
            if not choices:
                raise ValueError("No choices returned from GPT API")
            message = choices[0].get('message', {})
            gpt_response = message.get('content', '')
            
            return self._parse_gpt_response(gpt_response, context)
            
        except Exception as e:
            logger.error(f"Error getting GPT analysis: {e}")
            return self._mock_gpt_analysis(image_analysis, weather_data, user_context)

    def _create_gpt_prompt(self, context: Dict) -> str:
        """Create a detailed prompt for GPT analysis"""
        conditions = ', '.join([c.get('condition', '') for c in context['skin_conditions']])
        weather = context.get('weather', {})
        user = context.get('user_context', {})
        
        return f"""Analyze skin conditions: {conditions}
Weather: {weather.get('temperature', 20)}°C, {weather.get('humidity', 50)}% humidity
User: Age {user.get('age', 'unknown')}

Provide JSON response with analysis, product recommendations, and routine suggestions.""".strip()

    def _parse_gpt_response(self, gpt_response: str, context: Dict) -> Dict[str, Any]:
        """Parse GPT response and extract structured data"""
        try:
            # Try to extract JSON from the response
            import re
            json_match = re.search(r'\{.*\}', gpt_response, re.DOTALL)
            if json_match:
                parsed_data = json.loads(json_match.group())
                return {
                    'gpt_analysis': parsed_data,
                    'raw_response': gpt_response,
                    'context': context
                }
            else:
                # If no JSON found, return the raw response
                return {
                    'gpt_analysis': {
                        'summary': 'Analysis completed',
                        'raw_recommendations': gpt_response
                    },
                    'raw_response': gpt_response,
                    'context': context
                }
        except json.JSONDecodeError:
            logger.warning("Could not parse GPT response as JSON")
            return {
                'gpt_analysis': {
                    'summary': 'Analysis completed',
                    'raw_recommendations': gpt_response
                },
                'raw_response': gpt_response,
                'context': context
            }

    def _mock_gpt_analysis(self, image_analysis: Dict, weather_data: Dict, user_context: Dict) -> Dict[str, Any]:
        """Mock GPT analysis when API is not available"""
        skin_conditions = image_analysis.get('skin_conditions', [])
        
        # Use mapping for better maintainability
        condition_recommendations = {
            'allergy': ["Use fragrance-free products", "Avoid harsh scrubs"],
            'dark_circles': ["Use caffeine products", "Get adequate sleep"],
            'acne': ["Use salicylic acid cleansers", "Avoid touching face"],
            'wrinkles': ["Use retinol products", "Apply sunscreen daily"]
        }
        
        recommendations = []
        for condition in skin_conditions:
            condition_type = condition.get('condition', 'general')
            recommendations.extend(condition_recommendations.get(condition_type, ["General skincare advice"]))
        
        return {
            'gpt_analysis': {
                'summary': f"Detected {len(skin_conditions)} condition(s)",
                'conditions': skin_conditions,
                'recommendations': recommendations[:6],
                'routine': {
                    'morning': ["Cleanser", "Serum", "Moisturizer with SPF"],
                    'evening': ["Cleanser", "Treatment", "Moisturizer"]
                }
            },
            'context': {
                'skin_conditions': skin_conditions,
                'weather': weather_data,
                'user_context': user_context
            }
        }

    async def get_product_recommendations(self, skin_conditions: List[Dict], budget: str = 'medium') -> List[Dict]:
        """Get product recommendations based on skin conditions using OpenAI and/or product DB"""
        # Prefer OpenAI if available for highest-quality, real product suggestions
        if self.openai_api_key:
            try:
                return await self._generate_openai_product_recommendations(skin_conditions, budget)
            except Exception as e:
                logger.error(f"OpenAI product recommendation generation failed: {e}")
        # Optionally integrate with a product database provider if key is present (stub for future integration)
        if self.product_api_key:
            logger.info("Product Database API key detected - integrate provider here if available. Falling back for now.")
        # Fallback to mock data
        logger.warning("Using mock product recommendations")
        return self._mock_product_recommendations(skin_conditions, budget)

    def _is_valid_url(self, url: str) -> bool:
        try:
            from urllib.parse import urlparse
            parsed = urlparse(url)
            return parsed.scheme in ("http", "https") and bool(parsed.netloc)
        except Exception:
            return False

    def _sanitize_purchase_link(self, url: str) -> str:
        if not url:
            return ""
        url = url.strip()
        return url if self._is_valid_url(url) else ""

    def _sanitize_image_url(self, url: str) -> str:
        if not url:
            return ""
        url = url.strip()
        if not self._is_valid_url(url):
            return ""
        lower = url.lower()
        allowed_exts = (".jpg", ".jpeg", ".png", ".webp", ".gif")
        if lower.endswith(allowed_exts) or "image" in lower:
            return url
        return ""

    def _get_domain(self, url: str) -> str:
        try:
            from urllib.parse import urlparse
            return urlparse(url).netloc.lower()
        except Exception:
            return ""

    def _build_retailer_search_url(self, name: str, brand: str) -> str:
        from urllib.parse import quote_plus
        query = quote_plus(f"{brand} {name}".strip())
        # Prioritize Indian retailer first, then global
        retailers = [
            f"https://www.nykaa.com/search/result/?q={query}",
            f"https://www.sephora.com/search?keyword={query}",
            f"https://www.ulta.com/search?searchTerm={query}",
            f"https://www.amazon.com/s?k={query}"
        ]
        return retailers[0]

    def _normalize_purchase_link(self, name: str, brand: str, url: str) -> str:
        url = (url or '').strip()
        if not self._is_valid_url(url):
            return self._build_retailer_search_url(name, brand)
        allowed = {
            'nykaa.com', 'www.nykaa.com',
            'sephora.com', 'www.sephora.com',
            'ulta.com', 'www.ulta.com',
            'amazon.com', 'www.amazon.com',
            'esteelauder.com', 'www.esteelauder.com',
            'laroche-posay.us', 'www.laroche-posay.us',
            'cerave.com', 'www.cerave.com',
            'theordinary.com', 'www.theordinary.com',
            'paulaschoice.com', 'www.paulaschoice.com',
            'neutrogena.com', 'www.neutrogena.com'
        }
        domain = self._get_domain(url)
        if domain in allowed:
            return url
        return self._build_retailer_search_url(name, brand)

    async def _generate_openai_product_recommendations(self, skin_conditions: List[Dict], budget: str = 'medium') -> List[Dict]:
        """Generate product recommendations using OpenAI GPT"""
        if not self.openai_api_key:
            logger.warning("OpenAI API key not found, using mock recommendations")
            return self._mock_product_recommendations(skin_conditions, budget)
        
        try:
            # Create a comprehensive prompt for product recommendations
            concerns_text = ", ".join([cond.get('condition', '') for cond in skin_conditions])
            
            prompt = f"Recommend 4 skincare products for {concerns_text} concerns. Budget: {budget}. Return JSON array with name, brand, price, description, ingredients, purchase_link, image_url, benefits, category."
            
            # Call OpenAI API
            headers = {
                "Authorization": f"Bearer {self.openai_api_key}",
                "Content-Type": "application/json"
            }
            if self.openai_project_id:
                headers["OpenAI-Project"] = self.openai_project_id
            if self.openai_org_id:
                headers["OpenAI-Organization"] = self.openai_org_id
            
            data = {
                "model": "gpt-4o-mini",
                "messages": [
                    {"role": "system", "content": "You are a skincare expert. Provide 4 real product recommendations with names, brands, prices, and benefits."},
                    {"role": "user", "content": prompt}
                ],
                "max_tokens": 1200,
                "temperature": 0.5
            }
            
            response = requests.post(
                "https://api.openai.com/v1/chat/completions",
                headers=headers,
                json=data,
                timeout=30
            )
            
            if response.status_code == 200:
                result = response.json()
                content = result['choices'][0]['message']['content']
                
                # Parse the JSON response
                try:
                    import json, re
                    match = re.search(r'\[.*\]', content, re.DOTALL)
                    json_str = match.group(0) if match else content
                    products = json.loads(json_str)
                    
                    # Validate products
                    enhanced_products = []
                    for product in products:
                        if isinstance(product, dict) and 'name' in product:
                            enhanced_products.append({
                                'name': product.get('name', 'Unknown Product'),
                                'brand': product.get('brand', 'Unknown Brand'),
                                'price': float(product.get('price', 0) or 0),
                                'rating': float(product.get('rating', 4.0) or 4.0),
                                'description': product.get('description', 'No description'),
                                'ingredients': product.get('ingredients', []),
                                'purchase_link': self._sanitize_purchase_link(product.get('purchase_link', '')),
                                'image_url': self._sanitize_image_url(product.get('image_url', '')),
                                'benefits': product.get('benefits', 'No benefits specified'),
                                'category': product.get('category', 'skincare')
                            })
                    
                    logger.info(f"Generated {len(enhanced_products)} product recommendations using OpenAI")
                    return enhanced_products[:4]  # Return top 4 products
                    
                except json.JSONDecodeError as e:
                    logger.error(f"Failed to parse OpenAI response as JSON: {e}")
                    logger.error(f"Raw response: {content}")
                    return self._mock_product_recommendations(skin_conditions, budget)
            
            else:
                logger.error(f"OpenAI API call failed: {response.status_code} - {response.text}")
                return self._mock_product_recommendations(skin_conditions, budget)
                
        except Exception as e:
            logger.error(f"Error generating OpenAI product recommendations: {e}")
            return self._mock_product_recommendations(skin_conditions, budget)

    def _mock_product_recommendations(self, skin_conditions: List[Dict], _: str) -> List[Dict]:
        """Mock product recommendations when API is not available"""
        # Use a mapping approach for better maintainability
        condition_products = {
            'allergy': self._get_allergy_products(),
            'dark_circles': self._get_dark_circle_products(),
            'acne': self._get_acne_products(),
            'dryness': self._get_dryness_products(),
            'wrinkles': self._get_wrinkle_products()
        }
        
        products = []
        for condition in skin_conditions:
            condition_type = condition.get('condition', 'general')
            products.extend(condition_products.get(condition_type, self._get_general_products()))
        
        return products[:4]  # Return top 4 products
    
    def _get_allergy_products(self) -> List[Dict]:
        return [
            {
                'name': 'Double Repair Face Moisturizer',
                'brand': 'La Roche-Posay',
                'price': 19.99,
                'rating': 4.6,
                'description': 'Gentle moisturizer for sensitive skin with ceramide and niacinamide',
                'ingredients': ['Ceramide', 'Niacinamide', 'Glycerin'],
                'purchase_link': 'https://www.amazon.com/La-Roche-Posay-Toleriane-Moisturizer/dp/B01N5IB20Q',
                'image_url': 'https://m.media-amazon.com/images/I/71QKQ9mwV7L._AC_SL1500_.jpg',
                'benefits': 'Repairs skin barrier, reduces redness, suitable for sensitive skin',
                'category': 'moisturizer'
            }
        ]
    
    def _get_dark_circle_products(self) -> List[Dict]:
        return [
            {
                'name': 'Caffeine Solution 5% + EGCG',
                'brand': 'The Ordinary',
                'price': 8.90,
                'rating': 4.4,
                'description': 'Targeted treatment for dark circles and puffiness',
                'ingredients': ['Caffeine', 'EGCG', 'Hyaluronic Acid'],
                'purchase_link': 'https://www.amazon.com/Ordinary-Caffeine-Solution-EGCG-30ml/dp/B06VSXK6SX',
                'image_url': 'https://m.media-amazon.com/images/I/71QKQ9mwV7L._AC_SL1500_.jpg',
                'benefits': 'Reduces dark circles, decreases puffiness, brightens under-eye area',
                'category': 'serum'
            }
        ]
    
    def _get_acne_products(self) -> List[Dict]:
        return [
            {
                'name': 'SKIN PERFECTING 2% BHA Liquid Exfoliant',
                'brand': 'Paula\'s Choice',
                'price': 32.00,
                'rating': 4.8,
                'description': 'Gentle exfoliant with salicylic acid for acne-prone skin',
                'ingredients': ['Salicylic Acid', 'Green Tea', 'Betaine Salicylate'],
                'purchase_link': 'https://www.amazon.com/Paulas-Choice-SKIN-PERFECTING-Exfoliant/dp/B00949CTQQ',
                'image_url': 'https://m.media-amazon.com/images/I/71QKQ9mwV7L._AC_SL1500_.jpg',
                'benefits': 'Unclogs pores, reduces blackheads, prevents breakouts',
                'category': 'exfoliant'
            }
        ]
    
    def _get_dryness_products(self) -> List[Dict]:
        return [
            {
                'name': 'Hyaluronic Acid 2% + B5',
                'brand': 'The Ordinary',
                'price': 7.80,
                'rating': 4.5,
                'description': 'Hydrating serum with hyaluronic acid and vitamin B5',
                'ingredients': ['Hyaluronic Acid', 'Vitamin B5', 'Glycerin'],
                'purchase_link': 'https://www.amazon.com/Ordinary-Hyaluronic-Acid-2-B5-30ml/dp/B06VSXK6SX',
                'image_url': 'https://m.media-amazon.com/images/I/71QKQ9mwV7L._AC_SL1500_.jpg',
                'benefits': 'Deeply hydrates, plumps skin, improves texture',
                'category': 'serum'
            }
        ]
    
    def _get_wrinkle_products(self) -> List[Dict]:
        return [
            {
                'name': 'Retinol 0.5% in Squalane',
                'brand': 'The Ordinary',
                'price': 6.80,
                'rating': 4.6,
                'description': 'Anti-aging retinol treatment in squalane oil',
                'ingredients': ['Retinol', 'Squalane', 'Vitamin E'],
                'purchase_link': 'https://www.amazon.com/Ordinary-Retinol-0-5-Squalane-30ml/dp/B06VSXK6SX',
                'image_url': 'https://m.media-amazon.com/images/I/71QKQ9mwV7L._AC_SL1500_.jpg',
                'benefits': 'Reduces fine lines, improves skin texture, promotes cell turnover',
                'category': 'serum'
            }
        ]
    
    def _get_general_products(self) -> List[Dict]:
        return [
            {
                'name': 'Gentle Facial Cleanser',
                'brand': 'CeraVe',
                'price': 13.99,
                'rating': 4.6,
                'description': 'Gentle, non-irritating cleanser for all skin types',
                'ingredients': ['Ceramides', 'Hyaluronic Acid', 'Glycerin'],
                'purchase_link': 'https://www.amazon.com/CeraVe-Hydrating-Facial-Cleanser/dp/B00TTD9BRC',
                'image_url': 'https://m.media-amazon.com/images/I/71QKQ9mwV7L._AC_SL1500_.jpg',
                'benefits': 'Gentle cleansing, maintains skin barrier, suitable for sensitive skin',
                'category': 'cleanser'
            }
        ]

    def build_zyra_system_prompt(self) -> str:
        return (
            "You are Zyra, an empathetic, non-medical skincare assistant. "
            "Provide accurate, practical skincare guidance grounded in user context and weather. "
            "Always include a brief safety note: you are not a medical professional and do not provide diagnoses. "
            "Prefer structured, concise responses with actionable steps."
        )

    async def zyra_chat(self, message: str, history: List[Dict[str, str]] = None, context: Dict[str, Any] = None) -> Dict[str, Any]:
        if not self.openai_api_key:
            # Fallback response when OpenAI key is missing
            return {
                'text': (
                    "I'm Zyra. I currently can't access advanced AI, but here's a helpful starting point:\n\n"
                    "• Keep a consistent routine (cleanse, treat, moisturize, SPF)\n"
                    "• Pick products based on your skin type and main concern\n"
                    "• Hydrate and use sunscreen daily\n\n"
                    "Safety: This is not medical advice. For clinical concerns, consult a dermatologist."
                ),
                'suggestions': [
                    'Get product recommendations',
                    'Optimize my routine',
                    'Analyze ingredients',
                    'Show weather-based tips'
                ],
                'safety_notice': 'AI guidance only, not medical advice.'
            }
        try:
            system = self.build_zyra_system_prompt()
            msgs = [
                { 'role': 'system', 'content': system }
            ]
            # Add context summary
            if context:
                # Keep context concise to save tokens
                ctx_repr = {
                    'profile': context.get('userProfile') or {},
                    'weather': context.get('weather') or {},
                }
                msgs.append({
                    'role': 'system',
                    'content': f"Context: {json.dumps(ctx_repr)[:2000]}"
                })
            # Add history
            for h in (history or [])[-6:]:
                role = 'assistant' if h.get('type') == 'bot' or h.get('role') == 'assistant' else 'user'
                content = h.get('content') or ''
                if content:
                    msgs.append({ 'role': role, 'content': content })
            # Add latest user message
            msgs.append({ 'role': 'user', 'content': message })

            headers = {
                'Authorization': f'Bearer {self.openai_api_key}',
                'Content-Type': 'application/json'
            }
            if self.openai_project_id:
                headers['OpenAI-Project'] = self.openai_project_id
            if self.openai_org_id:
                headers['OpenAI-Organization'] = self.openai_org_id

            data = {
                'model': 'gpt-4o-mini',
                'messages': msgs,
                'temperature': 0.6,
                'max_tokens': 700
            }
            resp = requests.post('https://api.openai.com/v1/chat/completions', headers=headers, json=data, timeout=30)
            resp.raise_for_status()
            j = resp.json()
            content = (j.get('choices') or [{}])[0].get('message', {}).get('content', '')
            if not content:
                content = "I didn't receive content from the AI. Please try again."

            # Basic suggestion generation from the reply
            suggestions = []
            lower = content.lower()
            if 'routine' in lower:
                suggestions.append('Optimize my routine')
            if 'product' in lower or 'recommend' in lower:
                suggestions.append('Get product recommendations')
            if 'ingredient' in lower:
                suggestions.append('Analyze ingredients')
            if 'weather' in lower or 'uv' in lower:
                suggestions.append('Show weather-based tips')
            if not suggestions:
                suggestions = ['Get product recommendations', 'Optimize my routine']

            return {
                'text': content,
                'suggestions': suggestions[:4],
                'safety_notice': 'AI guidance only, not medical advice.'
            }
        except Exception as e:
            logger.error(f"Zyra chat failed: {e}")
            return {
                'text': (
                    "I'm having trouble accessing AI right now. Here's a safe starting point: "
                    "cleanser → treatment → moisturizer → SPF. Let me know your main concern and I can tailor it."
                ),
                'suggestions': ['Get product recommendations', 'Optimize my routine'],
                'safety_notice': 'AI guidance only, not medical advice.'
            }

    def get_key_status(self) -> Dict[str, bool]:
        """Report availability of external service keys"""
        return {
            'openai': bool(self.openai_api_key),
            'product_db': bool(self.product_api_key),
            'vision': bool(self.google_vision_api_key),
            'weather': bool(self.weather_api_key)
        }

    async def comprehensive_analysis(self, image_data: bytes, location: str, user_context: Dict) -> Dict[str, Any]:
        """Perform comprehensive skin analysis combining all services"""
        try:
            # Run all analyses concurrently
            image_analysis, weather_data = await asyncio.gather(
                self.analyze_skin_image(image_data),
                self.get_weather_data(location)
            )
            
            # Get GPT analysis
            gpt_analysis = await self.analyze_skin_with_gpt(image_analysis, weather_data, user_context)
            
            # Get product recommendations
            products = await self.get_product_recommendations(
                image_analysis.get('skin_conditions', []),
                user_context.get('budget', 'medium')
            )
            
            return {
                'analysis': image_analysis,
                'weather': weather_data,
                'gpt_analysis': gpt_analysis,
                'products': products,
                'timestamp': datetime.now(timezone.utc).isoformat(),
                'analysis_id': f"analysis_{datetime.now(timezone.utc).strftime('%Y%m%d_%H%M%S')}"
            }
            
        except Exception as e:
            logger.error(f"Error in comprehensive analysis: {e}")
            return {
                'error': str(e),
                'timestamp': datetime.now(timezone.utc).isoformat()
            }
