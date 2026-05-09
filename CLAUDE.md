# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

@AGENTS.md

## Commands

### Frontend (Next.js)
```bash
npm run dev      # Start dev server (turbopack, localhost:3000)
npm run build    # Production build
npm run start    # Serve production build
npm run lint     # ESLint (flat config, v9)
npx tsc --noEmit # Type-check without emitting
```

### Backend (Express)
```bash
cd backend
npm install                       # Install Node dependencies
cp .env.example .env              # Set up env vars (GEMINI_API_KEY, MONGODB_URI)
npm start                         # Start Express server on :5000
```

## Tech Stack

- **Frontend**: Next.js 16.2.3 (App Router) + React 19.2.4 + TypeScript 5 (strict) + Tailwind CSS v4
- **Backend**: Express (Node.js) with cors + multer
- **AI**: Google Gemini API (`@google/generative-ai`)
- **Database**: MongoDB via official `mongodb` driver
- **PDF Processing**: pdf-parse

## Architecture

### Frontend (`app/`, `components/`, `lib/`)
- `app/page.tsx` — Main dashboard page (client component). Manages state for reports, upload, and AI analysis results.
- `app/layout.tsx` — Root layout with Geist fonts.
- `app/globals.css` — Tailwind v4 (`@import "tailwindcss"`), custom theme via `@theme inline`.
- `components/` — Sidebar, HeroCard, UploadBox, ResultCard, StatusBadge, ReportList, RightPanel, LoadingSkeleton.
- `lib/types.ts` — TypeScript interfaces (`Report`, `KeyFinding`).
- `lib/api.ts` — Frontend API client that calls the Express backend.

### Backend (`backend/`)
- `server.js` — Express app, CORS, MongoDB connection, router registration.
- `routes/reports.js` — `POST /api/analyze-report` (upload + AI analysis), `GET /api/reports`, `GET /api/reports/:id`.
- `services/geminiService.js` — Gemini API integration with structured medical prompt, JSON parsing.
- `services/pdfService.js` — PDF text extraction via pdf-parse.
- `models/report.js` — MongoDB CRUD operations for reports collection.

### Data Flow
1. User uploads PDF or pastes text in the UploadBox component
2. Frontend sends multipart form to `POST /api/analyze-report`
3. Express extracts text (pdf-parse for PDFs), sends to Gemini with structured prompt
4. Gemini returns JSON: `summary`, `key_findings`, `meaning`, `next_steps`, `risk_level`
5. Express stores result in MongoDB and returns to frontend
6. Frontend renders ResultCard with color-coded StatusBadges

## Key Conventions

- **Path alias**: `@/*` maps to project root
- **Client Components**: Dashboard and interactive components use `'use client'`
- **API base URL**: Configured via `NEXT_PUBLIC_API_URL` env var, defaults to `http://localhost:5000/api`
- **Backend env vars**: `GEMINI_API_KEY`, `MONGODB_URI`, `MONGODB_DB`
- **Next.js docs**: Read `node_modules/next/dist/docs/01-app/02-guides/` before using newer Next.js features
