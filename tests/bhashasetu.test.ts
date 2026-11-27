/**
 * File: tests/bhashasetu.test.ts
 * Responsibility: Automated unit tests verifying BhashaSetu's deterministic eligibility engine,
 * verified scheme catalog integrity, multilingual search & retrieval, and file magic-byte validation.
 * Feature: Automated Verification Suite.
 * Dependencies: node:test, node:assert/strict, BhashaSetu server services.
 */

import test from 'node:test';
import assert from 'node:assert/strict';
import { VERIFIED_SCHEMES } from '../src/data/verifiedSchemes.ts';
import { evaluateDeterministicEligibility } from '../src/server/services/eligibilityEngine.ts';
import {
  getVerifiedSchemeById,
  retrieveRelevantSchemesForQuery,
  searchVerifiedSchemes,
} from '../src/server/services/schemeService.ts';
import {
  DocumentExtractionSchema,
  parseGeminiJsonResponse,
  validateFileMagicBytes,
} from '../src/server/services/geminiService.ts';

test('Verified schemes catalog contains valid official URLs and verification dates', () => {
  assert.ok(VERIFIED_SCHEMES.length >= 12);
  for (const scheme of VERIFIED_SCHEMES) {
    assert.ok(scheme.id.length > 0);
    assert.ok(scheme.name.en && scheme.name.hi && scheme.name.kn);
    assert.ok(scheme.officialApplicationUrl.startsWith('https://'));
    assert.ok(scheme.officialSourceUrl.startsWith('https://'));
    assert.ok(/^\d{4}-\d{2}-\d{2}$/.test(scheme.lastVerifiedDate));
  }
});

test('Deterministic eligibility engine evaluates Karnataka small farmer OBC accurately', () => {
  const result = evaluateDeterministicEligibility({
    state: 'KA',
    ageBracket: '26-35',
    occupation: 'farmer',
    incomeBracket: 'under_1_5L',
    socialCategories: ['OBC'],
    language: 'en',
  });

  const eligibleIds = new Set(result.potentiallyEligible.map((r) => r.schemeId));
  const moreInfoIds = new Set(result.moreInfoRequired.map((r) => r.schemeId));
  const ineligibleIds = new Set(result.likelyNotEligible.map((r) => r.schemeId));

  assert.ok(eligibleIds.has('pm-kisan'), 'PM-KISAN should be potentially eligible');
  assert.ok(eligibleIds.has('pmfby'), 'PMFBY should be potentially eligible');
  assert.ok(eligibleIds.has('ayushman-bharat-pmjay'), 'PM-JAY should be potentially eligible');
  assert.ok(moreInfoIds.has('pm-surya-ghar'), 'PM Surya Ghar should require DISCOM verification');
  assert.ok(moreInfoIds.has('karnataka-ganga-kalyana'), 'Ganga Kalyana should require secondary verification');
  assert.ok(ineligibleIds.has('karnataka-yuva-nidhi'), 'Yuva Nidhi should be likely ineligible for a farmer');
});

test('Multilingual scheme search & RAG retrieval handle English, Hindi, and Kannada queries', () => {
  const hindiMatches = searchVerifiedSchemes({ q: 'किसान' });
  assert.ok(hindiMatches.some((s) => s.id === 'pm-kisan'));

  const kannadaMatches = searchVerifiedSchemes({ q: 'ಗೃಹ ಲಕ್ಷ್ಮಿ' });
  assert.ok(kannadaMatches.some((s) => s.id === 'karnataka-gruha-lakshmi'));

  const codeMixed = retrieveRelevantSchemesForQuery('Karnataka Yuva Nidhi graduate stipend', 'KA', 5);
  assert.ok(codeMixed.some((s) => s.id === 'karnataka-yuva-nidhi'));

  assert.equal(getVerifiedSchemeById('pm-kisan')?.id, 'pm-kisan');
  assert.equal(getVerifiedSchemeById('nonexistent-scheme'), null);
});

test('Document upload magic-byte validator accepts valid PDF/PNG/JPEG (including BOM-prefixed PDFs) and rejects spoofed buffers', () => {
  assert.equal(validateFileMagicBytes(Buffer.from('%PDF-1.7\n'), 'application/pdf'), true);
  assert.equal(
    validateFileMagicBytes(Buffer.concat([Buffer.from([0xef, 0xbb, 0xbf]), Buffer.from('  %PDF-1.4\n')]), 'application/pdf'),
    true
  );
  assert.equal(validateFileMagicBytes(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d]), 'image/png'), true);
  assert.equal(validateFileMagicBytes(Buffer.from([0xff, 0xd8, 0xff, 0xe0]), 'image/jpeg'), true);

  // Spoofed HTML disguised as PDF must be rejected
  assert.equal(validateFileMagicBytes(Buffer.from('<html><script>alert(1)</script></html>'), 'application/pdf'), false);
  assert.equal(validateFileMagicBytes(Buffer.from('not-a-png'), 'image/png'), false);
});

test('Document extraction parser handles fenced JSON and clamps oversized or nullable model outputs cleanly', () => {
  const fenced = '```json\n{"documentType":"Circular","summary":"Summary text","importantInformation":null}\n```';
  const parsed = parseGeminiJsonResponse(fenced);
  const validated = DocumentExtractionSchema.safeParse({
    ...(parsed as Record<string, unknown>),
    datesAndDeadlines: Array.from({ length: 30 }, (_, i) => `Date ${i}: ${'x'.repeat(500)}`),
    eligibilityRequirements: null,
    plainLanguageExplanation: 'y'.repeat(5000),
  });

  assert.equal(validated.success, true);
  if (validated.success) {
    assert.equal(validated.data.importantInformation.length, 0);
    assert.equal(validated.data.datesAndDeadlines.length, 20);
    assert.equal(validated.data.datesAndDeadlines[0].length, 350);
    assert.equal(validated.data.plainLanguageExplanation.length, 3800);
  }
});

test('Expanded state coverage includes verified Maharashtra, Tamil Nadu, and Uttar Pradesh schemes', () => {
  const mhSchemes = searchVerifiedSchemes({ state: 'MH' });
  assert.ok(mhSchemes.some((s) => s.id === 'maharashtra-ladki-bahin'));
  assert.ok(mhSchemes.some((s) => s.id === 'maharashtra-mjpjay'));

  const tnSchemes = searchVerifiedSchemes({ state: 'TN' });
  assert.ok(tnSchemes.some((s) => s.id === 'tamilnadu-kalaignar-magalir'));

  const upSchemes = searchVerifiedSchemes({ state: 'UP' });
  assert.ok(upSchemes.some((s) => s.id === 'up-kanya-sumangala'));

  const mhEval = evaluateDeterministicEligibility({
    state: 'MH',
    ageBracket: '26-35',
    occupation: 'homemaker',
    incomeBracket: 'under_1_5L',
    socialCategories: ['FemaleHeaded'],
    language: 'en',
  });
  const mhEligible = new Set(mhEval.potentiallyEligible.map((r) => r.schemeId));
  assert.ok(mhEligible.has('maharashtra-ladki-bahin'));
  assert.ok(mhEligible.has('maharashtra-mjpjay'));
});

