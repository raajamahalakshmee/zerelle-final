from fastapi import Request, HTTPException, Response
from fastapi.responses import JSONResponse
import time
import asyncio
from typing import Dict, Tuple
import logging
from config import settings

logger = logging.getLogger(__name__)

class RateLimiter:
    def __init__(self):
        self.requests: Dict[str, list] = {}
        self.lock = asyncio.Lock()
    
    async def is_allowed(self, client_id: str, limit: int, window: int) -> bool:
        """Check if request is allowed based on rate limit"""
        async with self.lock:
            now = time.time()
            
            # Initialize client requests if not exists
            if client_id not in self.requests:
                self.requests[client_id] = []
            
            # Remove expired requests
            self.requests[client_id] = [
                req_time for req_time in self.requests[client_id]
                if now - req_time < window
            ]
            
            # Check if limit exceeded
            if len(self.requests[client_id]) >= limit:
                return False
            
            # Add current request
            self.requests[client_id].append(now)
            return True
    
    def get_remaining_requests(self, client_id: str, limit: int, window: int) -> int:
        """Get remaining requests for a client"""
        now = time.time()
        
        if client_id not in self.requests:
            return limit
        
        # Count valid requests
        valid_requests = len([
            req_time for req_time in self.requests[client_id]
            if now - req_time < window
        ])
        
        return max(0, limit - valid_requests)
    
    def get_reset_time(self, client_id: str, window: int) -> float:
        """Get time when rate limit resets"""
        if client_id not in self.requests or not self.requests[client_id]:
            return time.time()
        
        oldest_request = min(self.requests[client_id])
        return oldest_request + window

# Global rate limiter instance
rate_limiter = RateLimiter()

def get_client_id(request: Request) -> str:
    """Extract client identifier from request"""
    # Try to get from X-Forwarded-For header (behind proxy)
    forwarded_for = request.headers.get("X-Forwarded-For")
    if forwarded_for:
        return forwarded_for.split(",")[0].strip()
    
    # Fall back to client host
    return request.client.host if request.client else "unknown"

async def rate_limit_middleware(
    request: Request,
    call_next,
    requests_per_minute: int = None,
    requests_per_hour: int = None
):
    """Rate limiting middleware"""
    if not settings.ENABLE_RATE_LIMITING:
        return await call_next(request)
    
    client_id = get_client_id(request)
    
    # Use settings defaults if not specified
    requests_per_minute = requests_per_minute or settings.RATE_LIMIT_PER_MINUTE
    requests_per_hour = requests_per_hour or settings.RATE_LIMIT_PER_HOUR
    
    # Check minute limit
    minute_allowed = await rate_limiter.is_allowed(
        f"{client_id}:minute", 
        requests_per_minute, 
        60
    )
    
    if not minute_allowed:
        remaining = rate_limiter.get_remaining_requests(f"{client_id}:minute", requests_per_minute, 60)
        reset_time = rate_limiter.get_reset_time(f"{client_id}:minute", 60)
        
        logger.warning(f"Rate limit exceeded for {client_id} (minute)")
        
        return JSONResponse(
            status_code=429,
            content={
                "error": "Rate limit exceeded",
                "message": f"Too many requests. Limit: {requests_per_minute} per minute",
                "remaining": remaining,
                "reset_time": reset_time,
                "retry_after": int(reset_time - time.time())
            },
            headers={
                "X-RateLimit-Limit": str(requests_per_minute),
                "X-RateLimit-Remaining": str(remaining),
                "X-RateLimit-Reset": str(int(reset_time)),
                "Retry-After": str(int(reset_time - time.time()))
            }
        )
    
    # Check hour limit
    hour_allowed = await rate_limiter.is_allowed(
        f"{client_id}:hour", 
        requests_per_hour, 
        3600
    )
    
    if not hour_allowed:
        remaining = rate_limiter.get_remaining_requests(f"{client_id}:hour", requests_per_hour, 3600)
        reset_time = rate_limiter.get_reset_time(f"{client_id}:hour", 3600)
        
        logger.warning(f"Rate limit exceeded for {client_id} (hour)")
        
        return JSONResponse(
            status_code=429,
            content={
                "error": "Rate limit exceeded",
                "message": f"Too many requests. Limit: {requests_per_hour} per hour",
                "remaining": remaining,
                "reset_time": reset_time,
                "retry_after": int(reset_time - time.time())
            },
            headers={
                "X-RateLimit-Limit": str(requests_per_hour),
                "X-RateLimit-Remaining": str(remaining),
                "X-RateLimit-Reset": str(int(reset_time)),
                "Retry-After": str(int(reset_time - time.time()))
            }
        )
    
    # Add rate limit headers to response
    response = await call_next(request)
    
    # Add rate limit info to response headers
    minute_remaining = rate_limiter.get_remaining_requests(f"{client_id}:minute", requests_per_minute, 60)
    hour_remaining = rate_limiter.get_remaining_requests(f"{client_id}:hour", requests_per_hour, 3600)
    
    response.headers["X-RateLimit-Limit-Minute"] = str(requests_per_minute)
    response.headers["X-RateLimit-Remaining-Minute"] = str(minute_remaining)
    response.headers["X-RateLimit-Limit-Hour"] = str(requests_per_hour)
    response.headers["X-RateLimit-Remaining-Hour"] = str(hour_remaining)
    
    return response

# Decorator for applying rate limiting to specific endpoints
def rate_limit(
    requests_per_minute: int = None,
    requests_per_hour: int = None
):
    """Decorator to apply rate limiting to endpoints"""
    def decorator(func):
        async def wrapper(*args, **kwargs):
            # This would be implemented in the actual endpoint
            # For now, we'll just call the original function
            return await func(*args, **kwargs)
        return wrapper
    return decorator
