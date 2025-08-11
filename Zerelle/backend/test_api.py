#!/usr/bin/env python3
"""
Simple API Test Script for Zerelle Backend
Tests basic functionality of the API endpoints
"""

import requests
import json
import time

BASE_SERVER_URL = "http://localhost:8000"
BASE_URL = f"{BASE_SERVER_URL}/api/v1"

def test_health_check():
    """Test the health check endpoint"""
    print("🔍 Testing health check...")
    try:
        response = requests.get(f"{BASE_SERVER_URL}/health")
        if response.status_code == 200:
            print("✅ Health check passed")
            return True
        else:
            print(f"❌ Health check failed: {response.status_code}")
            return False
    except requests.exceptions.ConnectionError:
        print("❌ Could not connect to server. Is it running?")
        return False

def test_products_endpoint():
    """Test the products endpoint"""
    print("🔍 Testing products endpoint...")
    try:
        response = requests.get(f"{BASE_URL}/products/")
        if response.status_code == 200:
            products = response.json()
            print(f"✅ Products endpoint passed - Found {len(products)} products")
            return True
        else:
            print(f"❌ Products endpoint failed: {response.status_code}")
            return False
    except Exception as e:
        print(f"❌ Products endpoint error: {e}")
        return False

def test_auth_endpoints():
    """Test authentication endpoints"""
    print("🔍 Testing authentication endpoints...")
    
    # Test signup
    signup_data = {
        "email": "test@example.com",
        "username": "testuser",
        "password": "testpassword123",
        "full_name": "Test User"
    }
    
    try:
        response = requests.post(f"{BASE_URL}/auth/signup", json=signup_data)
        if response.status_code == 200:
            print("✅ Signup endpoint passed")
        else:
            print(f"❌ Signup endpoint failed: {response.status_code}")
            return False
        
        # Test login
        login_data = {
            "username": "testuser",
            "password": "testpassword123"
        }
        
        response = requests.post(f"{BASE_URL}/auth/login", data=login_data)
        if response.status_code == 200:
            token_data = response.json()
            print("✅ Login endpoint passed")
            
            # Test protected endpoint
            headers = {"Authorization": f"Bearer {token_data['access_token']}"}
            response = requests.get(f"{BASE_URL}/auth/me", headers=headers)
            if response.status_code == 200:
                print("✅ Protected endpoint passed")
                return True
            else:
                print(f"❌ Protected endpoint failed: {response.status_code}")
                return False
        else:
            print(f"❌ Login endpoint failed: {response.status_code}")
            return False
            
    except Exception as e:
        print(f"❌ Authentication test error: {e}")
        return False

def test_quiz_endpoint():
    """Test the quiz endpoint"""
    print("🔍 Testing quiz endpoint...")
    
    # First login to get token
    login_data = {
        "username": "testuser",
        "password": "testpassword123"
    }
    
    try:
        response = requests.post(f"{BASE_URL}/auth/login", data=login_data)
        if response.status_code != 200:
            print("❌ Login failed for quiz test")
            return False
        
        token_data = response.json()
        headers = {"Authorization": f"Bearer {token_data['access_token']}"}
        
        # Test quiz submission
        quiz_data = {
            "skin_type": "combination",
            "skin_concerns": ["acne", "oily"],
            "skin_sensitivity": "moderately_sensitive",
            "climate": "humid_hot",
            "lifestyle_factors": ["stress", "pollution"],
            "current_routine": "Basic cleanser and moisturizer",
            "goals": ["clear skin", "reduce oil"]
        }
        
        response = requests.post(f"{BASE_URL}/quiz/submit", json=quiz_data, headers=headers)
        if response.status_code == 200:
            result = response.json()
            print(f"✅ Quiz endpoint passed - Got {len(result['recommendations'])} recommendations")
            return True
        else:
            print(f"❌ Quiz endpoint failed: {response.status_code}")
            return False
            
    except Exception as e:
        print(f"❌ Quiz test error: {e}")
        return False

def main():
    """Run all tests"""
    print("🧪 Starting Zerelle API Tests...")
    print("=" * 50)
    
    tests = [
        ("Health Check", test_health_check),
        ("Products Endpoint", test_products_endpoint),
        ("Authentication", test_auth_endpoints),
        ("Skin Quiz", test_quiz_endpoint)
    ]
    
    passed = 0
    total = len(tests)
    
    for test_name, test_func in tests:
        print(f"\n📋 Running {test_name} test...")
        if test_func():
            passed += 1
        else:
            print(f"❌ {test_name} test failed")
        # Removed unnecessary delay between tests for better performance
    
    print("\n" + "=" * 50)
    print(f"📊 Test Results: {passed}/{total} tests passed")
    
    if passed == total:
        print("🎉 All tests passed! The API is working correctly.")
    else:
        print("⚠️  Some tests failed. Please check the server logs.")
    
    print("\n💡 You can now:")
    print("   - View API docs at: http://localhost:8000/docs")
    print("   - Test endpoints manually using the interactive docs")
    print("   - Integrate with your frontend application")

if __name__ == "__main__":
    main()
