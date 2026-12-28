#!/usr/bin/env bash
set -euo pipefail

echo "=== Space Robotech Services - Local Server ==="

if ! command -v node >/dev/null 2>&1; then
  echo "Node.js is required. Install Node.js 18+ from https://nodejs.org/"
  exit 1
fi

if [ ! -d "node_modules" ]; then
  echo "Installing dependencies..."
  npm install
fi

echo "Building local production bundle..."
npm run build:local

echo "Starting local server on http://localhost:${PORT:-3000} ..."
npm run start:local
