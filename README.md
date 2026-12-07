# Krishit AI
**Smart Farming. Healthier Crops. Better Tomorrow.**

Krishit AI is an AI-powered agricultural assistance platform built for the Innovation Village project. It combines preliminary crop leaf image screening via server-side Google Gemini Vision, curated crop and disease reference libraries, persistent scan history, PDF/CSV reporting, and a multilingual AI Farming Assistant in **English**, **ગુજરાતી (Gujarati)**, and **हिन्दी (Hindi)**.

---

## Core Architecture
- **Frontend:** React 19, TypeScript, Vite, Tailwind CSS v4 (Light & Dark themes), Lucide icons, Recharts analytics, jsPDF report generation.
- **Backend:** Express + TypeScript (`server.ts`), server-side `@google/genai` SDK (`gemini-4-hydrogen`), MIME & magic-byte image validation, rate limiting, and confined static upload serving.
- **Persistence:** Clean `DatabaseRepository` abstraction (`backend/database/repository.ts`) using local server JSON + disk upload persistence (`.krishit-data/`) for development, ready to swap to Firebase/Firestore when provisioned.
- **Future ML Pipeline:** Documented and scaffolded under `/ml` (`MobileNetV2` and `EfficientNetB0` comparison roadmap), strictly separated from Gemini multimodal visual screening.

---

## Configuration & Running Locally

1. **Install dependencies:**
   ```bash
   npm install
   ```
2. **Configure environment variables:**
   Copy `.env.example` to `.env` (or configure secrets in **Google AI Studio > Settings > Secrets**):
   - `GEMINI_API_KEY`: Required for live crop leaf screening (`POST /api/scan`) and AI Farming Assistant (`POST /api/assistant`).
   - `WEATHER_API_KEY` *(optional)*: When omitted, Weather & Farming Insights clearly operates in Demo Mode.
3. **Start the full-stack server (port 3000):**
   ```bash
   npm run dev
   ```
4. **Run automated tests & checks:**
   ```bash
   npm test
   npm run lint
   npm run build
   ```

---

## Scientific Integrity Commitments
- Gemini vision analysis is explicitly presented as **preliminary visual screening**, never a scientifically validated diagnostic classifier or calibrated probability score.
- Non-leaf images are politely rejected; unclear photos return `"Needs further verification"` or `"Unable to determine"`.
- No unverified pesticide dosages or fabricated live weather / ML accuracy metrics are displayed.
