/**
 * File: src/server/services/eligibilityEngine.ts
 * Responsibility: 100% deterministic backend rule engine evaluating citizen socio-economic
 * inputs against verified Central and State scheme eligibility rules across all 7 Indian languages.
 * Feature: Eligibility Checker.
 * Dependencies: src/data/verifiedSchemes.ts, src/i18n/localize.ts, src/types/index.ts.
 * Security: Deterministic evaluation only — AI cannot override rule outcomes or invent approval guarantees.
 */

import { VERIFIED_SCHEMES } from '../../data/verifiedSchemes.ts';
import { pickLocalized } from '../../i18n/localize.ts';
import type {
  EligibilityInput,
  GovernmentScheme,
  IncomeBracket,
  Language,
  OccupationType,
  SchemeEligibilityResult,
} from '../../types/index.ts';

const OCCUPATION_LABELS: Record<OccupationType, Record<Language, string>> = {
  farmer: {
    en: 'Small Farmer / Cultivator',
    hi: 'छोटा किसान / कृषक',
    kn: 'ಸಣ್ಣ ರೈತ / ಕೃಷಿಕ',
    ta: 'சிறு விவசாயி / வேளாளர்',
    te: 'చిన్న రైతు / సాగుదారు',
    mr: 'लहान शेतकरी / कृषक',
    bn: 'ক্ষুদ্র কৃষক / চাষি',
  },
  salaried: {
    en: 'Salaried Employee',
    hi: 'वेतनभोगी कर्मचारी',
    kn: 'ವೇತನದಾರ ನೌಕರ',
    ta: 'சம்பள ஊழியர்',
    te: 'జీతం పొందే ఉద్యోగి',
    mr: 'पगारदार कर्मचारी',
    bn: 'বেতনভুক্ত কর্মচারী',
  },
  vendor_self_employed: {
    en: 'Street Vendor / Self-Employed',
    hi: 'स्ट्रीट वेंडर / स्व-रोजगार',
    kn: 'ಬೀದಿಬದಿ ವ್ಯಾಪಾರಿ / ಸ್ವಯಂ ಉದ್ಯೋಗಿ',
    ta: 'தெரு வியாபாரி / சுயதொழில்',
    te: 'వీధి వ్యాపారి / స్వయం ఉపాధి',
    mr: 'फेरीवाला / स्वयंरोजगार',
    bn: 'রাস্তার হকার / স্বনির্ভর',
  },
  unemployed_graduate: {
    en: 'Unemployed Graduate / Job Seeker',
    hi: 'बेरोजगार स्नातक / नौकरी खोजने वाले',
    kn: 'ನಿರುದ್ಯೋಗಿ ಪದವೀಧರ / ಉದ್ಯೋಗಾಕಾಂಕ್ಷಿ',
    ta: 'வேலையற்ற பட்டதாரி / வேலை தேடுபவர்',
    te: 'నిరుద్యోగ గ్రాడ్యుయేట్ / ఉద్యోగార్థి',
    mr: 'बेरोजगार पदवीधर / नोकरी शोधणारे',
    bn: 'বেকার স্নাতক / চাকরিপ্রার্থী',
  },
  student: {
    en: 'Student / Enrolled Scholar',
    hi: 'छात्र / विद्यार्थी',
    kn: 'ವಿದ್ಯಾರ್ಥಿ',
    ta: 'மாணவர் / கல்வி பயில்பவர்',
    te: 'విద్యార్థి',
    mr: 'विद्यार्थी',
    bn: 'শিক্ষার্থী / ছাত্রছাত্রী',
  },
  homemaker: {
    en: 'Homemaker / Caregiver',
    hi: 'गृहणी',
    kn: 'ಗೃಹಣಿ',
    ta: 'குடும்பத் தலைவி',
    te: 'గృహిణి',
    mr: 'गृहिणी',
    bn: 'গৃহিণী',
  },
};

const INCOME_LABELS: Record<IncomeBracket, Record<Language, string>> = {
  under_1_5L: {
    en: 'Under ₹1.5 Lakh',
    hi: '₹1.5 लाख से कम',
    kn: '₹1.5 ಲಕ್ಷಕ್ಕಿಂತ ಕಡಿಮೆ',
    ta: '₹1.5 லட்சத்திற்கு கீழ்',
    te: '₹1.5 లక్ష కంటే తక్కువ',
    mr: '₹1.5 लाखांपेक्षा कमी',
    bn: '₹১.৫ লক্ষের নিচে',
  },
  '1_5L_to_3L': {
    en: '₹1.5L – ₹3.0 Lakh',
    hi: '₹1.5L – ₹3.0 लाख',
    kn: '₹1.5L – ₹3.0 ಲಕ್ಷ',
    ta: '₹1.5L – ₹3.0 லட்சம்',
    te: '₹1.5L – ₹3.0 లక్షలు',
    mr: '₹1.5L – ₹3.0 लाख',
    bn: '₹১.৫ – ₹৩.০ লক্ষ',
  },
  '3L_to_6L': {
    en: '₹3.0L – ₹6.0 Lakh',
    hi: '₹3.0L – ₹6.0 लाख',
    kn: '₹3.0L – ₹6.0 ಲಕ್ಷ',
    ta: '₹3.0L – ₹6.0 லட்சம்',
    te: '₹3.0L – ₹6.0 లక్షలు',
    mr: '₹3.0L – ₹6.0 लाख',
    bn: '₹৩.০ – ₹৬.০ লক্ষ',
  },
  above_6L: {
    en: 'Above ₹6.0 Lakh',
    hi: '₹6.0 लाख से अधिक',
    kn: '₹6.0 ಲಕ್ಷಕ್ಕಿಂತ ಹೆಚ್ಚು',
    ta: '₹6.0 லட்சத்திற்கு மேல்',
    te: '₹6.0 లక్షల కంటే ఎక్కువ',
    mr: '₹6.0 लाखांपेक्षा जास्त',
    bn: '₹৬.০ লক্ষের বেশি',
  },
};

interface RuleMessages {
  stateMatch: (state: string) => string;
  stateMismatch: (state: string) => string;
  ageMatch: (age: string) => string;
  ageMismatch: (age: string, allowed: string) => string;
  occMatch: (occ: string) => string;
  occMismatch: (occ: string, allowed: string) => string;
  incomeMatch: (income: string) => string;
  incomeMismatch: (income: string) => string;
  socialMatch: string;
  gangaKalyanaCategoryReq: string;
  gruhaLakshmiHeadNote: string;
  nextStepEligible: (url: string) => string;
  nextStepMoreInfo: (url: string) => string;
  nextStepIneligible: (url: string) => string;
}

const RULE_MESSAGES: Record<Language, RuleMessages> = {
  en: {
    stateMatch: (s) => `State residence requirement matched (${s})`,
    stateMismatch: (s) => `Restricted to residents of ${s}.`,
    ageMatch: (a) => `Age bracket matches scheme criteria (${a})`,
    ageMismatch: (a, r) => `Declared age bracket (${a}) falls outside required range (${r}).`,
    occMatch: (o) => `Occupation matches target group: ${o}`,
    occMismatch: (o, t) => `Declared occupation (${o}) does not match target beneficiary group (${t}).`,
    incomeMatch: (i) => `Family income falls within notified ceiling (${i})`,
    incomeMismatch: (i) => `Declared annual income (${i}) exceeds typical eligibility ceiling.`,
    socialMatch: 'Selected social / affirmative category matches scheme criteria.',
    gangaKalyanaCategoryReq: 'Ganga Kalyana applies to eligible OBC, SC, ST, or Minority corporation beneficiaries.',
    gruhaLakshmiHeadNote: 'Confirm whether a woman is designated as head of household on your Karnataka ration card.',
    nextStepEligible: (u) => `Prepare the required documents and verify current guidelines on the official portal (${u}).`,
    nextStepMoreInfo: (u) => `Confirm the pending verification requirement above, then check official portal (${u}).`,
    nextStepIneligible: (u) => `If your household has special exceptions, verify current rules directly on ${u}.`,
  },
  hi: {
    stateMatch: (s) => `निवास राज्य मानदंड पूर्ण (${s})`,
    stateMismatch: (s) => `यह योजना केवल ${s} के निवासियों के लिए लागू है।`,
    ageMatch: (a) => `आयु सीमा मानदंड पूर्ण (${a})`,
    ageMismatch: (a, r) => `चयनित आयु वर्ग (${a}) योजना की आवश्यक सीमा (${r}) से बाहर है।`,
    occMatch: (o) => `व्यवसाय मानदंड पूर्ण: ${o}`,
    occMismatch: (o, t) => `चयनित व्यवसाय (${o}) लक्षित वर्ग (${t}) से मेल नहीं खाता।`,
    incomeMatch: (i) => `वार्षिक आय मानदंड पूर्ण (${i})`,
    incomeMismatch: (i) => `घोषित वार्षिक आय (${i}) इस योजना की सामान्य आय सीमा से अधिक है।`,
    socialMatch: 'चयनित सामाजिक / विशेष श्रेणी मानदंड से मेल खाती है।',
    gangaKalyanaCategoryReq: 'गंगा कल्याण योजना OBC / SC / ST / अल्पसंख्यक विकास निगमों के पात्र लाभार्थियों के लिए है।',
    gruhaLakshmiHeadNote: 'पुष्टि करें कि राशन कार्ड में महिला को परिवार की मुखिया के रूप में दर्ज किया गया है।',
    nextStepEligible: (u) => `आवश्यक दस्तावेज़ तैयार करें और आधिकारिक पोर्टल (${u}) पर विवरण सत्यापित करें।`,
    nextStepMoreInfo: (u) => `अतिरिक्त दस्तावेज़ सत्यापन के बाद आधिकारिक पोर्टल (${u}) पर आवेदन जांचें।`,
    nextStepIneligible: (u) => `यदि आपकी स्थिति भिन्न है तो आधिकारिक स्रोत (${u}) पर नवीनतम अपवाद जांचें।`,
  },
  kn: {
    stateMatch: (s) => `ರಾಜ್ಯ ನಿವಾಸ ಮಾನದಂಡ ಪೂರೈಸಿದೆ (${s})`,
    stateMismatch: (s) => `ಈ ಯೋಜನೆ ${s} ನಿವಾಸಿಗಳಿಗೆ ಮಾತ್ರ ಅನ್ವಯಿಸುತ್ತದೆ.`,
    ageMatch: (a) => `ವಯಸ್ಸಿನ ಮಿತಿ ಪೂರೈಸಿದೆ (${a})`,
    ageMismatch: (a, r) => `ಆಯ್ದ ವಯಸ್ಸಿನ ವರ್ಗ (${a}) ಅಗತ್ಯವಿರುವ ಮಿತಿಯಲ್ಲಿಲ್ಲ (${r}).`,
    occMatch: (o) => `ಉದ್ಯೋಗ ಮಾನದಂಡ ಪೂರೈಸಿದೆ: ${o}`,
    occMismatch: (o, t) => `ಆಯ್ದ ಉದ್ಯೋಗ (${o}) ಗುರಿ ವರ್ಗಕ್ಕೆ (${t}) ಹೊಂದುವುದಿಲ್ಲ.`,
    incomeMatch: (i) => `ವಾರ್ಷಿಕ ಆದಾಯ ಮಿತಿ ಪೂರೈಸಿದೆ (${i})`,
    incomeMismatch: (i) => `ಘೋಷಿತ ವಾರ್ಷಿಕ ಆದಾಯ (${i}) ಸಾಮಾನ್ಯ ಆದಾಯ ಮಿತಿಗಿಂತ ಹೆಚ್ಚಾಗಿದೆ.`,
    socialMatch: 'ಆಯ್ದ ಸಾಮಾಜಿಕ / ವಿಶೇಷ ವರ್ಗವು ಮಾನದಂಡಕ್ಕೆ ಹೊಂದುತ್ತದೆ.',
    gangaKalyanaCategoryReq: 'ಗಂಗಾ ಕಲ್ಯಾಣ ಯೋಜನೆಯು OBC / SC / ST / ಅಲ್ಪಸಂಖ್ಯಾತ ಅಭಿವೃದ್ಧಿ ನಿಗಮದ ಅರ್ಹ ಫಲಾನುಭವಿಗಳಿಗೆ ಮಾತ್ರ.',
    gruhaLakshmiHeadNote: 'ಪಡಿತರ ಚೀಟಿಯಲ್ಲಿ ಮಹಿಳೆಯನ್ನು ಕುಟುಂಬದ ಯಜಮಾನಿ ಎಂದು ನಮೂದಿಸಿರುವುದನ್ನು ದೃಢೀಕರಿಸಿ.',
    nextStepEligible: (u) => `ಅಗತ್ಯ ದಾಖಲೆಗಳನ್ನು ಸಿದ್ಧಪಡಿಸಿ ಮತ್ತು ಅಧಿಕೃತ ಪೋರ್ಟಲ್ (${u}) ನಲ್ಲಿ ಪರಿಶೀಲಿಸಿ.`,
    nextStepMoreInfo: (u) => `ಹೆಚ್ಚುವರಿ ದಾಖಲೆ ಪರಿಶೀಲನೆಯ ನಂತರ ಅಧಿಕೃತ ಪೋರ್ಟಲ್ (${u}) ನಲ್ಲಿ ಪರಿಶೀಲಿಸಿ.`,
    nextStepIneligible: (u) => `ನಿಮ್ಮ ಪರಿಸ್ಥಿತಿ ಭಿನ್ನವಾಗಿದ್ದರೆ ಅಧಿಕೃತ ಮೂಲದಲ್ಲಿ (${u}) ಇತ್ತೀಚಿನ ನಿಯಮಗಳನ್ನು ಪರಿಶೀಲಿಸಿ.`,
  },
  ta: {
    stateMatch: (s) => `மாநில குடியிருப்பு நிபந்தனை பொருந்துகிறது (${s})`,
    stateMismatch: (s) => `இந்தத் திட்டம் ${s} மாநில குடியிருப்பாளர்களுக்கு மட்டுமே.`,
    ageMatch: (a) => `வயது வரம்பு பொருந்துகிறது (${a})`,
    ageMismatch: (a, r) => `தேர்ந்தெடுக்கப்பட்ட வயது (${a}) தேவையான வரம்பிற்கு (${r}) வெளியே உள்ளது.`,
    occMatch: (o) => `தொழில் நிபந்தனை பொருந்துகிறது: ${o}`,
    occMismatch: (o, t) => `அறிவிக்கப்பட்ட தொழில் (${o}) இலக்கு பிரிவுடன் (${t}) பொருந்தவில்லை.`,
    incomeMatch: (i) => `குடும்ப வருமானம் நிர்ணயிக்கப்பட்ட வரம்பிற்குள் உள்ளது (${i})`,
    incomeMismatch: (i) => `அறிவிக்கப்பட்ட ஆண்டு வருமானம் (${i}) வழக்கமான தகுதி வரம்பை விட அதிகம்.`,
    socialMatch: 'தேர்ந்தெடுக்கப்பட்ட சமூக / சிறப்புப் பிரிவு திட்ட நிபந்தனையுடன் பொருந்துகிறது.',
    gangaKalyanaCategoryReq: 'கங்கா கல்யாண திட்டம் கர்நாடக OBC / SC / ST / சிறுபான்மை பயனாளிகளுக்கு மட்டுமே.',
    gruhaLakshmiHeadNote: 'குடும்ப அட்டையில் பெண் குடும்பத் தலைவியாகப் பதிவு செய்யப்பட்டுள்ளதை உறுதிப்படுத்தவும்.',
    nextStepEligible: (u) => `தேவையான ஆவணங்களைத் தயார் செய்து அதிகாரப்பூர்வ இணையதளத்தில் (${u}) விவரங்களைச் சரிபார்க்கவும்.`,
    nextStepMoreInfo: (u) => `மேலே உள்ள கூடுதல் சரிபார்ப்பை உறுதிசெய்து அதிகாரப்பூர்வ இணையதளத்தில் (${u}) பார்க்கவும்.`,
    nextStepIneligible: (u) => `உங்கள் குடும்பத்திற்கு சிறப்பு விதிவிலக்குகள் இருந்தால் அதிகாரப்பூர்வ தளத்தில் (${u}) சரிபார்க்கவும்.`,
  },
  te: {
    stateMatch: (s) => `రాష్ట్ర నివాస నిబంధన సరిపోయింది (${s})`,
    stateMismatch: (s) => `ఈ పథకం ${s} నివాసితులకు మాత్రమే పరిమితం.`,
    ageMatch: (a) => `వయస్సు పరిమితి సరిపోయింది (${a})`,
    ageMismatch: (a, r) => `ఎంచుకున్న వయస్సు వర్గం (${a}) అవసరమైన పరిధి (${r}) వెలుపల ఉంది.`,
    occMatch: (o) => `వృత్తి నిబంధన సరిపోయింది: ${o}`,
    occMismatch: (o, t) => `పేర్కొన్న వృత్తి (${o}) లక్ష్య లబ్ధిదారుల వర్గానికి (${t}) సరిపోలడం లేదు.`,
    incomeMatch: (i) => `కుటుంబ ఆదాయం నిర్ణీత పరిమితిలో ఉంది (${i})`,
    incomeMismatch: (i) => `పేర్కొన్న వార్షిక ఆదాయం (${i}) సాధారణ అర్హత పరిమితిని మించి ఉంది.`,
    socialMatch: 'ఎంచుకున్న సామాజిక / ప్రత్యేక వర్గం పథక నిబంధనలకు సరిపోతుంది.',
    gangaKalyanaCategoryReq: 'గంగా కళ్యాణ పథకం OBC / SC / ST / మైనారిటీ అర్హులైన రైతులకు మాత్రమే.',
    gruhaLakshmiHeadNote: 'రేషన్ కార్డులో మహిళను కుటుంబ పెద్దగా నమోదు చేశారని నిర్ధారించుకోండి.',
    nextStepEligible: (u) => `అవసరమైన పత్రాలను సిద్ధం చేసుకుని అధికారిక పోర్టల్ (${u}) లో వివరాలను తనిఖీ చేయండి.`,
    nextStepMoreInfo: (u) => `పై అదనపు ధృవీకరణను నిర్ధారించి అధికారిక పోర్టల్ (${u}) ను సందర్శించండి.`,
    nextStepIneligible: (u) => `మీ కుటుంబానికి ప్రత్యేక మినహాయింపులు ఉంటే అధికారిక సైట్ (${u}) లో నిబంధనలను పరిశీలించండి.`,
  },
  mr: {
    stateMatch: (s) => `राज्य रहिवासी निकष पूर्ण (${s})`,
    stateMismatch: (s) => `ही योजना केवळ ${s} च्या रहिवाशांसाठी लागू आहे.`,
    ageMatch: (a) => `वयोमर्यादा निकष पूर्ण (${a})`,
    ageMismatch: (a, r) => `निवडलेला वयोगट (${a}) आवश्यक मर्यादेबाहेर (${r}) आहे.`,
    occMatch: (o) => `व्यवसाय निकष पूर्ण: ${o}`,
    occMismatch: (o, t) => `घोषित व्यवसाय (${o}) लक्ष्य लाभार्थी गटाशी (${t}) जुळत नाही.`,
    incomeMatch: (i) => `वार्षिक उत्पन्न मर्यादेत आहे (${i})`,
    incomeMismatch: (i) => `घोषित वार्षिक उत्पन्न (${i}) सामान्य पात्रता मर्यादेपेक्षा जास्त आहे.`,
    socialMatch: 'निवडलेला सामाजिक / विशेष प्रवर्ग योजनेच्या निकषाशी जुळतो.',
    gangaKalyanaCategoryReq: 'गंगा कल्याण योजना OBC / SC / ST / अल्पसंख्याक विकास महामंडळाच्या पात्र लाभार्थ्यांसाठी आहे.',
    gruhaLakshmiHeadNote: 'रेशन कार्डवर महिलेची कुटुंब प्रमुख म्हणून नोंद असल्याची खात्री करा.',
    nextStepEligible: (u) => `आवश्यक कागदपत्रे तयार ठेवा आणि अधिकृत पोर्टलवर (${u}) मार्गदर्शक तत्त्वे तपासा.`,
    nextStepMoreInfo: (u) => `वरील अतिरिक्त पडताळणी पूर्ण करून अधिकृत पोर्टलवर (${u}) अर्ज तपासा.`,
    nextStepIneligible: (u) => `आपल्या कुटुंबासाठी विशेष अपवाद असल्यास अधिकृत स्त्रोतावर (${u}) अद्ययावत नियम तपासा.`,
  },
  bn: {
    stateMatch: (s) => `রাজ্যের বসবাসের শর্ত পূরণ হয়েছে (${s})`,
    stateMismatch: (s) => `এই প্রকল্পটি শুধুমাত্র ${s}-এর বাসিন্দাদের জন্য।`,
    ageMatch: (a) => `বয়সের সীমা শর্তের সাথে মিলেছে (${a})`,
    ageMismatch: (a, r) => `নির্বাচিত বয়স (${a}) প্রয়োজনীয় সীমার (${r}) বাইরে।`,
    occMatch: (o) => `পেশার শর্ত পূরণ হয়েছে: ${o}`,
    occMismatch: (o, t) => `উল্লিখিত পেশা (${o}) নির্ধারিত সুবিধাভোগী শ্রেণির (${t}) সাথে মিলছে না।`,
    incomeMatch: (i) => `পারিবারিক আয় নির্ধারিত সীমার মধ্যে আছে (${i})`,
    incomeMismatch: (i) => `ঘোষিত বার্ষিক আয় (${i}) সাধারণ যোগ্যতার সীমার চেয়ে বেশি।`,
    socialMatch: 'নির্বাচিত সামাজিক / বিশেষ শ্রেণি প্রকল্পের শর্তের সাথে মিলেছে।',
    gangaKalyanaCategoryReq: 'গঙ্গা কল্যাণ প্রকল্প OBC / SC / ST / সংখ্যালঘু কর্পোরেশনের যোগ্য সুবিধাভোগীদের জন্য।',
    gruhaLakshmiHeadNote: 'রেশন কার্ডে মহিলাকে পরিবারের প্রধান হিসেবে নথিভুক্ত করা হয়েছে কিনা তা নিশ্চিত করুন।',
    nextStepEligible: (u) => `প্রয়োজনীয় নথি প্রস্তুত রাখুন এবং সরকারি পোর্টালে (${u}) বর্তমান নিয়মাবলি যাচাই করুন।`,
    nextStepMoreInfo: (u) => `উপরের অতিরিক্ত যাচাইকরণ নিশ্চিত করে সরকারি পোর্টালে (${u}) আবেদন দেখুন।`,
    nextStepIneligible: (u) => `আপনার পরিবারের বিশেষ ব্যতিক্রম থাকলে সরাসরি সরকারি পোর্টালে (${u}) নিয়মাবলি দেখুন।`,
  },
};

function evaluateSingleScheme(
  scheme: GovernmentScheme,
  input: EligibilityInput
): SchemeEligibilityResult {
  const lang = input.language;
  const msg = RULE_MESSAGES[lang] || RULE_MESSAGES.en;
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
    satisfiedCriteria.push(msg.stateMatch(scheme.state));
  } else {
    unmetCriteria.push(msg.stateMismatch(scheme.state));
  }

  // 2. Age bracket rule
  if (rules.allowedAgeBrackets && rules.allowedAgeBrackets.length > 0) {
    if (rules.allowedAgeBrackets.includes(input.ageBracket)) {
      satisfiedCriteria.push(msg.ageMatch(input.ageBracket));
    } else {
      unmetCriteria.push(msg.ageMismatch(input.ageBracket, rules.allowedAgeBrackets.join(', ')));
    }
  }

  // 3. Occupation rule
  if (rules.allowedOccupations && rules.allowedOccupations.length > 0) {
    const userOccLabel = OCCUPATION_LABELS[input.occupation][lang] || OCCUPATION_LABELS[input.occupation].en;
    if (rules.allowedOccupations.includes(input.occupation)) {
      satisfiedCriteria.push(msg.occMatch(userOccLabel));
    } else {
      const targetList = rules.allowedOccupations
        .map((occ) => OCCUPATION_LABELS[occ][lang] || OCCUPATION_LABELS[occ].en)
        .join(', ');
      unmetCriteria.push(msg.occMismatch(userOccLabel, targetList));
    }
  }

  // 4. Family annual income rule
  if (rules.maxIncomeBrackets && rules.maxIncomeBrackets.length > 0) {
    const userIncomeLabel = INCOME_LABELS[input.incomeBracket][lang] || INCOME_LABELS[input.incomeBracket].en;
    if (rules.maxIncomeBrackets.includes(input.incomeBracket)) {
      satisfiedCriteria.push(msg.incomeMatch(userIncomeLabel));
    } else {
      unmetCriteria.push(msg.incomeMismatch(userIncomeLabel));
    }
  }

  // 5. Affirmative / Social Category rule (when specific categories are targeted)
  if (rules.preferredSocialCategories && rules.preferredSocialCategories.length > 0) {
    const selectedClean = input.socialCategories.filter((tag) => tag !== 'None');
    const matchedCategory = selectedClean.some((tag) =>
      rules.preferredSocialCategories?.includes(tag)
    );

    if (matchedCategory) {
      satisfiedCriteria.push(msg.socialMatch);
    } else if (scheme.id === 'karnataka-ganga-kalyana') {
      unmetCriteria.push(msg.gangaKalyanaCategoryReq);
    } else if (scheme.id === 'karnataka-gruha-lakshmi' && input.occupation !== 'homemaker') {
      missingInformation.push(msg.gruhaLakshmiHeadNote);
    }
  }

  // 6. Secondary verification note
  if (rules.requiresSecondaryVerification && rules.secondaryVerificationNote) {
    missingInformation.push(pickLocalized(rules.secondaryVerificationNote, lang));
  }

  // Determine deterministic outcome
  let outcome: SchemeEligibilityResult['outcome'];
  if (unmetCriteria.length > 0) {
    outcome = 'likely_not_eligible';
    if (rules.disqualificationReasonTemplate) {
      unmetCriteria.push(pickLocalized(rules.disqualificationReasonTemplate, lang));
    }
  } else if (missingInformation.length > 0) {
    outcome = 'more_info_required';
  } else {
    outcome = 'potentially_eligible';
  }

  // Actionable next steps grounded in official portal URL
  if (outcome === 'potentially_eligible') {
    nextSteps.push(msg.nextStepEligible(scheme.officialApplicationUrl));
  } else if (outcome === 'more_info_required') {
    nextSteps.push(msg.nextStepMoreInfo(scheme.officialApplicationUrl));
  } else {
    nextSteps.push(msg.nextStepIneligible(scheme.officialSourceUrl));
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
