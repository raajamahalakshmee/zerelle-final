#!/usr/bin/env python3
"""
Script to create demo data for testing
"""

from database import SessionLocal, init_db
from models import User, Product, SkinQuiz
from auth import get_password_hash
import json

def create_demo_data():
    """Create demo data for testing"""
    print("Creating demo data...")
    
    # Initialize database
    init_db()
    
    db = SessionLocal()
    try:
        # Create demo user
        demo_user = User(
            email="demo@zerelle.com",
            username="demo_user",
            hashed_password=get_password_hash("demo123"),
            full_name="Demo User",
            skin_type="combination",
            skin_concerns=["acne", "aging"],
            is_active=True
        )
        db.add(demo_user)
        db.commit()
        db.refresh(demo_user)
        print(f"Created demo user: {demo_user.username}")
        
        # Create demo products
        demo_products = [
            {
                "name": "Gentle Cleanser",
                "brand": "Zerelle",
                "category": "cleanser",
                "skin_type": "all",
                "skin_concerns": ["sensitive", "dry"],
                "description": "Gentle daily cleanser for all skin types",
                "price": 2500,  # $25.00
                "rating": 4
            },
            {
                "name": "Hydrating Moisturizer",
                "brand": "Zerelle",
                "category": "moisturizer",
                "skin_type": "dry",
                "skin_concerns": ["dryness", "aging"],
                "description": "Rich moisturizer for dry skin",
                "price": 3500,  # $35.00
                "rating": 5
            },
            {
                "name": "Acne Treatment Serum",
                "brand": "Zerelle",
                "category": "serum",
                "skin_type": "oily",
                "skin_concerns": ["acne", "oily"],
                "description": "Targeted treatment for acne-prone skin",
                "price": 4500,  # $45.00
                "rating": 4
            }
        ]
        
        for product_data in demo_products:
            product = Product(**product_data)
            db.add(product)
        
        db.commit()
        print(f"Created {len(demo_products)} demo products")
        
        print("Demo data created successfully!")
        
    except Exception as e:
        print(f"Error creating demo data: {e}")
        db.rollback()
    finally:
        db.close()

if __name__ == "__main__":
    create_demo_data()
