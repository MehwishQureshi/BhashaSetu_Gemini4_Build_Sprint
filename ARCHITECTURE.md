# BhashaSetu Architecture

## High-Level System Design

1. **Frontend (React 19 + TypeScript + Tailwind CSS v4):**
   - `src/context/AppContext.tsx`: Central state for Firebase Auth, Firestore live subscriptions, multilingual UI state (`en`/`hi`/`kn`), accessibility (`A+`, High Contrast), and navigation.
   - `src/screens/*`: Modular feature views (`HomeScreen`, `ExploreSchemesScreen`, `EligibilityCheckerScreen`, `AskBhashaSetuScreen`, `DocumentAnalyserScreen`, `ProfileScreen`).
   - `src/services/apiClient.ts`: Centralized `/api/v1` client automatically attaching verified Firebase Bearer tokens.
   - `src/services/firestoreRepository.ts`: Typed Firestore & Storage repository enforcing schema bounds synced with `firebase-blueprint.json`.

2. **Server Runtime (`server.ts` + `src/server/*`):**
   - Native Node.js + Express server listening on `process.env.PORT || 3000` (`0.0.0.0`) for Cloud Run compatibility.
   - Serves Vite middleware in development and static `dist/` in production.
   - `src/server/middleware/authMiddleware.ts`: Cryptographic Firebase ID token verification (RS256 against Google public securetoken certificates), request correlation IDs, and rate limiting.
   - `src/server/services/schemeService.ts`: Multilingual search and relevance retrieval over verified official schemes (`src/data/verifiedSchemes.ts`).
   - `src/server/services/eligibilityEngine.ts`: Deterministic backend eligibility rule engine (AI never overrides rule outcomes).
   - `src/server/services/geminiService.ts`: Server-only `@google/genai` client (`gemini-4-hydrogen`) with strict `responseSchema`, Zod output validation, retry backoff, and safe structured error classification.

3. **Data & Security (`firebase-blueprint.json` + `firestore.rules`):**
   - `/schemes/{schemeId}`: Public read-only verified catalog; writes restricted to verified admins.
   - `/users/{userId}` and subcollections (`bookmarks`, `conversations`, `messages`, `documents`, `eligibilityAssessments`): Strict owner-only access (`request.auth.uid == userId`), Master Gate parent existence checks, strict key allowlists, server timestamp checks, and volumetric size caps.
