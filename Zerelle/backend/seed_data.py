from sqlalchemy.orm import Session
from database import SessionLocal
from models import Product


def seed_products():
    """Seed the database with sample skincare products"""
    db = SessionLocal()
    
    # Sample products data
    products_data = [
        {
            "name": "Gentle Foaming Cleanser",
            "brand": "CeraVe",
            "category": "cleanser",
            "skin_type": "all",
            "skin_concerns": ["sensitive", "dry"],
            "ingredients": "Ceramides, Hyaluronic Acid, Niacinamide",
            "description": "A gentle foaming cleanser that removes dirt and oil without stripping skin",
            "price": 1500,  # $15.00
            "image_url": "https://example.com/cerave-cleanser.jpg",
            "rating": 4
        },
        {
            "name": "Hydrating Facial Cleanser",
            "brand": "La Roche-Posay",
            "category": "cleanser",
            "skin_type": "dry",
            "skin_concerns": ["sensitive", "dry"],
            "ingredients": "Ceramide-3, Niacinamide, Glycerin",
            "description": "A creamy cleanser that gently removes makeup and impurities",
            "price": 1800,  # $18.00
            "image_url": "https://example.com/laroche-cleanser.jpg",
            "rating": 4
        },
        {
            "name": "Oil Control Cleanser",
            "brand": "Neutrogena",
            "category": "cleanser",
            "skin_type": "oily",
            "skin_concerns": ["acne", "oily"],
            "ingredients": "Salicylic Acid, Glycerin",
            "description": "A foaming cleanser that helps control oil and prevent breakouts",
            "price": 1200,  # $12.00
            "image_url": "https://example.com/neutrogena-cleanser.jpg",
            "rating": 4
        },
        {
            "name": "Daily Moisturizing Lotion",
            "brand": "CeraVe",
            "category": "moisturizer",
            "skin_type": "all",
            "skin_concerns": ["dry", "sensitive"],
            "ingredients": "Ceramides, Hyaluronic Acid, Glycerin",
            "description": "A lightweight moisturizer that provides 24-hour hydration",
            "price": 1600,  # $16.00
            "image_url": "https://example.com/cerave-moisturizer.jpg",
            "rating": 5
        },
        {
            "name": "Oil-Free Moisturizer",
            "brand": "Neutrogena",
            "category": "moisturizer",
            "skin_type": "oily",
            "skin_concerns": ["acne", "oily"],
            "ingredients": "Glycerin, Dimethicone",
            "description": "A lightweight, oil-free moisturizer for acne-prone skin",
            "price": 1400,  # $14.00
            "image_url": "https://example.com/neutrogena-moisturizer.jpg",
            "rating": 4
        },
        {
            "name": "Vitamin C Serum",
            "brand": "The Ordinary",
            "category": "serum",
            "skin_type": "all",
            "skin_concerns": ["aging", "hyperpigmentation"],
            "ingredients": "Ascorbic Acid, Alpha Tocopherol",
            "description": "A potent vitamin C serum for brightening and anti-aging",
            "price": 800,  # $8.00
            "image_url": "https://example.com/ordinary-vitaminc.jpg",
            "rating": 4
        },
        {
            "name": "Niacinamide Serum",
            "brand": "The Ordinary",
            "category": "serum",
            "skin_type": "all",
            "skin_concerns": ["acne", "oily", "pores"],
            "ingredients": "Niacinamide, Zinc PCA",
            "description": "A serum that helps reduce blemishes and regulate sebum",
            "price": 600,  # $6.00
            "image_url": "https://example.com/ordinary-niacinamide.jpg",
            "rating": 4
        },
        {
            "name": "Hyaluronic Acid Serum",
            "brand": "The Ordinary",
            "category": "serum",
            "skin_type": "all",
            "skin_concerns": ["dry", "dehydration"],
            "ingredients": "Hyaluronic Acid, Sodium Hyaluronate",
            "description": "A hydrating serum that plumps and moisturizes skin",
            "price": 700,  # $7.00
            "image_url": "https://example.com/ordinary-hyaluronic.jpg",
            "rating": 4
        },
        {
            "name": "Ultra Sheer Dry-Touch Sunscreen",
            "brand": "Neutrogena",
            "category": "sunscreen",
            "skin_type": "all",
            "skin_concerns": ["aging", "sun damage"],
            "ingredients": "Avobenzone, Homosalate, Octisalate",
            "description": "A lightweight, non-greasy sunscreen with SPF 55",
            "price": 1200,  # $12.00
            "image_url": "https://example.com/neutrogena-sunscreen.jpg",
            "rating": 4
        },
        {
            "name": "Mineral Sunscreen",
            "brand": "La Roche-Posay",
            "category": "sunscreen",
            "skin_type": "sensitive",
            "skin_concerns": ["sensitive", "sun damage"],
            "ingredients": "Zinc Oxide, Titanium Dioxide",
            "description": "A gentle mineral sunscreen for sensitive skin",
            "price": 2200,  # $22.00
            "image_url": "https://example.com/laroche-sunscreen.jpg",
            "rating": 4
        },
        {
            "name": "Retinol Serum",
            "brand": "The Ordinary",
            "category": "serum",
            "skin_type": "all",
            "skin_concerns": ["aging", "acne", "texture"],
            "ingredients": "Retinol, Squalane",
            "description": "A gentle retinol serum for anti-aging and texture improvement",
            "price": 900,  # $9.00
            "image_url": "https://example.com/ordinary-retinol.jpg",
            "rating": 4
        },
        {
            "name": "Glycolic Acid Toner",
            "brand": "The Ordinary",
            "category": "toner",
            "skin_type": "all",
            "skin_concerns": ["texture", "aging", "pores"],
            "ingredients": "Glycolic Acid, Tasmannia Lanceolata Fruit Extract",
            "description": "An exfoliating toner that improves texture and tone",
            "price": 800,  # $8.00
            "image_url": "https://example.com/ordinary-glycolic.jpg",
            "rating": 4
        }
    ]
    
    try:
        # Check if products already exist
        existing_products = db.query(Product).count()
        if existing_products > 0:
            print("Products already seeded. Skipping...")
            return
        
        # Add products to database
        for product_data in products_data:
            product = Product(**product_data)
            db.add(product)
        
        db.commit()
        print(f"Successfully seeded {len(products_data)} products")
        
    except Exception as e:
        print(f"Error seeding products: {e}")
        db.rollback()
    finally:
        db.close()


if __name__ == "__main__":
    seed_products()
