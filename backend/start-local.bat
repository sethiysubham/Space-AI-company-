@echo off
setlocal
cd /d "%~dp0"

where python >nul 2>nul
if errorlevel 1 (
  echo Python 3.10+ is required.
  pause
  exit /b 1
)

if not exist ".venv" (
  echo Creating Python virtual environment...
  python -m venv .venv
)

call .venv\Scripts\activate.bat
pip install -r requirements.txt

if "%DATABASE_URL%"=="" set "DATABASE_URL=sqlite:///./space_robotech_local.db"
if "%CORS_ORIGINS%"=="" set "CORS_ORIGINS=http://localhost:3000,http://localhost:5173"

echo Starting FastAPI local server at http://localhost:8000 (docs: /docs)
uvicorn main:app --host 127.0.0.1 --port 8000 --reload
pause
