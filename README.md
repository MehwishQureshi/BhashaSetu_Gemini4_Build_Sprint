# BhashaSetu

**Multilingual AI-powered Indian government-services navigator** built with React, TypeScript, Tailwind CSS, Node.js/Express, Firebase (Auth, Cloud Firestore, Storage), and the official Google Gen AI SDK (`@google/genai`).

## Core Capabilities

- **Multilingual Support:** Full English, Hindi (Devanagari), and Kannada interface with instant switching, plus natural-language and code-mixed (Hinglish/Kanglish) Gemini understanding.
- **Verified Scheme Discovery:** Search and filter curated Central, State, and Joint schemes with official `.gov.in` / `.nic.in` application links, source URLs, verification dates, and Firestore bookmarks.
- **Ask BhashaSetu (Grounded Gemini Assistant):** Server-side Gemini (`gemini-4-hydrogen`) grounded strictly in verified scheme records with conversation history persisted per user in Cloud Firestore.
- **Document Analyser & My Documents:** Upload PDF, JPG, JPEG, or PNG files (up to 10 MB, validated by MIME type and binary file signature), extract structured breakdowns clearly separating *Explicitly Stated in Document*, *AI Plain-Language Interpretation & Next Steps*, and *Not Found in Document*, plus interactive follow-up Q&A.
- **Deterministic Eligibility Checker:** Backend rule engine classifies schemes into *Potentially Eligible*, *More Information Required*, and *Likely Not Eligible* with transparent criteria, paired with optional multilingual Gemini summaries and PDF/print export.
- **Firebase Auth & Privacy:** Supports Google Sign-In, Email/Password, and Anonymous/Guest access, with hardened UID-isolated Firestore rules and zero Aadhaar/OTP collection.

## Environment Variables

See `.env.example`:

- `GEMINI_API_KEY`: Server-only Gemini API key (configured via AI Studio Settings > Secrets or Cloud Run secret env).
- `APP_URL`: Deployed HTTPS URL (automatically injected by AI Studio / Cloud Run).
- `PORT`: Server port (default `3000`, injected by Cloud Run).
- `MAX_UPLOAD_MB`: Configurable maximum document size in MB (default `10`).
- `LOG_LEVEL`: Structured log verbosity (`debug`, `info`, `warn`, `error`).

## Running Locally & Deploying to Google Cloud Run

```bash
npm install
npm run dev          # Starts Express + Vite full-stack dev server on port 3000
npm run lint         # TypeScript strict type-checking
npm run build        # Builds production SPA bundle into dist/
NODE_ENV=production npm start
```

### Firebase Auth Providers Note

Google Sign-In is enabled automatically during Firebase provisioning. To enable **Email/Password** and **Anonymous** Firebase Authentication providers in addition to Google Sign-In, open the Firebase Console → **Authentication** → **Sign-in method** and enable both providers.
