#!/usr/bin/env bash
set -euo pipefail

cd "$(dirname "$0")"

if ! command -v python3 >/dev/null 2>&1; then
  echo "Python 3.10+ is required."
  exit 1
fi

if [ ! -d ".venv" ]; then
  echo "Creating Python virtual environment..."
  python3 -m venv .venv
fi

# shellcheck disable=SC1091
source .venv/bin/activate
pip install -r requirements.txt

export DATABASE_URL="${DATABASE_URL:-sqlite:///./space_robotech_local.db}"
export CORS_ORIGINS="${CORS_ORIGINS:-http://localhost:3000,http://localhost:5173}"

echo "Starting FastAPI local server at http://localhost:8000 (docs: /docs)"
uvicorn main:app --host 127.0.0.1 --port 8000 --reload
