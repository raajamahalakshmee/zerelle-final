from fastapi import FastAPI, Request, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from fastapi.middleware.gzip import GZipMiddleware
from fastapi.middleware.trustedhost import TrustedHostMiddleware
from fastapi.responses import JSONResponse
from fastapi.exceptions import RequestValidationError
from contextlib import asynccontextmanager
import time
import logging
import os

from config import settings
from database import engine, Base
from routers import auth, products, quiz, routines, ai, reviews

# Configure basic logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

@asynccontextmanager
async def lifespan(app: FastAPI):
    # Startup
    logger.info("Starting up Zerelle API...")
    
    # Initialize database
    try:
        from database import init_db, check_db_connection
        init_db()
        if check_db_connection():
            logger.info("Database connection established")
            # Seed sample data in development if products table is empty
            if settings.DEBUG:
                try:
                    from seed_data import seed_products
                    seed_products()
                    logger.info("Development seed executed (products)")
                except Exception as seed_err:
                    logger.warning(f"Development seeding skipped or failed: {seed_err}")
        else:
            logger.error("Database connection failed")
    except Exception as e:
        logger.error(f"Database initialization failed: {e}")
    
    # Initialize AI services (non-blocking)
    try:
        logger.info("AI services will be initialized on first use")
    except Exception as e:
        logger.warning(f"AI services note: {e}")
    
    yield
    
    # Shutdown
    logger.info("Shutting down Zerelle API...")

# Create FastAPI app
app = FastAPI(
    title="Zerelle API",
    description="AI-Powered Skincare Recommendation API",
    version="2.0.0",
    docs_url="/docs" if settings.DEBUG else None,
    redoc_url="/redoc" if settings.DEBUG else None,
    lifespan=lifespan
)

# Add middleware
# Configure CORS: in development allow all origins to prevent dev-time CORS issues
allowed_origins = ["*"] if settings.DEBUG else settings.ALLOWED_ORIGINS
app.add_middleware(
    CORSMiddleware,
    allow_origins=allowed_origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

if settings.ENABLE_COMPRESSION:
    app.add_middleware(GZipMiddleware, minimum_size=1000)

if not settings.DEBUG:
    app.add_middleware(
        TrustedHostMiddleware,
        allowed_hosts=["zerelle.com", "*.zerelle.com", "localhost", "127.0.0.1"]
    )

# Request timing middleware
@app.middleware("http")
async def add_process_time_header(request: Request, call_next):
    start_time = time.time()
    
    response = await call_next(request)
    
    process_time = time.time() - start_time
    response.headers["X-Process-Time"] = str(process_time)
    
    return response

# Error handling middleware
@app.exception_handler(RequestValidationError)
async def validation_exception_handler(request: Request, exc: RequestValidationError):
    logger.warning("Validation error", errors=exc.errors(), path=request.url.path)
    return JSONResponse(
        status_code=422,
        content={
            "detail": "Validation error",
            "errors": exc.errors()
        }
    )

@app.exception_handler(Exception)
async def general_exception_handler(request: Request, exc: Exception):
    logger.error("Unhandled exception", exc_info=exc, path=request.url.path)
    return JSONResponse(
        status_code=500,
        content={
            "detail": "Internal server error",
            "error_id": f"error_{int(time.time())}"
        }
    )

# Health check endpoint
@app.get("/health")
async def health_check():
    return {
        "status": "healthy",
        "timestamp": time.time(),
        "version": "2.0.0",
        "environment": os.getenv("ENVIRONMENT", "development")
    }

# Include routers
app.include_router(auth.router, prefix="/api/v1", tags=["Authentication"])
app.include_router(products.router, prefix="/api/v1", tags=["Products"])
app.include_router(quiz.router, prefix="/api/v1/quiz", tags=["Quiz"])
app.include_router(routines.router, prefix="/api/v1", tags=["Routines"])
app.include_router(ai.router, tags=["AI Services"])
app.include_router(reviews.router, tags=["Reviews"])

# Root endpoint
@app.get("/")
async def root():
    return {
        "message": "Welcome to Zerelle API",
        "version": "2.0.0",
        "docs": "/docs",
        "health": "/health"
    }

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(
        "main:app",
        host="0.0.0.0",
        port=8000,
        reload=settings.DEBUG,
        log_level=settings.LOG_LEVEL.lower()
    )