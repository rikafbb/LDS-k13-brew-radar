@echo off
cd /d "%~dp0"
node dashboard/server.mjs
if errorlevel 1 pause
