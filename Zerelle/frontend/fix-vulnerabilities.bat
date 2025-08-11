@echo off
echo Fixing package vulnerabilities...
del package-lock.json
npm install
npm audit fix
echo Vulnerabilities fixed!