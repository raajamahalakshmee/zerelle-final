#!/usr/bin/env python3
"""Puch AI Server for Zerelle Skincare Analysis"""

import asyncio
import json
from fastapi import FastAPI, UploadFile, File, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List, Dict, Any, Optional
import sys
import os

# Add the project root to Python path
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))

from Zerelle.backend.services.ai_service import AIService

app = FastAPI(
    title="Zerelle Skincare AI",
    description="AI-powered skincare analysis and product recommendations",
    version="1.0.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

ai_service = AIService()

class SkinAnalysisRequest(BaseModel):
    location: Optional[str] = "New York"
    user_context: Optional[Dict] = {"age": 25, "skin_type": "normal"}

class ProductRequest(BaseModel):
    skin_concerns: List[str]
    budget: Optional[str] = "medium"

@app.get("/")
async def root():
    return {
        "message": "Zerelle Skincare AI - Puch AI Hackathon",
        "team": "Blossoma",
        "version": "1.0.0",
        "endpoints": ["/analyze-skin", "/get-products", "/health"]
    }

@app.post("/analyze-skin")
async def analyze_skin(
    file: UploadFile = File(...),
    location: str = "New York"
):
    """Analyze skin image and provide recommendations"""
    try:
        # Read image data
        image_data = await file.read()
        
        # Analyze skin
        analysis = await ai_service.analyze_skin_image(image_data)
        
        # Get weather data
        weather = await ai_service.get_weather_data(location)
        
        # Get product recommendations
        skin_conditions = analysis.get('skin_conditions', [])
        products = await ai_service.get_product_recommendations(skin_conditions, "medium")
        
        return {
            "status": "success",
            "analysis": analysis,
            "weather": weather,
            "recommended_products": products[:3],
            "team": "Blossoma"
        }
        
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.post("/get-products")
async def get_products(request: ProductRequest):
    """Get product recommendations based on skin concerns"""
    try:
        concerns = [{"condition": c} for c in request.skin_concerns]
        products = await ai_service.get_product_recommendations(concerns, request.budget)
        
        return {
            "status": "success",
            "products": products,
            "budget": request.budget,
            "team": "Blossoma"
        }
        
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.get("/health")
async def health_check():
    """Health check endpoint"""
    keys = ai_service.get_key_status()
    return {
        "status": "healthy",
        "api_keys": keys,
        "team": "Blossoma",
        "hackathon": "Puch AI"
    }

@app.get("/mcp")
async def mcp_info():
    """MCP server information"""
    return {
        "server_id": "zerelle-skincare",
        "name": "Zerelle Skincare AI",
        "version": "1.0.0",
        "team": "Blossoma",
        "tools": ["analyze_skin", "get_products"],
        "status": "connected"
    }

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8001)