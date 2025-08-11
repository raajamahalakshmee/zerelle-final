#!/usr/bin/env python3
"""Initialize database and seed with sample data"""

from database import init_db, check_db_connection
from seed_data import seed_products
import logging

logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

def main():
    """Initialize database and seed data"""
    try:
        # Initialize database
        logger.info("Initializing database...")
        init_db()
        
        # Check connection
        if check_db_connection():
            logger.info("Database connection successful")
            
            # Seed products
            logger.info("Seeding products...")
            seed_products()
            logger.info("Database initialization complete")
        else:
            logger.error("Database connection failed")
            
    except Exception as e:
        logger.error(f"Database initialization failed: {e}")

if __name__ == "__main__":
    main()