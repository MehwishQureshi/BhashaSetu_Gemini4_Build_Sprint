# BhashaSetu

**Multilingual AI-powered Indian government-services navigator** built with React, TypeScript, Tailwind CSS, Node.js/Express, Firebase (Auth, Cloud Firestore, Storage), and the official Google Gen AI SDK (`@google/genai`).

## Core Capabilities

- **7-Language Multilingual & Voice Support:** Full English, Hindi (`हिन्दी`), Kannada (`ಕನ್ನಡ`), Tamil (`தமிழ்`), Telugu (`తెలుగు`), Marathi (`मराठी`), and Bengali (`বাংলা`) interface with instant dropdown switching, Web Speech voice input and read-aloud (`en-IN`, `hi-IN`, `kn-IN`, `ta-IN`, `te-IN`, `mr-IN`, `bn-IN`), and natural code-mixed Gemini understanding.
- **Verified Scheme Discovery & Comparison:** Search, filter, bookmark, and compare curated Central and State schemes (including Karnataka, Maharashtra, Tamil Nadu, Uttar Pradesh, West Bengal, and Telangana) with official `.gov.in` / `.nic.in` links, interactive document checklists, and verification dates.
- **Ask BhashaSetu (Grounded Gemini Assistant):** Server-side Gemini (`gemini-4-hydrogen`) grounded strictly in verified scheme records with per-user Cloud Firestore conversation history.
- **Document Analyser & My Documents:** Upload PDF, JPG, JPEG, or PNG files (up to 10 MB, validated by MIME type and binary file signature), extract structured breakdowns (*Explicitly Stated in Document*, *AI Plain-Language Interpretation & Next Steps*, and *Not Found in Document*), copy or print/save PDF summaries, listen via read-aloud, and ask follow-up questions.
- **Deterministic Eligibility Checker:** Backend rule engine classifies schemes into *Potentially Eligible*, *More Information Required*, and *Likely Not Eligible* with transparent criteria, paired with multilingual Gemini plain-language summaries, read-aloud playback, and print/PDF export.
- **Accessible Themes, PWA & Privacy:** Light/Dark mode, larger text, and high-contrast toggles, installable offline-ready PWA, Firebase Auth (Google, Email/Password, Anonymous/Guest), hardened UID-isolated Firestore rules, and zero Aadhaar/OTP collection.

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
