---
title: DryEye AI
subtitle: Smart Dry Eye Screening for Early Risk Detection
---

<div class="cover">

# DryEye AI

## Smart Dry Eye Screening for Early Risk Detection

**Hackathon Presentation**

AI-Powered Self-Screening · Lifestyle Analysis · Doctor Appointment Portal

---

**Team:** [Your Team Name]  
**Event:** [Hackathon Name] · [Date]

</motion.div>

<div class="page-break"></div>

## 1. Problem Statement

### The Problem

Dry eye disease affects **hundreds of millions** of people worldwide, yet most users ignore early warning signs until symptoms become severe.

**Modern risk factors:**

- Excessive **screen time** (phones, laptops, tablets)
- **Air-conditioned** indoor environments
- **Poor sleep** and dehydration
- Reduced **blink rate** during focused digital work
- Delayed visits to eye care specialists

### Why It Matters

| Impact | Description |
|--------|-------------|
| Health | Untreated dry eye can lead to chronic discomfort and corneal damage |
| Lifestyle | Digital workers are at highest risk but least aware |
| Access | Many lack quick, understandable screening before seeing a doctor |

**Gap we address:** No simple, intelligent tool connects **daily digital habits** to **early dry eye risk** and **clinical follow-up**.

<div class="page-break"></div>

## 2. Our Solution — DryEye AI

### What We Built

**DryEye AI** is a premium healthcare web platform for early dry eye risk detection and care coordination.

### Core Capabilities

1. **AI Risk Screening** — 9-question lifestyle & symptom assessment  
2. **Risk Report** — Score, level (Low / Moderate / High), confidence, insights  
3. **Personalized Guidance** — Recommendations, precautions, screen-time & sleep analysis  
4. **Doctor Booking** — Select specialist, date, time, describe symptoms  
5. **Doctor Admin Portal** — Doctors view, confirm, or decline appointments  
6. **AI Chatbot** — Eye health education and habit guidance  

### Value Proposition

| For Patients | For Doctors / Clinics |
|--------------|----------------------|
| 2-minute self-screening | Real-time appointment queue |
| Clear visual risk report | Per-doctor filtered dashboard |
| Actionable lifestyle tips | Confirm / decline in one click |
| Easy specialist booking | MongoDB-backed records |

<div class="page-break"></motion.div>

## 3. Tech Stack

### Frontend

| Technology | Role |
|------------|------|
| **Next.js 14** | React framework, App Router, SSR-ready |
| **React + TypeScript** | Component architecture, type safety |
| **Tailwind CSS** | Premium dark UI, glassmorphism, responsive layout |
| **Framer Motion** | Page transitions, card animations |
| **GSAP** | Hero effects, scroll-triggered animations |
| **Lenis** | Smooth scrolling experience |
| **Lucide React** | Modern icon system |

### Backend

| Technology | Role |
|------------|------|
| **Node.js** | Server runtime |
| **Express.js** | REST API architecture |
| **MongoDB Atlas** | Cloud database (screenings, appointments) |
| **Mongoose** | Schema models & persistence |

### Supporting

| Technology | Role |
|------------|------|
| **Firebase Auth** | Optional user authentication |
| **JWT-style admin tokens** | Secure doctor portal sessions |

<div class="page-break"></div>

## 4. What We Used (System Modules)

### User-Facing Modules

- **Landing Page** — Animated eye, neural network background, particle effects  
- **About Section** — Problem education & statistics  
- **Features Section** — 6 animated capability cards  
- **How It Works** — 3-step timeline (Questions → AI Analysis → Report)  
- **Screening Form** — Multi-step questionnaire with progress bar  
- **Results Dashboard** — Risk meter, charts, download & share report  
- **Appointment Booking** — Doctor picker, scheduling, symptom intake  
- **AI Chatbot** — Floating assistant for eye health Q&A  

### Doctor Admin Module

- Route: `/admin`  
- Doctor profile login (PIN-based)  
- Appointment list with status filters  
- Stats dashboard (Total, Pending, Confirmed, Cancelled)  
- Confirm / Decline actions  

### API Endpoints

| Method | Endpoint | Purpose |
|--------|----------|---------|
| POST | `/api/screenings` | Submit screening, get risk analysis |
| POST | `/api/appointments` | Book appointment |
| GET | `/api/appointments/doctors` | List available doctors |
| POST | `/api/admin/login` | Doctor authentication |
| GET | `/api/admin/appointments` | Doctor's appointments |
| PATCH | `/api/admin/appointments/:id` | Update appointment status |
| POST | `/api/chat` | Chatbot responses |

<div class="page-break"></div>

## 5. How We Solved It

### Intelligent Risk Engine

Weighted scoring across **9 clinical lifestyle signals:**

- Daily screen time  
- Sleep duration  
- Burning sensation & eye redness  
- Contact lens usage  
- AC exposure  
- Blurred vision frequency  
- Water intake  
- Blink awareness during screen use  

**Outputs:** Risk percentage · Risk level · Eye health score · AI confidence · Personalized insights · Recommendations · Precautions

### System Architecture

```
┌──────────────────────────────────────┐
│         USER (Web Browser)            │
│  Screening · Results · Booking       │
└─────────────────┬────────────────────┘
                  │ REST API
┌─────────────────▼────────────────────┐
│      Next.js Frontend (:3000)        │
└─────────────────┬────────────────────┘
                  │
┌─────────────────▼────────────────────┐
│     Express API Server (:5000)         │
│  Screenings │ Appointments │ Admin     │
└─────────────────┬────────────────────┘
                  │
┌─────────────────▼────────────────────┐
│        MongoDB Atlas (Cloud)           │
└──────────────────────────────────────┘

┌──────────────────────────────────────┐
│    Doctor Admin Portal (/admin)        │
│  Login → View → Confirm / Decline      │
└──────────────────────────────────────┘
```

### End-to-End Workflow

1. User completes screening questionnaire  
2. AI risk engine generates health report  
3. User books appointment with selected ophthalmologist  
4. Data saved to MongoDB Atlas  
5. Doctor logs into admin portal  
6. Doctor confirms or declines the request  

<div class="page-break"></div>

## 6. Demo Flow (For Judges)

| Step | Action | What to Show |
|------|--------|--------------|
| 1 | Open homepage | Animated eye hero, premium UI |
| 2 | Scroll features | 6 capability cards, how-it-works |
| 3 | Start screening | 9-question multi-step form |
| 4 | View results | Risk meter, recommendations, charts |
| 5 | Book appointment | Select doctor, date, time, symptoms |
| 6 | Doctor admin | Login at `/admin`, confirm appointment |

**Demo URLs:**  
- App: `http://localhost:3000`  
- Admin: `http://localhost:3000/admin`  
- API Health: `http://localhost:5000/api/health`

<div class="page-break"></div>

## 7. Challenges & Solutions

| Challenge | How We Solved It |
|-----------|------------------|
| MongoDB Atlas connectivity | Environment-based URI + in-memory fallback for demos |
| Premium UI in limited time | Reusable glass components + Tailwind design tokens |
| Doctor-specific appointments | Admin API filters by `doctorId` |
| Admin login UI issues | Fixed React JSX + explicit auth state machine |
| No ML API in hackathon window | Rule-based weighted risk engine with clinical logic |

## 8. Future Scope

- Train real ML model on clinical datasets  
- User accounts & longitudinal screening history  
- Email/SMS appointment notifications  
- Telemedicine video consultation  
- React Native mobile app  
- Multi-language support  

## 9. Disclaimer

**DryEye AI is for educational self-screening only.**  
It does not replace professional medical diagnosis, treatment, or emergency care.

---

## Thank You

**DryEye AI** — Protect your vision with intelligent eye health screening.

Questions?
