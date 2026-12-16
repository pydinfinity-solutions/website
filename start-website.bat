@echo off
title Pydinfinity Website
cd /d "%~dp0"
echo Make sure MySQL is started in XAMPP Control Panel.
if not exist node_modules (call npm run install:all)
start "" http://localhost:5173
call npm run dev
