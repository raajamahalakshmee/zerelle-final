from datetime import timedelta
from fastapi import APIRouter, Depends, HTTPException, status, Body
from fastapi.security import OAuth2PasswordRequestForm
from sqlalchemy.orm import Session
from database import get_db
from auth import authenticate_user, create_access_token, get_current_active_user, get_password_hash, get_user_by_email
from google.oauth2 import id_token
from google.auth.transport import requests as grequests
from config import settings
import os
import models
import schemas

router = APIRouter(
    prefix="/auth", 
    tags=["authentication"],
    responses={404: {"description": "Not found"}}
)

@router.post("/google", summary="Login with Google", description="Verify Google ID token and issue a JWT")
def login_with_google(id_token_str: str = Body(..., embed=True), db: Session = Depends(get_db)):
    if not settings.GOOGLE_OAUTH_CLIENT_ID:
        raise HTTPException(status_code=500, detail="Google OAuth client ID not configured")
    try:
        payload = id_token.verify_oauth2_token(id_token_str, grequests.Request(), settings.GOOGLE_OAUTH_CLIENT_ID)
        email = payload.get('email')
        if not email:
            raise HTTPException(status_code=400, detail="Google token missing email")
        # Ensure a user exists or create one
        user = get_user_by_email(db, email)
        if not user:
            username = email
            user = models.User(
                email=email,
                username=username,
                full_name=payload.get('name', ''),
                hashed_password=get_password_hash(os.urandom(16).hex())
            )
            db.add(user)
            db.commit()
            db.refresh(user)
        # Issue our JWT
        access_token = create_access_token(data={"sub": user.username})
        return {"access_token": access_token, "token_type": "bearer"}
    except ValueError:
        raise HTTPException(status_code=401, detail="Invalid Google token")


@router.post(
    "/signup", 
    response_model=schemas.User,
    status_code=status.HTTP_201_CREATED,
    summary="Register new user",
    description="Create a new user account with email and password",
    responses={
        201: {"description": "User created successfully"},
        400: {"description": "Email already registered or username taken"}
    }
)
def signup(user: schemas.UserCreate, db: Session = Depends(get_db)):
    """Register a new user with email, username, and password"""
    # Check if user already exists
    db_user = get_user_by_email(db, email=user.email)
    if db_user:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Email already registered"
        )
    
    # Check if username already exists
    db_user = db.query(models.User).filter(models.User.username == user.username).first()
    if db_user:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Username already taken"
        )
    
    # Create new user
    hashed_password = get_password_hash(user.password)
    db_user = models.User(
        email=user.email,
        username=user.username,
        full_name=user.full_name,
        hashed_password=hashed_password
    )
    
    db.add(db_user)
    db.commit()
    db.refresh(db_user)
    
    return db_user


@router.post(
    "/login", 
    response_model=schemas.Token,
    summary="User login",
    description="Authenticate user and return JWT access token",
    responses={
        200: {"description": "Login successful"},
        401: {"description": "Invalid credentials"}
    }
)
def login(form_data: OAuth2PasswordRequestForm = Depends(), db: Session = Depends(get_db)):
    """Authenticate user and return JWT access token"""
    user = authenticate_user(db, form_data.username, form_data.password)
    if not user:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Incorrect username or password",
            headers={"WWW-Authenticate": "Bearer"},
        )
    
    access_token_expires = timedelta(minutes=settings.ACCESS_TOKEN_EXPIRE_MINUTES)
    access_token = create_access_token(
        data={"sub": user.username}, expires_delta=access_token_expires
    )
    
    return {"access_token": access_token, "token_type": "bearer"}


@router.get(
    "/me", 
    response_model=schemas.User,
    summary="Get current user",
    description="Get current authenticated user information",
    responses={
        200: {"description": "User information retrieved"},
        401: {"description": "Not authenticated"}
    }
)
def read_users_me(current_user: models.User = Depends(get_current_active_user)):
    """Get current authenticated user information"""
    return current_user


@router.put("/me", response_model=schemas.User)
def update_user_profile(
    user_update: schemas.UserUpdate,
    current_user: models.User = Depends(get_current_active_user),
    db: Session = Depends(get_db)
):
    """Update current user profile"""
    for field, value in user_update.model_dump(exclude_unset=True).items():
        setattr(current_user, field, value)
    
    db.commit()
    db.refresh(current_user)
    return current_user
