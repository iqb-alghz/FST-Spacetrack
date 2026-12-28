# FST SpaceTrack

> Zero-friction campus room tracking, same-day swap, and live photo verification system.

🔗 **Live Demo:** [fst-spacetrack.vercel.app](https://fst-spacetrack.vercel.app)

## Problem
Scheduling clashes between campus systems (AIS and E-Semesta) leave students and staff unsure about room availability. In our campus survey (N=34), **94.1%** reported experiencing room clashes or shortages.

## Objective
Build a centralized, real-time room tracking and same-day swap system with physical proof-of-use verification to minimize scheduling friction for faculty staff (TU) and class representatives (PJ).

## Approach
1. **Survey & Validation:** Collected user needs across SI, TI, Kimia, and Tambang majors (97.1% wanted real-time centralized tracking; 82.4% favored chatbot access).
2. **Core Flow:** Designed a `/pindah` Magic Link 15-minute hold workflow paired with rear-camera HTML5 Media Capture + OCR verification of room number plates.
3. **Database & API:** Structured PostgreSQL tables (`rooms`, `schedules`, `checkins`) in Supabase and connected a Telegram bot for quick-access notifications.

## Tools
- **Frontend:** Next.js 16.4.6, React 19.3.0, Tailwind CSS 4.3.3
- **Backend & Database:** Supabase (PostgreSQL)
- **Verification & Bot:** Tesseract.js OCR, HTML5 Media Capture API, Telegram Bot API

## Contribution
Worked in a 4-person team (**Tim Izin Tampil** — STACK 2026 Hackathon by GDGoC ITB) as **Leader / Product Lead** handling **Database & Back-End development** (Supabase schema, API integration, and Telegram bot demo).

## Results
- Shipped a deployed MVP web prototype ([fst-spacetrack.vercel.app](https://fst-spacetrack.vercel.app)) for the **STACK 2026 Semifinal**.
- Delivered a working Telegram bot flow and live OCR room verification proof-of-concept.

## Lessons Learned & Limitations
- Current survey data is limited to a small sample size (N=34) within one study program; live campus field trials are planned post-semifinal.
- OCR accuracy depends on lighting and camera angle on physical room plates, so manual fallback remains important.
