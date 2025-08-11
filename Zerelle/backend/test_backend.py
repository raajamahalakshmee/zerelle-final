#!/usr/bin/env python3
"""
Simple test script to verify backend functionality
"""

import requests
import json

def test_backend():
    """Test basic backend functionality"""
    base_url = "http://localhost:8000"
    
    print("Testing Zerelle Backend...")
    print("=" * 40)
    
    # Test health endpoint
    try:
        response = requests.get(f"{base_url}/health")
        print(f"Health check: {response.status_code} - {response.json()}")
    except Exception as e:
        print(f"Health check failed: {e}")
        return False
    
    # Test quiz test endpoint
    try:
        response = requests.get(f"{base_url}/api/v1/quiz/test")
        print(f"Quiz test: {response.status_code} - {response.json()}")
    except Exception as e:
        print(f"Quiz test failed: {e}")
    
    # Test API docs
    try:
        response = requests.get(f"{base_url}/docs")
        print(f"API docs: {response.status_code}")
    except Exception as e:
        print(f"API docs failed: {e}")
    
    print("=" * 40)
    print("Backend test completed!")
    return True

if __name__ == "__main__":
    test_backend()
