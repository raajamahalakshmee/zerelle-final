from typing import List, Optional
from pydantic import BaseModel, EmailStr
from datetime import datetime


# User Schemas
class UserBase(BaseModel):
    email: EmailStr
    username: str
    full_name: Optional[str] = None


class UserCreate(UserBase):
    password: str


class UserUpdate(BaseModel):
    full_name: Optional[str] = None
    skin_type: Optional[str] = None
    skin_concerns: Optional[List[str]] = None


class User(UserBase):
    id: int
    skin_type: Optional[str] = None
    skin_concerns: Optional[List[str]] = None
    is_active: bool
    created_at: datetime
    updated_at: Optional[datetime] = None
    
    class Config:
        from_attributes = True


# Authentication Schemas
class Token(BaseModel):
    access_token: str
    token_type: str


class TokenData(BaseModel):
    username: Optional[str] = None


# Product Schemas
class ProductBase(BaseModel):
    name: str
    brand: str
    category: str
    skin_type: Optional[str] = None
    skin_concerns: Optional[List[str]] = None
    ingredients: Optional[str] = None
    description: Optional[str] = None
    price: Optional[int] = None
    image_url: Optional[str] = None
    rating: Optional[int] = 0


class ProductCreate(ProductBase):
    pass


class ProductUpdate(BaseModel):
    name: Optional[str] = None
    brand: Optional[str] = None
    category: Optional[str] = None
    skin_type: Optional[str] = None
    skin_concerns: Optional[List[str]] = None
    ingredients: Optional[str] = None
    description: Optional[str] = None
    price: Optional[int] = None
    image_url: Optional[str] = None
    rating: Optional[int] = None
    is_active: Optional[bool] = None


class Product(ProductBase):
    id: int
    is_active: bool
    created_at: datetime
    updated_at: Optional[datetime] = None
    
    class Config:
        from_attributes = True


# Skin Quiz Schemas
class SkinQuizBase(BaseModel):
    skin_type: str
    skin_concerns: List[str]
    skin_sensitivity: Optional[str] = None
    climate: Optional[str] = None
    lifestyle_factors: Optional[List[str]] = None
    current_routine: Optional[str] = None
    goals: Optional[List[str]] = None
    
    # Additional fields
    skin_tone: Optional[str] = None
    undertone: Optional[str] = None
    face_shape: Optional[str] = None
    piercings: Optional[List[str]] = None
    age: Optional[int] = None
    budget: Optional[str] = None


class SkinQuizCreate(SkinQuizBase):
    pass


class SkinQuiz(SkinQuizBase):
    id: int
    user_id: int
    created_at: datetime
    
    class Config:
        from_attributes = True


# Routine Schemas
class RoutineBase(BaseModel):
    name: str
    routine_type: Optional[str] = None
    products: Optional[List[int]] = None


class RoutineCreate(RoutineBase):
    pass


class RoutineUpdate(BaseModel):
    name: Optional[str] = None
    routine_type: Optional[str] = None
    products: Optional[List[int]] = None
    is_active: Optional[bool] = None


class Routine(RoutineBase):
    id: int
    user_id: int
    is_active: bool
    created_at: datetime
    updated_at: Optional[datetime] = None
    
    class Config:
        from_attributes = True


# Recommendation Schemas
class ProductRecommendation(BaseModel):
    product: Product
    match_score: float
    reasoning: str


class QuizRecommendation(BaseModel):
    recommendations: List[ProductRecommendation]
    skin_analysis: dict
    routine_suggestions: List[str]
