#!/usr/bin/env python3
"""
Test script for AI integration
Run this to verify OpenAI API connectivity and AI service functionality
"""

import asyncio
import os
import sys
from pathlib import Path

# Add the backend directory to Python path
backend_dir = Path(__file__).parent
sys.path.insert(0, str(backend_dir))

from config import settings
from services.ai_service import ai_service

async def test_openai_connection():
    """Test OpenAI API connection"""
    print("🔍 Testing OpenAI API connection...")
    
    if not settings.OPENAI_API_KEY:
        print("❌ OpenAI API key not found in config")
        return False
    
    try:
        import openai
        openai.api_key = settings.OPENAI_API_KEY
        
        # Test with a simple completion
        response = await openai.ChatCompletion.acreate(
            model="gpt-4",
            messages=[
                {"role": "user", "content": "Hello! Can you respond with 'AI connection successful'?"}
            ],
            max_tokens=10
        )
        
        result = response.choices[0].message.content.strip()
        print(f"✅ OpenAI API connection successful!")
        print(f"   Response: {result}")
        return True
        
    except Exception as e:
        print(f"❌ OpenAI API connection failed: {e}")
        return False

async def test_ai_service():
    """Test AI service functionality"""
    print("\n🔍 Testing AI service...")
    
    try:
        # Test service initialization
        print("   Testing service initialization...")
        if hasattr(ai_service, 'azure_client') or hasattr(ai_service, 'skin_tone_model'):
            print("   ✅ AI service initialized successfully")
        else:
            print("   ⚠️  AI service has limited functionality")
        
        # Test fallback response generation
        print("   Testing fallback response generation...")
        from routers.ai import generate_fallback_response
        
        test_profile = {
            "skin_type": "combination",
            "concerns": ["acne", "dryness"]
        }
        
        response = generate_fallback_response("What routine should I use?", test_profile)
        print(f"   ✅ Fallback response generated: {response[:50]}...")
        
        return True
        
    except Exception as e:
        print(f"   ❌ AI service test failed: {e}")
        return False

async def test_ai_router():
    """Test AI router functionality"""
    print("\n🔍 Testing AI router...")
    
    try:
        from routers.ai import create_system_prompt, create_specialized_prompt
        
        # Test prompt creation
        test_profile = {
            "skin_type": "oily",
            "skin_tone": "medium",
            "face_shape": "round",
            "piercings": ["nose"],
            "concerns": ["acne"],
            "age": 25,
            "lifestyle": "active",
            "budget": "moderate"
        }
        
        system_prompt = create_system_prompt(test_profile)
        print(f"   ✅ System prompt created ({len(system_prompt)} characters)")
        
        specialized_prompt = create_specialized_prompt(test_profile, "How to treat acne?")
        print(f"   ✅ Specialized prompt created ({len(specialized_prompt)} characters)")
        
        return True
        
    except Exception as e:
        print(f"   ❌ AI router test failed: {e}")
        return False

async def main():
    """Run all tests"""
    print("🚀 Starting AI Integration Tests...\n")
    
    tests = [
        ("OpenAI Connection", test_openai_connection),
        ("AI Service", test_ai_service),
        ("AI Router", test_ai_router)
    ]
    
    results = []
    
    for test_name, test_func in tests:
        try:
            result = await test_func()
            results.append((test_name, result))
        except Exception as e:
            print(f"❌ {test_name} test crashed: {e}")
            results.append((test_name, False))
    
    # Summary
    print("\n" + "="*50)
    print("📊 TEST RESULTS SUMMARY")
    print("="*50)
    
    passed = 0
    total = len(results)
    
    for test_name, result in results:
        status = "✅ PASS" if result else "❌ FAIL"
        print(f"{test_name:20} {status}")
        if result:
            passed += 1
    
    print("="*50)
    print(f"Overall: {passed}/{total} tests passed")
    
    if passed == total:
        print("🎉 All tests passed! AI integration is ready.")
    else:
        print("⚠️  Some tests failed. Check the errors above.")
    
    return passed == total

if __name__ == "__main__":
    # Run the tests
    success = asyncio.run(main())
    sys.exit(0 if success else 1)
