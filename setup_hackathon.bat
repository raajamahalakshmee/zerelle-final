@echo off
echo Setting up Zerelle MCP Server for Hackathon Submission...
echo.

echo 1. Creating Claude Desktop config directory...
if not exist "%APPDATA%\Claude" mkdir "%APPDATA%\Claude"

echo 2. Creating Claude Desktop config file...
(
echo {
echo   "mcpServers": {
echo     "zerelle-skincare": {
echo       "command": "d:\\Rajamahalakshmee\\projects\\zerelle\\.venv\\Scripts\\python.exe",
echo       "args": ["d:\\Rajamahalakshmee\\projects\\zerelle\\mcp_server.py"]
echo     }
echo   }
echo }
) > "%APPDATA%\Claude\claude_desktop_config.json"

echo 3. Config file created at: %APPDATA%\Claude\claude_desktop_config.json
echo.
echo 4. Starting MCP Server...
cd /d "d:\Rajamahalakshmee\projects\zerelle"
start "Zerelle MCP Server" ".venv\Scripts\python.exe" mcp_server.py

echo.
echo Setup complete! 
echo - MCP Server is starting in a new window
echo - Claude Desktop config is created
echo - Restart Claude Desktop to connect the server
echo - Then try: /hackathon submission add zerelle-skincare https://github.com/raajamahalakshmee/zerelle
pause