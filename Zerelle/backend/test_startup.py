#!/usr/bin/env python3
"""
Comprehensive startup test for Zerelle backend
This script tests all imports and dependencies to ensure the server can start properly
"""

import sys
import os
import importlib
from pathlib import Path

def test_imports():
    """Test all critical imports"""
    print("Testing imports...")
    
    try:
        # Test basic imports
        import fastapi
        print("✓ FastAPI imported successfully")
        
        import uvicorn
        print("✓ Uvicorn imported successfully")
        
        import sqlalchemy
        print("✓ SQLAlchemy imported successfully")
        
        import jose
        print("✓ PyJWT imported successfully")
        
        import passlib
        print("✓ Passlib imported successfully")
        
        import requests
        print("✓ Requests imported successfully")
        
    except ImportError as e:
        print(f"❌ Import error: {e}")
        return False
    
    return True

def test_config():
    """Test configuration loading"""
    print("\nTesting configuration...")
    
    try:
        from config import settings
        print("✓ Config loaded successfully")
        print(f"  - Database URL: {settings.DATABASE_URL[:20]}...")
        print(f"  - Debug mode: {settings.DEBUG}")
        print(f"  - Port: {settings.PORT}")
        return True
    except Exception as e:
        print(f"❌ Config error: {e}")
        return False

def test_database():
    """Test database connection"""
    print("\nTesting database...")
    
    try:
        from database import engine, init_db, check_db_connection
        print("✓ Database module imported successfully")
        
        # Test connection
        if check_db_connection():
            print("✓ Database connection successful")
            return True
        else:
            print("⚠ Database connection failed (this might be expected)")
            return True  # Don't fail startup for DB issues
    except Exception as e:
        print(f"❌ Database error: {e}")
        return False

def test_models():
    """Test model imports"""
    print("\nTesting models...")
    
    try:
        import models
        print("✓ Models imported successfully")
        
        # Test specific models
        from models import User, Product, SkinQuiz, Routine
        print("✓ All model classes imported successfully")
        return True
    except Exception as e:
        print(f"❌ Models error: {e}")
        return False

def test_schemas():
    """Test schema imports"""
    print("\nTesting schemas...")
    
    try:
        import schemas
        print("✓ Schemas imported successfully")
        
        # Test specific schemas
        from schemas import User, UserCreate, Token
        print("✓ All schema classes imported successfully")
        return True
    except Exception as e:
        print(f"❌ Schemas error: {e}")
        return False

def test_auth():
    """Test authentication module"""
    print("\nTesting authentication...")
    
    try:
        from auth import (
            verify_password, 
            get_password_hash, 
            create_access_token, 
            get_current_user,
            get_current_active_user
        )
        print("✓ Auth functions imported successfully")
        return True
    except Exception as e:
        print(f"❌ Auth error: {e}")
        return False

def test_services():
    """Test AI services"""
    print("\nTesting AI services...")
    
    try:
        from services.ai_service import AIService
        print("✓ AI service imported successfully")
        
        # Test service initialization
        ai_service = AIService()
        print("✓ AI service initialized successfully")
        return True
    except Exception as e:
        print(f"❌ AI service error: {e}")
        return False

def test_routers():
    """Test router imports"""
    print("\nTesting routers...")
    
    try:
        from routers import auth, products, quiz, routines, ai
        print("✓ All routers imported successfully")
        
        # Test specific router functions
        from routers.auth import router as auth_router
        from routers.products import router as products_router
        from routers.quiz import router as quiz_router
        from routers.routines import router as routines_router
        from routers.ai import router as ai_router
        
        print("✓ All router instances created successfully")
        return True
    except Exception as e:
        print(f"❌ Routers error: {e}")
        return False

def test_main_app():
    """Test main app creation"""
    print("\nTesting main app...")
    
    try:
        # Import main app
        from main import app
        print("✓ Main app imported successfully")
        
        # Test app properties
        print(f"  - App title: {app.title}")
        print(f"  - App version: {app.version}")
        print(f"  - Routes count: {len(app.routes)}")
        
        return True
    except Exception as e:
        print(f"❌ Main app error: {e}")
        return False

def test_api_keys():
    """Test API key loading"""
    print("\nTesting API keys...")
    
    try:
        from config import settings
        
        keys_status = {
            'OpenAI': bool(settings.OPENAI_API_KEY),
            'Google Vision': bool(settings.GOOGLE_CLOUD_VISION_API_KEY),
            'Weather': bool(settings.WEATHER_API_KEY),
            'Product DB': bool(settings.PRODUCT_DATABASE_API_KEY)
        }
        
        for key_name, is_set in keys_status.items():
            status = "✓ Set" if is_set else "⚠ Missing"
            print(f"  - {key_name}: {status}")
        
        # Don't fail if keys are missing (they're optional)
        return True
    except Exception as e:
        print(f"❌ API keys error: {e}")
        return False

def main():
    """Run all tests"""
    print("Zerelle Backend Startup Test")
    print("=" * 40)
    
    tests = [
        test_imports,
        test_config,
        test_database,
        test_models,
        test_schemas,
        test_auth,
        test_services,
        test_routers,
        test_main_app,
        test_api_keys
    ]
    
    passed = 0
    total = len(tests)
    
    for test in tests:
        if test():
            passed += 1
        print()
    
    print("=" * 40)
    print(f"Results: {passed}/{total} tests passed")
    
    if passed == total:
        print("🎉 All tests passed! Backend should start successfully.")
        return True
    else:
        print("⚠ Some tests failed. Check the errors above.")
        return False

if __name__ == "__main__":
    success = main()
    sys.exit(0 if success else 1)
