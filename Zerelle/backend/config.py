import os
from typing import Optional, List
from pydantic_settings import BaseSettings


class Settings(BaseSettings):
    # Server Configuration
    PORT: int = 8000
    HOST: str = "0.0.0.0"
    API_V1_STR: str = "/api/v1"
    
    # Database
    DATABASE_URL: str = "sqlite:///./zerelle.db"
    DATABASE_POOL_SIZE: int = 20
    DATABASE_MAX_OVERFLOW: int = 30
    DATABASE_POOL_TIMEOUT: int = 30
    
    # Redis Configuration
    REDIS_URL: str = "redis://localhost:6379"
    REDIS_PASSWORD: Optional[str] = None
    REDIS_DB: int = 0
    
    # Cache Configuration
    CACHE_TTL: int = 3600  # 1 hour
    CACHE_MAX_SIZE: int = 1000
    
    # Rate Limiting
    RATE_LIMIT_PER_MINUTE: int = 60
    RATE_LIMIT_PER_HOUR: int = 1000
    
    # Security
    SECRET_KEY: str = "your-secret-key-here"
    ALGORITHM: str = "HS256"
    ACCESS_TOKEN_EXPIRE_MINUTES: int = 30
    REFRESH_TOKEN_EXPIRE_DAYS: int = 7
    
    # CORS
    ALLOWED_ORIGINS: List[str] = ["http://localhost:3000", "https://zerelle.com"]
    
    # File Upload
    MAX_FILE_SIZE: int = 10 * 1024 * 1024  # 10MB
    ALLOWED_IMAGE_TYPES: List[str] = ["image/jpeg", "image/png", "image/webp"]
    UPLOAD_DIR: str = "uploads"
    
    # AI/ML Services
    AZURE_VISION_KEY: Optional[str] = None
    AZURE_VISION_ENDPOINT: Optional[str] = None
    OPENAI_API_KEY: Optional[str] = None
    GOOGLE_CLOUD_VISION_API_KEY: Optional[str] = None
    CLARIFAI_API_KEY: Optional[str] = None
    # Google OAuth
    GOOGLE_OAUTH_CLIENT_ID: Optional[str] = None
    OCR_COMPUTER_VISION_KEY: Optional[str] = None
    OCR_COMPUTER_VISION_ENDPOINT: Optional[str] = None
    
    # External APIs
    WEATHER_API_KEY: Optional[str] = None
    INGREDIENT_SAFETY_API_KEY: Optional[str] = None
    PRODUCT_DATABASE_API_KEY: Optional[str] = None
    
    # JWT Configuration
    JWT_SECRET: str = "your-super-secret-jwt-key-change-in-production"
    JWT_EXPIRE: str = "30d"
    
    # AI Model Configuration
    AI_MODEL_PROVIDER: str = "openai"
    SKIN_ANALYSIS_MODEL: str = "gpt-4"
    IMAGE_ANALYSIS_MODEL: str = "fallback"
    RECOMMENDATION_ENGINE: str = "enhanced"
    
    # Monitoring
    SENTRY_DSN: Optional[str] = None
    ENABLE_METRICS: bool = True
    METRICS_PORT: int = 9090
    
    # Background Jobs
    CELERY_BROKER_URL: str = "redis://localhost:6379/1"
    CELERY_RESULT_BACKEND: str = "redis://localhost:6379/2"
    
    # Performance
    ENABLE_COMPRESSION: bool = True
    ENABLE_CACHING: bool = True
    ENABLE_RATE_LIMITING: bool = True
    
    # Development
    DEBUG: bool = True
    LOG_LEVEL: str = "INFO"
    
    class Config:
        env_file = "config.env"
        case_sensitive = True
        extra = "allow"  # Allow extra fields from config.env


# Global settings instance
settings = Settings()

# Load environment variables from config.env
def load_env_vars():
    """Load environment variables from config.env file"""
    env_file_path = "config.env"
    if os.path.exists(env_file_path):
        with open(env_file_path, 'r') as f:
            for line in f:
                line = line.strip()
                if line and not line.startswith('#') and '=' in line:
                    key, value = line.split('=', 1)
                    os.environ[key] = value
                    print(f"Loaded env var: {key}")

# Load environment variables
load_env_vars()

# Print loaded API keys for debugging
print("API Keys Status:")
print(f"OpenAI API Key: {'✓ Set' if os.getenv('OPENAI_API_KEY') else '✗ Missing'}")
print(f"Google Vision API Key: {'✓ Set' if os.getenv('GOOGLE_CLOUD_VISION_API_KEY') else '✗ Missing'}")
print(f"Clarifai API Key: {'✓ Set' if os.getenv('CLARIFAI_API_KEY') else '✗ Missing'}")
print(f"Weather API Key: {'✓ Set' if os.getenv('WEATHER_API_KEY') else '✗ Missing'}")
print(f"Product DB API Key: {'✓ Set' if os.getenv('PRODUCT_DATABASE_API_KEY') else '✗ Missing'}")

# Environment-specific overrides
if os.getenv("ENVIRONMENT") == "production":
    settings.DEBUG = False
    settings.LOG_LEVEL = "WARNING"
elif os.getenv("ENVIRONMENT") == "development":
    settings.DEBUG = True
    settings.LOG_LEVEL = "DEBUG"
