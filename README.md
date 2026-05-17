# DryEye AI

Premium healthcare AI web application for early dry eye risk detection — lifestyle analysis, intelligent screening, personalized recommendations, and doctor appointment booking.

## Stack

| Layer | Technology |
|-------|------------|
| Frontend | Next.js 14, React, Tailwind CSS, Framer Motion, GSAP, Lenis |
| Backend | Node.js, Express |
| Database | MongoDB (optional — in-memory fallback) |
| Auth | Firebase Auth (optional — anonymous sign-in) |

## Quick Start

### 1. Install root tools (optional)

```bash
npm install
```

### 2. Backend

```bash
cd server
cp .env.example .env
npm run dev
```

API runs at `http://localhost:5000`

### 3. Frontend

```bash
cd client
cp .env.local.example .env.local
npm run dev
```

App runs at `http://localhost:3000`

### Run both (from root)

```bash
npm install
npm run dev
```

## Features

- Cinematic landing page with animated eye, neural background, particles
- AI multi-step screening (9 questions)
- Risk engine (low / moderate / high) with confidence score
- Premium results dashboard with charts and downloadable report
- Doctor appointment booking UI
- Floating AI chatbot assistant
- REST API with MongoDB persistence

## API Endpoints

- `GET /api/health` — health check
- `POST /api/screenings` — submit screening answers
- `GET /api/screenings/:id` — fetch screening
- `GET /api/appointments/doctors` — list doctors
- `POST /api/appointments` — book appointment
- `POST /api/chat` — chatbot message
- `POST /api/admin/login` — doctor admin login (doctorId + PIN)
- `GET /api/admin/appointments` — list appointments for logged-in doctor
- `PATCH /api/admin/appointments/:id` — confirm or cancel appointment

## Doctor Admin Panel

- URL: http://localhost:3000/admin
- Select your doctor profile and enter the clinic PIN (`ADMIN_PIN` in `server/.env`, default `dryeye2024`)
- View pending/confirmed/cancelled bookings and confirm or decline requests

## Firebase (optional)

Add Firebase web config to `client/.env.local`. Anonymous auth is used when configured.

## Disclaimer

DryEye AI is for educational self-screening only. It does not replace professional medical diagnosis or treatment.
