#!/usr/bin/env python3
"""MCP Server for Zerelle Skincare API"""

import asyncio
import json
from mcp.server import Server
from mcp.server.stdio import stdio_server
from mcp.types import Tool, TextContent
from Zerelle.backend.services.ai_service import AIService
from Zerelle.backend.database import SessionLocal
from Zerelle.backend.models import Product

app = Server("zerelle-skincare")
ai_service = AIService()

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
        try:
            with open(arguments["image_path"], "rb") as f:
                image_data = f.read()
            
            analysis = await ai_service.analyze_skin_image(image_data)
            
            if arguments.get("location"):
                weather = await ai_service.get_weather_data(arguments["location"])
                analysis["weather"] = weather
            
            return [TextContent(type="text", text=json.dumps(analysis, indent=2))]
        except Exception as e:
            return [TextContent(type="text", text=f"Error: {str(e)}")]
    
    elif name == "get_products":
        try:
            concerns = [{"condition": c} for c in arguments.get("skin_concerns", [])]
            budget = arguments.get("budget", "medium")
            
            products = await ai_service.get_product_recommendations(concerns, budget)
            
            return [TextContent(type="text", text=json.dumps(products, indent=2))]
        except Exception as e:
            return [TextContent(type="text", text=f"Error: {str(e)}")]
    
    return [TextContent(type="text", text="Unknown tool")]

async def main():
    async with stdio_server() as streams:
        await app.run(*streams)

if __name__ == "__main__":
    asyncio.run(main())