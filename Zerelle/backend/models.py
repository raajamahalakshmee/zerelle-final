from sqlalchemy import Column, Integer, String, Text, DateTime, ForeignKey, Boolean, JSON
from sqlalchemy.orm import relationship
from sqlalchemy.sql import func
from database import Base


class User(Base):
    __tablename__ = "users"
    
    id = Column(Integer, primary_key=True, index=True)
    email = Column(String, unique=True, index=True, nullable=False)
    username = Column(String, unique=True, index=True, nullable=False)
    hashed_password = Column(String, nullable=False)
    full_name = Column(String)
    skin_type = Column(String)
    skin_concerns = Column(JSON)  # Store as JSON array
    created_at = Column(DateTime(timezone=True), server_default=func.now())
    updated_at = Column(DateTime(timezone=True), onupdate=func.now())
    is_active = Column(Boolean, default=True)
    
    # Relationships
    routines = relationship("Routine", back_populates="user")
    skin_quizzes = relationship("SkinQuiz", back_populates="user")
    reviews = relationship("Review", back_populates="user")


class Product(Base):
    __tablename__ = "products"
    
    id = Column(Integer, primary_key=True, index=True)
    name = Column(String, nullable=False)
    brand = Column(String, nullable=False)
    category = Column(String, nullable=False)  # cleanser, moisturizer, serum, etc.
    skin_type = Column(String)  # oily, dry, combination, sensitive
    skin_concerns = Column(JSON)  # acne, aging, hyperpigmentation, etc.
    ingredients = Column(Text)
    description = Column(Text)
    price = Column(Integer)  # Store in cents
    image_url = Column(String)
    rating = Column(Integer, default=0)
    created_at = Column(DateTime(timezone=True), server_default=func.now())
    updated_at = Column(DateTime(timezone=True), onupdate=func.now())
    is_active = Column(Boolean, default=True)


class SkinQuiz(Base):
    __tablename__ = "skin_quizzes"
    
    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"))
    skin_type = Column(String, nullable=False)
    skin_concerns = Column(JSON, nullable=False)
    skin_sensitivity = Column(String)
    climate = Column(String)
    lifestyle_factors = Column(JSON)
    current_routine = Column(Text)
    goals = Column(JSON)
    
    # Additional fields from frontend
    skin_tone = Column(String)
    undertone = Column(String)
    face_shape = Column(String)
    piercings = Column(JSON)
    age = Column(Integer)
    budget = Column(String)
    
    created_at = Column(DateTime(timezone=True), server_default=func.now())
    
    # Relationships
    user = relationship("User", back_populates="skin_quizzes")


class Routine(Base):
    __tablename__ = "routines"
    
    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"))
    name = Column(String, nullable=False)
    routine_type = Column(String)  # morning, evening, both
    products = Column(JSON)  # Array of product IDs with usage order
    is_active = Column(Boolean, default=True)
    created_at = Column(DateTime(timezone=True), server_default=func.now())
    updated_at = Column(DateTime(timezone=True), onupdate=func.now())
    
    # Relationships
    user = relationship("User", back_populates="routines")


class Review(Base):
    __tablename__ = "reviews"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"), nullable=False)
    rating = Column(Integer, nullable=False)
    title = Column(String)
    content = Column(Text, nullable=False)
    created_at = Column(DateTime(timezone=True), server_default=func.now())
    is_active = Column(Boolean, default=True)

    # Relationships
    user = relationship("User", back_populates="reviews")
