/**
 * File: src/data/verifiedSchemes.ts
 * Responsibility: Curated, verified Indian Central and State government scheme catalog
 * grounded in official government portals, used as the single source of truth for
 * scheme discovery, deterministic eligibility evaluation, and Gemini grounding.
 * Feature: Verified Government Schemes Catalog.
 * Dependencies: src/types/index.ts.
 * Security: Read-only static reference data. All official URLs point to verified government portals.
 */

import type { GovernmentScheme } from '../types/index.ts';

export const VERIFIED_SCHEMES: GovernmentScheme[] = [
  {
    id: 'pm-kisan',
    name: {
      en: 'PM-KISAN Samman Nidhi',
      hi: 'पीएम-किसान सम्मान निधि',
      kn: 'ಪಿಎಂ-ಕಿಸಾನ್ ಸಮ್ಮಾನ್ ನಿಧಿ',
    },
    category: 'Agriculture',
    level: 'central',
    state: 'All India',
    stateCode: 'ALL',
    ministryOrDepartment: 'Ministry of Agriculture & Farmers Welfare',
    gazetteOrPortalRef: 'pmkisan.gov.in • Direct Benefit Transfer',
    beneficiaryGroups: ['Farmers', 'Small & Marginal Cultivators', 'Rural Families'],
    shortBenefit: {
      en: '₹6,000 per year direct bank transfer in 3 equal instalments of ₹2,000.',
      hi: '₹2,000 की 3 समान किश्तों में ₹6,000 प्रति वर्ष सीधे बैंक खाते में।',
      kn: '₹2,000 ರ 3 ಸಮಾನ ಕಂತುಗಳಲ್ಲಿ ವಾರ್ಷಿಕ ₹6,000 ನೇರ ಬ್ಯಾಂಕ್ ವರ್ಗಾವಣೆ.',
    },
    description: {
      en: 'Pradhan Mantri Kisan Samman Nidhi (PM-KISAN) is a Central Sector scheme providing income support to landholding farmer families across India to supplement financial needs for agriculture and allied inputs.',
      hi: 'प्रधानमंत्री किसान सम्मान निधि (पीएम-किसान) एक केंद्रीय योजना है जो देश भर के भूमिधारक किसान परिवारों को कृषि और संबद्ध आवश्यकताओं के लिए आय सहायता प्रदान करती है।',
      kn: 'ಪ್ರಧಾನ ಮಂತ್ರಿ ಕಿಸಾನ್ ಸಮ್ಮಾನ್ ನಿಧಿ (ಪಿಎಂ-ಕಿಸಾನ್) ಭಾರತದಾದ್ಯಂತ ಭೂಮಾಲೀಕ ರೈತ ಕುಟುಂಬಗಳಿಗೆ ಕೃಷಿ ಮತ್ತು ಸಂಬಂಧಿತ ಅಗತ್ಯಗಳಿಗಾಗಿ ಆದಾಯ ಬೆಂಬಲವನ್ನು ನೀಡುವ ಕೇಂದ್ರ ಯೋಜನೆಯಾಗಿದೆ.',
    },
    benefits: [
      {
        en: '₹6,000 annual income support credited directly to Aadhaar-seeded bank account.',
        hi: 'आधार से जुड़े बैंक खाते में सीधे ₹6,000 वार्षिक आय सहायता।',
        kn: 'ಆಧಾರ್ ಜೋಡಿತ ಬ್ಯಾಂಕ್ ಖಾತೆಗೆ ನೇರವಾಗಿ ₹6,000 ವಾರ್ಷಿಕ ಆದಾಯ ಬೆಂಬಲ.',
      },
      {
        en: 'Disbursed in three 4-monthly instalments of ₹2,000 each.',
        hi: 'प्रत्येक चार माह में ₹2,000 की तीन किश्तों में भुगतान।',
        kn: 'ಪ್ರತಿ 4 ತಿಂಗಳಿಗೊಮ್ಮೆ ₹2,000 ರಂತೆ ಮೂರು ಕಂತುಗಳಲ್ಲಿ ವಿತರಣೆ.',
      },
    ],
    eligibilityCriteria: [
      {
        en: 'Must be a landholding farmer family with cultivable land recorded in state land records.',
        hi: 'राज्य के भूमि अभिलेखों में दर्ज कृषि योग्य भूमि वाला किसान परिवार होना चाहिए।',
        kn: 'ರಾಜ್ಯದ ಭೂ ದಾಖಲೆಗಳಲ್ಲಿ ನೋಂದಾಯಿತ ಕೃಷಿ ಭೂಮಿ ಹೊಂದಿರುವ ರೈತ ಕುಟುಂಬವಾಗಿರಬೇಕು.',
      },
      {
        en: 'Excludes institutional landholders, income tax payers in the last assessment year, and serving/retired Group A/B/C government officers.',
        hi: 'संस्थागत भूमिधारक, आयकर दाता और उच्च श्रेणी के सरकारी अधिकारी पात्र नहीं हैं।',
        kn: 'ಸಂಸ್ಥೆಯ ಭೂಮಾಲೀಕರು, ಆದಾಯ ತೆರಿಗೆ ಪಾವತಿದಾರರು ಮತ್ತು ಉನ್ನತ ಸರ್ಕಾರಿ ಅಧಿಕಾರಿಗಳು ಅರ್ಹರಲ್ಲ.',
      },
    ],
    requiredDocuments: [
      { en: 'Land ownership record (RTC / Pahani / Khatauni)', hi: 'भूमि स्वामित्व दस्तावेज (खतौनी / आरटीसी)', kn: 'ಭೂ ಮಾಲೀಕತ್ವದ ದಾಖಲೆ (RTC / ಪಹಣಿ)' },
      { en: 'Identity proof & e-KYC via official portal or CSC', hi: 'पहचान प्रमाण और आधिकारिक पोर्टल या सीएससी द्वारा ई-केवाईसी', kn: 'ಗುರುತಿನ ಚೀಟಿ ಮತ್ತು ಅಧಿಕೃತ ಪೋರ್ಟಲ್ ಅಥವಾ CSC ಮೂಲಕ e-KYC' },
      { en: 'Bank account seeded with DBT/NPCI', hi: 'डीबीटी/एनपीसीआई से जुड़ा बैंक खाता', kn: 'DBT/NPCI ಜೋಡಿತ ಬ್ಯಾಂಕ್ ಖಾತೆ' },
    ],
    applicationSteps: [
      { en: 'Visit the official PM-KISAN portal (pmkisan.gov.in) or nearest Common Service Centre (CSC).', hi: 'आधिकारिक पीएम-किसान पोर्टल (pmkisan.gov.in) या नजदीकी सीएससी केंद्र पर जाएं।', kn: 'ಅಧಿಕೃತ PM-KISAN ಪೋರ್ಟಲ್ (pmkisan.gov.in) ಅಥವಾ ಹತ್ತಿರದ CSC ಕೇಂದ್ರಕ್ಕೆ ಭೇಟಿ ನೀಡಿ.' },
      { en: 'Select "New Farmer Registration" and complete state land record verification (FRUITS ID in Karnataka).', hi: '"नया किसान पंजीकरण" चुनें और भूमि रिकॉर्ड सत्यापन पूरा करें।', kn: '"New Farmer Registration" ಆಯ್ಕೆಮಾಡಿ ಮತ್ತು ಭೂ ದಾಖಲೆ (ಕರ್ನಾಟಕದಲ್ಲಿ FRUITS ID) ಪರಿಶೀಲನೆ ಪೂರ್ಣಗೊಳಿಸಿ.' },
      { en: 'Complete e-KYC on the official portal to receive instalments.', hi: 'किश्तें प्राप्त करने के लिए आधिकारिक पोर्टल पर ई-केवाईसी पूरा करें।', kn: 'ಕಂತುಗಳನ್ನು ಪಡೆಯಲು ಅಧಿಕೃತ ಪೋರ್ಟಲ್‌ನಲ್ಲಿ e-KYC ಪೂರ್ಣಗೊಳಿಸಿ.' },
    ],
    officialApplicationUrl: 'https://pmkisan.gov.in/',
    officialSourceUrl: 'https://pmkisan.gov.in/',
    lastVerifiedDate: '2026-11-01',
    popular: true,
    rules: {
      allowedStates: ['ALL'],
      allowedOccupations: ['farmer'],
      maxIncomeBrackets: ['under_1_5L', '1_5L_to_3L', '3L_to_6L'],
      disqualificationReasonTemplate: {
        en: 'PM-KISAN is specifically for landholding agricultural cultivator families and excludes higher-income taxpayers.',
        hi: 'पीएम-किसान केवल भूमिधारक किसान परिवारों के लिए है और आयकर दाताओं को बाहर रखता है।',
        kn: 'ಪಿಎಂ-ಕಿಸಾನ್ ಭೂಮಾಲೀಕ ರೈತ ಕುಟುಂಬಗಳಿಗೆ ಮಾತ್ರವಾಗಿದ್ದು, ಆದಾಯ ತೆರಿಗೆ ಪಾವತಿದಾರರಿಗೆ ಅನ್ವಯಿಸುವುದಿಲ್ಲ.',
      },
    },
  },
  {
    id: 'pmfby',
    name: {
      en: 'Pradhan Mantri Fasal Bima Yojana (PMFBY)',
      hi: 'प्रधानमंत्री फसल बीमा योजना (PMFBY)',
      kn: 'ಪ್ರಧಾನ ಮಂತ್ರಿ ಫಸಲ್ ಬಿಮಾ ಯೋಜನೆ (PMFBY)',
    },
    category: 'Agriculture',
    level: 'joint',
    state: 'All India',
    stateCode: 'ALL',
    ministryOrDepartment: 'Ministry of Agriculture & Farmers Welfare',
    gazetteOrPortalRef: 'pmfby.gov.in • Crop Insurance',
    beneficiaryGroups: ['Farmers', 'Sharecroppers', 'Tenant Farmers'],
    shortBenefit: {
      en: 'Subsidized crop insurance (2% Kharif, 1.5% Rabi farmer premium) against natural calamities.',
      hi: 'प्राकृतिक आपदाओं के विरुद्ध कम प्रीमियम (खरीफ 2%, रबी 1.5%) पर फसल बीमा।',
      kn: 'ನೈಸರ್ಗಿಕ ವಿಕೋಪಗಳ ವಿರುದ್ಧ ಕಡಿಮೆ ಪ್ರೀಮಿಯಂನಲ್ಲಿ (ಖರೀಫ್ 2%, ರಬಿ 1.5%) ಬೆಳೆ ವಿಮೆ.',
    },
    description: {
      en: 'PMFBY offers comprehensive risk coverage from pre-sowing to post-harvest against non-preventable natural risks such as drought, flood, hailstorm, and pest outbreaks.',
      hi: 'पीएमएफबीवाई सूखा, बाढ़, ओलावृष्टि और कीट प्रकोप जैसे प्राकृतिक जोखिमों से बुवाई से कटाई के बाद तक फसल बीमा सुरक्षा देता है।',
      kn: 'ಬರ, ಪ್ರವಾಹ, ಆಲಿಕಲ್ಲು ಮಳೆ ಮತ್ತು ಕೀಟಬಾಧೆಯಂತಹ ನೈಸರ್ಗಿಕ ಅಪಾಯಗಳಿಂದ ಬಿತ್ತನೆಯಿಂದ ಕೊಯ್ಲಿನವರೆಗೆ ಸಮಗ್ರ ಬೆಳೆ ವಿಮೆ ನೀಡುತ್ತದೆ.',
    },
    benefits: [
      { en: 'Low uniform farmer premium: 2% for Kharif, 1.5% for Rabi, 5% for commercial/horticultural crops.', hi: 'किसान प्रीमियम केवल: खरीफ 2%, रबी 1.5%, वाणिज्यिक फसलों के लिए 5%।', kn: 'ರೈತರ ಪ್ರೀಮಿಯಂ: ಖರೀಫ್ 2%, ರಬಿ 1.5%, ವಾಣಿಜ್ಯ ಬೆಳೆಗಳಿಗೆ 5%.' },
      { en: 'Remaining actuarial premium is subsidized jointly by Central and State Governments.', hi: 'शेष प्रीमियम केंद्र और राज्य सरकार द्वारा वहन किया जाता है।', kn: 'ಉಳಿದ ಪ್ರೀಮಿಯಂ ಅನ್ನು ಕೇಂದ್ರ ಮತ್ತು ರಾಜ್ಯ ಸರ್ಕಾರಗಳು ಭರಿಸುತ್ತವೆ.' },
    ],
    eligibilityCriteria: [
      { en: 'All farmers including sharecroppers and tenant farmers growing notified crops in notified areas.', hi: 'अधिसूचित क्षेत्रों में अधिसूचित फसलें उगाने वाले सभी किसान, बटाईदार और काश्तकार।', kn: 'ಅಧಿಸೂಚಿತ ಪ್ರದೇಶಗಳಲ್ಲಿ ಬೆಳೆ ಬೆಳೆಯುವ ಎಲ್ಲಾ ರೈತರು ಮತ್ತು ಗೇಣಿದಾರರು.' },
    ],
    requiredDocuments: [
      { en: 'Land record (RTC/Khatauni) or valid tenancy/sharecropping agreement', hi: 'भूमि रिकॉर्ड या वैध बटाईदारी समझौता', kn: 'ಭೂ ದಾಖಲೆ (RTC) ಅಥವಾ ಮಾನ್ಯ ಗೇಣಿ ಒಪ್ಪಂದ' },
      { en: 'Sowing declaration certificate & bank passbook', hi: 'बुवाई प्रमाण पत्र और बैंक पासबुक', kn: 'ಬಿತ್ತನೆ ದೃಢೀಕರಣ ಪತ್ರ ಮತ್ತು ಬ್ಯಾಂಕ್ ಪಾಸ್‌ಬುಕ್' },
    ],
    applicationSteps: [
      { en: 'Apply online via pmfby.gov.in (or Samrakshane portal in Karnataka) before the seasonal cut-off date.', hi: 'मौसमी अंतिम तिथि से पहले pmfby.gov.in या सीएससी केंद्र से आवेदन करें।', kn: 'ಋತುಮಾನದ ಕೊನೆಯ ದಿನಾಂಕದ ಮೊದಲು pmfby.gov.in (ಅಥವಾ ಕರ್ನಾಟಕದಲ್ಲಿ ಸಂರಕ್ಷಣೆ ಪೋರ್ಟಲ್) ಮೂಲಕ ಅರ್ಜಿ ಸಲ್ಲಿಸಿ.' },
      { en: 'Loanee farmers can enroll through their lending bank branch; non-loanee farmers via CSC or portal.', hi: 'ऋणी किसान अपने बैंक शाखा से और गैर-ऋणी किसान सीएससी या पोर्टल से नामांकन करें।', kn: 'ಸಾಲ ಪಡೆದ ರೈತರು ಬ್ಯಾಂಕ್ ಶಾಖೆ ಮೂಲಕ, ಇತರರು CSC ಅಥವಾ ಪೋರ್ಟಲ್ ಮೂಲಕ ನೋಂದಾಯಿಸಬಹುದು.' },
    ],
    officialApplicationUrl: 'https://pmfby.gov.in/',
    officialSourceUrl: 'https://pmfby.gov.in/',
    lastVerifiedDate: '2026-11-01',
    popular: true,
    rules: {
      allowedStates: ['ALL'],
      allowedOccupations: ['farmer'],
      disqualificationReasonTemplate: {
        en: 'PMFBY covers farmers cultivating notified seasonal crops.',
        hi: 'पीएमएफबीवाई केवल अधिसूचित फसलें उगाने वाले किसानों के लिए है।',
        kn: 'PMFBY ಅಧಿಸೂಚಿತ ಬೆಳೆಗಳನ್ನು ಬೆಳೆಯುವ ರೈತರಿಗೆ ಮಾತ್ರ ಅನ್ವಯಿಸುತ್ತದೆ.',
      },
    },
  },
  {
    id: 'pmksy-drip',
    name: {
      en: 'PM Krishi Sinchayee Yojana (Micro-Irrigation)',
      hi: 'प्रधानमंत्री कृषि सिंचाई योजना (सूक्ष्म सिंचाई)',
      kn: 'ಪ್ರಧಾನ ಮಂತ್ರಿ ಕೃಷಿ ಸಿಂಚಾಯಿ ಯೋಜನೆ (ಹನಿ ನೀರಾವರಿ)',
    },
    category: 'Agriculture',
    level: 'joint',
    state: 'All India',
    stateCode: 'ALL',
    ministryOrDepartment: 'Department of Agriculture & Farmers Welfare',
    gazetteOrPortalRef: 'pmksy.gov.in • Per Drop More Crop',
    beneficiaryGroups: ['Small & Marginal Farmers', 'Horticulture Growers'],
    shortBenefit: {
      en: '55% central financial assistance for small/marginal farmers (higher with state top-up) for drip & sprinkler systems.',
      hi: 'ड्रिप और स्प्रिंकलर सिंचाई प्रणाली के लिए लघु एवं सीमांत किसानों को 55% केंद्रीय सब्सिडी (राज्य टॉप-अप अतिरिक्त)।',
      kn: 'ಹನಿ ಮತ್ತು ತುಂತುರು ನೀರಾವರಿ ಘಟಕಗಳಿಗೆ ಸಣ್ಣ/ಅತಿ ಸಣ್ಣ ರೈತರಿಗೆ 55% ಕೇಂದ್ರ ಸಹಾಯಧನ (ರಾಜ್ಯ ಹೆಚ್ಚುವರಿ ಸಬ್ಸಿಡಿ ಸೇರಿದಂತೆ).',
    },
    description: {
      en: 'Under the Per Drop More Crop component of PMKSY, farmers receive capital subsidies to adopt water-efficient drip and sprinkler micro-irrigation technologies.',
      hi: 'पीएमकेएसवाई के "पर ड्रॉप मोर क्रॉप" घटक के तहत किसानों को ड्रिप और स्प्रिंकलर सिंचाई अपनाने के लिए वित्तीय सहायता दी जाती है।',
      kn: 'PMKSY ನ "ಪ್ರತಿ ಹನಿ ಹೆಚ್ಚು ಬೆಳೆ" ಘಟಕದ ಅಡಿಯಲ್ಲಿ ಹನಿ ಮತ್ತು ತುಂತುರು ನೀರಾವರಿ ಅಳವಡಿಕೆಗೆ ರೈತರಿಗೆ ಸಹಾಯಧನ ನೀಡಲಾಗುತ್ತದೆ.',
    },
    benefits: [
      { en: '55% financial assistance for small & marginal farmers and 45% for other farmers under Central norms (State top-ups vary by state).', hi: 'केंद्रीय मानदंडों के तहत छोटे/सीमांत किसानों को 55% और अन्य को 45% सहायता।', kn: 'ಕೇಂದ್ರ ನಿಯಮಗಳಂತೆ ಸಣ್ಣ ರೈತರಿಗೆ 55% ಮತ್ತು ಇತರರಿಗೆ 45% ಸಹಾಯಧನ (ರಾಜ್ಯದಿಂದ ಹೆಚ್ಚುವರಿ ಸಬ್ಸಿಡಿ ಲಭ್ಯ).' },
    ],
    eligibilityCriteria: [
      { en: 'Landholding farmers with an assured water source for installing micro-irrigation.', hi: 'सूक्ष्म सिंचाई के लिए जल स्रोत वाले भूमिधारक किसान।', kn: 'ನೀರಾವರಿ ಮೂಲ ಹೊಂದಿರುವ ಭೂಮಾಲೀಕ ರೈತರು.' },
    ],
    requiredDocuments: [
      { en: 'Land ownership record (RTC/Khatauni) & water source declaration', hi: 'भूमि रिकॉर्ड और जल स्रोत प्रमाण', kn: 'ಭೂ ದಾಖಲೆ (RTC) ಮತ್ತು ನೀರಿನ ಮೂಲದ ದೃಢೀಕರಣ' },
      { en: 'Bank account details & farmer registration ID', hi: 'बैंक खाता विवरण और किसान पंजीकरण आईडी', kn: 'ಬ್ಯಾಂಕ್ ಖಾತೆ ವಿವರ ಮತ್ತು ರೈತ ನೋಂದಣಿ ಸಂಖ್ಯೆ (FRUITS ID)' },
    ],
    applicationSteps: [
      { en: 'Check guidelines at pmksy.gov.in and apply through your State Agriculture/Horticulture Department portal (e.g., Raitha Samparka Kendra in Karnataka).', hi: 'pmksy.gov.in पर दिशा-निर्देश देखें और अपने राज्य कृषि/बागवानी विभाग के पोर्टल पर आवेदन करें।', kn: 'pmksy.gov.in ನಲ್ಲಿ ಮಾರ್ಗಸೂಚಿಗಳನ್ನು ಪರಿಶೀಲಿಸಿ ಮತ್ತು ರಾಜ್ಯ ಕೃಷಿ/ತೋಟಗಾರಿಕೆ ಇಲಾಖೆ (ರೈತ ಸಂಪರ್ಕ ಕೇಂದ್ರ) ಮೂಲಕ ಅರ್ಜಿ ಸಲ್ಲಿಸಿ.' },
    ],
    officialApplicationUrl: 'https://pmksy.gov.in/',
    officialSourceUrl: 'https://pmksy.gov.in/',
    lastVerifiedDate: '2026-11-01',
    rules: {
      allowedStates: ['ALL'],
      allowedOccupations: ['farmer'],
      disqualificationReasonTemplate: {
        en: 'PMKSY micro-irrigation subsidy applies to active agricultural cultivators.',
        hi: 'पीएमकेएसवाई सूक्ष्म सिंचाई सब्सिडी केवल सक्रिय किसानों के लिए है।',
        kn: 'PMKSY ಹನಿ ನೀರಾವರಿ ಸಹಾಯಧನ ಕೃಷಿಕರಿಗೆ ಮಾತ್ರ ಲಭ್ಯವಿದೆ.',
      },
    },
  },
  {
    id: 'ayushman-bharat-pmjay',
    name: {
      en: 'Ayushman Bharat – PM-JAY',
      hi: 'आयुष्मान भारत – पीएम-जेएवाई',
      kn: 'ಆಯುಷ್ಮಾನ್ ಭಾರತ್ – ಪಿಎಂ-ಜೆಎವೈ',
    },
    category: 'Healthcare',
    level: 'joint',
    state: 'All India',
    stateCode: 'ALL',
    ministryOrDepartment: 'National Health Authority (Ministry of Health & Family Welfare)',
    gazetteOrPortalRef: 'pmjay.gov.in • Health Assurance',
    beneficiaryGroups: ['Low-Income Families', 'BPL / Priority Ration Holders', 'Senior Citizens 70+'],
    shortBenefit: {
      en: '₹5,00,000 per family per year cashless secondary and tertiary hospitalization cover.',
      hi: 'प्रति परिवार प्रति वर्ष ₹5,00,000 तक का कैशलेस अस्पताल उपचार बीमा।',
      kn: 'ಪ್ರತಿ ಕುಟುಂಬಕ್ಕೆ ವಾರ್ಷಿಕ ₹5,00,000 ವರೆಗೆ ನಗದು ರಹಿತ ಆಸ್ಪತ್ರೆ ಚಿಕಿತ್ಸಾ ವಿಮೆ.',
    },
    description: {
      en: 'Ayushman Bharat Pradhan Mantri Jan Arogya Yojana provides health protection cover of ₹5 lakh per family per year across empanelled public and private hospitals across India (integrated with Arogya Karnataka in Karnataka).',
      hi: 'आयुष्मान भारत पीएम-जेएवाई देश के सूचीबद्ध सरकारी और निजी अस्पतालों में प्रति परिवार प्रति वर्ष ₹5 लाख का निःशुल्क स्वास्थ्य कवरेज प्रदान करता है।',
      kn: 'ಆಯುಷ್ಮಾನ್ ಭಾರತ್ ಪಿಎಂ-ಜೆಎವೈ ನೋಂದಾಯಿತ ಸರ್ಕಾರಿ ಮತ್ತು ಖಾಸಗಿ ಆಸ್ಪತ್ರೆಗಳಲ್ಲಿ ಪ್ರತಿ ಕುಟುಂಬಕ್ಕೆ ವಾರ್ಷಿಕ ₹5 ಲಕ್ಷದವರೆಗೆ ಆರೋಗ್ಯ ರಕ್ಷಣೆ ನೀಡುತ್ತದೆ (ಕರ್ನಾಟಕದಲ್ಲಿ ಆರೋಗ್ಯ ಕರ್ನಾಟಕದೊಂದಿಗೆ ಸಂಯೋಜಿತ).',
    },
    benefits: [
      { en: 'Cashless cover up to ₹5 lakh/year per family for hospitalization, diagnostics, and pre/post hospitalization.', hi: 'अस्पताल में भर्ती, जांच और दवाओं के लिए ₹5 लाख प्रति वर्ष तक कैशलेस कवर।', kn: 'ಆಸ್ಪತ್ರೆ ದಾಖಲಾತಿ, ಪರೀಕ್ಷೆಗಳು ಮತ್ತು ಚಿಕಿತ್ಸೆಗೆ ವಾರ್ಷಿಕ ₹5 ಲಕ್ಷ ನಗದು ರಹಿತ ಕವರೇಜ್.' },
      { en: 'Portable nationwide across empanelled hospitals with no cap on family size.', hi: 'परिवार के आकार की कोई सीमा नहीं और पूरे देश में मान्य।', kn: 'ಕುಟುಂಬದ ಸದಸ್ಯರ ಸಂಖ್ಯೆಗೆ ಮಿತಿಯಿಲ್ಲ ಮತ್ತು ದೇಶಾದ್ಯಂತ ಮಾನ್ಯ.' },
    ],
    eligibilityCriteria: [
      { en: 'Families identified under SECC 2011 deprivation/occupational criteria or eligible state BPL/Priority ration cards; also expanded to all senior citizens aged 70+.', hi: 'एसईसीसी 2011 मानदंडों या पात्र बीपीएल/प्राथमिकता राशन कार्ड धारक परिवार; 70+ वरिष्ठ नागरिक भी पात्र।', kn: 'SECC 2011 ಅಥವಾ ಅರ್ಹ BPL/ಆದ್ಯತಾ ಪಡಿತರ ಚೀಟಿ ಕುಟುಂಬಗಳು; 70+ ಹಿರಿಯ ನಾಗರಿಕರಿಗೂ ಅನ್ವಯ.' },
    ],
    requiredDocuments: [
      { en: 'Ration Card / Family ID & Government Photo ID', hi: 'राशन कार्ड / परिवार आईडी और सरकारी पहचान पत्र', kn: 'ಪಡಿತರ ಚೀಟಿ ಮತ್ತು ಸರ್ಕಾರಿ ಗುರುತಿನ ಚೀಟಿ' },
    ],
    applicationSteps: [
      { en: 'Verify eligibility on beneficiary.nha.gov.in or pmjay.gov.in using mobile verification.', hi: 'beneficiary.nha.gov.in या pmjay.gov.in पर अपनी पात्रता जांचें।', kn: 'beneficiary.nha.gov.in ಅಥವಾ pmjay.gov.in ನಲ್ಲಿ ನಿಮ್ಮ ಅರ್ಹತೆಯನ್ನು ಪರಿಶೀಲಿಸಿ.' },
      { en: 'Generate your Ayushman Card online or at an empanelled hospital Ayushman Mitra desk.', hi: 'ऑनलाइन या सूचीबद्ध अस्पताल के आयुष्मान मित्र डेस्क से आयुष्मान कार्ड बनवाएं।', kn: 'ಆನ್‌ಲೈನ್ ಅಥವಾ ನೋಂದಾಯಿತ ಆಸ್ಪತ್ರೆಯ ಆಯುಷ್ಮಾನ್ ಮಿತ್ರ ಕೇಂದ್ರದಲ್ಲಿ ಕಾರ್ಡ್ ಪಡೆಯಿರಿ.' },
    ],
    officialApplicationUrl: 'https://beneficiary.nha.gov.in/',
    officialSourceUrl: 'https://pmjay.gov.in/',
    lastVerifiedDate: '2026-11-01',
    popular: true,
    rules: {
      allowedStates: ['ALL'],
      maxIncomeBrackets: ['under_1_5L', '1_5L_to_3L'],
      disqualificationReasonTemplate: {
        en: 'PM-JAY primarily covers low-income/BPL/SECC-listed families (except universal 70+ senior citizen cover). Verify exact status on beneficiary.nha.gov.in.',
        hi: 'पीएम-जेएवाई मुख्य रूप से कम आय/बीपीएल/एसईसीसी परिवारों (और 70+ वरिष्ठ नागरिकों) के लिए है।',
        kn: 'PM-JAY ಮುಖ್ಯವಾಗಿ ಕಡಿಮೆ ಆದಾಯದ/BPL/SECC ಕುಟುಂಬಗಳಿಗೆ (ಮತ್ತು 70+ ಹಿರಿಯ ನಾಗರಿಕರಿಗೆ) ಲಭ್ಯವಿದೆ.',
      },
    },
  },
  {
    id: 'pm-surya-ghar',
    name: {
      en: 'PM Surya Ghar: Muft Bijli Yojana',
      hi: 'पीएम सूर्य घर: मुफ्त बिजली योजना',
      kn: 'ಪಿಎಂ ಸೂರ್ಯ ಘರ್: ಉಚಿತ ವಿದ್ಯುತ್ ಯೋಜನೆ',
    },
    category: 'Housing & Energy',
    level: 'central',
    state: 'All India',
    stateCode: 'ALL',
    ministryOrDepartment: 'Ministry of New and Renewable Energy (MNRE)',
    gazetteOrPortalRef: 'pmsuryaghar.gov.in • Rooftop Solar',
    beneficiaryGroups: ['Homeowners', 'Residential Electricity Consumers'],
    shortBenefit: {
      en: 'Up to ₹78,000 central subsidy for 3 kW+ residential rooftop solar installation.',
      hi: '3 kW+ रूफटॉप सोलर पैनल लगाने पर ₹78,000 तक की केंद्रीय सब्सिडी।',
      kn: '3 kW+ ಮೇಲ್ಛಾವಣಿ ಸೌರಶಕ್ತಿ ಘಟಕ ಅಳವಡಿಕೆಗೆ ₹78,000 ವರೆಗೆ ಕೇಂದ್ರ ಸಹಾಯಧನ.',
    },
    description: {
      en: 'Provides central financial assistance directly to residential households for installing rooftop solar systems and reducing monthly electricity bills through net metering.',
      hi: 'आवासीय घरों की छत पर सोलर पैनल लगाने के लिए सीधे बैंक खाते में सब्सिडी प्रदान की जाती है, जिससे बिजली बिल कम होता है।',
      kn: 'ಮನೆಗಳ ಮೇಲ್ಛಾವಣಿಯಲ್ಲಿ ಸೌರಶಕ್ತಿ ಫಲಕಗಳನ್ನು ಅಳವಡಿಸಲು ನೇರ ಸಬ್ಸಿಡಿ ನೀಡಿ ವಿದ್ಯುತ್ ಬಿಲ್ ಕಡಿಮೆ ಮಾಡಲು ಸಹಾಯ ಮಾಡುತ್ತದೆ.',
    },
    benefits: [
      { en: '₹30,000 subsidy for 1 kW, ₹60,000 for 2 kW, and ₹78,000 for 3 kW or larger residential systems.', hi: '1 kW पर ₹30,000, 2 kW पर ₹60,000 और 3 kW या अधिक पर ₹78,000 सब्सिडी।', kn: '1 kW ಗೆ ₹30,000, 2 kW ಗೆ ₹60,000, ಮತ್ತು 3 kW ಅಥವಾ ಹೆಚ್ಚಿನ ಘಟಕಕ್ಕೆ ₹78,000 ಸಹಾಯಧನ.' },
    ],
    eligibilityCriteria: [
      { en: 'Must be an Indian citizen owning a house with a roof suitable for solar panels and a valid residential electricity connection.', hi: 'भारत के नागरिक जिनके पास सोलर पैनल के योग्य छत वाला घर और वैध घरेलू बिजली कनेक्शन हो।', kn: 'ಸೌರ ಫಲಕ ಅಳವಡಿಕೆಗೆ ಸೂಕ್ತವಾದ ಸ್ವಂತ ಮನೆ ಮತ್ತು ಮಾನ್ಯ ಗೃಹ ವಿದ್ಯುತ್ ಸಂಪರ್ಕ ಹೊಂದಿರುವ ಭಾರತೀಯ ನಾಗರಿಕರು.' },
    ],
    requiredDocuments: [
      { en: 'Latest electricity bill (DISCOM consumer number, e.g., BESCOM/HESCOM)', hi: 'नवीनतम बिजली बिल (डिस्कॉम उपभोक्ता संख्या)', kn: 'ಇತ್ತೀಚಿನ ವಿದ್ಯುತ್ ಬಿಲ್ (BESCOM/HESCOM ಗ್ರಾಹಕ ಸಂಖ್ಯೆ)' },
      { en: 'Proof of residence/roof ownership & bank account', hi: 'आवास/छत स्वामित्व प्रमाण और बैंक खाता', kn: 'ಮನೆ ಮಾಲೀಕತ್ವದ ದಾಖಲೆ ಮತ್ತು ಬ್ಯಾಂಕ್ ಖಾತೆ' },
    ],
    applicationSteps: [
      { en: 'Register on pmsuryaghar.gov.in by selecting your State and Electricity Distribution Company (DISCOM).', hi: 'pmsuryaghar.gov.in पर राज्य और बिजली वितरण कंपनी चुनकर पंजीकरण करें।', kn: 'pmsuryaghar.gov.in ನಲ್ಲಿ ರಾಜ್ಯ ಮತ್ತು ವಿದ್ಯುತ್ ಕಂಪನಿ (DISCOM) ಆಯ್ಕೆಮಾಡಿ ನೋಂದಾಯಿಸಿ.' },
      { en: 'Obtain technical feasibility approval from DISCOM, install via registered vendor, and submit net-meter details for DBT subsidy.', hi: 'डिस्कॉम से व्यवहार्यता स्वीकृति लें, पंजीकृत विक्रेता से सोलर लगवाएं और सब्सिडी प्राप्त करें।', kn: 'DISCOM ನಿಂದ ತಾಂತ್ರಿಕ ಅನುಮೋದನೆ ಪಡೆದು, ನೋಂದಾಯಿತ ವೆಂಡರ್ ಮೂಲಕ ಅಳವಡಿಸಿ ಸಬ್ಸಿಡಿ ಪಡೆಯಿರಿ.' },
    ],
    officialApplicationUrl: 'https://pmsuryaghar.gov.in/',
    officialSourceUrl: 'https://pmsuryaghar.gov.in/',
    lastVerifiedDate: '2026-11-01',
    popular: true,
    rules: {
      allowedStates: ['ALL'],
      requiresSecondaryVerification: true,
      secondaryVerificationNote: {
        en: 'Requires an active residential DISCOM electricity consumer ID (e.g., BESCOM/MESCOM) and own-roof feasibility verification.',
        hi: 'सक्रिय घरेलू बिजली उपभोक्ता संख्या (डिस्कॉम) और छत स्वामित्व सत्यापन आवश्यक है।',
        kn: 'ಸಕ್ರಿಯ ಗೃಹ ವಿದ್ಯುತ್ ಗ್ರಾಹಕ ಸಂಖ್ಯೆ (BESCOM/HESCOM) ಮತ್ತು ಸ್ವಂತ ಮೇಲ್ಛಾವಣಿ ಪರಿಶೀಲನೆ ಅಗತ್ಯವಿದೆ.',
      },
    },
  },
  {
    id: 'karnataka-ganga-kalyana',
    name: {
      en: 'Karnataka Ganga Kalyana Scheme',
      hi: 'कर्नाटक गंगा कल्याण योजना',
      kn: 'ಕರ್ನಾಟಕ ಗಂಗಾ ಕಲ್ಯಾಣ ಯೋಜನೆ',
    },
    category: 'Agriculture',
    level: 'state',
    state: 'Karnataka',
    stateCode: 'KA',
    ministryOrDepartment: 'Government of Karnataka (Backward Classes / SC / ST / Minorities Dev. Corporations)',
    gazetteOrPortalRef: 'sevasindhu.karnataka.gov.in • Borewell Irrigation',
    beneficiaryGroups: ['Small & Marginal Farmers (Karnataka)', 'OBC', 'SC/ST', 'Minorities'],
    shortBenefit: {
      en: 'Financial assistance and subsidy for borewell drilling, pump set, and energization for small/marginal farmers in Karnataka.',
      hi: 'कर्नाटक के छोटे/सीमांत किसानों को बोरवेल, पंप सेट और विद्युतीकरण हेतु वित्तीय सब्सिडी।',
      kn: 'ಕರ್ನಾಟಕದ ಸಣ್ಣ ಮತ್ತು ಅತಿ ಸಣ್ಣ ರೈತರಿಗೆ ಕೊಳವೆಬಾವಿ ಕೊರೆಯಲು, ಪಂಪ್‌ಸೆಟ್ ಮತ್ತು ವಿದ್ಯುದ್ದೀಕರಣಕ್ಕೆ ಸಹಾಯಧನ.',
    },
    description: {
      en: 'Implemented through Karnataka state development corporations (D. Devaraj Urs, Dr. B.R. Ambedkar, KMDC, etc.) to provide irrigation borewells and pump sets to eligible small and marginal farmers from OBC, SC, ST, and Minority communities.',
      hi: 'कर्नाटक के राज्य विकास निगमों द्वारा ओबीसी, एससी, एसटी और अल्पसंख्यक वर्ग के छोटे और सीमांत किसानों को सिंचाई बोरवेल व पंप सेट सहायता दी जाती है।',
      kn: 'ಕರ್ನಾಟಕದ ಅಭಿವೃದ್ಧಿ ನಿಗಮಗಳ ಮೂಲಕ OBC, SC, ST ಮತ್ತು ಅಲ್ಪಸಂಖ್ಯಾತ ಸಣ್ಣ/ಅತಿ ಸಣ್ಣ ರೈತರಿಗೆ ನೀರಾವರಿ ಕೊಳವೆಬಾವಿ ಮತ್ತು ಪಂಪ್‌ಸೆಟ್ ಸೌಲಭ್ಯ ಒದಗಿಸಲಾಗುತ್ತದೆ.',
    },
    benefits: [
      { en: 'Subsidy package for borewell drilling, pump set supply, and ESCOM energization as per respective Karnataka development corporation norms.', hi: 'बोरवेल ड्रिलिंग, पंप सेट और बिजली कनेक्शन के लिए राज्य निगम मानदंडों के अनुसार सब्सिडी।', kn: 'ಕೊಳವೆಬಾವಿ, ಪಂಪ್‌ಸೆಟ್ ಮತ್ತು ವಿದ್ಯುತ್ ಸಂಪರ್ಕಕ್ಕಾಗಿ ಸಂಬಂಧಿತ ಅಭಿವೃದ್ಧಿ ನಿಗಮದ ನಿಯಮಗಳಂತೆ ಸಹಾಯಧನ.' },
    ],
    eligibilityCriteria: [
      { en: 'Permanent resident of Karnataka belonging to eligible OBC / SC / ST / Minority category.', hi: 'कर्नाटक का स्थायी निवासी और पात्र ओबीसी / एससी / एसटी / अल्पसंख्यक वर्ग से संबंधित।', kn: 'ಕರ್ನಾಟಕದ ಖಾಯಂ ನಿವಾಸಿ ಮತ್ತು ಅರ್ಹ OBC / SC / ST / ಅಲ್ಪಸಂಖ್ಯಾತ ವರ್ಗದವರು.' },
      { en: 'Small or marginal farmer meeting the corporation annual family income limit.', hi: 'निर्धारित वार्षिक आय सीमा के भीतर छोटा या सीमांत किसान।', kn: 'ನಿಗದಿತ ವಾರ್ಷಿಕ ಆದಾಯ ಮಿತಿಯೊಳಗಿರುವ ಸಣ್ಣ ಅಥವಾ ಅತಿ ಸಣ್ಣ ರೈತರು.' },
    ],
    requiredDocuments: [
      { en: 'Caste & Income Certificate (RD number from Nadakacheri)', hi: 'जाति और आय प्रमाण पत्र (नाडकाचेरी आरडी नंबर)', kn: 'ಜಾತಿ ಮತ್ತು ಆದಾಯ ಪ್ರಮಾಣ ಪತ್ರ (ನಾಡಕಚೇರಿ RD ಸಂಖ್ಯೆ)' },
      { en: 'RTC / Pahani land record & Small Farmer Certificate', hi: 'आरटीसी / पहनी भूमि रिकॉर्ड और लघु किसान प्रमाण पत्र', kn: 'RTC / ಪಹಣಿ ದಾಖಲೆ ಮತ್ತು ಸಣ್ಣ ರೈತ ಪ್ರಮಾಣ ಪತ್ರ' },
    ],
    applicationSteps: [
      { en: 'Apply during the official notification window via Seva Sindhu (sevasindhu.karnataka.gov.in) or respective corporation portal (DBCDC / KMDC / ADCL).', hi: 'आधिकारिक अधिसूचना के दौरान सेवा सिंधु पोर्टल (sevasindhu.karnataka.gov.in) पर आवेदन करें।', kn: 'ಅಧಿಕೃತ ಅಧಿಸೂಚನೆ ಸಮಯದಲ್ಲಿ ಸೇವಾ ಸಿಂಧು (sevasindhu.karnataka.gov.in) ಅಥವಾ ಸಂಬಂಧಿತ ನಿಗಮದ ಪೋರ್ಟಲ್‌ನಲ್ಲಿ ಅರ್ಜಿ ಸಲ್ಲಿಸಿ.' },
    ],
    officialApplicationUrl: 'https://sevasindhu.karnataka.gov.in/',
    officialSourceUrl: 'https://kmdc.karnataka.gov.in/',
    lastVerifiedDate: '2026-11-01',
    rules: {
      allowedStates: ['KA'],
      allowedOccupations: ['farmer'],
      maxIncomeBrackets: ['under_1_5L'],
      preferredSocialCategories: ['OBC', 'SC_ST', 'Minority'],
      requiresSecondaryVerification: true,
      secondaryVerificationNote: {
        en: 'Requires valid Karnataka Caste/Income RD certificate, small-farmer land holding confirmation, and taluk groundwater feasibility clearance.',
        hi: 'वैध कर्नाटक जाति/आय प्रमाण पत्र, लघु किसान भूमि प्रमाण और भूजल व्यवहार्यता स्वीकृति आवश्यक है।',
        kn: 'ಮಾನ್ಯ ಕರ್ನಾಟಕ ಜಾತಿ/ಆದಾಯ RD ಪ್ರಮಾಣಪತ್ರ, ಸಣ್ಣ ರೈತ ದೃಢೀಕರಣ ಮತ್ತು ಅಂತರ್ಜಲ ಪರಿಶೀಲನೆ ಅಗತ್ಯವಿದೆ.',
      },
      disqualificationReasonTemplate: {
        en: 'Ganga Kalyana is a Karnataka state irrigation scheme for small/marginal OBC, SC, ST, or Minority farmers within income limits.',
        hi: 'गंगा कल्याण कर्नाटक राज्य की योजना है जो निर्धारित आय सीमा वाले ओबीसी/एससी/एसटी/अल्पसंख्यक छोटे किसानों के लिए है।',
        kn: 'ಗಂಗಾ ಕಲ್ಯಾಣವು ಕರ್ನಾಟಕದ ನಿಗದಿತ ಆದಾಯ ಮಿತಿಯೊಳಗಿರುವ OBC/SC/ST/ಅಲ್ಪಸಂಖ್ಯಾತ ಸಣ್ಣ ರೈತರಿಗೆ ಮಾತ್ರ ಲಭ್ಯವಿದೆ.',
      },
    },
  },
  {
    id: 'karnataka-yuva-nidhi',
    name: {
      en: 'Karnataka Yuva Nidhi Scheme',
      hi: 'कर्नाटक युवा निधि योजना',
      kn: 'ಕರ್ನಾಟಕ ಯುವ ನಿಧಿ ಯೋಜನೆ',
    },
    category: 'Employment & Youth',
    level: 'state',
    state: 'Karnataka',
    stateCode: 'KA',
    ministryOrDepartment: 'Department of Skill Development, Entrepreneurship & Livelihood, Govt. of Karnataka',
    gazetteOrPortalRef: 'sevasindhugs.karnataka.gov.in • Five Guarantees',
    beneficiaryGroups: ['Unemployed Graduates (Karnataka)', 'Diploma Holders'],
    shortBenefit: {
      en: '₹3,000/month for unemployed degree holders and ₹1,500/month for diploma holders (up to 2 years).',
      hi: 'बेरोजगार स्नातक युवाओं को ₹3,000/माह और डिप्लोमा धारकों को ₹1,500/माह (अधिकतम 2 वर्ष तक)।',
      kn: 'ನಿರುದ್ಯೋಗಿ ಪದವೀಧರರಿಗೆ ₹3,000/ತಿಂಗಳು ಮತ್ತು ಡಿಪ್ಲೊಮಾ ಧಾರಕರಿಗೆ ₹1,500/ತಿಂಗಳು (2 ವರ್ಷಗಳವರೆಗೆ).',
    },
    description: {
      en: 'Under Karnataka’s Five Guarantees, Yuva Nidhi provides monthly unemployment assistance for up to 24 months (or until employment) to domiciled graduates and diploma holders who remain unemployed 180 days after passing.',
      hi: 'कर्नाटक की पांच गारंटी के तहत युवा निधि पात्र बेरोजगार स्नातक और डिप्लोमा युवाओं को उत्तीर्ण होने के 180 दिन बाद तक रोजगार न मिलने पर मासिक सहायता देता है।',
      kn: 'ಕರ್ನಾಟಕದ ಪಂಚ ಗ್ಯಾರಂಟಿಗಳ ಅಡಿಯಲ್ಲಿ, ಉತ್ತೀರ್ಣರಾಗಿ 180 ದಿನಗಳ ನಂತರವೂ ಉದ್ಯೋಗ ಸಿಗದ ಕರ್ನಾಟಕದ ಪದವಿ ಮತ್ತು ಡಿಪ್ಲೊಮಾ ಪದವೀಧರರಿಗೆ 24 ತಿಂಗಳವರೆಗೆ ಮಾಸಿಕ ಭತ್ಯೆ ನೀಡಲಾಗುತ್ತದೆ.',
    },
    benefits: [
      { en: '₹3,000 per month via DBT for eligible unemployed degree graduates.', hi: 'पात्र बेरोजगार स्नातकों को ₹3,000 प्रति माह डीबीटी द्वारा।', kn: 'ಅರ್ಹ ನಿರುದ್ಯೋಗಿ ಪದವೀಧರರಿಗೆ ಡಿಬಿಟಿ ಮೂಲಕ ತಿಂಗಳಿಗೆ ₹3,000.' },
      { en: '₹1,500 per month via DBT for eligible unemployed diploma holders.', hi: 'पात्र डिप्लोमा धारकों को ₹1,500 प्रति माह।', kn: 'ಅರ್ಹ ನಿರುದ್ಯೋಗಿ ಡಿಪ್ಲೊಮಾ ಹೊಂದಿದವರಿಗೆ ತಿಂಗಳಿಗೆ ₹1,500.' },
    ],
    eligibilityCriteria: [
      { en: 'Domicile of Karnataka (studied in Karnataka for at least 6 years up to degree/diploma).', hi: 'कर्नाटक का निवासी (डिग्री/डिप्लोमा तक कम से कम 6 वर्ष कर्नाटक में अध्ययन)।', kn: 'ಕರ್ನಾಟಕ ನಿವಾಸಿ (ಪದವಿ/ಡಿಪ್ಲೊಮಾವರೆಗೆ ಕನಿಷ್ಠ 6 ವರ್ಷ ಕರ್ನಾಟಕದಲ್ಲಿ ವ್ಯಾಸಂಗ).' },
      { en: 'Unemployed for more than 180 days after passing degree/diploma and not pursuing higher studies or self-employed with loan.', hi: 'उत्तीर्ण होने के 180 दिनों के बाद भी बेरोजगार और उच्च शिक्षा या स्वरोजगार में न हो।', kn: 'ಉತ್ತೀರ್ಣರಾದ 180 ದಿನಗಳ ನಂತರವೂ ನಿರುದ್ಯೋಗಿಯಾಗಿರಬೇಕು ಹಾಗೂ ಉನ್ನತ ವ್ಯಾಸಂಗ/ಸ್ವಯಂ ಉದ್ಯೋಗದಲ್ಲಿರಬಾರದು.' },
    ],
    requiredDocuments: [
      { en: 'Degree / Diploma marks card & registration number (NAD/DigiLocker)', hi: 'डिग्री / डिप्लोमा अंकपत्र और पंजीकरण संख्या', kn: 'ಪದವಿ / ಡಿಪ್ಲೊಮಾ ಅಂಕಪಟ್ಟಿ ಮತ್ತು ನೋಂದಣಿ ಸಂಖ್ಯೆ' },
      { en: 'Karnataka domicile / study certificate & Aadhaar-seeded bank account', hi: 'कर्नाटक निवास/अध्ययन प्रमाण पत्र और आधार से जुड़ा बैंक खाता', kn: 'ಕರ್ನಾಟಕ ನಿವಾಸ/ವ್ಯಾಸಂಗ ಪ್ರಮಾಣಪತ್ರ ಮತ್ತು ಆಧಾರ್ ಜೋಡಿತ ಬ್ಯಾಂಕ್ ಖಾತೆ' },
    ],
    applicationSteps: [
      { en: 'Apply online via Seva Sindhu Guarantee Portal (sevasindhugs.karnataka.gov.in) or visit Karnataka One / Grama One.', hi: 'सेवा सिंधु गारंटी पोर्टल (sevasindhugs.karnataka.gov.in) या ग्राम वन केंद्र पर आवेदन करें।', kn: 'ಸೇವಾ ಸಿಂಧು ಗ್ಯಾರಂಟಿ ಪೋರ್ಟಲ್ (sevasindhugs.karnataka.gov.in) ಅಥವಾ ಗ್ರಾಮ ಒನ್ / ಕರ್ನಾಟಕ ಒನ್ ಕೇಂದ್ರದಲ್ಲಿ ಅರ್ಜಿ ಸಲ್ಲಿಸಿ.' },
      { en: 'Submit monthly self-declaration of unemployment status on Seva Sindhu to continue payouts.', hi: 'भुगतान जारी रखने के लिए मासिक स्व-घोषणा दर्ज करें।', kn: 'ಭತ್ಯೆ ಮುಂದುವರಿಯಲು ಪ್ರತಿ ತಿಂಗಳು ಸ್ವಯಂ ಘೋಷಣೆ ಸಲ್ಲಿಸಿ.' },
    ],
    officialApplicationUrl: 'https://sevasindhugs.karnataka.gov.in/',
    officialSourceUrl: 'https://sevasindhugs.karnataka.gov.in/',
    lastVerifiedDate: '2026-11-01',
    popular: true,
    rules: {
      allowedStates: ['KA'],
      allowedAgeBrackets: ['18-25', '26-35'],
      allowedOccupations: ['unemployed_graduate'],
      disqualificationReasonTemplate: {
        en: 'Yuva Nidhi is reserved strictly for Karnataka domiciled recent graduates/diploma holders who remain unemployed 180 days after graduation.',
        hi: 'युवा निधि केवल कर्नाटक के हालिया बेरोजगार स्नातक/डिप्लोमा धारकों के लिए आरक्षित है।',
        kn: 'ಯುವ ನಿಧಿ ಯೋಜನೆಯು ಪದವಿ/ಡಿಪ್ಲೊಮಾ ನಂತರ 180 ದಿನಗಳವರೆಗೆ ನಿರುದ್ಯೋಗಿಯಾಗಿರುವ ಕರ್ನಾಟಕದ ಅಭ್ಯರ್ಥಿಗಳಿಗೆ ಮಾತ್ರ ಮೀಸಲಾಗಿದೆ.',
      },
    },
  },
  {
    id: 'karnataka-gruha-lakshmi',
    name: {
      en: 'Karnataka Gruha Lakshmi Scheme',
      hi: 'कर्नाटक गृह लक्ष्मी योजना',
      kn: 'ಕರ್ನಾಟಕ ಗೃಹ ಲಕ್ಷ್ಮಿ ಯೋಜನೆ',
    },
    category: 'Women & Family',
    level: 'state',
    state: 'Karnataka',
    stateCode: 'KA',
    ministryOrDepartment: 'Department of Women & Child Development, Govt. of Karnataka',
    gazetteOrPortalRef: 'sevasindhugs.karnataka.gov.in • Five Guarantees',
    beneficiaryGroups: ['Women Head of Household (Karnataka)', 'BPL / APL / Antyodaya Ration Card Holders'],
    shortBenefit: {
      en: '₹2,000 per month financial assistance directly to the woman head of eligible families in Karnataka.',
      hi: 'कर्नाटक में पात्र परिवारों की महिला मुखिया को ₹2,000 प्रति माह सीधे बैंक खाते में।',
      kn: 'ಕರ್ನಾಟಕದ ಅರ್ಹ ಕುಟುಂಬಗಳ ಯಜಮಾನಿಗೆ ತಿಂಗಳಿಗೆ ₹2,000 ನೇರ ಬ್ಯಾಂಕ್ ಖಾತೆಗೆ.',
    },
    description: {
      en: 'Provides monthly financial empowerment support of ₹2,000 directly to the woman designated as the head of the family on a Karnataka Antyodaya, BPL, or APL ration card.',
      hi: 'कर्नाटक के अंत्योदय, बीपीएल या एपीएल राशन कार्ड में परिवार की मुखिया के रूप में दर्ज महिला को ₹2,000 मासिक आर्थिक सहायता दी जाती है।',
      kn: 'ಕರ್ನಾಟಕದ ಅಂತ್ಯೋದಯ, ಬಿಪಿಎಲ್ ಅಥವಾ ಎಪಿಎಲ್ ಪಡಿತರ ಚೀಟಿಯಲ್ಲಿ ಕುಟುಂಬದ ಯಜಮಾನಿ ಎಂದು ನಮೂದಾಗಿರುವ ಮಹಿಳೆಗೆ ತಿಂಗಳಿಗೆ ₹2,000 ಆರ್ಥಿಕ ನೆರವು ನೀಡಲಾಗುತ್ತದೆ.',
    },
    benefits: [
      { en: '₹2,000/month transferred directly via DBT to the beneficiary woman’s Aadhaar-linked bank account.', hi: 'लाभार्थी महिला के आधार से जुड़े बैंक खाते में ₹2,000/माह सीधे ट्रांसफर।', kn: 'ಫಲಾನುಭವಿ ಮಹಿಳೆಯ ಆಧಾರ್ ಜೋಡಿತ ಬ್ಯಾಂಕ್ ಖಾತೆಗೆ ತಿಂಗಳಿಗೆ ₹2,000 ನೇರ ವರ್ಗಾವಣೆ.' },
    ],
    eligibilityCriteria: [
      { en: 'Woman listed as head of family on a Karnataka BPL, APL, or Antyodaya ration card.', hi: 'कर्नाटक बीपीएल, एपीएल या अंत्योदय राशन कार्ड में महिला मुखिया के रूप में दर्ज।', kn: 'ಕರ್ನಾಟಕ BPL, APL ಅಥವಾ ಅಂತ್ಯೋದಯ ಪಡಿತರ ಚೀಟಿಯಲ್ಲಿ ಕುಟುಂಬದ ಯಜಮಾನಿಯಾಗಿರಬೇಕು.' },
      { en: 'Neither the woman nor her spouse should be an Income Tax or GST taxpayer.', hi: 'महिला या उनके पति आयकर या जीएसटी दाता न हों।', kn: 'ಮಹಿಳೆ ಅಥವಾ ಅವರ ಪತಿ ಆದಾಯ ತೆರಿಗೆ ಅಥವಾ ಜಿಎಸ್‌ಟಿ ಪಾವತಿದಾರರಾಗಿರಬಾರದು.' },
    ],
    requiredDocuments: [
      { en: 'Karnataka Ration Card (BPL/APL/Antyodaya)', hi: 'कर्नाटक राशन कार्ड (बीपीएल/एपीएल/अंत्योदय)', kn: 'ಕರ್ನಾಟಕ ಪಡಿತರ ಚೀಟಿ (BPL/APL/ಅಂತ್ಯೋದಯ)' },
      { en: 'Aadhaar-seeded bank account passbook', hi: 'आधार से जुड़ा बैंक खाता पासबुक', kn: 'ಆಧಾರ್ ಜೋಡಿತ ಬ್ಯಾಂಕ್ ಪಾಸ್‌ಬುಕ್' },
    ],
    applicationSteps: [
      { en: 'Register free of cost at Grama One, Bengaluru One, Karnataka One, or Bapuji Seva Kendra, or check status on sevasindhugs.karnataka.gov.in.', hi: 'ग्राम वन, बेंगलुरु वन, कर्नाटक वन या बापूजी सेवा केंद्र में निःशुल्क पंजीकरण करें।', kn: 'ಗ್ರಾಮ ಒನ್, ಬೆಂಗಳೂರು ಒನ್, ಕರ್ನಾಟಕ ಒನ್ ಅಥವಾ ಬಾಪೂಜಿ ಸೇವಾ ಕೇಂದ್ರದಲ್ಲಿ ಉಚಿತವಾಗಿ ನೋಂದಾಯಿಸಿ.' },
    ],
    officialApplicationUrl: 'https://sevasindhugs.karnataka.gov.in/',
    officialSourceUrl: 'https://sevasindhugs.karnataka.gov.in/',
    lastVerifiedDate: '2026-11-01',
    popular: true,
    rules: {
      allowedStates: ['KA'],
      allowedOccupations: ['homemaker', 'farmer', 'vendor_self_employed'],
      maxIncomeBrackets: ['under_1_5L', '1_5L_to_3L'],
      preferredSocialCategories: ['FemaleHeaded'],
      disqualificationReasonTemplate: {
        en: 'Gruha Lakshmi applies to non-taxpaying women heads of households residing in Karnataka with a valid ration card.',
        hi: 'गृह लक्ष्मी केवल कर्नाटक की गैर-करदाता महिला परिवार मुखियाओं के लिए है।',
        kn: 'ಗೃಹ ಲಕ್ಷ್ಮಿ ಯೋಜನೆಯು ಆದಾಯ ತೆರಿಗೆ ಪಾವತಿಸದ ಕರ್ನಾಟಕದ ಕುಟುಂಬದ ಯಜಮಾನಿಯರಿಗೆ ಮಾತ್ರ ಅನ್ವಯಿಸುತ್ತದೆ.',
      },
    },
  },
  {
    id: 'karnataka-gruha-jyothi',
    name: {
      en: 'Karnataka Gruha Jyothi Scheme',
      hi: 'कर्नाटक गृह ज्योति योजना',
      kn: 'ಕರ್ನಾಟಕ ಗೃಹ ಜ್ಯೋತಿ ಯೋಜನೆ',
    },
    category: 'Housing & Energy',
    level: 'state',
    state: 'Karnataka',
    stateCode: 'KA',
    ministryOrDepartment: 'Department of Energy, Govt. of Karnataka',
    gazetteOrPortalRef: 'sevasindhugs.karnataka.gov.in • Five Guarantees',
    beneficiaryGroups: ['Domestic Electricity Consumers (Karnataka)', 'Tenants & Homeowners'],
    shortBenefit: {
      en: 'Free domestic electricity up to 200 units per month (based on 12-month average + 10% buffer) in Karnataka.',
      hi: 'कर्नाटक में घरेलू उपभोक्ताओं को प्रति माह 200 यूनिट तक मुफ्त बिजली (वार्षिक औसत + 10% सीमा)।',
      kn: 'ಕರ್ನಾಟಕದ ಗೃಹ ಬಳಕೆದಾರರಿಗೆ ತಿಂಗಳಿಗೆ 200 ಯೂನಿಟ್ ವರೆಗೆ ಉಚಿತ ವಿದ್ಯುತ್ (ವಾರ್ಷಿಕ ಸರಾಸರಿ + 10% ಮಿತಿ).',
    },
    description: {
      en: 'Provides zero-bill electricity relief up to a ceiling of 200 units per month for residential domestic meters (BESCOM, MESCOM, HESCOM, GESCOM, CESC) in Karnataka.',
      hi: 'कर्नाटक के घरेलू बिजली मीटर उपभोक्ताओं (BESCOM, MESCOM, HESCOM आदि) को 200 यूनिट प्रति माह की सीमा तक मुफ्त बिजली सहायता प्रदान की जाती है।',
      kn: 'ಕರ್ನಾಟಕದ ಗೃಹ ವಿದ್ಯುತ್ ಮೀಟರ್ ಗ್ರಾಹಕರಿಗೆ (BESCOM, MESCOM, HESCOM, GESCOM, CESC) ತಿಂಗಳಿಗೆ ಗರಿಷ್ಠ 200 ಯೂನಿಟ್‌ಗಳವರೆಗೆ ಉಚಿತ ವಿದ್ಯುತ್ ಸೌಲಭ್ಯ.',
    },
    benefits: [
      { en: 'Free electricity up to your 12-month average usage + 10% (capped at 200 units/month).', hi: '12 माह के औसत + 10% (अधिकतम 200 यूनिट/माह) तक मुफ्त बिजली।', kn: '12 ತಿಂಗಳ ಸರಾಸರಿ ಬಳಕೆ + 10% (ಗರಿಷ್ಠ 200 ಯೂನಿಟ್/ತಿಂಗಳು) ವರೆಗೆ ಉಚಿತ ವಿದ್ಯುತ್.' },
    ],
    eligibilityCriteria: [
      { en: 'Domestic residential electricity connection under any Karnataka ESCOM (applicable to owners and tenants with rental agreement).', hi: 'कर्नाटक के किसी भी ESCOM के अंतर्गत घरेलू बिजली कनेक्शन (मकान मालिक और किराएदार दोनों पात्र)।', kn: 'ಕರ್ನಾಟಕದ ಯಾವುದೇ ESCOM ಅಡಿಯಲ್ಲಿ ಗೃಹ ವಿದ್ಯುತ್ ಸಂಪರ್ಕ (ಮಾಲೀಕರು ಮತ್ತು ಬಾಡಿಗೆದಾರರಿಗೆ ಅನ್ವಯ).' },
    ],
    requiredDocuments: [
      { en: 'ESCOM Account ID (from electricity bill) & Identity proof', hi: 'बिजली बिल की खाता आईडी (ESCOM Account ID) और पहचान पत्र', kn: 'ವಿದ್ಯುತ್ ಬಿಲ್ ಖಾತೆ ಸಂಖ್ಯೆ (ESCOM Account ID) ಮತ್ತು ಗುರುತಿನ ಚೀಟಿ' },
    ],
    applicationSteps: [
      { en: 'Register once on sevasindhugs.karnataka.gov.in using your ESCOM Account ID.', hi: 'अपने बिजली खाता आईडी से sevasindhugs.karnataka.gov.in पर एक बार पंजीकरण करें।', kn: 'ನಿಮ್ಮ ESCOM ಖಾತೆ ಸಂಖ್ಯೆಯೊಂದಿಗೆ sevasindhugs.karnataka.gov.in ನಲ್ಲಿ ಒಮ್ಮೆ ನೋಂದಾಯಿಸಿ.' },
    ],
    officialApplicationUrl: 'https://sevasindhugs.karnataka.gov.in/',
    officialSourceUrl: 'https://sevasindhugs.karnataka.gov.in/',
    lastVerifiedDate: '2026-11-01',
    rules: {
      allowedStates: ['KA'],
      requiresSecondaryVerification: true,
      secondaryVerificationNote: {
        en: 'Requires a valid Karnataka ESCOM domestic Account ID (BESCOM/MESCOM/HESCOM/GESCOM/CESC).',
        hi: 'वैध कर्नाटक ESCOM घरेलू खाता आईडी आवश्यक है।',
        kn: 'ಮಾನ್ಯ ಕರ್ನಾಟಕ ESCOM ಗೃಹ ವಿದ್ಯುತ್ ಖಾತೆ ಸಂಖ್ಯೆ ಅಗತ್ಯವಿದೆ.',
      },
      disqualificationReasonTemplate: {
        en: 'Gruha Jyothi is exclusively for domestic electricity consumers in Karnataka.',
        hi: 'गृह ज्योति केवल कर्नाटक राज्य के घरेलू बिजली उपभोक्ताओं के लिए है।',
        kn: 'ಗೃಹ ಜ್ಯೋತಿ ಕರ್ನಾಟಕದ ಗೃಹ ವಿದ್ಯುತ್ ಗ್ರಾಹಕರಿಗೆ ಮಾತ್ರ ಲಭ್ಯವಿದೆ.',
      },
    },
  },
  {
    id: 'pm-svanidhi',
    name: {
      en: 'PM SVANidhi (Street Vendors Micro-Credit)',
      hi: 'पीएम स्वनिधि (स्ट्रीट वेंडर आत्मनिर्भर निधि)',
      kn: 'ಪಿಎಂ ಸ್ವನಿಧಿ (ಬೀದಿಬದಿ ವ್ಯಾಪಾರಿಗಳ ಸಾಲ ಯೋಜನೆ)',
    },
    category: 'Micro-Enterprise',
    level: 'central',
    state: 'All India',
    stateCode: 'ALL',
    ministryOrDepartment: 'Ministry of Housing & Urban Affairs (MoHUA)',
    gazetteOrPortalRef: 'pmsvanidhi.mohua.gov.in • Urban Livelihoods',
    beneficiaryGroups: ['Street Vendors', 'Urban Self-Employed'],
    shortBenefit: {
      en: 'Collateral-free working capital loans starting at ₹10,000 (up to ₹50,000 in tranches) with 7% interest subsidy.',
      hi: '₹10,000 से ₹50,000 तक बिना गारंटी कार्यशील पूंजी ऋण और 7% ब्याज सब्सिडी।',
      kn: '₹10,000 ರಿಂದ ₹50,000 ವರೆಗೆ ಭದ್ರತೆ ರಹಿತ ಬಂಡವಾಳ ಸಾಲ ಮತ್ತು 7% ಬಡ್ಡಿ ಸಹಾಯಧನ.',
    },
    description: {
      en: 'Empowers urban street vendors with affordable collateral-free working capital loans, interest subsidy on timely repayment, and digital transaction cashback incentives.',
      hi: 'शहरी स्ट्रीट वेंडरों को बिना गारंटी के कार्यशील पूंजी ऋण, समय पर भुगतान पर 7% ब्याज सब्सिडी और डिजिटल लेन-देन पर कैशबैक प्रदान करता है।',
      kn: 'ನಗರ ಬೀದಿಬದಿ ವ್ಯಾಪಾರಿಗಳಿಗೆ ಭದ್ರತೆ ರಹಿತ ಸಾಲ, ಸಕಾಲಿಕ ಮರುಪಾವತಿಗೆ 7% ಬಡ್ಡಿ ಸಬ್ಸಿಡಿ ಮತ್ತು ಡಿಜಿಟಲ್ ವಹಿವಾಟು ಕ್ಯಾಶ್‌ಬ್ಯಾಕ್ ನೀಡುತ್ತದೆ.',
    },
    benefits: [
      { en: 'Progressive collateral-free loans: ₹10,000 (1st tranche), ₹20,000 (2nd), ₹50,000 (3rd).', hi: 'बिना गारंटी ऋण: प्रथम किश्त ₹10,000, द्वितीय ₹20,000, तृतीय ₹50,000।', kn: 'ಭದ್ರತೆ ರಹಿತ ಸಾಲ: ಮೊದಲ ಕಂತು ₹10,000, ಎರಡನೇ ₹20,000, ಮೂರನೇ ₹50,000.' },
      { en: '7% annual interest subsidy and digital payment cashback rewards.', hi: '7% वार्षिक ब्याज सब्सिडी और डिजिटल भुगतान पर कैशबैक।', kn: '7% ವಾರ್ಷಿಕ ಬಡ್ಡಿ ಸಹಾಯಧನ ಮತ್ತು ಡಿಜಿಟಲ್ ಪಾವತಿ ಕ್ಯಾಶ್‌ಬ್ಯಾಕ್.' },
    ],
    eligibilityCriteria: [
      { en: 'Urban street vendors with a Certificate of Vending / Identity Card or Letter of Recommendation (LoR) from Urban Local Body (ULB).', hi: 'शहरी स्थानीय निकाय से वेंडिंग प्रमाण पत्र या अनुशंसा पत्र (LoR) धारक स्ट्रीट वेंडर।', kn: 'ನಗರ ಸ್ಥಳೀಯ ಸಂಸ್ಥೆಯಿಂದ ವೆಂಡಿಂಗ್ ಪ್ರಮಾಣಪತ್ರ ಅಥವಾ ಶಿಫಾರಸು ಪತ್ರ (LoR) ಹೊಂದಿರುವ ಬೀದಿಬದಿ ವ್ಯಾಪಾರಿಗಳು.' },
    ],
    requiredDocuments: [
      { en: 'Certificate of Vending (CoV) or ULB Letter of Recommendation', hi: 'वेंडिंग प्रमाण पत्र (CoV) या शहरी निकाय अनुशंसा पत्र', kn: 'ವೆಂಡಿಂಗ್ ಪ್ರಮಾಣಪತ್ರ (CoV) ಅಥವಾ ULB ಶಿಫಾರಸು ಪತ್ರ' },
      { en: 'KYC identity document & bank account', hi: 'केवाईसी पहचान दस्तावेज और बैंक खाता', kn: 'KYC ಗುರುತಿನ ದಾಖಲೆ ಮತ್ತು ಬ್ಯಾಂಕ್ ಖಾತೆ' },
    ],
    applicationSteps: [
      { en: 'Apply directly on pmsvanidhi.mohua.gov.in or via nearest CSC / lending bank.', hi: 'pmsvanidhi.mohua.gov.in या नजदीकी सीएससी / बैंक के माध्यम से आवेदन करें।', kn: 'pmsvanidhi.mohua.gov.in ಅಥವಾ ಹತ್ತಿರದ CSC / ಬ್ಯಾಂಕ್ ಮೂಲಕ ಅರ್ಜಿ ಸಲ್ಲಿಸಿ.' },
    ],
    officialApplicationUrl: 'https://pmsvanidhi.mohua.gov.in/',
    officialSourceUrl: 'https://pmsvanidhi.mohua.gov.in/',
    lastVerifiedDate: '2026-11-01',
    rules: {
      allowedStates: ['ALL'],
      allowedOccupations: ['vendor_self_employed'],
      disqualificationReasonTemplate: {
        en: 'PM SVANidhi is dedicated to urban street vendors and micro-vendors.',
        hi: 'पीएम स्वनिधि केवल शहरी स्ट्रीट वेंडरों के लिए है।',
        kn: 'PM SVANidhi ನಗರ ಬೀದಿಬದಿ ವ್ಯಾಪಾರಿಗಳಿಗೆ ಮಾತ್ರ ಮೀಸಲಾಗಿದೆ.',
      },
    },
  },
  {
    id: 'nsp-post-matric',
    name: {
      en: 'National Scholarship Portal (Post-Matric Scholarships)',
      hi: 'राष्ट्रीय छात्रवृत्ति पोर्टल (पोस्ट-मैट्रिक छात्रवृत्ति)',
      kn: 'ರಾಷ್ಟ್ರೀಯ ವಿದ್ಯಾರ್ಥಿವೇತನ ಪೋರ್ಟಲ್ (ಮೆಟ್ರಿಕ್ ನಂತರದ ವಿದ್ಯಾರ್ಥಿವೇತನ)',
    },
    category: 'Education',
    level: 'central',
    state: 'All India',
    stateCode: 'ALL',
    ministryOrDepartment: 'Ministry of Electronics & IT / Social Justice / Tribal / Minority Affairs',
    gazetteOrPortalRef: 'scholarships.gov.in • Central & State Scholarships',
    beneficiaryGroups: ['Students', 'SC/ST/OBC/Minority/PWD Scholars'],
    shortBenefit: {
      en: 'Tuition reimbursement and maintenance allowance for Class 11 to postgraduate students.',
      hi: 'कक्षा 11 से स्नातकोत्तर छात्रों के लिए शिक्षण शुल्क प्रतिपूर्ति और रखरखाव भत्ता।',
      kn: '11ನೇ ತರಗತಿಯಿಂದ ಸ್ನಾತಕೋತ್ತರ ವಿದ್ಯಾರ್ಥಿಗಳಿಗೆ ಶುಲ್ಕ ಮರುಪಾವತಿ ಮತ್ತು ನಿರ್ವಹಣಾ ಭತ್ಯೆ.',
    },
    description: {
      en: 'One-stop digital platform for verified Central and State post-matric scholarships supporting students from economically weaker, SC, ST, OBC, Minority, and Divyangjan backgrounds.',
      hi: 'आर्थिक रूप से कमजोर, एससी, एसटी, ओबीसी, अल्पसंख्यक और दिव्यांग छात्रों के लिए केंद्र और राज्य की पोस्ट-मैट्रिक छात्रवृत्तियों का एकीकृत पोर्टल।',
      kn: 'ಆರ್ಥಿಕವಾಗಿ ಹಿಂದುಳಿದ, SC, ST, OBC, ಅಲ್ಪಸಂಖ್ಯಾತ ಮತ್ತು ದಿವ್ಯಾಂಗ ವಿದ್ಯಾರ್ಥಿಗಳಿಗೆ ಕೇಂದ್ರ ಮತ್ತು ರಾಜ್ಯ ವಿದ್ಯಾರ್ಥಿವೇತನ ಪಡೆಯುವ ಏಕೀಕೃತ ಪೋರ್ಟಲ್.',
    },
    benefits: [
      { en: 'Direct bank transfer of tuition fee coverage and academic maintenance stipend based on scheme category.', hi: 'योजना श्रेणी के अनुसार शिक्षण शुल्क और छात्रवृत्ति सीधे बैंक खाते में।', kn: 'ಯೋಜನೆಯ ವರ್ಗದಂತೆ ಶುಲ್ಕ ಮತ್ತು ವಿದ್ಯಾರ್ಥಿವೇತನ ನೇರ ಬ್ಯಾಂಕ್ ಖಾತೆಗೆ.' },
    ],
    eligibilityCriteria: [
      { en: 'Enrolled in recognized Class 11, 12, diploma, undergraduate, or postgraduate course.', hi: 'मान्यता प्राप्त कक्षा 11, 12, डिप्लोमा, स्नातक या स्नातकोत्तर पाठ्यक्रम में नामांकित।', kn: 'ಮಾನ್ಯತೆ ಪಡೆದ 11, 12ನೇ ತರಗತಿ, ಡಿಪ್ಲೊಮಾ, ಪದವಿ ಅಥವಾ ಸ್ನಾತಕೋತ್ತರ ಕೋರ್ಸ್‌ನಲ್ಲಿ ವ್ಯಾಸಂಗ.' },
      { en: 'Family annual income within specific ministry scheme ceiling (typically ₹2.5L–₹3.0L).', hi: 'परिवार की वार्षिक आय संबंधित मंत्रालय की सीमा (आमतौर पर ₹2.5L–₹3.0L) के भीतर।', kn: 'ಕುಟುಂಬದ ವಾರ್ಷಿಕ ಆದಾಯ ನಿಗದಿತ ಮಿತಿಯೊಳಗೆ (ಸಾಮಾನ್ಯವಾಗಿ ₹2.5L–₹3.0L) ಇರಬೇಕು.' },
    ],
    requiredDocuments: [
      { en: 'One-Time Registration (OTR) ID & Institution bonafide verification', hi: 'वन-टाइम रजिस्ट्रेशन (OTR) आईडी और संस्थान सत्यापन', kn: 'OTR ನೋಂದಣಿ ಸಂಖ್ಯೆ ಮತ್ತು ಕಾಲೇಜು ದೃಢೀಕರಣ' },
      { en: 'Previous marksheet, income certificate & category certificate (if applicable)', hi: 'पिछली अंकतालिका, आय प्रमाण पत्र और जाति/दिव्यांग प्रमाण पत्र', kn: 'ಹಿಂದಿನ ಅಂಕಪಟ್ಟಿ, ಆದಾಯ ಪ್ರಮಾಣಪತ್ರ ಮತ್ತು ಜಾತಿ/ದಿವ್ಯಾಂಗ ಪ್ರಮಾಣಪತ್ರ' },
    ],
    applicationSteps: [
      { en: 'Complete One-Time Registration (OTR) on scholarships.gov.in (or SSP portal for Karnataka state scholarships).', hi: 'scholarships.gov.in पर वन-टाइम रजिस्ट्रेशन (OTR) पूरा करें।', kn: 'scholarships.gov.in (ಅಥವಾ ಕರ್ನಾಟಕ ರಾಜ್ಯ ವಿದ್ಯಾರ್ಥಿವೇತನಕ್ಕಾಗಿ SSP ಪೋರ್ಟಲ್) ನಲ್ಲಿ OTR ಪೂರ್ಣಗೊಳಿಸಿ.' },
      { en: 'Select your eligible scholarship scheme and submit before the academic year deadline.', hi: 'पात्र छात्रवृत्ति चुनें और शैक्षणिक वर्ष की अंतिम तिथि से पहले आवेदन करें।', kn: 'ಅರ್ಹ ವಿದ್ಯಾರ್ಥಿವೇತನ ಆಯ್ಕೆಮಾಡಿ ಕೊನೆಯ ದಿನಾಂಕದ ಮೊದಲು ಅರ್ಜಿ ಸಲ್ಲಿಸಿ.' },
    ],
    officialApplicationUrl: 'https://scholarships.gov.in/',
    officialSourceUrl: 'https://scholarships.gov.in/',
    lastVerifiedDate: '2026-11-01',
    popular: true,
    rules: {
      allowedStates: ['ALL'],
      allowedAgeBrackets: ['18-25', '26-35'],
      allowedOccupations: ['student'],
      maxIncomeBrackets: ['under_1_5L', '1_5L_to_3L'],
      disqualificationReasonTemplate: {
        en: 'Post-Matric Scholarships on NSP require active enrollment as a student within notified family income limits.',
        hi: 'एनएसपी पोस्ट-मैट्रिक छात्रवृत्ति के लिए सक्रिय छात्र नामांकन और निर्धारित आय सीमा आवश्यक है।',
        kn: 'NSP ಮೆಟ್ರಿಕ್ ನಂತರದ ವಿದ್ಯಾರ್ಥಿವೇತನಕ್ಕೆ ಸಕ್ರಿಯ ವಿದ್ಯಾರ್ಥಿಯಾಗಿರಬೇಕು ಮತ್ತು ನಿಗದಿತ ಆದಾಯ ಮಿತಿಯೊಳಗಿರಬೇಕು.',
      },
    },
  },
  {
    id: 'pm-vishwakarma',
    name: {
      en: 'PM Vishwakarma Yojana',
      hi: 'पीएम विश्वकर्मा योजना',
      kn: 'ಪಿಎಂ ವಿಶ್ವಕರ್ಮ ಯೋಜನೆ',
    },
    category: 'Micro-Enterprise',
    level: 'central',
    state: 'All India',
    stateCode: 'ALL',
    ministryOrDepartment: 'Ministry of Micro, Small & Medium Enterprises (MSME)',
    gazetteOrPortalRef: 'pmvishwakarma.gov.in • Traditional Artisans',
    beneficiaryGroups: ['Artisans', 'Craftspeople', 'Self-Employed Trades'],
    shortBenefit: {
      en: 'Skill training stipend (₹500/day), ₹15,000 toolkit e-voucher, and collateral-free credit up to ₹3 lakh at 5% interest.',
      hi: 'कौशल प्रशिक्षण भत्ता (₹500/दिन), ₹15,000 टूलकिट ई-वाउचर और 5% ब्याज पर ₹3 लाख तक ऋण।',
      kn: 'ಕೌಶಲ್ಯ ತರಬೇತಿ ಭತ್ಯೆ (₹500/ದಿನ), ₹15,000 ಟೂಲ್‌ಕಿಟ್ ಇ-ವೋಚರ್ ಮತ್ತು 5% ಬಡ್ಡಿಯಲ್ಲಿ ₹3 ಲಕ್ಷದವರೆಗೆ ಸಾಲ.',
    },
    description: {
      en: 'End-to-end support for traditional artisans and craftspeople across 18 notified trades (carpenter, blacksmith, potter, tailor, mason, goldsmith, barber, etc.) working with their hands and tools.',
      hi: '18 पारंपरिक शिल्प और व्यवसायों (बढ़ई, लोहार, कुम्हार, दर्जी, राजमिस्त्री आदि) से जुड़े कारीगरों को प्रशिक्षण, टूलकिट और सस्ता ऋण प्रदान करता है।',
      kn: '18 ಸಾಂಪ್ರದಾಯಿಕ ಕುಶಲಕರ್ಮಿ ವೃತ್ತಿಗಳಿಗೆ (ಬಡಗಿ, ಕಮ್ಮಾರ, ಕುಂಬಾರ, ದರ್ಜಿ, ಗಾರೆ ಕೆಲಸಗಾರರು ಇತ್ಯಾದಿ) ತರಬೇತಿ, ಟೂಲ್‌ಕಿಟ್ ಮತ್ತು ಕಡಿಮೆ ಬಡ್ಡಿ ಸಾಲ ನೀಡುತ್ತದೆ.',
    },
    benefits: [
      { en: 'Official PM Vishwakarma Certificate & ID Card + ₹500/day training stipend.', hi: 'पीएम विश्वकर्मा प्रमाण पत्र और ₹500/दिन प्रशिक्षण भत्ता।', kn: 'ಪಿಎಂ ವಿಶ್ವಕರ್ಮ ಪ್ರಮಾಣಪತ್ರ ಮತ್ತು ₹500/ದಿನ ತರಬೇತಿ ಭತ್ಯೆ.' },
      { en: '₹15,000 toolkit incentive and concessional enterprise credit (₹1L + ₹2L) at 5% interest.', hi: '₹15,000 टूलकिट सहायता और 5% ब्याज पर ₹1 लाख + ₹2 लाख का ऋण।', kn: '₹15,000 ಟೂಲ್‌ಕಿಟ್ ನೆರವು ಮತ್ತು 5% ಬಡ್ಡಿಯಲ್ಲಿ ₹1 ಲಕ್ಷ + ₹2 ಲಕ್ಷ ಸಾಲ.' },
    ],
    eligibilityCriteria: [
      { en: 'Artisan or craftsperson aged 18+ working on self-employment basis in one of the 18 notified traditional trades.', hi: '18+ वर्ष के कारीगर जो 18 अधिसूचित पारंपरिक व्यवसायों में स्व-रोजगार से जुड़े हैं।', kn: '18 ಅಧಿಸೂಚಿತ ಸಾಂಪ್ರದಾಯಿಕ ವೃತ್ತಿಗಳಲ್ಲಿ ಸ್ವಯಂ ಉದ್ಯೋಗದಲ್ಲಿರುವ 18+ ವಯಸ್ಸಿನ ಕುಶಲಕರ್ಮಿಗಳು.' },
    ],
    requiredDocuments: [
      { en: 'Identity proof, Ration Card / Family details, and Bank account details', hi: 'पहचान पत्र, राशन कार्ड विवरण और बैंक खाता', kn: 'ಗುರುತಿನ ಚೀಟಿ, ಪಡಿತರ ಚೀಟಿ ಮತ್ತು ಬ್ಯಾಂಕ್ ಖಾತೆ ವಿವರ' },
    ],
    applicationSteps: [
      { en: 'Register via nearest Common Service Centre (CSC) on pmvishwakarma.gov.in with Gram Panchayat / ULB verification.', hi: 'नजदीकी सीएससी केंद्र के माध्यम से pmvishwakarma.gov.in पर पंजीकरण कराएं।', kn: 'ಹತ್ತಿರದ CSC ಕೇಂದ್ರದ ಮೂಲಕ pmvishwakarma.gov.in ನಲ್ಲಿ ನೋಂದಾಯಿಸಿ.' },
    ],
    officialApplicationUrl: 'https://pmvishwakarma.gov.in/',
    officialSourceUrl: 'https://pmvishwakarma.gov.in/',
    lastVerifiedDate: '2026-11-01',
    rules: {
      allowedStates: ['ALL'],
      allowedOccupations: ['vendor_self_employed'],
      disqualificationReasonTemplate: {
        en: 'PM Vishwakarma supports self-employed traditional artisans across 18 notified trades.',
        hi: 'पीएम विश्वकर्मा 18 अधिसूचित पारंपरिक व्यवसायों के स्व-रोजगार कारीगरों के लिए है।',
        kn: 'PM Vishwakarma 18 ಸಾಂಪ್ರದಾಯಿಕ ವೃತ್ತಿಗಳ ಸ್ವಯಂ ಉದ್ಯೋಗಿ ಕುಶಲಕರ್ಮಿಗಳಿಗೆ ಮಾತ್ರ ಲಭ್ಯವಿದೆ.',
      },
    },
  },
  {
    id: 'pmay-housing',
    name: {
      en: 'Pradhan Mantri Awas Yojana (PMAY – Urban & Gramin)',
      hi: 'प्रधानमंत्री आवास योजना (शहरी एवं ग्रामीण)',
      kn: 'ಪ್ರಧಾನ ಮಂತ್ರಿ ಆವಾಸ್ ಯೋಜನೆ (ನಗರ ಮತ್ತು ಗ್ರಾಮೀಣ)',
    },
    category: 'Housing & Energy',
    level: 'joint',
    state: 'All India',
    stateCode: 'ALL',
    ministryOrDepartment: 'Ministry of Housing & Urban Affairs / Ministry of Rural Development',
    gazetteOrPortalRef: 'pmaymis.gov.in • Housing for All',
    beneficiaryGroups: ['EWS / LIG / MIG-I Families', 'Houseless Rural Families'],
    shortBenefit: {
      en: 'Financial assistance / interest subsidy to construct or acquire a pucca house with basic amenities.',
      hi: 'बुनियादी सुविधाओं के साथ पक्का घर बनाने या खरीदने के लिए वित्तीय सहायता / ब्याज सब्सिडी।',
      kn: 'ಮೂಲಭೂತ ಸೌಲಭ್ಯಗಳೊಂದಿಗೆ ಪಕ್ಕಾ ಮನೆ ನಿರ್ಮಾಣ ಅಥವಾ ಖರೀದಿಗೆ ಆರ್ಥಿಕ ನೆರವು / ಬಡ್ಡಿ ಸಹಾಯಧನ.',
    },
    description: {
      en: 'PMAY supports eligible urban EWS/LIG/MIG households and rural houseless families in constructing durable pucca houses with toilet, water, and electricity connections.',
      hi: 'पीएमएवाई पात्र शहरी EWS/LIG/MIG परिवारों और ग्रामीण आवासहीन परिवारों को पक्का घर बनाने में वित्तीय सहायता देता है।',
      kn: 'ಅರ್ಹ ನಗರ EWS/LIG/MIG ಕುಟುಂಬಗಳು ಮತ್ತು ಗ್ರಾಮೀಣ ವಸತಿ ರಹಿತ ಕುಟುಂಬಗಳಿಗೆ ಪಕ್ಕಾ ಮನೆ ನಿರ್ಮಿಸಲು ಆರ್ಥಿಕ ಸಹಾಯ ನೀಡುತ್ತದೆ.',
    },
    benefits: [
      { en: 'Direct construction assistance (PMAY-G / BLC) or home loan interest subsidy (PMAY-U 2.0) depending on income slab.', hi: 'आय वर्ग के अनुसार सीधे निर्माण सहायता या होम लोन पर ब्याज सब्सिडी।', kn: 'ಆದಾಯ ವರ್ಗದಂತೆ ನೇರ ಮನೆ ನಿರ್ಮಾಣ ಸಹಾಯಧನ ಅಥವಾ ಗೃಹ ಸಾಲದ ಬಡ್ಡಿ ಸಬ್ಸಿಡಿ.' },
    ],
    eligibilityCriteria: [
      { en: 'Beneficiary family must not own a pucca house anywhere in India and must meet EWS/LIG/MIG income limits.', hi: 'परिवार के पास भारत में कहीं भी पक्का घर नहीं होना चाहिए और निर्धारित आय सीमा के भीतर होना चाहिए।', kn: 'ಕುಟುಂಬವು ಭಾರತದಲ್ಲಿ ಎಲ್ಲಿಯೂ ಪಕ್ಕಾ ಮನೆ ಹೊಂದಿರಬಾರದು ಮತ್ತು ನಿಗದಿತ ಆದಾಯ ಮಿತಿಯೊಳಗಿರಬೇಕು.' },
    ],
    requiredDocuments: [
      { en: 'Income proof, identity proof, family details, and land/site document (for BLC/Gramin)', hi: 'आय प्रमाण, पहचान पत्र, परिवार विवरण और भूमि दस्तावेज', kn: 'ಆದಾಯ ಪ್ರಮಾಣಪತ್ರ, ಗುರುತಿನ ಚೀಟಿ ಮತ್ತು ನಿವೇಶನ ದಾಖಲೆ' },
    ],
    applicationSteps: [
      { en: 'Check PMAY-Urban 2.0 eligibility on pmay-urban.gov.in / pmaymis.gov.in, or PMAY-Gramin list via Gram Panchayat / pmayg.nic.in.', hi: 'pmaymis.gov.in (शहरी) या ग्राम पंचायत / pmayg.nic.in (ग्रामीण) पर पात्रता जांचें और आवेदन करें।', kn: 'pmaymis.gov.in (ನಗರ) ಅಥವಾ ಗ್ರಾಮ ಪಂಚಾಯಿತಿ / pmayg.nic.in (ಗ್ರಾಮೀಣ) ಮೂಲಕ ಪರಿಶೀಲಿಸಿ ಅರ್ಜಿ ಸಲ್ಲಿಸಿ.' },
    ],
    officialApplicationUrl: 'https://pmaymis.gov.in/',
    officialSourceUrl: 'https://pmaymis.gov.in/',
    lastVerifiedDate: '2026-11-01',
    rules: {
      allowedStates: ['ALL'],
      maxIncomeBrackets: ['under_1_5L', '1_5L_to_3L', '3L_to_6L'],
      requiresSecondaryVerification: true,
      secondaryVerificationNote: {
        en: 'Requires verification that no family member currently owns a pucca house anywhere in India.',
        hi: 'सत्यापन आवश्यक है कि परिवार के किसी सदस्य के पास भारत में पहले से पक्का घर नहीं है।',
        kn: 'ಕುಟುಂಬದ ಯಾವುದೇ ಸದಸ್ಯರಿಗೆ ಭಾರತದಲ್ಲಿ ಪಕ್ಕಾ ಮನೆ ಇಲ್ಲ ಎಂಬ ದೃಢೀಕರಣ ಅಗತ್ಯವಿದೆ.',
      },
      disqualificationReasonTemplate: {
        en: 'PMAY prioritizes EWS, LIG, and MIG-I households without an existing pucca house.',
        hi: 'पीएमएवाई मुख्य रूप से EWS, LIG और MIG-I आय वर्ग के परिवारों के लिए है।',
        kn: 'PMAY ಮುಖ್ಯವಾಗಿ EWS, LIG ಮತ್ತು MIG-I ಆದಾಯ ವರ್ಗದ ಕುಟುಂಬಗಳಿಗೆ ಅನ್ವಯಿಸುತ್ತದೆ.',
      },
    },
  },
  {
    id: 'atal-pension-yojana',
    name: {
      en: 'Atal Pension Yojana (APY)',
      hi: 'अटल पेंशन योजना (APY)',
      kn: 'ಅಟಲ್ ಪಿಂಚಣಿ ಯೋಜನೆ (APY)',
    },
    category: 'Social Security',
    level: 'central',
    state: 'All India',
    stateCode: 'ALL',
    ministryOrDepartment: 'Pension Fund Regulatory and Development Authority (PFRDA)',
    gazetteOrPortalRef: 'npscra.nsdl.co.in • Guaranteed Pension',
    beneficiaryGroups: ['Unorganized Sector Workers', 'Non-Income-Tax Payers (18–40 yrs)'],
    shortBenefit: {
      en: 'Guaranteed monthly pension of ₹1,000 to ₹5,000 after age 60 backed by Government of India.',
      hi: '60 वर्ष की आयु के बाद भारत सरकार द्वारा गारंटीकृत ₹1,000 से ₹5,000 मासिक पेंशन।',
      kn: '60 ವರ್ಷದ ನಂತರ ಭಾರತ ಸರ್ಕಾರದ ಖಾತರಿಯೊಂದಿಗೆ ₹1,000 ದಿಂದ ₹5,000 ಮಾಸಿಕ ಪಿಂಚಣಿ.',
    },
    description: {
      en: 'A voluntary pension scheme focused on unorganized sector citizens aged 18 to 40, providing fixed lifelong monthly pension after age 60 and spouse/nominee protection.',
      hi: '18 से 40 वर्ष के असंगठित क्षेत्र के नागरिकों के लिए पेंशन योजना जो 60 वर्ष के बाद निश्चित मासिक पेंशन प्रदान करती है।',
      kn: '18 ರಿಂದ 40 ವರ್ಷದ ಅಸಂಘಟಿತ ವಲಯದ ನಾಗರಿಕರಿಗೆ 60 ವರ್ಷದ ನಂತರ ಖಚಿತ ಮಾಸಿಕ ಪಿಂಚಣಿ ನೀಡುವ ಯೋಜನೆ.',
    },
    benefits: [
      { en: 'Choice of guaranteed pension slab: ₹1,000, ₹2,000, ₹3,000, ₹4,000, or ₹5,000 per month from age 60.', hi: '60 वर्ष से ₹1,000 से ₹5,000 प्रति माह तक की गारंटीकृत पेंशन विकल्प।', kn: '60 ವರ್ಷದಿಂದ ತಿಂಗಳಿಗೆ ₹1,000 ದಿಂದ ₹5,000 ವರೆಗೆ ಖಚಿತ ಪಿಂಚಣಿ ಆಯ್ಕೆ.' },
    ],
    eligibilityCriteria: [
      { en: 'Indian citizen aged between 18 and 40 years with a savings bank or post office account.', hi: 'बचत बैंक या डाकघर खाते वाला 18 से 40 वर्ष का भारतीय नागरिक।', kn: 'ಉಳಿತಾಯ ಬ್ಯಾಂಕ್ ಅಥವಾ ಅಂಚೆ ಖಾತೆ ಹೊಂದಿರುವ 18 ರಿಂದ 40 ವರ್ಷದ ಭಾರತೀಯ ನಾಗರಿಕರು.' },
      { en: 'Must not be an income tax payer (effective October 2022 rules).', hi: 'आयकर दाता नहीं होना चाहिए (अक्टूबर 2022 के नियमों के अनुसार)।', kn: 'ಆದಾಯ ತೆರಿಗೆ ಪಾವತಿದಾರರಾಗಿರಬಾರದು (ಅಕ್ಟೋಬರ್ 2022 ನಿಯಮದಂತೆ).' },
    ],
    requiredDocuments: [
      { en: 'Savings Bank / Post Office Account & Active Mobile Number', hi: 'बचत बैंक / डाकघर खाता और सक्रिय मोबाइल नंबर', kn: 'ಉಳಿತಾಯ ಬ್ಯಾಂಕ್ / ಅಂಚೆ ಖಾತೆ ಮತ್ತು ಸಕ್ರಿಯ ಮೊಬೈಲ್ ಸಂಖ್ಯೆ' },
    ],
    applicationSteps: [
      { en: 'Enroll through your bank branch, net banking, or post office using the official APY subscriber form.', hi: 'अपनी बैंक शाखा, नेट बैंकिंग या डाकघर से एपीवाई के लिए नामांकन करें।', kn: 'ನಿಮ್ಮ ಬ್ಯಾಂಕ್ ಶಾಖೆ, ನೆಟ್ ಬ್ಯಾಂಕಿಂಗ್ ಅಥವಾ ಅಂಚೆ ಕಚೇರಿಯಲ್ಲಿ APY ಗೆ ನೋಂದಾಯಿಸಿ.' },
    ],
    officialApplicationUrl: 'https://www.npscra.nsdl.co.in/scheme-details.php',
    officialSourceUrl: 'https://www.npscra.nsdl.co.in/scheme-details.php',
    lastVerifiedDate: '2026-11-01',
    rules: {
      allowedStates: ['ALL'],
      allowedAgeBrackets: ['18-25', '26-35'],
      maxIncomeBrackets: ['under_1_5L', '1_5L_to_3L', '3L_to_6L'],
      disqualificationReasonTemplate: {
        en: 'Atal Pension Yojana enrollment is limited to Indian citizens aged 18–40 who are not income tax payers.',
        hi: 'अटल पेंशन योजना में नामांकन केवल 18–40 वर्ष के गैर-आयकर दाता नागरिकों के लिए है।',
        kn: 'ಅಟಲ್ ಪಿಂಚಣಿ ಯೋಜನೆಯ ನೋಂದಣಿಯು 18–40 ವಯಸ್ಸಿನ ಆದಾಯ ತೆರಿಗೆ ಪಾವತಿಸದ ನಾಗರಿಕರಿಗೆ ಮಾತ್ರ ಸೀಮಿತವಾಗಿದೆ.',
      },
    },
  },
  {
    id: 'pm-mudra-yojana',
    name: {
      en: 'Pradhan Mantri Mudra Yojana (PMMY)',
      hi: 'प्रधानमंत्री मुद्रा योजना (PMMY)',
      kn: 'ಪ್ರಧಾನ ಮಂತ್ರಿ ಮುದ್ರಾ ಯೋಜನೆ (PMMY)',
    },
    category: 'Micro-Enterprise',
    level: 'central',
    state: 'All India',
    stateCode: 'ALL',
    ministryOrDepartment: 'Department of Financial Services, Ministry of Finance',
    gazetteOrPortalRef: 'mudra.org.in • Micro Business Credit',
    beneficiaryGroups: ['Small Business Owners', 'Self-Employed', 'Women Entrepreneurs'],
    shortBenefit: {
      en: 'Collateral-free business loans across Shishu (up to ₹50K), Kishore (up to ₹5L), Tarun (up to ₹10L), and Tarun Plus (up to ₹20L).',
      hi: 'शिशु (₹50 हजार), किशोर (₹5 लाख), तरुण (₹10 लाख) और तरुण प्लस (₹20 लाख तक) बिना गारंटी व्यापार ऋण।',
      kn: 'ಶಿಶು (₹50 ಸಾವಿರ), ಕಿಶೋರ್ (₹5 ಲಕ್ಷ), ತರುಣ್ (₹10 ಲಕ್ಷ) ಮತ್ತು ತರುಣ್ ಪ್ಲಸ್ (₹20 ಲಕ್ಷದವರೆಗೆ) ಭದ್ರತೆ ರಹಿತ ವ್ಯಾಪಾರ ಸಾಲ.',
    },
    description: {
      en: 'Provides institutional credit without collateral to non-corporate, non-farm small and micro enterprises in manufacturing, trading, services, and allied agriculture.',
      hi: 'विनिर्माण, व्यापार और सेवा क्षेत्र के गैर-कॉर्पोरेट सूक्ष्म और लघु उद्यमों को बिना गारंटी संस्थागत ऋण प्रदान करता है।',
      kn: 'ತಯಾರಿಕೆ, ವ್ಯಾಪಾರ ಮತ್ತು ಸೇವಾ ವಲಯದ ಸಣ್ಣ ಮತ್ತು ಸೂಕ್ಷ್ಮ ಉದ್ಯಮಗಳಿಗೆ ಭದ್ರತೆ ರಹಿತ ಸಾಂಸ್ಥಿಕ ಸಾಲವನ್ನು ಒದಗಿಸುತ್ತದೆ.',
    },
    benefits: [
      { en: 'No collateral required for Mudra loans processed through banks, NBFCs, and MFIs.', hi: 'बैंकों, एनबीएफसी और एमएफआई से मुद्रा ऋण पर कोई जमानत आवश्यक नहीं।', kn: 'ಬ್ಯಾಂಕ್‌ಗಳು ಮತ್ತು NBFC ಗಳ ಮೂಲಕ ಪಡೆಯುವ ಮುದ್ರಾ ಸಾಲಕ್ಕೆ ಯಾವುದೇ ಭದ್ರತೆ ಅಗತ್ಯವಿಲ್ಲ.' },
    ],
    eligibilityCriteria: [
      { en: 'Any Indian citizen with a viable non-farm income-generating micro-enterprise plan and satisfactory credit history.', hi: 'व्यवहार्य गैर-कृषि व्यवसाय योजना वाला कोई भी भारतीय नागरिक।', kn: 'ಸೂಕ್ತ ವ್ಯಾಪಾರ ಯೋಜನೆ ಹೊಂದಿರುವ ಯಾವುದೇ ಭಾರತೀಯ ನಾಗರಿಕರು.' },
    ],
    requiredDocuments: [
      { en: 'KYC identity & address proof, business plan / Udyam registration (if available), bank statements', hi: 'केवाईसी दस्तावेज, व्यवसाय योजना / उद्यम पंजीकरण और बैंक स्टेटमेंट', kn: 'KYC ದಾಖಲೆ, ವ್ಯಾಪಾರ ಯೋಜನೆ / ಉದ್ಯಮ್ ನೋಂದಣಿ ಮತ್ತು ಬ್ಯಾಂಕ್ ಸ್ಟೇಟ್‌ಮೆಂಟ್' },
    ],
    applicationSteps: [
      { en: 'Apply online via JanSamarth Portal (jansamarth.in) or approach any commercial bank / RRB / MFI branch.', hi: 'जनसमर्थ पोर्टल (jansamarth.in) या किसी भी बैंक शाखा से आवेदन करें।', kn: 'ಜನಸಮರ್ಥ್ ಪೋರ್ಟಲ್ (jansamarth.in) ಅಥವಾ ಯಾವುದೇ ಬ್ಯಾಂಕ್ ಶಾಖೆಯಲ್ಲಿ ಅರ್ಜಿ ಸಲ್ಲಿಸಿ.' },
    ],
    officialApplicationUrl: 'https://www.jansamarth.in/',
    officialSourceUrl: 'https://www.mudra.org.in/',
    lastVerifiedDate: '2026-11-01',
    rules: {
      allowedStates: ['ALL'],
      allowedOccupations: ['vendor_self_employed', 'unemployed_graduate', 'homemaker'],
      disqualificationReasonTemplate: {
        en: 'PMMY provides credit for small business/self-employed enterprise activities.',
        hi: 'पीएमएमवाई छोटे व्यवसाय और स्व-रोजगार उद्यमों के लिए ऋण प्रदान करता है।',
        kn: 'PMMY ಸಣ್ಣ ವ್ಯಾಪಾರ ಮತ್ತು ಸ್ವಯಂ ಉದ್ಯೋಗ ಚಟುವಟಿಕೆಗಳಿಗೆ ಸಾಲ ಒದಗಿಸುತ್ತದೆ.',
      },
    },
  },
  {
    id: 'sukanya-samriddhi',
    name: {
      en: 'Sukanya Samriddhi Yojana (SSY)',
      hi: 'सुकन्या समृद्धि योजना (SSY)',
      kn: 'ಸುಕನ್ಯಾ ಸಮೃದ್ಧಿ ಯೋಜನೆ (SSY)',
    },
    category: 'Women & Family',
    level: 'central',
    state: 'All India',
    stateCode: 'ALL',
    ministryOrDepartment: 'Ministry of Finance (National Savings Institute)',
    gazetteOrPortalRef: 'nsiindia.gov.in • Girl Child Savings',
    beneficiaryGroups: ['Parents/Guardians of Girl Child (<10 yrs)'],
    shortBenefit: {
      en: 'High-interest, tax-exempt government savings account for a girl child’s higher education and future.',
      hi: 'बालिका की उच्च शिक्षा और भविष्य के लिए उच्च ब्याज और कर-मुक्त सरकारी बचत योजना।',
      kn: 'ಹೆಣ್ಣು ಮಗುವಿನ ಉನ್ನತ ಶಿಕ್ಷಣ ಮತ್ತು ಭವಿಷ್ಯಕ್ಕಾಗಿ ಹೆಚ್ಚಿನ ಬಡ್ಡಿ ಮತ್ತು ತೆರಿಗೆ ಮುಕ್ತ ಸರ್ಕಾರಿ ಉಳಿತಾಯ ಯೋಜನೆ.',
    },
    description: {
      en: 'Small deposit savings scheme under Beti Bachao Beti Padhao allowing parents or legal guardians to open an account for a girl child below 10 years of age with Section 80C tax benefits.',
      hi: 'बेटी बचाओ बेटी पढ़ाओ के तहत 10 वर्ष से कम आयु की बालिका के लिए माता-पिता या अभिभावक द्वारा खाता खोला जा सकता है।',
      kn: 'ಬೇಟಿ ಬಚಾವೋ ಬೇಟಿ ಪಢಾವೋ ಅಡಿಯಲ್ಲಿ 10 ವರ್ಷದೊಳಗಿನ ಹೆಣ್ಣು ಮಗುವಿನ ಹೆಸರಿನಲ್ಲಿ ಪೋಷಕರು ಖಾತೆ ತೆರೆಯಬಹುದು.',
    },
    benefits: [
      { en: 'Government-notified quarterly compounded interest rate with EEE tax exemption (up to ₹1.5 lakh/year deposit).', hi: 'सरकार द्वारा घोषित उच्च ब्याज और धारा 80C के तहत पूर्ण कर छूट।', kn: 'ಸರ್ಕಾರ ನಿಗದಿಪಡಿಸಿದ ಹೆಚ್ಚಿನ ಬಡ್ಡಿ ದರ ಮತ್ತು ಸೆಕ್ಷನ್ 80C ಅಡಿಯಲ್ಲಿ ತೆರಿಗೆ ವಿನಾಯಿತಿ.' },
    ],
    eligibilityCriteria: [
      { en: 'Parents or legal guardians of a resident Indian girl child below 10 years of age (max 2 accounts per family, with exception for twins/triplets).', hi: '10 वर्ष से कम आयु की भारतीय बालिका के माता-पिता या कानूनी अभिभावक।', kn: '10 ವರ್ಷದೊಳಗಿನ ಭಾರತೀಯ ಹೆಣ್ಣು ಮಗುವಿನ ಪೋಷಕರು ಅಥವಾ ಕಾನೂನುಬದ್ಧ ರಕ್ಷಕರು.' },
    ],
    requiredDocuments: [
      { en: 'Birth certificate of the girl child & KYC documents of parent/guardian', hi: 'बालिका का जन्म प्रमाण पत्र और अभिभावक के केवाईसी दस्तावेज', kn: 'ಹೆಣ್ಣು ಮಗುವಿನ ಜನನ ಪ್ರಮಾಣಪತ್ರ ಮತ್ತು ಪೋಷಕರ KYC ದಾಖಲೆಗಳು' },
    ],
    applicationSteps: [
      { en: 'Open an account at any India Post office or authorized public/private bank branch with initial deposit from ₹250.', hi: 'किसी भी डाकघर या अधिकृत बैंक शाखा में ₹250 से खाता खोलें।', kn: 'ಯಾವುದೇ ಅಂಚೆ ಕಚೇರಿ ಅಥವಾ ಅಧಿಕೃತ ಬ್ಯಾಂಕ್ ಶಾಖೆಯಲ್ಲಿ ₹250 ರಿಂದ ಖಾತೆ ತೆರೆಯಿರಿ.' },
    ],
    officialApplicationUrl: 'https://www.nsiindia.gov.in/',
    officialSourceUrl: 'https://www.nsiindia.gov.in/',
    lastVerifiedDate: '2026-11-01',
    rules: {
      allowedStates: ['ALL'],
      requiresSecondaryVerification: true,
      secondaryVerificationNote: {
        en: 'Requires verification that the household has a girl child under 10 years of age.',
        hi: 'सत्यापन आवश्यक है कि परिवार में 10 वर्ष से कम आयु की बालिका है।',
        kn: 'ಕುಟುಂಬದಲ್ಲಿ 10 ವರ್ಷದೊಳಗಿನ ಹೆಣ್ಣು ಮಗು ಇದೆ ಎಂಬ ದೃಢೀಕರಣ ಅಗತ್ಯವಿದೆ.',
      },
    },
  },
  {
    id: 'epfo-pension-edli',
    name: {
      en: 'Employees’ Pension Scheme (EPS-95) & EPF Social Security',
      hi: 'कर्मचारी पेंशन योजना (EPS-95) एवं ईपीएफ सामाजिक सुरक्षा',
      kn: 'ನೌಕರರ ಪಿಂಚಣಿ ಯೋಜನೆ (EPS-95) ಮತ್ತು EPF ಸಾಮಾಜಿಕ ಭದ್ರತೆ',
    },
    category: 'Social Security',
    level: 'central',
    state: 'All India',
    stateCode: 'ALL',
    ministryOrDepartment: 'Employees’ Provident Fund Organisation (Ministry of Labour & Employment)',
    gazetteOrPortalRef: 'epfindia.gov.in • Formal Sector Security',
    beneficiaryGroups: ['Salaried Private Sector Employees'],
    shortBenefit: {
      en: 'Retirement provident fund, monthly pension after 10 years of eligible service, and EDLI life cover.',
      hi: 'भविष्य निधि बचत, 10 वर्ष की पात्र सेवा के बाद मासिक पेंशन और ईडीएलआई जीवन बीमा सुरक्षा।',
      kn: 'ಭವಿಷ್ಯ ನಿಧಿ ಉಳಿತಾಯ, 10 ವರ್ಷ ಸೇವೆಯ ನಂತರ ಮಾಸಿಕ ಪಿಂಚಣಿ ಮತ್ತು EDLI ಜೀವ ವಿಮೆ.',
    },
    description: {
      en: 'Statutory social security framework for salaried workers in EPF-covered establishments providing retirement corpus, pension, and insurance benefits managed online through UAN.',
      hi: 'ईपीएफ-कवर्ड संस्थानों में वेतनभोगी कर्मचारियों के लिए वैधानिक सामाजिक सुरक्षा और पेंशन योजना।',
      kn: 'EPF ವ್ಯಾಪ್ತಿಯ ಸಂಸ್ಥೆಗಳಲ್ಲಿನ ವೇತನದಾರ ನೌಕರರಿಗೆ ಶಾಸನಬದ್ಧ ಸಾಮಾಜಿಕ ಭದ್ರತೆ ಮತ್ತು ಪಿಂಚಣಿ ಸೌಲಭ್ಯ.',
    },
    benefits: [
      { en: 'Employer + Employee provident fund accumulation, pension entitlement, and EDLI insurance up to ₹7 lakh.', hi: 'नियोक्ता + कर्मचारी पीएफ बचत, पेंशन और ₹7 लाख तक ईडीएलआई बीमा।', kn: 'ಉದ್ಯೋಗದಾತ + ನೌಕರರ PF ಉಳಿತಾಯ, ಪಿಂಚಣಿ ಮತ್ತು ₹7 ಲಕ್ಷದವರೆಗೆ EDLI ವಿಮೆ.' },
    ],
    eligibilityCriteria: [
      { en: 'Salaried employees working in EPFO-registered establishments with active Universal Account Number (UAN).', hi: 'ईपीएफओ-पंजीकृत संस्थानों में सक्रिय यूएएन वाले वेतनभोगी कर्मचारी।', kn: 'EPFO ನೋಂದಾಯಿತ ಸಂಸ್ಥೆಗಳಲ್ಲಿ ಸಕ್ರಿಯ UAN ಹೊಂದಿರುವ ವೇತನದಾರ ನೌಕರರು.' },
    ],
    requiredDocuments: [
      { en: 'Active UAN, KYC-verified bank account, and employer establishment details', hi: 'सक्रिय यूएएन, केवाईसी-सत्यापित बैंक खाता और नियोक्ता विवरण', kn: 'ಸಕ್ರಿಯ UAN, KYC ಪರಿಶೀಲಿತ ಬ್ಯಾಂಕ್ ಖಾತೆ ಮತ್ತು ಉದ್ಯೋಗದಾತರ ವಿವರ' },
    ],
    applicationSteps: [
      { en: 'Log in to the EPFO Unified Member Portal (unifiedportal-mem.epfindia.gov.in) to activate UAN, update e-nomination, and track passbook.', hi: 'ईपीएफओ यूनिफाइड पोर्टल पर यूएएन सक्रिय करें और ई-नामांकन अपडेट करें।', kn: 'EPFO ಯುನಿಫೈಡ್ ಪೋರ್ಟಲ್‌ನಲ್ಲಿ UAN ಸಕ್ರಿಯಗೊಳಿಸಿ ಮತ್ತು ಇ-ನಾಮನಿರ್ದೇಶನ ನವೀಕರಿಸಿ.' },
    ],
    officialApplicationUrl: 'https://unifiedportal-mem.epfindia.gov.in/memberinterface/',
    officialSourceUrl: 'https://www.epfindia.gov.in/',
    lastVerifiedDate: '2026-11-01',
    rules: {
      allowedStates: ['ALL'],
      allowedOccupations: ['salaried'],
      disqualificationReasonTemplate: {
        en: 'EPFO / EPS-95 applies to salaried employees enrolled through EPF-covered establishments.',
        hi: 'ईपीएफओ / ईपीएस-95 केवल ईपीएफ-कवर्ड संस्थानों के वेतनभोगी कर्मचारियों के लिए है।',
        kn: 'EPFO / EPS-95 ಯೋಜನೆಯು EPF ವ್ಯಾಪ್ತಿಯ ಸಂಸ್ಥೆಗಳಲ್ಲಿನ ವೇತನದಾರ ನೌಕರರಿಗೆ ಮಾತ್ರ ಅನ್ವಯಿಸುತ್ತದೆ.',
      },
    },
  },
  {
    id: 'nsap-old-age-pension',
    name: {
      en: 'Indira Gandhi National Old Age Pension Scheme (IGNOAPS)',
      hi: 'इंदिरा गांधी राष्ट्रीय वृद्धावस्था पेंशन योजना (IGNOAPS)',
      kn: 'ಇಂದಿರಾ ಗಾಂಧಿ ರಾಷ್ಟ್ರೀಯ ವೃದ್ಧಾಪ್ಯ ಪಿಂಚಣಿ ಯೋಜನೆ (IGNOAPS)',
    },
    category: 'Social Security',
    level: 'joint',
    state: 'All India',
    stateCode: 'ALL',
    ministryOrDepartment: 'Ministry of Rural Development (NSAP)',
    gazetteOrPortalRef: 'nsap.nic.in • Senior Citizen Pension',
    beneficiaryGroups: ['Senior Citizens (60+ BPL)'],
    shortBenefit: {
      en: 'Monthly social assistance pension (Central contribution + State top-up, e.g., Sandhya Suraksha in Karnataka) for BPL seniors.',
      hi: 'बीपीएल वरिष्ठ नागरिकों (60+) के लिए मासिक सामाजिक सुरक्षा पेंशन (केंद्र + राज्य अंशदान)।',
      kn: 'BPL ಹಿರಿಯ ನಾಗರಿಕರಿಗೆ (60+) ಮಾಸಿಕ ಸಾಮಾಜಿಕ ಭದ್ರತಾ ಪಿಂಚಣಿ (ಕೇಂದ್ರ + ರಾಜ್ಯ ಸಹಾಯಧನ).',
    },
    description: {
      en: 'Part of the National Social Assistance Programme providing monthly pension support to senior citizens aged 60 and above from Below Poverty Line (BPL) households.',
      hi: 'राष्ट्रीय सामाजिक सहायता कार्यक्रम के अंतर्गत 60 वर्ष या अधिक आयु के बीपीएल वरिष्ठ नागरिकों को मासिक पेंशन दी जाती है।',
      kn: 'ರಾಷ್ಟ್ರೀಯ ಸಾಮಾಜಿಕ ನೆರವು ಕಾರ್ಯಕ್ರಮದಡಿ 60 ವರ್ಷ ಮೇಲ್ಪಟ್ಟ BPL ಹಿರಿಯ ನಾಗರಿಕರಿಗೆ ಮಾಸಿಕ ಪಿಂಚಣಿ ನೀಡಲಾಗುತ್ತದೆ.',
    },
    benefits: [
      { en: 'Monthly pension directly into bank/post office account (Central base ₹200–₹500 plus state top-up depending on state).', hi: 'बैंक/डाकघर खाते में मासिक पेंशन (केंद्र + राज्य शीर्ष-अप के साथ)।', kn: 'ಬ್ಯಾಂಕ್/ಅಂಚೆ ಖಾತೆಗೆ ನೇರ ಮಾಸಿಕ ಪಿಂಚಣಿ (ಕೇಂದ್ರ + ರಾಜ್ಯ ಹೆಚ್ಚುವರಿ ನೆರವು).' },
    ],
    eligibilityCriteria: [
      { en: 'Indian citizen aged 60 years or above belonging to a Below Poverty Line (BPL) household.', hi: '60 वर्ष या अधिक आयु का बीपीएल परिवार का नागरिक।', kn: '60 ವರ್ಷ ಅಥವಾ ಅದಕ್ಕಿಂತ ಹೆಚ್ಚಿನ ವಯಸ್ಸಿನ BPL ಕುಟುಂಬದ ನಾಗರಿಕರು.' },
    ],
    requiredDocuments: [
      { en: 'Age proof, BPL Ration Card / Income Certificate, and Bank/Post Office Passbook', hi: 'आयु प्रमाण, बीपीएल राशन कार्ड / आय प्रमाण पत्र और बैंक पासबुक', kn: 'ವಯಸ್ಸಿನ ದಾಖಲೆ, BPL ಪಡಿತರ ಚೀಟಿ / ಆದಾಯ ಪ್ರಮಾಣಪತ್ರ ಮತ್ತು ಬ್ಯಾಂಕ್ ಪಾಸ್‌ಬುಕ್' },
    ],
    applicationSteps: [
      { en: 'Apply through Gram Panchayat / Urban Local Body / Nadakacheri or check status on nsap.nic.in.', hi: 'ग्राम पंचायत / नगर निकाय या nsap.nic.in पर आवेदन करें और स्थिति जांचें।', kn: 'ಗ್ರಾಮ ಪಂಚಾಯಿತಿ / ನಾಡಕಚೇರಿ ಮೂಲಕ ಅರ್ಜಿ ಸಲ್ಲಿಸಿ ಅಥವಾ nsap.nic.in ನಲ್ಲಿ ಸ್ಥಿತಿ ಪರಿಶೀಲಿಸಿ.' },
    ],
    officialApplicationUrl: 'https://nsap.nic.in/',
    officialSourceUrl: 'https://nsap.nic.in/',
    lastVerifiedDate: '2026-11-01',
    rules: {
      allowedStates: ['ALL'],
      allowedAgeBrackets: ['56+'],
      maxIncomeBrackets: ['under_1_5L'],
      disqualificationReasonTemplate: {
        en: 'IGNOAPS is for senior citizens aged 60+ from BPL households.',
        hi: 'आईजीएनओएपीएस केवल 60+ आयु के बीपीएल वरिष्ठ नागरिकों के लिए है।',
        kn: 'IGNOAPS ಯೋಜನೆಯು 60+ ವಯಸ್ಸಿನ BPL ಹಿರಿಯ ನಾಗರಿಕರಿಗೆ ಮಾತ್ರ ಅನ್ವಯಿಸುತ್ತದೆ.',
      },
    },
  },
  {
    id: 'maharashtra-ladki-bahin',
    name: {
      en: 'Mukhyamantri Majhi Ladki Bahin Yojana (Maharashtra)',
      hi: 'मुख्यमंत्री माझी लाडकी बहीण योजना (महाराष्ट्र)',
      kn: 'ಮುಖ್ಯಮಂತ್ರಿ ಮಾಝಿ ಲಾಡ್ಕಿ ಬಹಿಣ್ ಯೋಜನೆ (ಮಹಾರಾಷ್ಟ್ರ)',
      mr: 'मुख्यमंत्री माझी लाडकी बहीण योजना (महाराष्ट्र)',
    },
    category: 'Women & Family',
    level: 'state',
    state: 'Maharashtra',
    stateCode: 'MH',
    ministryOrDepartment: 'Department of Women & Child Development, Govt. of Maharashtra',
    gazetteOrPortalRef: 'ladakibahin.maharashtra.gov.in • State DBT',
    beneficiaryGroups: ['Women Citizens (Maharashtra, 21–65 yrs)', 'Low-Income Families'],
    shortBenefit: {
      en: '₹1,500 per month financial assistance via DBT to eligible women domiciled in Maharashtra.',
      hi: 'महाराष्ट्र की पात्र निवासी महिलाओं को डीबीटी द्वारा ₹1,500 प्रति माह की आर्थिक सहायता।',
      kn: 'ಮಹಾರಾಷ್ಟ್ರದ ಅರ್ಹ ಮಹಿಳೆಯರಿಗೆ ಡಿಬಿಟಿ ಮೂಲಕ ತಿಂಗಳಿಗೆ ₹1,500 ಆರ್ಥಿಕ ಸಹಾಯ.',
      mr: 'महाराष्ट्रातील पात्र महिलांना डीबीटीद्वारे दरमहा ₹1,500 आर्थिक सहाय्य.',
    },
    description: {
      en: 'State welfare initiative by the Government of Maharashtra offering monthly direct bank transfers to support economic independence, nutrition, and family well-being of eligible women aged 21 to 65.',
      hi: 'महाराष्ट्र सरकार की योजना जो 21 से 65 वर्ष की पात्र महिलाओं को आर्थिक आत्मनिर्भरता और परिवार के पोषण हेतु मासिक प्रत्यक्ष बैंक सहायता प्रदान करती है।',
      kn: '21 ರಿಂದ 65 ವರ್ಷ ವಯಸ್ಸಿನ ಮಹಾರಾಷ್ಟ್ರದ ಅರ್ಹ ಮಹಿಳೆಯರ ಆರ್ಥಿಕ ಸ್ವಾವಲಂಬನೆ ಮತ್ತು ಕುಟುಂಬ ಪೋಷಣೆಗಾಗಿ ಮಾಸಿಕ ನೇರ ಬ್ಯಾಂಕ್ ನೆರವು ನೀಡುವ ರಾಜ್ಯ ಯೋಜನೆ.',
      mr: '21 ते 65 वयोगटातील महाराष्ट्रातील पात्र महिलांच्या आर्थिक स्वावलंबनासाठी व कुटुंबाच्या पोषणासाठी दरमहा थेट बँक खात्यात आर्थिक मदत देणारी राज्य योजना.',
    },
    benefits: [
      {
        en: '₹1,500 per month transferred directly to the beneficiary’s Aadhaar-linked bank account.',
        hi: 'लाभार्थी के आधार से जुड़े बैंक खाते में प्रति माह ₹1,500 सीधे ट्रांसफर।',
        kn: 'ಫಲಾನುಭವಿಯ ಆಧಾರ್ ಜೋಡಿತ ಬ್ಯಾಂಕ್ ಖಾತೆಗೆ ತಿಂಗಳಿಗೆ ₹1,500 ನೇರ ವರ್ಗಾವಣೆ.',
      },
    ],
    eligibilityCriteria: [
      {
        en: 'Woman domiciled in Maharashtra aged between 21 and 65 years.',
        hi: 'महाराष्ट्र की निवासी 21 से 65 वर्ष आयु की महिला।',
        kn: '21 ರಿಂದ 65 ವರ್ಷ ವಯಸ್ಸಿನ ಮಹಾರಾಷ್ಟ್ರ ನಿವಾಸಿ ಮಹಿಳೆ.',
      },
      {
        en: 'Combined annual family income must not exceed ₹2.5 lakh and no family member should be an income tax payer.',
        hi: 'परिवार की कुल वार्षिक आय ₹2.5 लाख से अधिक न हो और कोई सदस्य आयकर दाता न हो।',
        kn: 'ಕುಟುಂಬದ ವಾರ್ಷಿಕ ಆದಾಯ ₹2.5 ಲಕ್ಷ ಮೀರಬಾರದು ಹಾಗೂ ಯಾರೂ ಆದಾಯ ತೆರಿಗೆ ಪಾವತಿದಾರರಾಗಿರಬಾರದು.',
      },
    ],
    requiredDocuments: [
      {
        en: 'Maharashtra Domicile Certificate (or 15-year-old Ration Card / Voter ID / Birth Certificate)',
        hi: 'महाराष्ट्र निवास प्रमाण पत्र (या 15 वर्ष पुराना राशन कार्ड / मतदाता पहचान पत्र)',
        kn: 'ಮಹಾರಾಷ್ಟ್ರ ನಿವಾಸ ಪ್ರಮಾಣಪತ್ರ (ಅಥವಾ 15 ವರ್ಷ ಹಳೆಯ ಪಡಿತರ ಚೀಟಿ / ಮತದಾರರ ಗುರುತಿನ ಚೀಟಿ)',
      },
      {
        en: 'Income Certificate (up to ₹2.5L) or Yellow/Orange Ration Card & Aadhaar-seeded bank account',
        hi: 'आय प्रमाण पत्र (₹2.5 लाख तक) या पीला/नारंगी राशन कार्ड और आधार से जुड़ा बैंक खाता',
        kn: 'ಆದಾಯ ಪ್ರಮಾಣಪತ್ರ (₹2.5 ಲಕ್ಷದವರೆಗೆ) ಅಥವಾ ಹಳದಿ/ಕಿತ್ತಳೆ ಪಡಿತರ ಚೀಟಿ ಮತ್ತು ಆಧಾರ್ ಜೋಡಿತ ಬ್ಯಾಂಕ್ ಖಾತೆ',
      },
    ],
    applicationSteps: [
      {
        en: 'Apply online at ladakibahin.maharashtra.gov.in or through an Anganwadi Sevika / Setu Suvidha Kendra.',
        hi: 'ladakibahin.maharashtra.gov.in पर ऑनलाइन या आंगनवाड़ी सेविका / सेतु सुविधा केंद्र से आवेदन करें।',
        kn: 'ladakibahin.maharashtra.gov.in ನಲ್ಲಿ ಆನ್‌ಲೈನ್ ಮೂಲಕ ಅಥವಾ ಅಂಗನವಾಡಿ / ಸೇತು ಸುವಿಧಾ ಕೇಂದ್ರದಲ್ಲಿ ಅರ್ಜಿ ಸಲ್ಲಿಸಿ.',
      },
      {
        en: 'Complete e-KYC and verify Aadhaar seeding with your active savings bank account.',
        hi: 'ई-केवाईसी पूरा करें और अपने सक्रिय बचत खाते में आधार सीडिंग सत्यापित करें।',
        kn: 'ಇ-ಕೆವೈಸಿ ಪೂರ್ಣಗೊಳಿಸಿ ಮತ್ತು ನಿಮ್ಮ ಬ್ಯಾಂಕ್ ಖಾತೆಗೆ ಆಧಾರ್ ಜೋಡಣೆಯನ್ನು ದೃಢೀಕರಿಸಿ.',
      },
    ],
    officialApplicationUrl: 'https://ladakibahin.maharashtra.gov.in/',
    officialSourceUrl: 'https://ladakibahin.maharashtra.gov.in/',
    lastVerifiedDate: '2026-11-01',
    popular: true,
    rules: {
      allowedStates: ['MH'],
      allowedAgeBrackets: ['18-25', '26-35', '36-55', '56+'],
      allowedOccupations: ['homemaker', 'farmer', 'vendor_self_employed'],
      maxIncomeBrackets: ['under_1_5L', '1_5L_to_3L'],
      preferredSocialCategories: ['FemaleHeaded'],
      disqualificationReasonTemplate: {
        en: 'Majhi Ladki Bahin Yojana is exclusively for eligible non-taxpaying women aged 21–65 residing in Maharashtra with family income under ₹2.5 lakh.',
        hi: 'माझी लाडकी बहीण योजना केवल महाराष्ट्र की ₹2.5 लाख से कम आय वाली पात्र महिलाओं के लिए है।',
        kn: 'ಮಾಝಿ ಲಾಡ್ಕಿ ಬಹಿಣ್ ಯೋಜನೆಯು ಮಹಾರಾಷ್ಟ್ರದ ₹2.5 ಲಕ್ಷಕ್ಕಿಂತ ಕಡಿಮೆ ಆದಾಯವಿರುವ ಅರ್ಹ ಮಹಿಳೆಯರಿಗೆ ಮಾತ್ರ ಅನ್ವಯಿಸುತ್ತದೆ.',
      },
    },
  },
  {
    id: 'maharashtra-mjpjay',
    name: {
      en: 'Mahatma Jyotirao Phule Jan Arogya Yojana (MJPJAY – Maharashtra)',
      hi: 'महात्मा ज्योतिराव फुले जन आरोग्य योजना (महाराष्ट्र)',
      kn: 'ಮಹಾತ್ಮ ಜ್ಯೋತಿರಾವ್ ಫುಲೆ ಜನ ಆರೋಗ್ಯ ಯೋಜನೆ (ಮಹಾರಾಷ್ಟ್ರ)',
      mr: 'महात्मा ज्योतिराव फुले जन आरोग्य योजना (महाराष्ट्र)',
    },
    category: 'Healthcare',
    level: 'state',
    state: 'Maharashtra',
    stateCode: 'MH',
    ministryOrDepartment: 'Public Health Department, Govt. of Maharashtra (State Health Assurance Society)',
    gazetteOrPortalRef: 'jeevandayee.gov.in • Universal Health Cover',
    beneficiaryGroups: ['Domiciled Families in Maharashtra', 'All Ration Card Holders'],
    shortBenefit: {
      en: 'Cashless secondary and tertiary hospitalization cover up to ₹5 lakh per family per year across empanelled hospitals in Maharashtra.',
      hi: 'महाराष्ट्र के सूचीबद्ध अस्पतालों में प्रति परिवार प्रति वर्ष ₹5 लाख तक कैशलेस उपचार कवरेज।',
      kn: 'ಮಹಾರಾಷ್ಟ್ರದ ನೋಂದಾಯಿತ ಆಸ್ಪತ್ರೆಗಳಲ್ಲಿ ಪ್ರತಿ ಕುಟುಂಬಕ್ಕೆ ವರ್ಷಕ್ಕೆ ₹5 ಲಕ್ಷದವರೆಗೆ ನಗದು ರಹಿತ ಚಿಕಿತ್ಸೆ.',
      mr: 'महाराष्ट्रातील अंगीकृत रुग्णालयांमध्ये प्रति कुटुंब दरवर्षी ₹5 लाखांपर्यंत कॅशलेस उपचार कवच.',
    },
    description: {
      en: 'Integrated with Ayushman Bharat PM-JAY in Maharashtra, MJPJAY provides cashless surgical and medical procedures across network hospitals for eligible families domiciled in Maharashtra.',
      hi: 'महाराष्ट्र में आयुष्मान भारत पीएम-जेएवाई के साथ एकीकृत यह योजना पात्र परिवारों को नेटवर्क अस्पतालों में कैशलेस सर्जरी और चिकित्सा उपचार प्रदान करती है।',
      kn: 'ಮಹಾರಾಷ್ಟ್ರದಲ್ಲಿ ಆಯುಷ್ಮಾನ್ ಭಾರತ್ PM-JAY ಜೊತೆ ಸಂಯೋಜಿತವಾಗಿರುವ ಈ ಯೋಜನೆಯು ನೋಂದಾಯಿತ ಆಸ್ಪತ್ರೆಗಳಲ್ಲಿ ನಗದು ರಹಿತ ಶಸ್ತ್ರಚಿಕಿತ್ಸೆ ಮತ್ತು ಚಿಕಿತ್ಸೆ ನೀಡುತ್ತದೆ.',
      mr: 'आयुष्मान भारत PM-JAY सोबत एकत्रित केलेली ही योजना महाराष्ट्रातील पात्र कुटुंबांना नेटवर्क रुग्णालयांमध्ये कॅशलेस शस्त्रक्रिया व वैद्यकीय उपचार पुरवते.',
    },
    benefits: [
      {
        en: 'Up to ₹5,00,000 per family per year cashless hospitalization cover across notified specialties.',
        hi: 'अधिसूचित रोगों के लिए प्रति परिवार प्रति वर्ष ₹5,00,000 तक कैशलेस उपचार।',
        kn: 'ಅಧಿಸೂಚಿತ ಚಿಕಿತ್ಸೆಗಳಿಗೆ ಪ್ರತಿ ಕುಟುಂಬಕ್ಕೆ ವಾರ್ಷಿಕ ₹5,00,000 ವರೆಗೆ ನಗದು ರಹಿತ ಕವರೇಜ್.',
      },
      {
        en: 'Covers diagnostics, medicines, hospitalization, and follow-up consultations as per scheme package.',
        hi: 'योजना पैकेज के अनुसार जांच, दवाइयां, भर्ती और फॉलो-अप परामर्श शामिल।',
        kn: 'ಯೋಜನೆಯ ಪ್ಯಾಕೇಜ್ ಪ್ರಕಾರ ತಪಾಸಣೆ, ಔಷಧಿ, ದಾಖಲಾತಿ ಮತ್ತು ಫಾಲೋ-ಅಪ್ ಸೇವೆಗಳು ಒಳಗೊಂಡಿವೆ.',
      },
    ],
    eligibilityCriteria: [
      {
        en: 'Families domiciled in Maharashtra holding valid Maharashtra Ration Cards / Domicile Proof as notified under the expanded MJPJAY-PMJAY guidelines.',
        hi: 'विस्तारित MJPJAY-PMJAY दिशानिर्देशों के तहत वैध राशन कार्ड/निवास प्रमाण वाले महाराष्ट्र के परिवार।',
        kn: 'ವಿಸ್ತೃತ MJPJAY-PMJAY ಮಾರ್ಗಸೂಚಿಗಳಡಿ ಮಾನ್ಯ ಪಡಿತರ ಚೀಟಿ/ನಿವಾಸ ಪ್ರಮಾಣ ಹೊಂದಿರುವ ಮಹಾರಾಷ್ಟ್ರದ ಕುಟುಂಬಗಳು.',
      },
    ],
    requiredDocuments: [
      {
        en: 'Maharashtra Ration Card (Yellow, Orange, Antyodaya, Annapurna, or White as notified) & Domicile Proof',
        hi: 'महाराष्ट्र राशन कार्ड और निवास प्रमाण पत्र',
        kn: 'ಮಹಾರಾಷ್ಟ್ರ ಪಡಿತರ ಚೀಟಿ ಮತ್ತು ನಿವಾಸ ಪ್ರಮಾಣಪತ್ರ',
      },
      {
        en: 'Photo Identity Proof (for Ayushman / MJPJAY e-Card issuance at Arogyamitra desk)',
        hi: 'फोटो पहचान पत्र (आरोग्यमित्र डेस्क पर ई-कार्ड के लिए)',
        kn: 'ಫೋಟೋ ಗುರುತಿನ ಚೀಟಿ (ಆರೋಗ್ಯಮಿತ್ರ ಕೇಂದ್ರದಲ್ಲಿ ಇ-ಕಾರ್ಡ್ ಪಡೆಯಲು)',
      },
    ],
    applicationSteps: [
      {
        en: 'Search empanelled hospitals and covered procedures on jeevandayee.gov.in.',
        hi: 'jeevandayee.gov.in पर सूचीबद्ध अस्पताल और शामिल उपचार देखें।',
        kn: 'jeevandayee.gov.in ನಲ್ಲಿ ನೋಂದಾಯಿತ ಆಸ್ಪತ್ರೆಗಳು ಮತ್ತು ಚಿಕಿತ್ಸೆಗಳನ್ನು ಪರಿಶೀಲಿಸಿ.',
      },
      {
        en: 'Meet the Arogyamitra coordinator at any empanelled hospital with your ration card and ID for cashless pre-authorization.',
        hi: 'कैशलेस प्री-ऑथराइजेशन के लिए सूचीबद्ध अस्पताल के आरोग्यमित्र डेस्क पर राशन कार्ड और पहचान पत्र दिखाएं।',
        kn: 'ನಗದು ರಹಿತ ಚಿಕಿತ್ಸೆಗಾಗಿ ನೋಂದಾಯಿತ ಆಸ್ಪತ್ರೆಯ ಆರೋಗ್ಯಮಿತ್ರ ಕೌಂಟರ್‌ನಲ್ಲಿ ದಾಖಲೆಗಳನ್ನು ತೋರಿಸಿ.',
      },
    ],
    officialApplicationUrl: 'https://www.jeevandayee.gov.in/',
    officialSourceUrl: 'https://www.jeevandayee.gov.in/',
    lastVerifiedDate: '2026-11-01',
    rules: {
      allowedStates: ['MH'],
      disqualificationReasonTemplate: {
        en: 'MJPJAY is a state health assurance scheme for families domiciled in Maharashtra.',
        hi: 'एमजेपीजेएवाई केवल महाराष्ट्र के निवासी परिवारों के लिए राज्य स्वास्थ्य बीमा योजना है।',
        kn: 'MJPJAY ಮಹಾರಾಷ್ಟ್ರದ ನಿವಾಸಿ ಕುಟುಂಬಗಳಿಗೆ ಮಾತ್ರ ಅನ್ವಯಿಸುವ ರಾಜ್ಯ ಆರೋಗ್ಯ ಯೋಜನೆಯಾಗಿದೆ.',
      },
    },
  },
  {
    id: 'tamilnadu-kalaignar-magalir',
    name: {
      en: 'Kalaignar Magalir Urimai Thogai Thittam (Tamil Nadu)',
      hi: 'कलैग्नार मगलिर उरिमई थोगई थिट्टम (तमिलनाडु)',
      kn: 'ಕಲೈಞರ್ ಮಗಳಿರ್ ಉರಿಮೈ ತೊಗೈ ಯೋಜನೆ (ತಮಿಳುನಾಡು)',
      ta: 'கலைஞர் மகளிர் உரிமைத் தொகை திட்டம் (தமிழ்நாடு)',
    },
    category: 'Women & Family',
    level: 'state',
    state: 'Tamil Nadu',
    stateCode: 'TN',
    ministryOrDepartment: 'Department of Special Programme Implementation, Govt. of Tamil Nadu',
    gazetteOrPortalRef: 'kmut.tn.gov.in • Women Rights Grant',
    beneficiaryGroups: ['Women Heads of Families (Tamil Nadu, 21+ yrs)', 'Low-Income Households'],
    shortBenefit: {
      en: '₹1,000 per month basic income grant transferred directly to eligible women heads of households in Tamil Nadu.',
      hi: 'तमिलनाडु की पात्र महिला परिवार मुखियाओं को सीधे बैंक खाते में ₹1,000 प्रति माह अधिकार अनुदान।',
      kn: 'ತಮಿಳುನಾಡಿನ ಅರ್ಹ ಕುಟುಂಬದ ಯಜಮಾನಿಯರಿಗೆ ತಿಂಗಳಿಗೆ ₹1,000 ನೇರ ಬ್ಯಾಂಕ್ ಖಾತೆಗೆ.',
      ta: 'தமிழ்நாட்டின் தகுதியான குடும்பத் தலைவிகளுக்கு மாதம் ₹1,000 நேரடி வங்கிக் கணக்கில் உதவித்தொகை.',
    },
    description: {
      en: 'Flagship rights-based monthly income support scheme of the Government of Tamil Nadu recognizing the unpaid domestic work and economic dignity of eligible women heads of families.',
      hi: 'तमिलनाडु सरकार की प्रमुख मासिक आय सहायता योजना जो पात्र महिला परिवार मुखियाओं के श्रम और आर्थिक सम्मान को मान्यता देती है।',
      kn: 'ತಮಿಳುನಾಡು ಸರ್ಕಾರದ ಪ್ರಮುಖ ಮಾಸಿಕ ಆದಾಯ ನೆರವು ಯೋಜನೆಯಾಗಿದ್ದು, ಅರ್ಹ ಮಹಿಳಾ ಕುಟುಂಬ ಮುಖ್ಯಸ್ಥರಿಗೆ ಆರ್ಥಿಕ ಬಲ ನೀಡುತ್ತದೆ.',
      ta: 'குடும்பத் தலைவிகளின் உழைப்பு மற்றும் பொருளாதார சுயமரியாதையைப் போற்றும் தமிழ்நாடு அரசின் மாதாந்திர உரிமைத் தொகை திட்டம்.',
    },
    benefits: [
      {
        en: '₹1,000/month (₹12,000/year) credited directly to the beneficiary’s bank account.',
        hi: 'लाभार्थी के बैंक खाते में सीधे ₹1,000/माह (₹12,000/वर्ष)।',
        kn: 'ಫಲಾನುಭವಿಯ ಬ್ಯಾಂಕ್ ಖಾತೆಗೆ ನೇರವಾಗಿ ₹1,000/ತಿಂಗಳು (₹12,000/ವರ್ಷ).',
      },
    ],
    eligibilityCriteria: [
      {
        en: 'Woman head of family aged 21 years or above residing in Tamil Nadu with a valid Family Ration Card.',
        hi: 'वैध परिवार राशन कार्ड के साथ तमिलनाडु में रहने वाली 21 वर्ष या उससे अधिक आयु की महिला मुखिया।',
        kn: 'ಮಾನ್ಯ ಕುಟುಂಬ ಪಡಿತರ ಚೀಟಿಯೊಂದಿಗೆ ತಮಿಳುನಾಡಿನಲ್ಲಿ ವಾಸಿಸುವ 21+ ವರ್ಷದ ಮಹಿಳಾ ಮುಖ್ಯಸ್ಥೆ.',
      },
      {
        en: 'Annual family income below ₹2.5 lakh, domestic electricity consumption under 3,600 units/year, and landholding within prescribed limits.',
        hi: 'वार्षिक पारिवारिक आय ₹2.5 लाख से कम, घरेलू बिजली खपत 3,600 यूनिट/वर्ष से कम और निर्धारित भूमि सीमा के भीतर।',
        kn: 'ವಾರ್ಷಿಕ ಕುಟುಂಬದ ಆದಾಯ ₹2.5 ಲಕ್ಷಕ್ಕಿಂತ ಕಡಿಮೆ ಮತ್ತು ವಿದ್ಯುತ್ ಬಳಕೆ ವರ್ಷಕ್ಕೆ 3,600 ಯೂನಿಟ್ ಒಳಗಿರಬೇಕು.',
      },
    ],
    requiredDocuments: [
      {
        en: 'Tamil Nadu Smart Family Ration Card & Active Bank Account Passbook',
        hi: 'तमिलनाडु स्मार्ट परिवार राशन कार्ड और सक्रिय बैंक खाता पासबुक',
        kn: 'ತಮಿಳುನಾಡು ಸ್ಮಾರ್ಟ್ ಕುಟುಂಬ ಪಡಿತರ ಚೀಟಿ ಮತ್ತು ಬ್ಯಾಂಕ್ ಪಾಸ್‌ಬುಕ್',
      },
      {
        en: 'Domestic Electricity Service Connection Number & Identity Proof',
        hi: 'घरेलू बिजली कनेक्शन संख्या और पहचान पत्र',
        kn: 'ಗೃಹ ವಿದ್ಯುತ್ ಸಂಪರ್ಕ ಸಂಖ್ಯೆ ಮತ್ತು ಗುರುತಿನ ಚೀಟಿ',
      },
    ],
    applicationSteps: [
      {
        en: 'Check application status, eligibility guidelines, and grievance appeals on kmut.tn.gov.in.',
        hi: 'kmut.tn.gov.in पर आवेदन की स्थिति, पात्रता नियम और अपील प्रक्रिया देखें।',
        kn: 'kmut.tn.gov.in ನಲ್ಲಿ ಅರ್ಜಿ ಸ್ಥಿತಿ, ಅರ್ಹತಾ ನಿಯಮಗಳು ಮತ್ತು ಮೇಲ್ಮನವಿ ವಿವರ ಪರಿಶೀಲಿಸಿ.',
      },
      {
        en: 'Submit new applications or appeals through notified e-Sevai / Fair Price Shop registration camps.',
        hi: 'अधिसूचित ई-सेवई / राशन दुकान पंजीकरण शिविरों के माध्यम से आवेदन या अपील दर्ज करें।',
        kn: 'ಅಧಿಸೂಚಿತ ಇ-ಸೇವೈ / ನ್ಯಾಯಬೆಲೆ ಅಂಗಡಿ ನೋಂದಣಿ ಶಿಬಿರಗಳಲ್ಲಿ ಅರ್ಜಿ ಅಥವಾ ಮೇಲ್ಮನವಿ ಸಲ್ಲಿಸಿ.',
      },
    ],
    officialApplicationUrl: 'https://kmut.tn.gov.in/',
    officialSourceUrl: 'https://kmut.tn.gov.in/',
    lastVerifiedDate: '2026-11-01',
    popular: true,
    rules: {
      allowedStates: ['TN'],
      allowedOccupations: ['homemaker', 'farmer', 'vendor_self_employed'],
      maxIncomeBrackets: ['under_1_5L', '1_5L_to_3L'],
      preferredSocialCategories: ['FemaleHeaded'],
      disqualificationReasonTemplate: {
        en: 'Kalaignar Magalir Urimai Thogai is exclusively for eligible women heads of households in Tamil Nadu with annual family income below ₹2.5 lakh.',
        hi: 'कलैग्नार मगलिर उरिमई थोगई केवल तमिलनाडु की पात्र महिला परिवार मुखियाओं के लिए है।',
        kn: 'ಕಲೈಞರ್ ಮಗಳಿರ್ ಉರಿಮೈ ತೊಗೈ ಯೋಜನೆಯು ತಮಿಳುನಾಡಿನ ಅರ್ಹ ಮಹಿಳಾ ಕುಟುಂಬ ಮುಖ್ಯಸ್ಥರಿಗೆ ಮಾತ್ರ ಅನ್ವಯಿಸುತ್ತದೆ.',
      },
    },
  },
  {
    id: 'up-kanya-sumangala',
    name: {
      en: 'UP Mukhyamantri Kanya Sumangala Yojana (Uttar Pradesh)',
      hi: 'उत्तर प्रदेश मुख्यमंत्री कन्या सुमंगला योजना',
      kn: 'ಉತ್ತರ ಪ್ರದೇಶ ಮುಖ್ಯಮಂತ್ರಿ ಕನ್ಯಾ ಸುಮಂಗಳ ಯೋಜನೆ',
    },
    category: 'Education',
    level: 'state',
    state: 'Uttar Pradesh',
    stateCode: 'UP',
    ministryOrDepartment: 'Department of Women & Child Development, Govt. of Uttar Pradesh',
    gazetteOrPortalRef: 'mksy.up.gov.in • Girl Child Education Grant',
    beneficiaryGroups: ['Girl Child & Students (Uttar Pradesh)', 'Families with Income ≤ ₹3L'],
    shortBenefit: {
      en: 'Total ₹25,000 conditional cash assistance distributed across 6 educational & birth milestones for girl children in Uttar Pradesh.',
      hi: 'उत्तर प्रदेश की बालिकाओं को जन्म से स्नातक/डिप्लोमा तक 6 चरणों में कुल ₹25,000 की आर्थिक सहायता।',
      kn: 'ಉತ್ತರ ಪ್ರದೇಶದ ಹೆಣ್ಣು ಮಕ್ಕಳಿಗೆ ಜನನದಿಂದ ಪದವಿ/ಡಿಪ್ಲೊಮಾವರೆಗೆ 6 ಹಂತಗಳಲ್ಲಿ ಒಟ್ಟು ₹25,000 ಆರ್ಥಿಕ ನೆರವು.',
    },
    description: {
      en: 'Encourages education, health, and financial security for girl children in Uttar Pradesh through six milestone-based DBT tranches from birth and immunization through Class 1, 6, 9, and undergraduate/diploma admission.',
      hi: 'उत्तर प्रदेश में बालिकाओं की शिक्षा, स्वास्थ्य और सशक्तिकरण को बढ़ावा देने के लिए जन्म, टीकाकरण, कक्षा 1, 6, 9 और स्नातक/डिप्लोमा प्रवेश पर 6 चरणों में डीबीटी सहायता।',
      kn: 'ಉತ್ತರ ಪ್ರದೇಶದಲ್ಲಿ ಹೆಣ್ಣು ಮಕ್ಕಳ ಶಿಕ್ಷಣ ಮತ್ತು ಆರೋಗ್ಯವನ್ನು ಉತ್ತೇಜಿಸಲು ಜನನ, ಲಸಿಕೆ, 1, 6, 9ನೇ ತರಗತಿ ಹಾಗೂ ಪದವಿ/ಡಿಪ್ಲೊಮಾ ಪ್ರವೇಶದ 6 ಹಂತಗಳಲ್ಲಿ ನೇರ ಬ್ಯಾಂಕ್ ಸಹಾಯಧನ.',
    },
    benefits: [
      {
        en: 'Enhanced total grant of ₹25,000 across 6 stages (₹5,000 at birth, ₹2,000 immunization, ₹3,000 Class 1, ₹3,000 Class 6, ₹5,000 Class 9, ₹7,000 Degree/Diploma admission).',
        hi: '6 चरणों में कुल ₹25,000 की सहायता (जन्म पर ₹5,000, टीकाकरण ₹2,000, कक्षा 1 ₹3,000, कक्षा 6 ₹3,000, कक्षा 9 ₹5,000, स्नातक/डिप्लोमा ₹7,000)।',
        kn: '6 ಹಂತಗಳಲ್ಲಿ ಒಟ್ಟು ₹25,000 ನೆರವು (ಜನನ ₹5,000, ಲಸಿಕೆ ₹2,000, 1ನೇ ತರಗತಿ ₹3,000, 6ನೇ ₹3,000, 9ನೇ ₹5,000, ಪದವಿ/ಡಿಪ್ಲೊಮಾ ₹7,000).',
      },
    ],
    eligibilityCriteria: [
      {
        en: 'Permanent resident of Uttar Pradesh with maximum two children in the family (exception for twins on second delivery).',
        hi: 'उत्तर प्रदेश का स्थायी निवासी और परिवार में अधिकतम दो बच्चे।',
        kn: 'ಉತ್ತರ ಪ್ರದೇಶದ ಶಾಶ್ವತ ನಿವಾಸಿ ಹಾಗೂ ಕುಟುಂಬದಲ್ಲಿ ಗರಿಷ್ಠ ಎರಡು ಮಕ್ಕಳು.',
      },
      {
        en: 'Combined annual family income must not exceed ₹3,00,000.',
        hi: 'परिवार की कुल वार्षिक आय ₹3,00,000 से अधिक नहीं होनी चाहिए।',
        kn: 'ಕುಟುಂಬದ ವಾರ್ಷಿಕ ಆದಾಯ ₹3,00,000 ಮೀರಬಾರದು.',
      },
    ],
    requiredDocuments: [
      {
        en: 'UP Residence Proof, Family Income Certificate (≤ ₹3L), and Bank Account Passbook',
        hi: 'उत्तर प्रदेश निवास प्रमाण, आय प्रमाण पत्र (₹3 लाख तक) और बैंक पासबुक',
        kn: 'ಉತ್ತರ ಪ್ರದೇಶ ನಿವಾಸ ಪ್ರಮಾಣಪತ್ರ, ಆದಾಯ ಪ್ರಮಾಣಪತ್ರ (₹3 ಲಕ್ಷದವರೆಗೆ) ಮತ್ತು ಬ್ಯಾಂಕ್ ಪಾಸ್‌ಬುಕ್',
      },
      {
        en: 'Birth / Immunization / School or College Admission Certificate for the relevant milestone',
        hi: 'संबंधित चरण के लिए जन्म / टीकाकरण / विद्यालय या कॉलेज प्रवेश प्रमाण पत्र',
        kn: 'ಸಂಬಂಧಿತ ಹಂತದ ಜನನ / ಲಸಿಕೆ / ಶಾಲೆ ಅಥವಾ ಕಾಲೇಜು ಪ್ರವೇಶ ಪ್ರಮಾಣಪತ್ರ',
      },
    ],
    applicationSteps: [
      {
        en: 'Register on the official UP Kanya Sumangala portal (mksy.up.gov.in) under Citizen’s Service Portal.',
        hi: 'आधिकारिक पोर्टल mksy.up.gov.in पर नागरिक सेवा पोर्टल में पंजीकरण करें।',
        kn: 'ಅಧಿಕೃತ ಪೋರ್ಟಲ್ mksy.up.gov.in ನಲ್ಲಿ ನಾಗರಿಕ ಸೇವಾ ವಿಭಾಗದಲ್ಲಿ ನೋಂದಾಯಿಸಿ.',
      },
      {
        en: 'Select the applicable milestone stage, upload required certificates, and track district verification online.',
        hi: 'उपयुक्त चरण चुनें, आवश्यक प्रमाण पत्र अपलोड करें और ऑनलाइन सत्यापन ट्रैक करें।',
        kn: 'ಅನ್ವಯವಾಗುವ ಹಂತವನ್ನು ಆಯ್ಕೆಮಾಡಿ, ಪ್ರಮಾಣಪತ್ರಗಳನ್ನು ಅಪ್‌ಲೋಡ್ ಮಾಡಿ ಮತ್ತು ಆನ್‌ಲೈನ್‌ನಲ್ಲಿ ಸ್ಥಿತಿ ಪರಿಶೀಲಿಸಿ.',
      },
    ],
    officialApplicationUrl: 'https://mksy.up.gov.in/',
    officialSourceUrl: 'https://mksy.up.gov.in/',
    lastVerifiedDate: '2026-11-01',
    popular: true,
    rules: {
      allowedStates: ['UP'],
      allowedAgeBrackets: ['18-25', '26-35', '36-55'],
      allowedOccupations: ['student', 'homemaker', 'farmer', 'vendor_self_employed'],
      maxIncomeBrackets: ['under_1_5L', '1_5L_to_3L'],
      disqualificationReasonTemplate: {
        en: 'UP Kanya Sumangala Yojana is exclusively for permanent residents of Uttar Pradesh with annual family income up to ₹3 lakh.',
        hi: 'कन्या सुमंगला योजना केवल उत्तर प्रदेश के ₹3 लाख तक आय वाले स्थायी निवासियों के लिए है।',
        kn: 'ಕನ್ಯಾ ಸುಮಂಗಳ ಯೋಜನೆಯು ₹3 ಲಕ್ಷದವರೆಗೆ ಆದಾಯವಿರುವ ಉತ್ತರ ಪ್ರದೇಶದ ನಿವಾಸಿಗಳಿಗೆ ಮಾತ್ರ ಅನ್ವಯಿಸುತ್ತದೆ.',
      },
    },
  },
  {
    id: 'wb-lakshmir-bhandar',
    name: {
      en: 'Lakshmir Bhandar Scheme (West Bengal)',
      hi: 'लक्ष्मीर भंडार योजना (पश्चिम बंगाल)',
      kn: 'ಲಕ್ಷ್ಮೀರ್ ಭಂಡಾರ್ ಯೋಜನೆ (ಪಶ್ಚಿಮ ಬಂಗಾಳ)',
      bn: 'লক্ষ্মীর ভাণ্ডার প্রকল্প (পশ্চিমবঙ্গ)',
    },
    category: 'Women & Family',
    level: 'state',
    state: 'West Bengal',
    stateCode: 'WB',
    ministryOrDepartment: 'Department of Women & Child Development and Social Welfare, Govt. of West Bengal',
    gazetteOrPortalRef: 'socialsecurity.wb.gov.in • Direct Benefit Transfer',
    beneficiaryGroups: ['Women Residents (West Bengal, 25–60 yrs)', 'Swasthya Sathi Enrolled Households'],
    shortBenefit: {
      en: '₹1,000/month for General category and ₹1,200/month for SC/ST women residents of West Bengal aged 25–60.',
      hi: 'पश्चिम बंगाल की 25–60 वर्ष की सामान्य वर्ग महिलाओं को ₹1,000/माह और SC/ST महिलाओं को ₹1,200/माह सहायता।',
      kn: 'ಪಶ್ಚಿಮ ಬಂಗಾಳದ 25–60 ವರ್ಷದ ಮಹಿಳೆಯರಿಗೆ ಸಾಮಾನ್ಯ ವರ್ಗಕ್ಕೆ ₹1,000/ತಿಂಗಳು ಮತ್ತು SC/ST ವರ್ಗಕ್ಕೆ ₹1,200/ತಿಂಗಳು.',
      bn: 'পশ্চিমবঙ্গের ২৫–৬০ বছর বয়সী সাধারণ শ্রেণির মহিলাদের মাসে ₹১,০০০ এবং SC/ST মহিলাদের মাসে ₹১,২০০ আর্থিক সহায়তা।',
    },
    description: {
      en: 'Flagship basic income support initiative of the Government of West Bengal providing monthly direct bank transfers to eligible adult women heads/members of Swasthya Sathi enrolled families.',
      hi: 'पश्चिम बंगाल सरकार की प्रमुख योजना जो स्वास्थ्य साथी पंजीकृत परिवारों की पात्र महिलाओं को मासिक प्रत्यक्ष बैंक सहायता देती है।',
      kn: 'ಪಶ್ಚಿಮ ಬಂಗಾಳ ಸರ್ಕಾರದ ಪ್ರಮುಖ ಯೋಜನೆಯಾಗಿದ್ದು, ಸ್ವಾಸ್ಥ್ಯ ಸಾಥಿ ಕುಟುಂಬಗಳ ಅರ್ಹ ಮಹಿಳೆಯರಿಗೆ ಮಾಸಿಕ ನೇರ ಬ್ಯಾಂಕ್ ನೆರವು ನೀಡುತ್ತದೆ.',
      bn: 'পশ্চিমবঙ্গ সরকারের অন্যতম প্রধান প্রকল্প যা স্বাস্থ্য সাথী নথিভুক্ত পরিবারের যোগ্য মহিলাদের ব্যাঙ্ক অ্যাকাউন্টে সরাসরি মাসিক আর্থিক অনুদান প্রদান করে।',
    },
    benefits: [
      {
        en: '₹1,000 per month via DBT for eligible General/OBC category women.',
        hi: 'पात्र सामान्य/ओबीसी वर्ग की महिलाओं को डीबीटी द्वारा ₹1,000 प्रति माह।',
        kn: 'ಅರ್ಹ ಸಾಮಾನ್ಯ/ಒಬಿಸಿ ಮಹಿಳೆಯರಿಗೆ ಡಿಬಿಟಿ ಮೂಲಕ ತಿಂಗಳಿಗೆ ₹1,000.',
        bn: 'সাধারণ/ওবিসি শ্রেণির যোগ্য মহিলাদের জন্য মাসে ₹১,০০০ সরাসরি ব্যাঙ্ক অ্যাকাউন্টে।',
      },
      {
        en: '₹1,200 per month via DBT for eligible SC/ST category women.',
        hi: 'पात्र एससी/एसटी वर्ग की महिलाओं को डीबीटी द्वारा ₹1,200 प्रति माह।',
        kn: 'ಅರ್ಹ ಎಸ್‌ಸಿ/ಎಸ್‌ಟಿ ಮಹಿಳೆಯರಿಗೆ ಡಿಬಿಟಿ ಮೂಲಕ ತಿಂಗಳಿಗೆ ₹1,200.',
        bn: 'তফসিলি জাতি/উপজাতি (SC/ST) মহিলাদের জন্য মাসে ₹১,২০০ সরাসরি ব্যাঙ্ক অ্যাকাউন্টে।',
      },
    ],
    eligibilityCriteria: [
      {
        en: 'Permanent woman resident of West Bengal aged 25 to 60 years enrolled under Swasthya Sathi.',
        hi: 'स्वास्थ्य साथी में पंजीकृत 25 से 60 वर्ष की पश्चिम बंगाल की स्थायी महिला निवासी।',
        kn: 'ಸ್ವಾಸ್ಥ್ಯ ಸಾಥಿ ಅಡಿ ನೋಂದಾಯಿತ 25 ರಿಂದ 60 ವರ್ಷದ ಪಶ್ಚಿಮ ಬಂಗಾಳದ ಮಹಿಳಾ ನಿವಾಸಿ.',
        bn: 'স্বাস্থ্য সাথী প্রকল্পে নথিভুক্ত পশ্চিমবঙ্গের ২৫ থেকে ৬০ বছর বয়সী স্থায়ী মহিলা বাসিন্দা।',
      },
      {
        en: 'Not a regular salaried employee or pensioner of Central/State Government or statutory bodies.',
        hi: 'केंद्र/राज्य सरकार या वैधानिक निकाय की नियमित वेतनभोगी कर्मचारी या पेंशनभोगी न हो।',
        kn: 'ಕೇಂದ್ರ ಅಥವಾ ರಾಜ್ಯ ಸರ್ಕಾರದ ಖಾಯಂ ನೌಕರರು ಅಥವಾ ಪಿಂಚಣಿದಾರರಾಗಿರಬಾರದು.',
        bn: 'কেন্দ্রীয় বা রাজ্য সরকার বা সরকারি সংস্থার স্থায়ী কর্মচারী বা পেনশনভোগী হলে আবেদন করা যাবে না।',
      },
    ],
    requiredDocuments: [
      {
        en: 'Swasthya Sathi Card, Identity Proof, and Active Single-Holder Bank Account Passbook',
        hi: 'स्वास्थ्य साथी कार्ड, पहचान पत्र और सक्रिय एकल बैंक खाता पासबुक',
        kn: 'ಸ್ವಾಸ್ಥ್ಯ ಸಾಥಿ ಕಾರ್ಡ್, ಗುರುತಿನ ಚೀಟಿ ಮತ್ತು ಏಕ-ಖಾತೆದಾರ ಬ್ಯಾಂಕ್ ಪಾಸ್‌ಬುಕ್',
        bn: 'স্বাস্থ্য সাথী কার্ড, পরিচয়পত্র এবং আধার-সংযুক্ত নিজস্ব ব্যাঙ্ক অ্যাকাউন্টের পাসবুক',
      },
      {
        en: 'SC/ST Caste Certificate (if claiming ₹1,200/month tier)',
        hi: 'एससी/एसटी जाति प्रमाण पत्र (यदि ₹1,200/माह श्रेणी का दावा कर रहे हों)',
        kn: 'SC/ST ಜಾತಿ ಪ್ರಮಾಣಪತ್ರ (₹1,200/ತಿಂಗಳು ಪಡೆಯಲು ಅನ್ವಯಿಸಿದರೆ)',
        bn: 'SC/ST জাতিগত শংসাপত্র (মাসে ₹১,২০০ সুবিধার জন্য প্রযোজ্য হলে)',
      },
    ],
    applicationSteps: [
      {
        en: 'Collect and submit the official Lakshmir Bhandar application form free of cost at Duare Sarkar camps or BDO/SDO/KMC offices.',
        hi: 'दुआरे सरकार शिविर या बीडीओ/एसडीओ कार्यालय में निःशुल्क लक्ष्मीर भंडार आवेदन पत्र जमा करें।',
        kn: 'ದುವಾರೆ ಸರ್ಕಾರ್ ಶಿಬಿರ ಅಥವಾ BDO/SDO ಕಚೇರಿಯಲ್ಲಿ ಉಚಿತ ಅರ್ಜಿ ನಮೂನೆ ಸಲ್ಲಿಸಿ.',
        bn: 'দুয়ারে সরকার ক্যাম্প বা BDO/SDO/পৌরসভা অফিস থেকে বিনামূল্যে ফর্ম সংগ্রহ করে জমা দিন।',
      },
      {
        en: 'Track application and payment status online at socialsecurity.wb.gov.in using registered mobile or Application ID.',
        hi: 'socialsecurity.wb.gov.in पर मोबाइल नंबर या आवेदन आईडी से स्थिति ट्रैक करें।',
        kn: 'socialsecurity.wb.gov.in ನಲ್ಲಿ ಮೊಬೈಲ್ ಸಂಖ್ಯೆ ಅಥವಾ ಅರ್ಜಿ ಐಡಿ ಮೂಲಕ ಸ್ಥಿತಿ ಪರಿಶೀಲಿಸಿ.',
        bn: 'socialsecurity.wb.gov.in পোর্টালে মোবাইল নম্বর বা অ্যাপ্লিকেশন আইডি দিয়ে স্ট্যাটাস যাচাই করুন।',
      },
    ],
    officialApplicationUrl: 'https://socialsecurity.wb.gov.in/',
    officialSourceUrl: 'https://socialsecurity.wb.gov.in/',
    lastVerifiedDate: '2026-11-01',
    popular: true,
    rules: {
      allowedStates: ['WB'],
      allowedAgeBrackets: ['26-35', '36-55', '56+'],
      allowedOccupations: ['homemaker', 'farmer', 'vendor_self_employed'],
      preferredSocialCategories: ['FemaleHeaded', 'SC_ST'],
      disqualificationReasonTemplate: {
        en: 'Lakshmir Bhandar is exclusively for non-government-employed women aged 25–60 residing in West Bengal.',
        hi: 'लक्ष्मीर भंडार योजना केवल पश्चिम बंगाल की 25–60 वर्ष की गैर-सरकारी कार्यरत महिलाओं के लिए है।',
        kn: 'ಲಕ್ಷ್ಮೀರ್ ಭಂಡಾರ್ ಪಶ್ಚಿಮ ಬಂಗಾಳದ 25–60 ವರ್ಷದ ಅರ್ಹ ಮಹಿಳೆಯರಿಗೆ ಮಾತ್ರ ಅನ್ವಯಿಸುತ್ತದೆ.',
        bn: 'লক্ষ্মীর ভাণ্ডার প্রকল্প শুধুমাত্র পশ্চিমবঙ্গের ২৫–৬০ বছর বয়সী সরকারি চাকরিরত নন এমন মহিলাদের জন্য।',
      },
    },
  },
  {
    id: 'ts-rythu-bharosa',
    name: {
      en: 'Telangana Rythu Bharosa / Rythu Bandhu Investment Support',
      hi: 'तेलंगाना रायथु भरोसा / रायथु बंधु कृषि सहायता योजना',
      kn: 'ತೆಲಂಗಾಣ ರೈತು ಭರೋಸಾ / ರೈತು ಬಂಧು ಕೃಷಿ ನೆರವು ಯೋಜನೆ',
      te: 'తెలంగాణ రైతు భరోసా / రైతు బంధు పెట్టుబడి సాయం',
    },
    category: 'Agriculture',
    level: 'state',
    state: 'Telangana',
    stateCode: 'TS',
    ministryOrDepartment: 'Department of Agriculture, Government of Telangana',
    gazetteOrPortalRef: 'rythubandhu.telangana.gov.in • Farm Input Support',
    beneficiaryGroups: ['Cultivating Farmers (Telangana)', 'Landholding Pattadars'],
    shortBenefit: {
      en: 'Seasonal per-acre direct farm investment assistance transferred directly to eligible cultivating farmers in Telangana for Kharif & Rabi crops.',
      hi: 'तेलंगाना के पात्र किसानों को खरीफ और रबी फसलों के लिए प्रति एकड़ मौसमी कृषि निवेश सहायता सीधे बैंक खाते में।',
      kn: 'ತೆಲಂಗಾಣದ ಅರ್ಹ ರೈತರಿಗೆ ಖರೀಫ್ ಮತ್ತು ರಬಿ ಬೆಳೆಗಳಿಗೆ ಪ್ರತಿ ಎಕರೆಗೆ ನೇರ ಕೃಷಿ ಹೂಡಿಕೆ ನೆರವು.',
      te: 'తెలంగాణలోని అర్హులైన రైతులకు ఖరీఫ్, రబీ పంటల పెట్టుబడి కోసం ఎకరానికి నేరుగా బ్యాంకు ఖాతాలో ఆర్థిక సాయం.',
    },
    description: {
      en: 'Direct agricultural investment support program of the Government of Telangana helping farmers purchase seeds, fertilizers, and farm inputs before each crop season without falling into debt.',
      hi: 'तेलंगाना सरकार की प्रत्यक्ष कृषि निवेश सहायता योजना जो किसानों को प्रत्येक फसल सीजन से पहले बीज, खाद और कृषि सामग्री खरीदने में मदद करती है।',
      kn: 'ಪ್ರತಿ ಬೆಳೆ ಋತುವಿನ ಮೊದಲು ಬೀಜ, ಗೊಬ್ಬರ ಮತ್ತು ಕೃಷಿ ಸಾಮಗ್ರಿಗಳನ್ನು ಖರೀದಿಸಲು ತೆಲಂಗಾಣದ ರೈತರಿಗೆ ನೇರ ಹೂಡಿಕೆ ನೆರವು ನೀಡುವ ಯೋಜನೆ.',
      te: 'ప్రతి పంట సీజన్‌కు ముందు విత్తనాలు, ఎరువులు మరియు వ్యవసాయ ఖర్చుల కోసం రైతులకు అప్పుల బాధ లేకుండా నేరుగా పెట్టుబడి సాయం అందించే తెలంగాణ ప్రభుత్వ పథకం.',
    },
    benefits: [
      {
        en: 'Seasonal per-acre direct bank transfer credited for Kharif (Vanakalam) and Rabi (Yasangi) cultivation as per current state government norms.',
        hi: 'राज्य सरकार के वर्तमान मानदंडों के अनुसार खरीफ और रबी फसलों के लिए प्रति एकड़ मौसमी डीबीटी सहायता।',
        kn: 'ರಾಜ್ಯ ಸರ್ಕಾರದ ನಿಯಮಗಳಂತೆ ಖರೀಫ್ ಮತ್ತು ರಬಿ ಬೆಳೆಗಳಿಗೆ ಪ್ರತಿ ಎಕರೆಗೆ ನೇರ ಬ್ಯಾಂಕ್ ವರ್ಗಾವಣೆ.',
        te: 'రాష్ట్ర ప్రభుత్వ ప్రస్తుత నిబంధనల ప్రకారం వానాకాలం మరియు యాసంగి పంటలకు ఎకరానికి నేరుగా బ్యాంకు ఖాతాలో జమ.',
      },
    ],
    eligibilityCriteria: [
      {
        en: 'Farmer holding cultivable agricultural land recorded in Telangana state land records (Dharani / Bhu Bharati Pattadar Passbook).',
        hi: 'तेलंगाना के भूमि रिकॉर्ड (पट्टादार पासबुक) में दर्ज कृषि योग्य भूमि वाला किसान।',
        kn: 'ತೆಲಂಗಾಣ ಭೂ ದಾಖಲೆಗಳಲ್ಲಿ (ಪಟ್ಟಾದಾರ್ ಪಾಸ್‌ಬುಕ್) ನೋಂದಾಯಿತ ಕೃಷಿ ಭೂಮಿ ಹೊಂದಿರುವ ರೈತರು.',
        te: 'తెలంగాణ భూ రికార్డులలో (పట్టాదార్ పాస్‌బుక్) సాగు భూమి నమోదైన రైతులు.',
      },
    ],
    requiredDocuments: [
      {
        en: 'Telangana Pattadar Passbook / Land Record & Active Bank Account Details',
        hi: 'तेलंगाना पट्टादार पासबुक / भूमि रिकॉर्ड और सक्रिय बैंक खाता विवरण',
        kn: 'ತೆಲಂಗಾಣ ಪಟ್ಟಾದಾರ್ ಪಾಸ್‌ಬುಕ್ / ಭೂ ದಾಖಲೆ ಮತ್ತು ಬ್ಯಾಂಕ್ ಖಾತೆ ವಿವರ',
        te: 'తెలంగాణ పట్టాదార్ పాస్‌బుక్ / భూమి రికార్డు మరియు యాక్టివ్ బ్యాంక్ ఖాతా వివరాలు',
      },
      {
        en: 'Identity Proof & Mandal Agriculture Extension Officer (AEO) Verification',
        hi: 'पहचान प्रमाण और कृषि विस्तार अधिकारी (AEO) सत्यापन',
        kn: 'ಗುರುತಿನ ಚೀಟಿ ಮತ್ತು ಕೃಷಿ ವಿಸ್ತರಣಾ ಅಧಿಕಾರಿ (AEO) ಪರಿಶೀಲನೆ',
        te: 'గుర్తింపు కార్డు మరియు మండల వ్యవసాయ విస్తరణ అధికారి (AEO) ధృవీకరణ',
      },
    ],
    applicationSteps: [
      {
        en: 'Verify land record seeding and scheme updates on rythubandhu.telangana.gov.in or through your village Rythu Vedika / AEO office.',
        hi: 'rythubandhu.telangana.gov.in या अपने गांव के रायथु वेदिका / AEO कार्यालय में भूमि रिकॉर्ड और आवेदन सत्यापित करें।',
        kn: 'rythubandhu.telangana.gov.in ಅಥವಾ ಗ್ರಾಮದ ರೈತು ವೇದಿಕಾ / AEO ಕಚೇರಿಯಲ್ಲಿ ಭೂ ದಾಖಲೆ ಪರಿಶೀಲಿಸಿ.',
        te: 'rythubandhu.telangana.gov.in పోర్టల్‌లో లేదా మీ గ్రామ రైతు వేదిక / AEO కార్యాలయంలో భూమి వివరాలు మరియు దరఖాస్తును ధృవీకరించుకోండి.',
      },
    ],
    officialApplicationUrl: 'https://rythubandhu.telangana.gov.in/',
    officialSourceUrl: 'https://rythubandhu.telangana.gov.in/',
    lastVerifiedDate: '2026-11-01',
    popular: true,
    rules: {
      allowedStates: ['TS'],
      allowedOccupations: ['farmer'],
      disqualificationReasonTemplate: {
        en: 'Rythu Bharosa / Rythu Bandhu is exclusively for cultivating farmers with recorded agricultural land in Telangana.',
        hi: 'रायथु भरोसा / रायथु बंधु केवल तेलंगाना में पंजीकृत कृषि भूमि वाले किसानों के लिए है।',
        kn: 'ರೈತು ಭರೋಸಾ / ರೈತು ಬಂಧು ತೆಲಂಗಾಣದಲ್ಲಿ ಕೃಷಿ ಭೂಮಿ ಹೊಂದಿರುವ ರೈತರಿಗೆ ಮಾತ್ರ ಅನ್ವಯಿಸುತ್ತದೆ.',
        te: 'రైతు భరోసా / రైతు బంధు పథకం తెలంగాణలో సాగు భూమి కలిగిన రైతులకు మాత్రమే వర్తిస్తుంది.',
      },
    },
  },
];

export const SCHEME_CATEGORIES = [
  'Agriculture',
  'Healthcare',
  'Education',
  'Housing & Energy',
  'Women & Family',
  'Employment & Youth',
  'Micro-Enterprise',
  'Social Security',
] as const;
