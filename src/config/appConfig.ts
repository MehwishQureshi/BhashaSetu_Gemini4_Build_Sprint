/**
 * File: src/config/appConfig.ts
 * Responsibility: Centralized client-safe application constants, API route definitions,
 * upload limits, supported states/languages, and Firestore schema validation bounds.
 * Feature: Central Configuration.
 * Dependencies: src/types/index.ts.
 * Security: Contains ZERO secrets or API keys. Validation bounds match firebase-blueprint.json verbatim.
 */

import type { Language } from '../types/index.ts';

export const APP_CONFIG = {
  appName: 'BhashaSetu',
  tagline: 'Your language. Your rights. Your access.',
  supportedLanguages: [
    { code: 'en' as Language, label: 'English', nativeLabel: 'English', speechLocale: 'en-IN' },
    { code: 'hi' as Language, label: 'Hindi', nativeLabel: 'हिंदी', speechLocale: 'hi-IN' },
    { code: 'kn' as Language, label: 'Kannada', nativeLabel: 'ಕನ್ನಡ', speechLocale: 'kn-IN' },
    { code: 'ta' as Language, label: 'Tamil', nativeLabel: 'தமிழ்', speechLocale: 'ta-IN' },
    { code: 'te' as Language, label: 'Telugu', nativeLabel: 'తెలుగు', speechLocale: 'te-IN' },
    { code: 'mr' as Language, label: 'Marathi', nativeLabel: 'मराठी', speechLocale: 'mr-IN' },
    { code: 'bn' as Language, label: 'Bengali', nativeLabel: 'বাংলা', speechLocale: 'bn-IN' },
  ],
  upload: {
    maxFileSizeMb: 10,
    maxFileSizeBytes: 10 * 1024 * 1024,
    allowedMimeTypes: ['application/pdf', 'image/jpeg', 'image/png'] as const,
    allowedExtensions: ['.pdf', '.jpg', '.jpeg', '.png'] as const,
  },
  pagination: {
    defaultSchemesPerPage: 12,
  },
  apiRoutes: {
    health: '/api/v1/health',
    authVerify: '/api/v1/auth/verify',
    schemes: '/api/v1/schemes',
    schemeById: (id: string) => `/api/v1/schemes/${encodeURIComponent(id)}`,
    chat: '/api/v1/chat',
    documentAnalyze: '/api/v1/documents/analyze',
    documentFollowUp: '/api/v1/documents/followup',
    eligibilityEvaluate: '/api/v1/eligibility/evaluate',
  },
  // Verbatim field limits synchronized with firebase-blueprint.json & firestore.rules
  schemaLimits: {
    idPattern: /^[a-zA-Z0-9_-]+$/,
    idMaxLength: 128,
    displayNameMaxLength: 120,
    emailMaxLength: 254,
    stateMaxLength: 64,
    districtMaxLength: 80,
    conversationTitleMaxLength: 160,
    chatMessageMaxLength: 8000,
    documentFileNameMaxLength: 200,
    documentSummaryMaxLength: 4000,
    aiExplanationMaxLength: 4000,
    authenticityNoticeMaxLength: 600,
    maxImportantInfoItems: 25,
    maxListItems: 20,
    maxSocialCategories: 10,
    maxMatchedSchemeIds: 10,
    maxFollowUpQuestions: 6,
  },
  indianStates: [
    { code: 'KA', name: 'Karnataka', native: 'ಕರ್ನಾಟಕ', hi: 'कर्नाटक' },
    { code: 'MH', name: 'Maharashtra', native: 'महाराष्ट्र', hi: 'महाराष्ट्र' },
    { code: 'UP', name: 'Uttar Pradesh', native: 'उत्तर प्रदेश', hi: 'उत्तर प्रदेश' },
    { code: 'TN', name: 'Tamil Nadu', native: 'தமிழ்நாடு', hi: 'तमिलनाडु' },
    { code: 'RJ', name: 'Rajasthan', native: 'राजस्थान', hi: 'राजस्थान' },
    { code: 'DL', name: 'Delhi (NCT)', native: 'दिल्ली', hi: 'दिल्ली' },
    { code: 'GJ', name: 'Gujarat', native: 'ગુજરાત', hi: 'गुजरात' },
    { code: 'KL', name: 'Kerala', native: 'കേരളം', hi: 'केरल' },
    { code: 'AP', name: 'Andhra Pradesh', native: 'ఆంధ్రప్రదేశ్', hi: 'आंध्र प्रदेश' },
    { code: 'TS', name: 'Telangana', native: 'తెలంగాణ', hi: 'तेलंगाना' },
    { code: 'WB', name: 'West Bengal', native: 'পশ্চিমবঙ্গ', hi: 'पश्चिम बंगाल' },
    { code: 'MP', name: 'Madhya Pradesh', native: 'मध्य प्रदेश', hi: 'मध्य प्रदेश' },
    { code: 'BR', name: 'Bihar', native: 'बिहार', hi: 'बिहार' },
  ],
} as const;
