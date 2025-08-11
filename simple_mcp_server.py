#!/usr/bin/env python3
"""Simple MCP Server for Zerelle Skincare - Puch AI Hackathon"""

import asyncio
import json
from mcp.server import Server
from mcp.server.stdio import stdio_server
from mcp.types import Tool, TextContent

app = Server("zerelle-skincare")

@app.list_tools()
async def list_tools() -> list[Tool]:
    return [
        Tool(
            name="validate",
            description="Validate user phone number",
            inputSchema={
                "type": "object",
                "properties": {},
                "required": []
            }
        ),
        Tool(
            name="analyze_skin",
            description="Analyze skin conditions from image data",
            inputSchema={
                "type": "object",
                "properties": {
                    "image_path": {"type": "string", "description": "Path to skin image"},
                    "location": {"type": "string", "description": "User location for weather data"}
                },
                "required": ["image_path"]
            }
        ),
        Tool(
            name="get_products",
            description="Get skincare product recommendations",
            inputSchema={
                "type": "object",
                "properties": {
                    "skin_concerns": {"type": "array", "items": {"type": "string"}},
                    "budget": {"type": "string", "enum": ["low", "medium", "high"]}
                }
            }
        )
    ]

@app.call_tool()
async def call_tool(name: str, arguments: dict) -> list[TextContent]:
    if name == "validate":
        return [TextContent(type="text", text="+91917904637006")]
    
    elif name == "analyze_skin":
        mock_analysis = {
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
        return [TextContent(type="text", text=json.dumps(mock_analysis, indent=2))]
    
    elif name == "get_products":
        mock_products = [
            {
                "name": "Salicylic Acid Cleanser",
                "brand": "Paula's Choice",
                "price": 32.0,
                "rating": 4.8,
                "description": "Gentle exfoliant for acne-prone skin",
                "team": "Blossoma"
            }
        ]
        return [TextContent(type="text", text=json.dumps(mock_products, indent=2))]
    
    return [TextContent(type="text", text="Unknown tool")]

async def main():
    async with stdio_server() as streams:
        await app.run(streams[0], streams[1], {})

if __name__ == "__main__":
    asyncio.run(main())