/**
 * File: src/server/services/eligibilityEngine.ts
 * Responsibility: 100% deterministic backend rule engine evaluating citizen socio-economic
 * inputs against verified Central and State scheme eligibility rules.
 * Feature: Eligibility Checker.
 * Dependencies: src/data/verifiedSchemes.ts, src/types/index.ts.
 * Security: Deterministic evaluation only — AI cannot override rule outcomes or invent approval guarantees.
 */

import { VERIFIED_SCHEMES } from '../../data/verifiedSchemes.ts';
import type {
  EligibilityInput,
  GovernmentScheme,
  IncomeBracket,
  Language,
  OccupationType,
  SchemeEligibilityResult,
} from '../../types/index.ts';

const OCCUPATION_LABELS: Record<OccupationType, Record<Language, string>> = {
  farmer: { en: 'Small Farmer / Cultivator', hi: 'छोटा किसान / कृषक', kn: 'ಸಣ್ಣ ರೈತ / ಕೃಷಿಕ' },
  salaried: { en: 'Salaried Employee', hi: 'वेतनभोगी कर्मचारी', kn: 'ವೇತನದಾರ ನೌಕರ' },
  vendor_self_employed: { en: 'Street Vendor / Self-Employed', hi: 'स्ट्रीट वेंडर / स्व-रोजगार', kn: 'ಬೀದಿಬದಿ ವ್ಯಾಪಾರಿ / ಸ್ವಯಂ ಉದ್ಯೋಗಿ' },
  unemployed_graduate: { en: 'Unemployed Graduate / Job Seeker', hi: 'बेरोजगार स्नातक / नौकरी खोजने वाले', kn: 'ನಿರುದ್ಯೋಗಿ ಪದವೀಧರ / ಉದ್ಯೋಗಾಕಾಂಕ್ಷಿ' },
  student: { en: 'Student / Enrolled Scholar', hi: 'छात्र / विद्यार्थी', kn: 'ವಿದ್ಯಾರ್ಥಿ' },
  homemaker: { en: 'Homemaker / Caregiver', hi: 'गृहणी', kn: 'ಗೃಹಣಿ' },
};

const INCOME_LABELS: Record<IncomeBracket, Record<Language, string>> = {
  under_1_5L: { en: 'Under ₹1.5 Lakh', hi: '₹1.5 लाख से कम', kn: '₹1.5 ಲಕ್ಷಕ್ಕಿಂತ ಕಡಿಮೆ' },
  '1_5L_to_3L': { en: '₹1.5L – ₹3.0 Lakh', hi: '₹1.5L – ₹3.0 लाख', kn: '₹1.5L – ₹3.0 ಲಕ್ಷ' },
  '3L_to_6L': { en: '₹3.0L – ₹6.0 Lakh', hi: '₹3.0L – ₹6.0 लाख', kn: '₹3.0L – ₹6.0 ಲಕ್ಷ' },
  above_6L: { en: 'Above ₹6.0 Lakh', hi: '₹6.0 लाख से अधिक', kn: '₹6.0 ಲಕ್ಷಕ್ಕಿಂತ ಹೆಚ್ಚು' },
};

function evaluateSingleScheme(
  scheme: GovernmentScheme,
  input: EligibilityInput
): SchemeEligibilityResult {
  const lang = input.language;
  const { rules } = scheme;

  const satisfiedCriteria: string[] = [];
  const unmetCriteria: string[] = [];
  const missingInformation: string[] = [];
  const nextSteps: string[] = [];

  const normalizedState = input.state.trim().toUpperCase();

  // 1. State residence rule
  const stateMatches =
    rules.allowedStates.includes('ALL') || rules.allowedStates.includes(normalizedState);
  if (stateMatches) {
    satisfiedCriteria.push(
      lang === 'hi'
        ? `निवास राज्य मानदंड पूर्ण (${scheme.state})`
        : lang === 'kn'
          ? `ರಾಜ್ಯ ನಿವಾಸ ಮಾನದಂಡ ಪೂರೈಸಿದೆ (${scheme.state})`
          : `State residence requirement matched (${scheme.state})`
    );
  } else {
    unmetCriteria.push(
      lang === 'hi'
        ? `यह योजना केवल ${scheme.state} के निवासियों के लिए लागू है।`
        : lang === 'kn'
          ? `ಈ ಯೋಜನೆ ${scheme.state} ನಿವಾಸಿಗಳಿಗೆ ಮಾತ್ರ ಅನ್ವಯಿಸುತ್ತದೆ.`
          : `Restricted to residents of ${scheme.state}.`
    );
  }

  // 2. Age bracket rule
  if (rules.allowedAgeBrackets && rules.allowedAgeBrackets.length > 0) {
    if (rules.allowedAgeBrackets.includes(input.ageBracket)) {
      satisfiedCriteria.push(
        lang === 'hi'
          ? `आयु सीमा मानदंड पूर्ण (${input.ageBracket})`
          : lang === 'kn'
            ? `ವಯಸ್ಸಿನ ಮಿತಿ ಪೂರೈಸಿದೆ (${input.ageBracket})`
            : `Age bracket matches scheme criteria (${input.ageBracket})`
      );
    } else {
      unmetCriteria.push(
        lang === 'hi'
          ? `चयनित आयु वर्ग (${input.ageBracket}) योजना की आवश्यक सीमा (${rules.allowedAgeBrackets.join(', ')}) से बाहर है।`
          : lang === 'kn'
            ? `ಆಯ್ದ ವಯಸ್ಸಿನ ವರ್ಗ (${input.ageBracket}) ಅಗತ್ಯವಿರುವ ಮಿತಿಯಲ್ಲಿಲ್ಲ (${rules.allowedAgeBrackets.join(', ')}).`
            : `Declared age bracket (${input.ageBracket}) falls outside required range (${rules.allowedAgeBrackets.join(', ')}).`
      );
    }
  }

  // 3. Occupation rule
  if (rules.allowedOccupations && rules.allowedOccupations.length > 0) {
    if (rules.allowedOccupations.includes(input.occupation)) {
      satisfiedCriteria.push(
        lang === 'hi'
          ? `व्यवसाय मानदंड पूर्ण: ${OCCUPATION_LABELS[input.occupation].hi}`
          : lang === 'kn'
            ? `ಉದ್ಯೋಗ ಮಾನದಂಡ ಪೂರೈಸಿದೆ: ${OCCUPATION_LABELS[input.occupation].kn}`
            : `Occupation matches target group: ${OCCUPATION_LABELS[input.occupation].en}`
      );
    } else {
      const targetList = rules.allowedOccupations.map((occ) => OCCUPATION_LABELS[occ][lang]).join(', ');
      unmetCriteria.push(
        lang === 'hi'
          ? `चयनित व्यवसाय (${OCCUPATION_LABELS[input.occupation].hi}) लक्षित वर्ग (${targetList}) से मेल नहीं खाता।`
          : lang === 'kn'
            ? `ಆಯ್ದ ಉದ್ಯೋಗ (${OCCUPATION_LABELS[input.occupation].kn}) ಗುರಿ ವರ್ಗಕ್ಕೆ (${targetList}) ಹೊಂದುವುದಿಲ್ಲ.`
            : `Declared occupation (${OCCUPATION_LABELS[input.occupation].en}) does not match target beneficiary group (${targetList}).`
      );
    }
  }

  // 4. Family annual income rule
  if (rules.maxIncomeBrackets && rules.maxIncomeBrackets.length > 0) {
    if (rules.maxIncomeBrackets.includes(input.incomeBracket)) {
      satisfiedCriteria.push(
        lang === 'hi'
          ? `वार्षिक आय मानदंड पूर्ण (${INCOME_LABELS[input.incomeBracket].hi})`
          : lang === 'kn'
            ? `ವಾರ್ಷಿಕ ಆದಾಯ ಮಿತಿ ಪೂರೈಸಿದೆ (${INCOME_LABELS[input.incomeBracket].kn})`
            : `Family income falls within notified ceiling (${INCOME_LABELS[input.incomeBracket].en})`
      );
    } else {
      unmetCriteria.push(
        lang === 'hi'
          ? `घोषित वार्षिक आय (${INCOME_LABELS[input.incomeBracket].hi}) इस योजना की सामान्य आय सीमा से अधिक है।`
          : lang === 'kn'
            ? `ಘೋಷಿತ ವಾರ್ಷಿಕ ಆದಾಯ (${INCOME_LABELS[input.incomeBracket].kn}) ಸಾಮಾನ್ಯ ಆದಾಯ ಮಿತಿಗಿಂತ ಹೆಚ್ಚಾಗಿದೆ.`
            : `Declared annual income (${INCOME_LABELS[input.incomeBracket].en}) exceeds typical eligibility ceiling.`
      );
    }
  }

  // 5. Affirmative / Social Category rule (when specific categories are targeted)
  if (rules.preferredSocialCategories && rules.preferredSocialCategories.length > 0) {
    const selectedClean = input.socialCategories.filter((tag) => tag !== 'None');
    const matchedCategory = selectedClean.some((tag) =>
      rules.preferredSocialCategories?.includes(tag)
    );

    if (matchedCategory) {
      satisfiedCriteria.push(
        lang === 'hi'
          ? 'चयनित सामाजिक / विशेष श्रेणी मानदंड से मेल खाती है।'
          : lang === 'kn'
            ? 'ಆಯ್ದ ಸಾಮಾಜಿಕ / ವಿಶೇಷ ವರ್ಗವು ಮಾನದಂಡಕ್ಕೆ ಹೊಂದುತ್ತದೆ.'
            : 'Selected social / affirmative category matches scheme criteria.'
      );
    } else if (scheme.id === 'karnataka-ganga-kalyana') {
      unmetCriteria.push(
        lang === 'hi'
          ? 'गंगा कल्याण योजना OBC / SC / ST / अल्पसंख्यक विकास निगमों के पात्र लाभार्थियों के लिए है।'
          : lang === 'kn'
            ? 'ಗಂಗಾ ಕಲ್ಯಾಣ ಯೋಜನೆಯು OBC / SC / ST / ಅಲ್ಪಸಂಖ್ಯಾತ ಅಭಿವೃದ್ಧಿ ನಿಗಮದ ಅರ್ಹ ಫಲಾನುಭವಿಗಳಿಗೆ ಮಾತ್ರ.'
            : 'Ganga Kalyana applies to eligible OBC, SC, ST, or Minority corporation beneficiaries.'
      );
    } else if (scheme.id === 'karnataka-gruha-lakshmi' && input.occupation !== 'homemaker') {
      missingInformation.push(
        lang === 'hi'
          ? 'पुष्टि करें कि राशन कार्ड में महिला को परिवार की मुखिया के रूप में दर्ज किया गया है।'
          : lang === 'kn'
            ? 'ಪಡಿತರ ಚೀಟಿಯಲ್ಲಿ ಮಹಿಳೆಯನ್ನು ಕುಟುಂಬದ ಯಜಮಾನಿ ಎಂದು ನಮೂದಿಸಿರುವುದನ್ನು ದೃಢೀಕರಿಸಿ.'
            : 'Confirm whether a woman is designated as head of household on your Karnataka ration card.'
      );
    }
  }

  // 6. Secondary verification note
  if (rules.requiresSecondaryVerification && rules.secondaryVerificationNote) {
    missingInformation.push(rules.secondaryVerificationNote[lang]);
  }

  // Determine deterministic outcome
  let outcome: SchemeEligibilityResult['outcome'];
  if (unmetCriteria.length > 0) {
    outcome = 'likely_not_eligible';
    if (rules.disqualificationReasonTemplate) {
      unmetCriteria.push(rules.disqualificationReasonTemplate[lang]);
    }
  } else if (missingInformation.length > 0) {
    outcome = 'more_info_required';
  } else {
    outcome = 'potentially_eligible';
  }

  // Actionable next steps grounded in official portal URL
  if (outcome === 'potentially_eligible') {
    nextSteps.push(
      lang === 'hi'
        ? `आवश्यक दस्तावेज़ तैयार करें और आधिकारिक पोर्टल (${scheme.officialApplicationUrl}) पर विवरण सत्यापित करें।`
        : lang === 'kn'
          ? `ಅಗತ್ಯ ದಾಖಲೆಗಳನ್ನು ಸಿದ್ಧಪಡಿಸಿ ಮತ್ತು ಅಧಿಕೃತ ಪೋರ್ಟಲ್ (${scheme.officialApplicationUrl}) ನಲ್ಲಿ ಪರಿಶೀಲಿಸಿ.`
          : `Prepare the required documents and verify current guidelines on the official portal (${scheme.officialApplicationUrl}).`
    );
  } else if (outcome === 'more_info_required') {
    nextSteps.push(
      lang === 'hi'
        ? `अतिरिक्त दस्तावेज़ सत्यापन के बाद आधिकारिक पोर्टल (${scheme.officialApplicationUrl}) पर आवेदन जांचें।`
        : lang === 'kn'
          ? `ಹೆಚ್ಚುವರಿ ದಾಖಲೆ ಪರಿಶೀಲನೆಯ ನಂತರ ಅಧಿಕೃತ ಪೋರ್ಟಲ್ (${scheme.officialApplicationUrl}) ನಲ್ಲಿ ಪರಿಶೀಲಿಸಿ.`
          : `Confirm the pending verification requirement above, then check official portal (${scheme.officialApplicationUrl}).`
    );
  } else {
    nextSteps.push(
      lang === 'hi'
        ? `यदि आपकी स्थिति भिन्न है तो आधिकारिक स्रोत (${scheme.officialSourceUrl}) पर नवीनतम अपवाद जांचें।`
        : lang === 'kn'
          ? `ನಿಮ್ಮ ಪರಿಸ್ಥಿತಿ ಭಿನ್ನವಾಗಿದ್ದರೆ ಅಧಿಕೃತ ಮೂಲದಲ್ಲಿ (${scheme.officialSourceUrl}) ಇತ್ತೀಚಿನ ನಿಯಮಗಳನ್ನು ಪರಿಶೀಲಿಸಿ.`
          : `If your household has special exceptions, verify current rules directly on ${scheme.officialSourceUrl}.`
    );
  }

  return {
    schemeId: scheme.id,
    scheme,
    outcome,
    satisfiedCriteria,
    unmetCriteria,
    missingInformation,
    nextSteps,
  };
}

/**
 * Evaluates all verified schemes deterministically for the supplied socio-economic profile.
 * Prioritizes schemes matching the user's selected state plus all-India schemes, and limits
 * irrelevant out-of-state schemes so results remain clean and actionable.
 */
export function evaluateDeterministicEligibility(input: EligibilityInput): {
  potentiallyEligible: SchemeEligibilityResult[];
  moreInfoRequired: SchemeEligibilityResult[];
  likelyNotEligible: SchemeEligibilityResult[];
} {
  const normalizedState = input.state.trim().toUpperCase();

  // Include all Central/Joint schemes + schemes for the selected state
  const relevantSchemes = VERIFIED_SCHEMES.filter(
    (scheme) => scheme.stateCode === 'ALL' || scheme.stateCode.toUpperCase() === normalizedState
  );

  const potentiallyEligible: SchemeEligibilityResult[] = [];
  const moreInfoRequired: SchemeEligibilityResult[] = [];
  const likelyNotEligible: SchemeEligibilityResult[] = [];

  for (const scheme of relevantSchemes) {
    const result = evaluateSingleScheme(scheme, input);
    if (result.outcome === 'potentially_eligible') {
      potentiallyEligible.push(result);
    } else if (result.outcome === 'more_info_required') {
      moreInfoRequired.push(result);
    } else {
      likelyNotEligible.push(result);
    }
  }

  return {
    potentiallyEligible,
    moreInfoRequired,
    likelyNotEligible,
  };
}
