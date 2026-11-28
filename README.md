# BhashaSetu

**Multilingual AI-powered Indian government-services navigator** built with React, TypeScript, Tailwind CSS, Node.js/Express, Firebase (Authentication, Cloud Firestore, Storage), and the official Google Gen AI SDK (`@google/genai`).

- **Live App:** [https://bhashasetu-india.ai.studio/](https://bhashasetu-india.ai.studio/)

## Core Capabilities

- **7-Language Multilingual & Voice Support:** Full English, Hindi (`हिन्दी`), Kannada (`ಕನ್ನಡ`), Tamil (`தமிழ்`), Telugu (`తెలుగు`), Marathi (`मराठी`), and Bengali (`বাংলা`) interface with instant dropdown switching, Web Speech voice input and read-aloud (`en-IN`, `hi-IN`, `kn-IN`, `ta-IN`, `te-IN`, `mr-IN`, `bn-IN`), and natural code-mixed Gemini understanding.
- **Verified Scheme Discovery & Comparison:** Search, filter, bookmark, and compare **24 curated Central and State schemes** (including Karnataka, Maharashtra, Tamil Nadu, Uttar Pradesh, West Bengal, and Telangana) with official `.gov.in` / `.nic.in` links, interactive document checklists, and verification dates.
- **Ask BhashaSetu (Grounded Gemini Assistant):** Server-side Gemini (`gemini-4-hydrogen`) grounded strictly in verified scheme records with per-user Cloud Firestore conversation history.
- **Document Analyser & My Documents:** Upload PDF, JPG, JPEG, or PNG files (up to 10 MB, validated by MIME type and binary magic-byte signature), extract structured breakdowns (*Explicitly Stated in Document*, *AI Plain-Language Interpretation & Next Steps*, and *Not Found in Document*), copy or print/save PDF summaries, listen via read-aloud, and ask follow-up questions.
- **Deterministic Eligibility Checker:** Backend rule engine classifies schemes into *Potentially Eligible*, *More Information Required*, and *Likely Not Eligible* with transparent criteria, paired with multilingual Gemini plain-language summaries, read-aloud playback, and print/PDF export.
- **Accessible Themes, PWA & Privacy:** Light/Dark mode, larger text, and high-contrast toggles, installable offline-ready PWA, Firebase Auth (Google, Email/Password, Anonymous/Guest), hardened UID-isolated Firestore rules, and zero Aadhaar/OTP collection.

---

## Prerequisites

- **Node.js `>= 22.0.0`** (uses native TypeScript stripping for `npm start`) and **npm**
- A **Google Gemini API key** (from Google AI Studio)
- A **Firebase project** with **Authentication** and **Cloud Firestore** enabled

---

## Quick Start: Set Up & Run Locally

### 1. Clone the repository and install dependencies

```bash
git clone <YOUR_GITHUB_REPO_URL>
cd <YOUR_REPO_DIRECTORY>
npm install
```

### 2. Configure environment variables

Copy `.env.example` to `.env`:

```bash
cp .env.example .env
```

Open `.env` and fill in your values:

```env
# Required for server-side Gemini AI features
GEMINI_API_KEY="YOUR_GEMINI_API_KEY"

# Runtime configuration
APP_URL="http://localhost:3000"
PORT="3000"
MAX_UPLOAD_MB="10"
LOG_LEVEL="info"

# Firebase configuration (used when firebase-applet-config.json is not present)
FIREBASE_PROJECT_ID="your-firebase-project-id"
VITE_FIREBASE_API_KEY="your-firebase-web-api-key"
VITE_FIREBASE_AUTH_DOMAIN="your-firebase-project-id.firebaseapp.com"
VITE_FIREBASE_PROJECT_ID="your-firebase-project-id"
VITE_FIREBASE_STORAGE_BUCKET="your-firebase-project-id.firebasestorage.app"
VITE_FIREBASE_MESSAGING_SENDER_ID="your-messaging-sender-id"
VITE_FIREBASE_APP_ID="your-firebase-app-id"
VITE_FIREBASE_FIRESTORE_DATABASE_ID="(default)"
```

> **Alternative Firebase config:** Instead of `VITE_FIREBASE_*` variables in `.env`, you can copy `firebase-applet-config.example.json` to `firebase-applet-config.json` and fill in your Firebase Web App credentials (both `.env` and `firebase-applet-config.json` are gitignored).

### 3. Configure Firebase Services

1. In the **Firebase Console**, create a **Cloud Firestore** database (use `(default)` unless you provisioned a named database).
2. Deploy the security rules in `firestore.rules` to your Firebase project (`firebase deploy --only firestore:rules`).
3. Go to **Authentication → Sign-in method** and enable the providers you want to offer:
   - **Google**
   - **Anonymous** (for Guest Access)
   - **Email/Password** (optional)

### 4. Start the development server

```bash
npm run dev
```

This launches the full-stack Express + Vite server on **`http://localhost:3000`**.

---

## Testing, Linting & Production Build

```bash
# TypeScript strict type check
npm run lint

# Run automated unit tests (catalog, eligibility rules, 7-language i18n, magic-byte & parser checks)
npx tsx --test tests/bhashasetu.test.ts

# Lint Firestore security rules
npm run lint:rules

# Build production SPA bundle into dist/
npm run build

# Run production server (serves dist/ and /api/v1/* on PORT, default 3000)
NODE_ENV=production npm start
```

### Deploying to Google Cloud Run / AI Studio

- Set `GEMINI_API_KEY` and `FIREBASE_PROJECT_ID` as runtime secrets/environment variables (never commit secrets to Git).
- If deploying outside AI Studio without `firebase-applet-config.json`, inject the `VITE_FIREBASE_*` variables at build time so Vite bundles your public Firebase client configuration.
- `PORT` is injected automatically by Cloud Run (`server.ts` defaults to `3000`).

---

## Additional Documentation

- [`API.md`](./API.md) — REST endpoints (`/api/v1/*`) and supported language codes
- [`ARCHITECTURE.md`](./ARCHITECTURE.md) — System architecture, data flows, and security boundaries
- [`TESTING.md`](./TESTING.md) — Testing strategy and verification checklist
