# Space Robotech Services

*Beyond Earth. Beyond Intelligence. Beyond Limits.*

Corporate website and full-stack enquiry platform for **Space Robotech Services**, covering Space AI, Artificial Intelligence & Machine Learning, Data Science, Space Research, Autonomous Robotics, and IoT Technology.

## Run on Your Local Server (`http://localhost:3000`)

### Option 1: One-Click Local Production Server
- **Windows:** Double-click `start-local.bat`
- **macOS / Linux:** Run `chmod +x start-local.sh && ./start-local.sh`

Both scripts install dependencies (if missing), build the frontend and server bundles (`dist/` and `dist-server/server.mjs`), and start the complete full-stack website locally on `http://localhost:3000`.

### Option 2: Manual Commands (All OS)
**Development mode (live reload):**
```bash
npm install
npm run dev
```
Open `http://localhost:3000`.

**Production local server mode:**
```bash
npm install
npm run build:local
npm run start:local
```
To use a different port (e.g., `3001`), set `PORT=3001` in `.env` or your terminal before starting.

### Local API Endpoints
- `GET /api/health` — server health check
- `POST /api/contact` — validates and saves contact enquiries to `./data/enquiries.json`
- `POST /api/careers/apply` — validates career applications and PDF/DOC/DOCX resume uploads (max 5 MB, signature verified, stored in `./data/uploads/`)

### Option 3: Standalone Python FastAPI Backend (`http://localhost:8000`)
If you prefer running the Python backend separately:
- **Windows:** Double-click `backend/start-local.bat`
- **macOS / Linux:** Run `chmod +x backend/start-local.sh && ./backend/start-local.sh`

By default, the local launcher uses a local SQLite database (`backend/space_robotech_local.db`) so it works immediately with no external database required. For PostgreSQL, set `DATABASE_URL` in `backend/.env` (see `backend/.env.example`).

## Folder Structure

```text
/
├── backend/                 # Standalone Python FastAPI backend (SQLite local / PostgreSQL prod)
│   ├── .env.example
│   ├── Dockerfile
│   ├── database.py
│   ├── main.py
│   ├── models.py
│   ├── requirements.txt
│   ├── schemas.py
│   ├── start-local.bat      # Windows FastAPI launcher
│   └── start-local.sh       # macOS/Linux FastAPI launcher
├── src/
│   ├── assets/images/       # Orbital, satellite, robotics & deep-space visuals
│   ├── components/          # Reusable UI (BrandLogo, Navbar, Footer, OrbitalCanvas, modals)
│   ├── data/siteContent.ts  # Structured corporate content, services, research, projects, roles
│   ├── pages/               # Home, About, Services, Research, Projects, Technology, Careers, Contact, Legal, 404
│   ├── App.tsx              # Client-side History API router & layout shell
│   ├── index.css            # Tailwind v4 design tokens & atmospheric styling
│   └── main.tsx             # React entry point
├── server.ts                # Integrated Node.js Express + Vite full-stack server (port 3000)
├── start-local.bat          # Windows one-click full-stack launcher
├── start-local.sh           # macOS/Linux one-click full-stack launcher
├── index.html               # SEO meta tags, OpenGraph, Twitter Card & Schema.org JSON-LD
├── package.json
├── tsconfig.json
└── vite.config.ts
```

## Production Deployment Overview

1. **Frontend (Vercel):** Build command `npm run build`, output directory `dist`.
2. **Backend (Render / AWS):** Deploy `/backend` using the provided `Dockerfile` or `uvicorn main:app --host 0.0.0.0 --port $PORT`.
3. **Database (Managed PostgreSQL):** Provide `DATABASE_URL` and `CORS_ORIGINS` in backend environment variables.
4. **Before Launch:** Replace placeholder contact email, phone number, office address, and social links in `src/data/siteContent.ts`, and review `src/pages/LegalPage.tsx` with legal counsel.
