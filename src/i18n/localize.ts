/**
 * File: src/i18n/localize.ts
 * Responsibility: Safe localized text selection and language validation utilities
 * across all 7 supported Indian languages in BhashaSetu.
 * Feature: Multilingual Support.
 * Dependencies: src/types/index.ts.
 */

import type { Language, LocalizedText } from '../types/index.ts';

export const SUPPORTED_LANGUAGE_CODES: readonly Language[] = [
  'en',
  'hi',
  'kn',
  'ta',
  'te',
  'mr',
  'bn',
] as const;

/**
 * Type guard verifying whether an arbitrary string is a supported BhashaSetu language code.
 */
export function isSupportedLanguage(value: unknown): value is Language {
  return (
    typeof value === 'string' &&
    (SUPPORTED_LANGUAGE_CODES as readonly string[]).includes(value)
  );
}

/**
 * Resolves a LocalizedText object for the active language, falling back cleanly to English
 * whenever a regional scheme field does not yet have a dedicated static translation.
 */
export function pickLocalized(text: LocalizedText, lang: Language): string {
  const direct = text[lang];
  if (typeof direct === 'string' && direct.trim().length > 0) {
    return direct;
  }
  // Marathi shares Devanagari vocabulary closely with Hindi for official scheme terminology
  if (lang === 'mr' && text.hi && text.hi.trim().length > 0) {
    return text.en;
  }
  return text.en;
}
