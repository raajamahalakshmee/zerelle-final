#!/usr/bin/env python3
"""
Zerelle Setup Verification Script
Checks if all components are properly configured and working
"""

import os
import sys
import json
from pathlib import Path

def check_file_exists(file_path, description):
    """Check if a file exists"""
    if Path(file_path).exists():
        print(f"✅ {description}: Found")
        return True
    else:
        print(f"❌ {description}: Missing")
        return False

def check_directory_structure():
    """Check if the project structure is correct"""
    print("\n🏗️  Checking Project Structure...")
    print("=" * 50)
    
    required_files = [
        ("Zerelle/backend/main.py", "Backend main file"),
        ("Zerelle/backend/config.py", "Backend configuration"),
        ("Zerelle/backend/database.py", "Database configuration"),
        ("Zerelle/backend/models.py", "Database models"),
        ("Zerelle/backend/requirements.txt", "Backend dependencies"),
        ("Zerelle/backend/.env", "Environment variables"),
        ("Zerelle/backend/zerelle.db", "SQLite database"),
        ("Zerelle/frontend/package.json", "Frontend configuration"),
        ("Zerelle/frontend/.env", "Frontend environment"),
        ("docker-compose.yml", "Docker configuration"),
    ]
    
    all_good = True
    for file_path, description in required_files:
        if not check_file_exists(file_path, description):
            all_good = False
    
    return all_good

def check_backend_config():
    """Check backend configuration"""
    print("\n⚙️  Checking Backend Configuration...")
    print("=" * 50)
    
    try:
        # Change to backend directory
        os.chdir("Zerelle/backend")
        
        # Import config
        sys.path.insert(0, os.getcwd())
        from config import settings
        
        print(f"✅ Database URL: {settings.DATABASE_URL}")
        print(f"✅ Debug Mode: {settings.DEBUG}")
        print(f"✅ Port: {settings.PORT}")
        print(f"✅ Allowed Origins: {settings.ALLOWED_ORIGINS}")
        
        return True
    except Exception as e:
        print(f"❌ Backend configuration error: {e}")
        return False

def check_database():
    """Check database connection and tables"""
    print("\n🗄️  Checking Database...")
    print("=" * 50)
    
    try:
        from database import check_db_connection, engine
        from sqlalchemy import inspect
        
        # Check connection
        if check_db_connection():
            print("✅ Database connection: Working")
        else:
            print("❌ Database connection: Failed")
            return False
        
        # Check tables
        inspector = inspect(engine)
        tables = inspector.get_table_names()
        
        expected_tables = ["users", "products", "skin_quizzes", "routines"]
        for table in expected_tables:
            if table in tables:
                print(f"✅ Table '{table}': Found")
            else:
                print(f"❌ Table '{table}': Missing")
        
        return True
    except Exception as e:
        print(f"❌ Database check error: {e}")
        return False

def check_dependencies():
    """Check if required dependencies are installed"""
    print("\n📦 Checking Dependencies...")
    print("=" * 50)
    
    required_packages = [
        "fastapi",
        "uvicorn",
        "sqlalchemy",
        "pydantic",
        "python-jose",
        "passlib",
        "requests"
    ]
    
    all_good = True
    for package in required_packages:
        try:
            __import__(package.replace("-", "_"))
            print(f"✅ {package}: Installed")
        except ImportError:
            print(f"❌ {package}: Missing")
            all_good = False
    
    return all_good

def check_frontend_config():
    """Check frontend configuration"""
    print("\n🌐 Checking Frontend Configuration...")
    print("=" * 50)
    
    try:
        # Go back to root and check frontend
        os.chdir("../../")
        
        # Check package.json
        with open("Zerelle/frontend/package.json", "r") as f:
            package_data = json.load(f)
        
        print(f"✅ Frontend name: {package_data.get('name', 'Unknown')}")
        print(f"✅ Frontend version: {package_data.get('version', 'Unknown')}")
        
        # Check .env
        with open("Zerelle/frontend/.env", "r") as f:
            env_content = f.read()
        
        if "REACT_APP_API_URL=http://localhost:8000" in env_content:
            print("✅ API URL configuration: Correct")
        else:
            print("❌ API URL configuration: Incorrect")
            return False
        
        return True
    except Exception as e:
        print(f"❌ Frontend configuration error: {e}")
        return False

def generate_startup_commands():
    """Generate startup commands"""
    print("\n🚀 Startup Commands...")
    print("=" * 50)
    
    print("To start the backend:")
    print("  cd Zerelle/backend")
    print("  python main.py")
    print("  # Or: uvicorn main:app --reload --host 0.0.0.0 --port 8000")
    
    print("\nTo start the frontend:")
    print("  cd Zerelle/frontend")
    print("  npm start")
    
    print("\nTo start with Docker:")
    print("  docker-compose up")
    
    print("\nAPI Endpoints:")
    print("  Health: http://localhost:8000/health")
    print("  Docs: http://localhost:8000/docs")
    print("  Frontend: http://localhost:3000")

def main():
    """Main verification function"""
    print("🔍 Zerelle Setup Verification")
    print("=" * 50)
    
    # Store original directory
    original_dir = os.getcwd()
    
    try:
        # Run all checks
        checks = [
            check_directory_structure(),
            check_backend_config(),
            check_database(),
            check_dependencies(),
            check_frontend_config()
        ]
        
        # Summary
        print("\n📊 Verification Summary")
        print("=" * 50)
        
        if all(checks):
            print("🎉 All checks passed! Your Zerelle setup is ready.")
            print("\n✨ Everything looks good! You can now start the servers.")
        else:
            print("⚠️  Some issues found. Please fix them before starting.")
        
        generate_startup_commands()
        
    except Exception as e:
        print(f"❌ Verification failed: {e}")
    finally:
        # Return to original directory
        os.chdir(original_dir)

if __name__ == "__main__":
    main()