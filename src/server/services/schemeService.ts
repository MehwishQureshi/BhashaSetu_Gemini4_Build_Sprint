/**
 * File: src/server/services/schemeService.ts
 * Responsibility: Business logic for querying, filtering, and retrieving verified
 * government schemes for both the Explore Schemes API and Gemini RAG grounding.
 * Feature: Government Scheme Discovery & Grounding.
 * Dependencies: src/data/verifiedSchemes.ts, src/types/index.ts.
 */

import { VERIFIED_SCHEMES } from '../../data/verifiedSchemes.ts';
import type { GovernmentScheme, SchemeCategory, SchemeLevel } from '../../types/index.ts';

export interface SchemeQueryFilters {
  q?: string;
  category?: string;
  state?: string;
  level?: string;
  beneficiary?: string;
  popularOnly?: boolean;
}

/**
 * Filters the curated verified government scheme dataset using case-insensitive
 * multilingual search across English, Hindi, and Kannada text fields.
 */
export function searchVerifiedSchemes(filters: SchemeQueryFilters): GovernmentScheme[] {
  const query = filters.q?.trim().toLowerCase() || '';
  const category = filters.category?.trim() || '';
  const state = filters.state?.trim().toUpperCase() || '';
  const level = filters.level?.trim().toLowerCase() || '';
  const beneficiary = filters.beneficiary?.trim().toLowerCase() || '';

  return VERIFIED_SCHEMES.filter((scheme) => {
    if (filters.popularOnly && !scheme.popular) {
      return false;
    }

    if (category && category !== 'ALL' && scheme.category !== (category as SchemeCategory)) {
      return false;
    }

    if (level && level !== 'all' && scheme.level !== (level as SchemeLevel)) {
      return false;
    }

    if (state && state !== 'ALL') {
      const matchesState =
        scheme.stateCode === 'ALL' ||
        scheme.stateCode.toUpperCase() === state ||
        scheme.state.toUpperCase() === state;
      if (!matchesState) {
        return false;
      }
    }

    if (beneficiary && beneficiary !== 'all') {
      const matchesBeneficiary = scheme.beneficiaryGroups.some((group) =>
        group.toLowerCase().includes(beneficiary)
      );
      if (!matchesBeneficiary) {
        return false;
      }
    }

    if (query) {
      const haystack = [
        scheme.id,
        scheme.name.en,
        scheme.name.hi,
        scheme.name.kn,
        scheme.shortBenefit.en,
        scheme.shortBenefit.hi,
        scheme.shortBenefit.kn,
        scheme.description.en,
        scheme.description.hi,
        scheme.description.kn,
        scheme.category,
        scheme.state,
        scheme.ministryOrDepartment,
        ...scheme.beneficiaryGroups,
      ]
        .join(' ')
        .toLowerCase();

      const tokens = query.split(/\s+/).filter(Boolean);
      const matchesAll = tokens.every((token) => haystack.includes(token));
      if (!matchesAll) {
        return false;
      }
    }

    return true;
  });
}

/**
 * Returns a single verified scheme record by ID, or null if not found.
 */
export function getVerifiedSchemeById(id: string): GovernmentScheme | null {
  return VERIFIED_SCHEMES.find((scheme) => scheme.id === id) || null;
}

const KEYWORD_SYNONYMS: Record<string, string[]> = {
  farmer: ['kisan', 'agriculture', 'crop', 'fasal', 'irrigation', 'drip', 'borewell', 'rait', 'ರೈತ', 'ಕೃಷಿ', 'किसान', 'खेती', 'फसल'],
  health: ['hospital', 'medical', 'ayushman', 'pmjay', 'arogya', 'doctor', 'स्वास्थ्य', 'अस्पताल', 'ಆರೋಗ್ಯ', 'ಆಸ್ಪತ್ರೆ'],
  student: ['scholarship', 'education', 'college', 'school', 'nsp', 'vidyarthi', 'छात्र', 'छात्रवृत्ति', 'ವಿದ್ಯಾರ್ಥಿ', 'ವಿದ್ಯಾರ್ಥಿವೇತನ'],
  women: ['gruha', 'lakshmi', 'girl', 'sukanya', 'female', 'homemaker', 'महिला', 'गृह', 'ಮಹಿಳೆ', 'ಗೃಹ ಲಕ್ಷ್ಮಿ'],
  electricity: ['solar', 'surya', 'bijli', 'gruha jyothi', 'power', 'bill', 'बिजली', 'सोलर', 'ವಿದ್ಯುತ್', 'ಸೂರ್ಯ'],
  youth: ['unemployed', 'graduate', 'diploma', 'yuva', 'nidhi', 'job', 'युवा', 'बेरोजगार', 'ಯುವ ನಿಧಿ', 'ನಿರುದ್ಯೋಗ'],
  vendor: ['street', 'svanidhi', 'artisan', 'vishwakarma', 'mudra', 'loan', 'business', 'व्यापारी', 'ऋण', 'ವ್ಯಾಪಾರಿ', 'ಸಾಲ'],
  housing: ['awas', 'pmay', 'house', 'home', 'आवास', 'घर', 'ಮನೆ', 'ಆವಾಸ್'],
  pension: ['senior', 'old age', 'atal', 'apy', 'epfo', 'retirement', 'पेंशन', 'वृद्ध', 'ಪಿಂಚಣಿ', 'ಹಿರಿಯ'],
  karnataka: ['ka', 'bengaluru', 'bangalore', 'mysuru', 'कर्नाटक', 'ಕರ್ನಾಟಕ'],
};

/**
 * Retrieves the top N most relevant verified government schemes for a multilingual
 * or code-mixed citizen query to ground Gemini responses strictly in verified facts.
 */
export function retrieveRelevantSchemesForQuery(
  query: string,
  userState?: string,
  maxResults = 6
): GovernmentScheme[] {
  const normalized = query.toLowerCase();
  const expandedTerms = new Set(normalized.split(/[\s,?.!/]+/).filter((t) => t.length >= 2));

  for (const [canonical, synonyms] of Object.entries(KEYWORD_SYNONYMS)) {
    if (normalized.includes(canonical) || synonyms.some((syn) => normalized.includes(syn))) {
      expandedTerms.add(canonical);
      synonyms.forEach((syn) => expandedTerms.add(syn));
    }
  }

  const scored = VERIFIED_SCHEMES.map((scheme) => {
    let score = 0;
    const corpus = [
      scheme.id,
      scheme.name.en,
      scheme.name.hi,
      scheme.name.kn,
      scheme.category,
      scheme.state,
      scheme.shortBenefit.en,
      scheme.shortBenefit.hi,
      scheme.shortBenefit.kn,
      scheme.description.en,
      ...scheme.beneficiaryGroups,
    ]
      .join(' ')
      .toLowerCase();

    for (const term of expandedTerms) {
      if (corpus.includes(term)) {
        score += term.length >= 4 ? 3 : 1;
      }
    }

    if (userState && (scheme.stateCode === userState.toUpperCase() || scheme.stateCode === 'ALL')) {
      score += scheme.stateCode === userState.toUpperCase() ? 2 : 0.5;
    }

    if (scheme.popular) {
      score += 0.25;
    }

    return { scheme, score };
  });

  return scored
    .sort((a, b) => b.score - a.score)
    .slice(0, maxResults)
    .map((entry) => entry.scheme);
}
