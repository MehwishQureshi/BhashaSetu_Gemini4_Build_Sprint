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
 * multilingual search across all 7 supported Indian languages.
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
        ...Object.values(scheme.name),
        ...Object.values(scheme.shortBenefit),
        ...Object.values(scheme.description),
        scheme.category,
        scheme.state,
        scheme.stateCode,
        scheme.ministryOrDepartment,
        ...scheme.beneficiaryGroups,
      ]
        .filter(Boolean)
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
  farmer: [
    'kisan', 'agriculture', 'crop', 'fasal', 'irrigation', 'drip', 'borewell', 'rait', 'rythu',
    'ರೈತ', 'ಕೃಷಿ', 'किसान', 'खेती', 'फसल',
    'விவசாயி', 'விவசாயம்', 'பயிர்',
    'రైతు', 'వ్యవసాయం', 'పంట', 'భరోసా',
    'शेतकरी', 'शेती', 'पीक',
    'কৃষক', 'কৃষি', 'ফসল',
  ],
  health: [
    'hospital', 'medical', 'ayushman', 'pmjay', 'arogya', 'mjpjay', 'doctor',
    'स्वास्थ्य', 'अस्पताल', 'ಆರೋಗ್ಯ', 'ಆಸ್ಪತ್ರೆ',
    'மருத்துவம்', 'மருத்துவமனை', 'ஆயுஷ்மான்',
    'ఆరోగ్యం', 'ఆసుపత్రి', 'వైద్యం',
    'आरोग्य', 'रुग्णालय',
    'স্বাস্থ্য', 'হাসপাতাল', 'চিকিৎসা',
  ],
  student: [
    'scholarship', 'education', 'college', 'school', 'nsp', 'vidyarthi',
    'छात्र', 'छात्रवृत्ति', 'ವಿದ್ಯಾರ್ಥಿ', 'ವಿದ್ಯಾರ್ಥಿವೇತನ',
    'மாணவர்', 'கல்வி', 'உதவித்தொகை',
    'విద్యార్థి', 'విద్య', 'స్కాలర్‌షిప్',
    'विद्यार्थी', 'शिष्यवृत्ती', 'शिक्षण',
    'ছাত্র', 'শিক্ষা', 'বৃত্তি',
  ],
  women: [
    'gruha', 'lakshmi', 'lakshmir', 'bhandar', 'ladki', 'bahin', 'magalir', 'urimai', 'girl', 'sukanya', 'female', 'homemaker',
    'महिला', 'गृह', 'ಮಹಿಳೆ', 'ಗೃಹ ಲಕ್ಷ್ಮಿ',
    'பெண்கள்', 'மகளிர்', 'உரிமை',
    'మహిళలు', 'మహిళ',
    'बहीण', 'लाडकी',
    'মহিলা', 'লক্ষ্মীর', 'ভাণ্ডার',
  ],
  electricity: [
    'solar', 'surya', 'bijli', 'gruha jyothi', 'power', 'bill',
    'बिजली', 'सोलर', 'ವಿದ್ಯುತ್', 'ಸೂರ್ಯ',
    'மின்சாரம்', 'சூரிய', 'வீட்டு',
    'విద్యుత్', 'సోలార్',
    'वीज', 'सौर',
    'বিদ্যুৎ', 'সৌর',
  ],
  youth: [
    'unemployed', 'graduate', 'diploma', 'yuva', 'nidhi', 'job',
    'युवा', 'बेरोजगार', 'ಯುವ ನಿಧಿ', 'ನಿರುದ್ಯೋಗ',
    'இளைஞர்', 'வேலை', 'பட்டதாரி',
    'యువత', 'ఉద్యోగం', 'నిరుద్యోగ',
    'रोजगार', 'तरुण',
    'যুব', 'চাকরি', 'বেকার',
  ],
  vendor: [
    'street', 'svanidhi', 'artisan', 'vishwakarma', 'mudra', 'loan', 'business',
    'व्यापारी', 'ऋण', 'ವ್ಯಾಪಾರಿ', 'ಸಾಲ',
    'விற்பனையாளர்', 'கடன்', 'தொழில்',
    'వ్యాపారి', 'రుణం',
    'व्यावसायिक', 'कर्ज',
    'ব্যবসা', 'ঋণ', 'হকার',
  ],
  housing: [
    'awas', 'pmay', 'house', 'home',
    'आवास', 'घर', 'ಮನೆ', 'ಆವಾಸ್',
    'வீடு', 'குடியிருப்பு',
    'ఇల్లు', 'గృహ',
    'गृहनिर्माण',
    'বাড়ি', 'আবাস',
  ],
  pension: [
    'senior', 'old age', 'atal', 'apy', 'epfo', 'retirement',
    'पेंशन', 'वृद्ध', 'ಪಿಂಚಣಿ', 'ಹಿರಿಯ',
    'ஓய்வூதியம்', 'முதியோர்',
    'పెన్షన్', 'వృద్ధాప్య',
    'निवृत्तीवेतन', 'ज्येष्ठ',
    'পেনশন', 'বয়স্ক',
  ],
  karnataka: ['ka', 'bengaluru', 'bangalore', 'mysuru', 'कर्नाटक', 'ಕರ್ನಾಟಕ'],
  maharashtra: ['mh', 'mumbai', 'pune', 'nagpur', 'महाराष्ट्र', 'ladki', 'mjpjay'],
  tamilnadu: ['tn', 'chennai', 'madurai', 'coimbatore', 'தமிழ்நாடு', 'kalaignar', 'magalir'],
  telangana: ['ts', 'hyderabad', 'warangal', 'తెలంగాణ', 'rythu'],
  westbengal: ['wb', 'kolkata', 'howrah', 'পশ্চিমবঙ্গ', 'lakshmir', 'bhandar'],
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
      ...Object.values(scheme.name),
      scheme.category,
      scheme.state,
      scheme.stateCode,
      ...Object.values(scheme.shortBenefit),
      ...Object.values(scheme.description),
      ...scheme.beneficiaryGroups,
    ]
      .filter(Boolean)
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
