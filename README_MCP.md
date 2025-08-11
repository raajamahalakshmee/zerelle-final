# Zerelle MCP Server

## Overview
AI-powered skincare analysis and product recommendation MCP server for the Zerelle application.

## Server ID
`zerelle-skincare`

## Tools Available
- `analyze_skin` - Analyze skin conditions from image data
- `get_products` - Get product recommendations based on skin concerns

## Installation
```bash
pip install -r mcp_requirements.txt
```

## Usage
```bash
python mcp_server.py
```

## Configuration
Add to Claude Desktop config:
```json
{
  "mcpServers": {
    "zerelle-skincare": {
      "command": "python",
      "args": ["mcp_server.py"]
    }
  }
}
```