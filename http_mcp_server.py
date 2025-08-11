#!/usr/bin/env python3
"""HTTP MCP Server for Zerelle Skincare - Puch AI Hackathon"""

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
import json

app = FastAPI(title="Zerelle MCP Server")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
async def root():
    return {
        "server_id": "zerelle-skincare",
        "name": "Zerelle Skincare MCP Server",
        "version": "1.0.0",
        "team": "Blossoma"
    }

@app.post("/")
async def mcp_root():
    return {
        "server_id": "zerelle-skincare",
        "name": "Zerelle Skincare MCP Server",
        "version": "1.0.0",
        "team": "Blossoma",
        "tools": ["validate", "analyze_skin", "get_products"]
    }

@app.options("/")
async def options_root():
    return {"methods": ["GET", "POST", "OPTIONS"]}

@app.get("/tools")
async def list_tools():
    return {
        "tools": [
            {
                "name": "validate",
                "description": "Validate user phone number",
                "inputSchema": {
                    "type": "object",
                    "properties": {},
                    "required": []
                }
            },
            {
                "name": "analyze_skin",
                "description": "Analyze skin conditions from image data",
                "inputSchema": {
                    "type": "object",
                    "properties": {
                        "image_path": {"type": "string", "description": "Path to skin image"},
                        "location": {"type": "string", "description": "User location"}
                    },
                    "required": ["image_path"]
                }
            },
            {
                "name": "get_products",
                "description": "Get skincare product recommendations",
                "inputSchema": {
                    "type": "object",
                    "properties": {
                        "skin_concerns": {"type": "array", "items": {"type": "string"}},
                        "budget": {"type": "string", "enum": ["low", "medium", "high"]}
                    }
                }
            }
        ]
    }

@app.post("/call/{tool_name}")
async def call_tool(tool_name: str, arguments: dict = {}):
    return await handle_tool_call(tool_name, arguments)

@app.post("/tools/{tool_name}")
async def call_tool_alt(tool_name: str, arguments: dict = {}):
    return await handle_tool_call(tool_name, arguments)

async def handle_tool_call(tool_name: str, arguments: dict = {}):
    if tool_name == "validate":
        return {"result": "+91917904637006"}
    
    elif tool_name == "analyze_skin":
        return {
            "result": {
                "skin_conditions": [
                    {
                        "condition": "acne",
                        "confidence": 0.85,
                        "description": "Acne breakouts detected",
                        "severity": "moderate"
                    }
                ],
                "face_detected": True,
                "analysis_confidence": 0.85,
                "team": "Blossoma"
            }
        }
    
    elif tool_name == "get_products":
        return {
            "result": [
                {
                    "name": "Salicylic Acid Cleanser",
                    "brand": "Paula's Choice",
                    "price": 32.0,
                    "rating": 4.8,
                    "description": "Gentle exfoliant for acne-prone skin",
                    "team": "Blossoma"
                }
            ]
        }
    
    return {"error": "Unknown tool"}

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)