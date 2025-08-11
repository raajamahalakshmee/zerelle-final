#!/usr/bin/env python3
"""
Zerelle Backend Startup Script
Initializes the database and starts the FastAPI server
"""

import os
import sys
import subprocess
from pathlib import Path

def run_command(command, description):
    """Run a command and handle errors"""
    print(f"\n🔄 {description}...")
    try:
        result = subprocess.run(command, shell=True, check=True, capture_output=True, text=True)
        print(f"✅ {description} completed successfully")
        return True
    except subprocess.CalledProcessError as e:
        print(f"❌ {description} failed:")
        print(f"Error: {e.stderr}")
        return False

def main():
    """Main startup function"""
    print("🚀 Starting Zerelle Backend...")
    
    # Check if we're in the right directory
    if not Path("main.py").exists():
        print("❌ Error: main.py not found. Please run this script from the backend directory.")
        sys.exit(1)
    
    # Check if virtual environment exists
    venv_path = Path("venv")
    if not venv_path.exists():
        print("📦 Creating virtual environment...")
        if not run_command("python -m venv venv", "Creating virtual environment"):
            sys.exit(1)
    
    # Activate virtual environment and install dependencies
    if os.name == 'nt':  # Windows
        activate_cmd = "venv\\Scripts\\activate"
        pip_cmd = "venv\\Scripts\\pip"
    else:  # Unix/Linux/Mac
        activate_cmd = "source venv/bin/activate"
        pip_cmd = "venv/bin/pip"
    
    # Install dependencies
    if not run_command(f"{pip_cmd} install -r requirements.txt", "Installing dependencies"):
        sys.exit(1)
    
    # Initialize database
    print("\n🗄️  Initializing database...")
    try:
        import main
        print("✅ Database initialized successfully")
    except Exception as e:
        print(f"❌ Database initialization failed: {e}")
        sys.exit(1)
    
    # Seed database with sample data
    print("\n🌱 Seeding database with sample products...")
    try:
        import seed_data
        seed_data.seed_products()
        print("✅ Database seeded successfully")
    except Exception as e:
        print(f"❌ Database seeding failed: {e}")
        sys.exit(1)
    
    # Start the server
    print("\n🌐 Starting FastAPI server...")
    print("📖 API Documentation will be available at: http://localhost:8000/docs")
    print("📚 ReDoc Documentation: http://localhost:8000/redoc")
    print("🔗 Health Check: http://localhost:8000/health")
    print("\n⏹️  Press Ctrl+C to stop the server")
    
    # Run the server
    server_run_cmd = "uvicorn main:app --reload --host 0.0.0.0 --port 8000"
    if os.name == 'nt':  # Windows
        server_cmd = f"{activate_cmd} && {server_run_cmd}"
    else:  # Unix/Linux/Mac
        server_cmd = f"{activate_cmd} && {server_run_cmd}"
    
    try:
        subprocess.run(server_cmd, shell=True, check=True)
    except KeyboardInterrupt:
        print("\n👋 Server stopped. Goodbye!")
    except Exception as e:
        print(f"❌ Server failed to start: {e}")
        sys.exit(1)

if __name__ == "__main__":
    main()
