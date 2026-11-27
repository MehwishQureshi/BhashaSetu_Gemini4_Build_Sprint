# BhashaSetu Testing & Verification

## Automated Tests

Run the backend & business-logic test suite:
```bash
node --test tests/bhashasetu.test.ts
```

Run Firestore security rules static audit:
```bash
npx eslint firestore.rules
```

Run TypeScript type-checking and production bundle verification:
```bash
npm run lint
npm run build
```

## Covered Verification Areas

1. **Deterministic Eligibility Engine:** Verifies Karnataka small farmer OBC under ₹1.5L matches PM-KISAN, PMFBY, PMKSY, Ayushman Bharat as *Potentially Eligible*, PM Surya Ghar & Ganga Kalyana as *More Information Required*, and Yuva Nidhi as *Likely Not Eligible*.
2. **Verified Scheme Search & Multilingual Retrieval:** Verifies English, Hindi, and Kannada search terms and verified `.gov.in` / official URLs on every record.
3. **Document Upload Security Validation:** Verifies binary magic-byte checks accept authentic PDF/JPEG/PNG headers and reject spoofed/invalid files.
4. **Firestore Security Rules:** Verified against `@firebase/eslint-plugin-security-rules` and the 12 adversarial payloads in `security_spec.md` / `firestore.rules.test.ts`.
