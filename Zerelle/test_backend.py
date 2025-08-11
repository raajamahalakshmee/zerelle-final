#!/usr/bin/env python3
"""
Simple script to test if the backend server is running
"""

import requests
import sys
import time

def test_backend():
    """Test if the backend server is running and responding"""
    base_url = "http://localhost:8000"
    
    print("Testing backend server...")
    
    # Test health endpoint
    try:
        response = requests.get(f"{base_url}/health", timeout=5)
        if response.status_code == 200:
            print("✅ Backend server is running!")
            print(f"Response: {response.json()}")
            return True
        else:
            print(f"❌ Backend responded with status {response.status_code}")
            return False
    except requests.exceptions.ConnectionError:
        print("❌ Could not connect to backend server")
        print("Make sure the server is running on http://localhost:8000")
        return False
    except requests.exceptions.Timeout:
        print("❌ Backend server is not responding (timeout)")
        return False
    except Exception as e:
        print(f"❌ Error testing backend: {e}")
        return False

def test_quiz_endpoint():
    """Test the quiz submission endpoint"""
    base_url = "http://localhost:8000"
    
    print("\nTesting quiz endpoint...")
    
    quiz_data = {
        "skinType": "combination",
        "concerns": ["acne"],
        "skinTone": "medium",
        "undertone": "warm",
        "faceShape": "oval",
        "piercings": ["ear_lobe"]
    }
    
    try:
        response = requests.post(f"{base_url}/api/v1/quiz/submit", json=quiz_data, timeout=10)
        if response.status_code == 200:
            print("✅ Quiz endpoint is working!")
            result = response.json()
            print(f"Got {len(result.get('recommendations', []))} recommendations")
            return True
        else:
            print(f"❌ Quiz endpoint failed with status {response.status_code}")
            print(f"Response: {response.text}")
            return False
    except requests.exceptions.ConnectionError:
        print("❌ Could not connect to quiz endpoint")
        return False
    except Exception as e:
        print(f"❌ Error testing quiz endpoint: {e}")
        return False

if __name__ == "__main__":
    print("Zerelle Backend Test")
    print("=" * 30)
    
    # Test basic connectivity
    if test_backend():
        # Test quiz functionality
        test_quiz_endpoint()
    else:
        print("\nTo start the backend server:")
        print("1. cd backend")
        print("2. python start_server.py")
        print("3. Or run: uvicorn main:app --host 0.0.0.0 --port 8000")
        sys.exit(1)
