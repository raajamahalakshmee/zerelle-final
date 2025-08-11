#!/usr/bin/env python3
"""Test script for MCP Server setup"""

import sys
import os

def test_imports():
    """Test if all required imports work"""
    try:
        import mcp
        print("✓ MCP package imported successfully")
        
        from mcp.server import Server
        print("✓ MCP Server imported successfully")
        
        from mcp.server.stdio import stdio_server
        print("✓ MCP stdio_server imported successfully")
        
        from mcp.types import Tool, TextContent
        print("✓ MCP types imported successfully")
        
        return True
    except ImportError as e:
        print(f"✗ Import error: {e}")
        return False

def test_zerelle_imports():
    """Test if Zerelle backend imports work"""
    try:
        # Add the current directory to Python path
        sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
        
        from Zerelle.backend.services.ai_service import AIService
        print("✓ AIService imported successfully")
        
        ai_service = AIService()
        print("✓ AIService instantiated successfully")
        
        return True
    except ImportError as e:
        print(f"✗ Zerelle import error: {e}")
        return False
    except Exception as e:
        print(f"✗ Zerelle instantiation error: {e}")
        return False

def main():
    print("Testing MCP Server Setup...")
    print("=" * 40)
    
    mcp_ok = test_imports()
    zerelle_ok = test_zerelle_imports()
    
    print("=" * 40)
    if mcp_ok and zerelle_ok:
        print("✓ All tests passed! MCP server should work correctly.")
        print("\nTo start the MCP server:")
        print("1. Run: python mcp_server.py")
        print("2. Or use: start_mcp.bat")
    else:
        print("✗ Some tests failed. Check the errors above.")

if __name__ == "__main__":
    main()