# BhashaSetu REST API (`/api/v1`)

All endpoints return a predictable JSON envelope:
```json
{ "ok": true, "requestId": "<uuid>", "data": { ... } }
```
or on error:
```json
{ "ok": false, "requestId": "<uuid>", "error": { "code": "...", "message": "..." } }
```

## Endpoints

| Method | Path | Auth | Description |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/v1/health` | Public | Health check, Gemini readiness, and upload limits |
| `GET` | `/api/v1/auth/verify` | Bearer Required | Verifies Firebase ID token signature & claims server-side |
| `GET` | `/api/v1/schemes` | Optional Bearer | Search/filter verified schemes (`q`, `category`, `state`, `level`, `beneficiary`, `popular`) |
| `GET` | `/api/v1/schemes/:id` | Optional Bearer | Retrieve single verified scheme record with official links |
| `POST` | `/api/v1/chat` | Optional Bearer | Grounded multilingual Gemini conversation (`message`, `language`, `history`, `userContext`) |
| `POST` | `/api/v1/documents/analyze` | Optional Bearer | Multipart upload (`file`, `language`) validated by MIME + magic bytes for structured Gemini extraction |
| `POST` | `/api/v1/documents/followup` | Optional Bearer | Multilingual follow-up Q&A grounded in extracted document context |
| `POST` | `/api/v1/eligibility/evaluate` | Optional Bearer | Deterministic eligibility engine + optional Gemini localized explanation |

## Supported `language` Codes
`en` (English), `hi` (Hindi), `kn` (Kannada), `ta` (Tamil), `te` (Telugu), `mr` (Marathi), `bn` (Bengali).
