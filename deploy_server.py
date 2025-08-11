#!/usr/bin/env python3
"""Simplified Zerelle Server for Deployment"""

from fastapi import FastAPI, UploadFile, File
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles
from fastapi.responses import FileResponse
import json
import random
import os

app = FastAPI(title="Zerelle Skincare AI")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Serve static files if they exist
if os.path.exists("Zerelle/frontend/build"):
    app.mount("/static", StaticFiles(directory="Zerelle/frontend/build/static"), name="static")

@app.get("/")
async def root():
    if os.path.exists("Zerelle/frontend/build/index.html"):
        return FileResponse("Zerelle/frontend/build/index.html")
    return {
        "message": "Zerelle Skincare AI - Team Blossoma",
        "version": "1.0.0",
        "hackathon": "Puch AI",
        "endpoints": ["/analyze-skin", "/get-products", "/health", "/mcp"]
    }

@app.post("/analyze-skin")
async def analyze_skin(file: UploadFile = File(...)):
    """Mock skin analysis for demo"""
    concerns = ["acne", "dark_circles", "wrinkles", "pigmentation"]
    selected = random.choice(concerns)
    
    return {
        "status": "success",
        "analysis": {
            "skin_conditions": [{
                "condition": selected,
                "confidence": round(random.uniform(0.7, 0.9), 2),
                "description": f"{selected.title()} detected",
                "severity": "moderate"
            }],
            "face_detected": True,
            "analysis_confidence": 0.85
        },
        "team": "Blossoma"
    }

@app.post("/get-products")
async def get_products():
    """Mock product recommendations"""
    products = [
        {
            "name": "Salicylic Acid Cleanser",
            "brand": "Paula's Choice",
            "price": 32.0,
            "rating": 4.8,
            "description": "Gentle exfoliant for acne-prone skin"
        },
        {
            "name": "Hyaluronic Acid Serum",
            "brand": "The Ordinary",
            "price": 7.80,
            "rating": 4.5,
            "description": "Hydrating serum for all skin types"
        }
    ]
    
    return {
        "status": "success",
        "products": products,
        "team": "Blossoma"
    }

@app.get("/health")
async def health():
    return {
        "status": "healthy",
        "team": "Blossoma",
        "hackathon": "Puch AI"
    }

# MCP endpoints
@app.get("/mcp")
@app.post("/mcp")
async def mcp_info():
    return {
        "server_id": "zerelle-skincare",
        "name": "Zerelle Skincare MCP Server",
        "version": "1.0.0",
        "team": "Blossoma",
        "tools": ["validate", "analyze_skin", "get_products"]
    }

@app.get("/tools")
async def list_tools():
    return {
        "tools": [
            {"name": "validate", "description": "Validate user phone number"},
            {"name": "analyze_skin", "description": "Analyze skin conditions"},
            {"name": "get_products", "description": "Get product recommendations"}
        ]
    }

@app.post("/call/{tool_name}")
async def call_tool(tool_name: str):
    if tool_name == "validate":
        return {"result": "+91917904637006"}
    elif tool_name == "analyze_skin":
        return {"result": {"condition": "acne", "confidence": 0.85, "team": "Blossoma"}}
    elif tool_name == "get_products":
        return {"result": [{"name": "Cleanser", "brand": "Paula's Choice", "team": "Blossoma"}]}
    return {"error": "Unknown tool"}

if __name__ == "__main__":
    import uvicorn
    port = int(os.environ.get("PORT", 8000))
    uvicorn.run(app, host="0.0.0.0", port=port)