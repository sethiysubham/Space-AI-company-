@echo off
setlocal
echo === Space Robotech Services - Local Server ===

where node >nul 2>nul
if errorlevel 1 (
  echo Node.js is required. Install Node.js 18+ from https://nodejs.org/
  pause
  exit /b 1
)

if not exist "node_modules" (
  echo Installing dependencies...
  call npm install
  if errorlevel 1 exit /b 1
)

echo Building local production bundle...
call npm run build:local
if errorlevel 1 exit /b 1

echo Starting local server on http://localhost:3000 ...
call npm run start:local
pause
