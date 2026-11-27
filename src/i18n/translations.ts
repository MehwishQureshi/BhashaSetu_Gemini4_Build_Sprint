/**
 * File: src/i18n/translations.ts
 * Responsibility: Centralized multilingual UI string dictionary for English (en),
 * Hindi (hi / Devanagari), and Kannada (kn) across all BhashaSetu screens.
 * Feature: Multilingual Support.
 * Dependencies: src/types/index.ts.
 */

import type { Language } from '../types/index.ts';
import { EXTRA_TRANSLATIONS } from './extraLanguages.ts';

export interface TranslationDictionary {
  brand: {
    name: string;
    badge: string;
    tagline: string;
  };
  nav: {
    home: string;
    exploreSchemes: string;
    askBhashaSetu: string;
    documentAnalyser: string;
    eligibilityChecker: string;
    myDocuments: string;
    profile: string;
    citizenPortal: string;
    guestBadge: string;
    signedInBadge: string;
    signIn: string;
  };
  accessibility: {
    standardText: string;
    largeText: string;
    contrastMode: string;
    darkMode: string;
    lightMode: string;
  };
  onboarding: {
    welcomeTitle: string;
    welcomeSubtitle: string;
    chooseLanguage: string;
    continueGoogle: string;
    continueGuest: string;
    emailSignIn: string;
    emailSignUp: string;
    emailLabel: string;
    passwordLabel: string;
    nameLabel: string;
    submitSignIn: string;
    submitSignUp: string;
    switchToSignUp: string;
    switchToSignIn: string;
    privacyNote: string;
    guestModeActiveNote: string;
  };
  home: {
    heroEyebrow: string;
    heroTitle: string;
    heroSubtitle: string;
    searchPlaceholder: string;
    searchButton: string;
    quickActionsTitle: string;
    qaExploreTitle: string;
    qaExploreDesc: string;
    qaAskTitle: string;
    qaAskDesc: string;
    qaDocTitle: string;
    qaDocDesc: string;
    qaEligTitle: string;
    qaEligDesc: string;
    popularSchemesTitle: string;
    popularSchemesSub: string;
    viewAllSchemes: string;
    recommendedTitle: string;
    recommendedSub: string;
    verifiedCatalogNote: string;
  };
  schemes: {
    pageTitle: string;
    pageSubtitle: string;
    searchPlaceholder: string;
    allCategories: string;
    allStates: string;
    allLevels: string;
    central: string;
    state: string;
    joint: string;
    allBeneficiaries: string;
    clearFilters: string;
    showingCount: string;
    noResults: string;
    bookmark: string;
    bookmarked: string;
    viewDetails: string;
    backToSchemes: string;
    description: string;
    benefits: string;
    eligibility: string;
    requiredDocuments: string;
    applicationSteps: string;
    officialLinks: string;
    applyOfficial: string;
    viewSource: string;
    lastVerified: string;
    askAboutScheme: string;
    checkEligibilityNow: string;
    disclaimer: string;
  };
  eligibility: {
    badgeRuleEngine: string;
    liveStatutoryDb: string;
    pageTitle: string;
    pageSubtitle: string;
    trustTitle: string;
    trustSubtitle: string;
    step1Label: string;
    step1Title: string;
    step1Status: string;
    step2Label: string;
    step2Title: string;
    step2Status: string;
    step3Label: string;
    step3Title: string;
    step3Status: string;
    step4Label: string;
    step4Title: string;
    step4Status: string;
    formTitle: string;
    autoSaving: string;
    q1Label: string;
    q1DistrictPlaceholder: string;
    q2Label: string;
    q3Label: string;
    q4Label: string;
    q5Label: string;
    q5Hint: string;
    previousStep: string;
    checkEligibilityBtn: string;
    evaluatingBtn: string;
    saveAssessmentBtn: string;
    savedAssessment: string;
    privacyTitle: string;
    privacyBody: string;
    resultsSyncBadge: string;
    schemesDetected: string;
    matchedSummaryPrefix: string;
    aiSummaryLabel: string;
    highLikelihood: string;
    actionRequired: string;
    likelyIneligible: string;
    satisfiedCriteria: string;
    unmetCriteria: string;
    missingInfo: string;
    nextSteps: string;
    viewGuidelines: string;
    downloadPdfTitle: string;
    printPdfBtn: string;
    disclaimer: string;
  };
  chat: {
    pageTitle: string;
    pageSubtitle: string;
    newChat: string;
    historyTitle: string;
    noHistory: string;
    inputPlaceholder: string;
    send: string;
    thinking: string;
    verifiedSources: string;
    suggestedFollowUps: string;
    starterPromptsTitle: string;
    disclaimer: string;
  };
  documents: {
    analyserTitle: string;
    analyserSubtitle: string;
    myDocsTitle: string;
    myDocsSubtitle: string;
    dropzoneTitle: string;
    dropzoneSubtitle: string;
    selectFileBtn: string;
    analyseBtn: string;
    analysingBtn: string;
    summaryTitle: string;
    explicitlyStatedTitle: string;
    importantInfo: string;
    datesAndDeadlines: string;
    eligibilityReqs: string;
    requiredDocs: string;
    instructions: string;
    aiGuidanceTitle: string;
    plainExplanation: string;
    nextSteps: string;
    notFoundTitle: string;
    followUpTitle: string;
    followUpPlaceholder: string;
    askFollowUpBtn: string;
    noDocumentsYet: string;
    uploadFirstDoc: string;
    deleteDoc: string;
    viewReport: string;
    authenticityLabel: string;
  };
  profile: {
    pageTitle: string;
    pageSubtitle: string;
    accountSection: string;
    preferencesSection: string;
    savedSchemesSection: string;
    assessmentsSection: string;
    displayName: string;
    homeState: string;
    district: string;
    preferredLang: string;
    savePreferences: string;
    savedSuccess: string;
    signOut: string;
    upgradeGuestPrompt: string;
    noBookmarks: string;
    noAssessments: string;
  };
  footer: {
    trustLine: string;
    nationalPortal: string;
    digitalIndia: string;
    privacyLink: string;
  };
  enhancements: {
    voiceStart: string;
    voiceListening: string;
    listen: string;
    stopListening: string;
    checklistBtn: string;
    checklistTitle: string;
    docsReady: string;
    copyChecklist: string;
    copied: string;
    shareChecklist: string;
    compareAdd: string;
    compareAdded: string;
    compareTitle: string;
    compareSubtitle: string;
    compareNow: string;
    clearSelection: string;
    maxCompareNote: string;
    installApp: string;
    installIOS: string;
    installIOSTitle: string;
    installIOSStep1: string;
    installIOSStep2: string;
    offlineBanner: string;
    close: string;
  };
}

export const TRANSLATIONS: Record<Language, TranslationDictionary> = {
  en: {
    brand: {
      name: 'BhashaSetu',
      badge: 'Civic Portal',
      tagline: 'Your language. Your rights. Your access.',
    },
    nav: {
      home: 'Home',
      exploreSchemes: 'Explore Schemes',
      askBhashaSetu: 'Ask BhashaSetu',
      documentAnalyser: 'Document Analyser',
      eligibilityChecker: 'Eligibility Checker',
      myDocuments: 'My Documents',
      profile: 'Profile',
      citizenPortal: 'Citizen Portal',
      guestBadge: 'Guest Access',
      signedInBadge: 'Signed In',
      signIn: 'Sign In',
    },
    accessibility: {
      standardText: 'Standard text size',
      largeText: 'Larger text size',
      contrastMode: 'High contrast mode',
      darkMode: 'Dark mode',
      lightMode: 'Light mode',
    },
    onboarding: {
      welcomeTitle: 'Welcome to BhashaSetu',
      welcomeSubtitle: 'Discover verified Indian government schemes, evaluate your eligibility, and simplify official documents across 7 major Indian languages.',
      chooseLanguage: 'Choose your preferred language',
      continueGoogle: 'Continue with Google',
      continueGuest: 'Continue as Guest',
      emailSignIn: 'Sign in with Email',
      emailSignUp: 'Create Account',
      emailLabel: 'Email address',
      passwordLabel: 'Password (min 6 characters)',
      nameLabel: 'Full name',
      submitSignIn: 'Sign In',
      submitSignUp: 'Create Account',
      switchToSignUp: 'New citizen? Create an account',
      switchToSignIn: 'Already have an account? Sign in',
      privacyNote: 'We never ask for Aadhaar numbers, OTPs, or banking passwords.',
      guestModeActiveNote: 'Guest mode lets you explore immediately. Sign in anytime to sync bookmarks, chats, and documents across devices.',
    },
    home: {
      heroEyebrow: 'Multilingual Indian Civic Navigator',
      heroTitle: 'Government schemes & documents, clear in your language.',
      heroSubtitle: 'Search verified Central and State schemes, run deterministic eligibility checks, or upload an official notice for plain-language guidance.',
      searchPlaceholder: 'Search schemes / योजनाएं खोजें / ಯೋಜನೆಗಳನ್ನು ಹುಡುಕಿ...',
      searchButton: 'Search Schemes',
      quickActionsTitle: 'Citizen Services',
      qaExploreTitle: 'Explore Schemes',
      qaExploreDesc: 'Filter verified Central & State schemes by category, state, and beneficiary.',
      qaAskTitle: 'Ask BhashaSetu',
      qaAskDesc: 'Ask questions in English, Hindi, Kannada, Tamil, Telugu, Marathi, Bengali, or mixed language.',
      qaDocTitle: 'Document Analyser',
      qaDocDesc: 'Upload PDFs or images to extract deadlines, steps, and required papers.',
      qaEligTitle: 'Eligibility Checker',
      qaEligDesc: 'Answer 5 socio-economic questions for deterministic scheme matching.',
      popularSchemesTitle: 'Popular Verified Schemes',
      popularSchemesSub: 'Curated from official government portals with source links and verification dates.',
      viewAllSchemes: 'View all schemes',
      recommendedTitle: 'Recommended for Your Profile',
      recommendedSub: 'Tailored to your selected state and preferences.',
      verifiedCatalogNote: 'Every scheme record includes an official portal link and verification date.',
    },
    schemes: {
      pageTitle: 'Explore Verified Government Schemes',
      pageSubtitle: 'Search and filter Central and State programmes sourced from official portals.',
      searchPlaceholder: 'Search by scheme name, benefit, or ministry...',
      allCategories: 'All Categories',
      allStates: 'All States',
      allLevels: 'All Levels',
      central: 'Central Scheme',
      state: 'State Scheme',
      joint: 'Central + State',
      allBeneficiaries: 'All Beneficiaries',
      clearFilters: 'Reset Filters',
      showingCount: 'verified schemes',
      noResults: 'No verified schemes match your current filters. Try clearing filters or asking BhashaSetu.',
      bookmark: 'Save',
      bookmarked: 'Saved',
      viewDetails: 'View Details',
      backToSchemes: 'Back to Explore Schemes',
      description: 'Overview',
      benefits: 'Verified Benefits',
      eligibility: 'Eligibility Criteria',
      requiredDocuments: 'Required Documents',
      applicationSteps: 'How to Apply',
      officialLinks: 'Official Government Portals',
      applyOfficial: 'Open Official Application Portal',
      viewSource: 'View Official Source',
      lastVerified: 'Last verified',
      askAboutScheme: 'Ask BhashaSetu about this scheme',
      checkEligibilityNow: 'Check My Eligibility',
      disclaimer: 'Information is summarized from official portals. Always confirm final deadlines and norms on the official government website before applying.',
    },
    eligibility: {
      badgeRuleEngine: 'Deterministic Rule Engine',
      liveStatutoryDb: 'Verified Scheme Criteria',
      pageTitle: 'Civic Eligibility Evaluation',
      pageSubtitle: 'Answer 5 simple questions to see Central and State schemes you may qualify for. No Aadhaar or OTP required.',
      trustTitle: 'Deterministic Rules + AI Explanation',
      trustSubtitle: 'Grounded in Verified Portal Criteria',
      step1Label: 'Step 01',
      step1Title: 'Citizen Profile',
      step1Status: 'Age & Identity',
      step2Label: 'Step 02',
      step2Title: 'Location & Residence',
      step2Status: 'State & District',
      step3Label: 'Step 03',
      step3Title: 'Occupation & Income',
      step3Status: '5 Socio-Economic Inputs',
      step4Label: 'Step 04',
      step4Title: 'Matched Schemes',
      step4Status: 'Live Evaluation Results',
      formTitle: 'Socio-Economic Evaluation Form',
      autoSaving: 'Deterministic Rules',
      q1Label: 'What is your primary state of residence?',
      q1DistrictPlaceholder: 'District (optional, e.g., Bengaluru Urban)',
      q2Label: 'Age Bracket of Primary Applicant',
      q3Label: 'Primary Occupation / Livelihood',
      q4Label: 'Total Family Annual Income (Combined)',
      q5Label: 'Social Category & Affirmative Criteria',
      q5Hint: 'Multi-select applicable tags',
      previousStep: 'Reset Form',
      checkEligibilityBtn: 'Evaluate Eligibility & Explain',
      evaluatingBtn: 'Evaluating Rules...',
      saveAssessmentBtn: 'Save Assessment',
      savedAssessment: 'Assessment Saved',
      privacyTitle: 'Statutory Privacy Assurance',
      privacyBody: 'Your self-declared criteria are used strictly to evaluate verified scheme rules. Never enter Aadhaar numbers, OTPs, or bank PINs.',
      resultsSyncBadge: 'Deterministic Evaluation',
      schemesDetected: 'Schemes Evaluated',
      matchedSummaryPrefix: 'Potentially eligible matches for',
      aiSummaryLabel: 'Explanation:',
      highLikelihood: 'Potentially Eligible',
      actionRequired: 'More Information Required',
      likelyIneligible: 'Likely Not Eligible',
      satisfiedCriteria: 'Satisfied criteria',
      unmetCriteria: 'Unmet criteria',
      missingInfo: 'Additional verification needed',
      nextSteps: 'Recommended next steps',
      viewGuidelines: 'View Guidelines',
      downloadPdfTitle: 'Export Eligibility Summary',
      printPdfBtn: 'Print / Save PDF',
      disclaimer: 'This evaluation is informational and based on self-declared inputs. Final approval rests solely with the respective government department.',
    },
    chat: {
      pageTitle: 'Ask BhashaSetu',
      pageSubtitle: 'Ask about Indian government schemes, documents, or application steps in 7 major Indian languages or mixed language.',
      newChat: 'New Conversation',
      historyTitle: 'Recent Conversations',
      noHistory: 'Your saved conversations will appear here.',
      inputPlaceholder: 'Ask in English, हिंदी, ಕನ್ನಡ, தமிழ், తెలుగు, मराठी, or বাংলা...',
      send: 'Send',
      thinking: 'Checking verified schemes...',
      verifiedSources: 'Verified Official Schemes Referenced',
      suggestedFollowUps: 'Suggested Follow-up Questions',
      starterPromptsTitle: 'Try asking BhashaSetu',
      disclaimer: 'Responses are grounded in BhashaSetu’s verified scheme catalog. Never share Aadhaar, OTPs, or banking passwords.',
    },
    documents: {
      analyserTitle: 'Document Analyser',
      analyserSubtitle: 'Upload a government notice, circular, application form, or scheme leaflet (PDF, JPG, PNG up to 10 MB) for a clear structured breakdown.',
      myDocsTitle: 'My Documents',
      myDocsSubtitle: 'Review your uploaded documents, structured analyses, and ask follow-up questions.',
      dropzoneTitle: 'Drop a PDF or image here, or browse your device',
      dropzoneSubtitle: 'Supported: PDF, JPG, JPEG, PNG • Max 10 MB • Private to your account',
      selectFileBtn: 'Choose Document',
      analyseBtn: 'Analyse Document',
      analysingBtn: 'Analysing with Gemini...',
      summaryTitle: 'Document Summary',
      explicitlyStatedTitle: 'Explicitly Stated in Document',
      importantInfo: 'Important Information',
      datesAndDeadlines: 'Dates & Deadlines Mentioned',
      eligibilityReqs: 'Eligibility Requirements Mentioned',
      requiredDocs: 'Required Documents Listed',
      instructions: 'Explicit Instructions',
      aiGuidanceTitle: 'AI Plain-Language Interpretation & Next Steps',
      plainExplanation: 'Plain-Language Explanation',
      nextSteps: 'Actionable Next Steps',
      notFoundTitle: 'Not Found in Document',
      followUpTitle: 'Ask a Follow-up Question About This Document',
      followUpPlaceholder: 'Ask anything about deadlines, forms, or next steps in your language...',
      askFollowUpBtn: 'Ask',
      noDocumentsYet: 'You have not analysed any documents yet.',
      uploadFirstDoc: 'Upload Your First Document',
      deleteDoc: 'Delete',
      viewReport: 'View Analysis',
      authenticityLabel: 'Important Notice',
    },
    profile: {
      pageTitle: 'Citizen Profile & Preferences',
      pageSubtitle: 'Manage your language, location, accessibility settings, saved schemes, and eligibility history.',
      accountSection: 'Account & Identity',
      preferencesSection: 'Language & Accessibility',
      savedSchemesSection: 'Saved Schemes',
      assessmentsSection: 'Saved Eligibility Assessments',
      displayName: 'Display Name',
      homeState: 'Home State',
      district: 'District',
      preferredLang: 'Preferred Language',
      savePreferences: 'Save Preferences',
      savedSuccess: 'Preferences saved.',
      signOut: 'Sign Out',
      upgradeGuestPrompt: 'You are using Guest Access. Sign in with Google or Email to sync your bookmarks, chats, and documents across devices.',
      noBookmarks: 'No bookmarked schemes yet. Explore schemes to save them here.',
      noAssessments: 'No saved eligibility assessments yet.',
    },
    footer: {
      trustLine: 'BhashaSetu • Grounded in official Indian government portals • Privacy-first guidance',
      nationalPortal: 'National Portal (india.gov.in)',
      digitalIndia: 'Digital India',
      privacyLink: 'Privacy & Disclaimer',
    },
    enhancements: {
      voiceStart: 'Speak query',
      voiceListening: 'Listening...',
      listen: 'Listen',
      stopListening: 'Stop',
      checklistBtn: 'Checklist & Print',
      checklistTitle: 'Application Checklist',
      docsReady: 'ready',
      copyChecklist: 'Copy Text',
      copied: 'Copied',
      shareChecklist: 'Share',
      compareAdd: 'Compare',
      compareAdded: 'Selected',
      compareTitle: 'Compare Verified Schemes',
      compareSubtitle: 'Side-by-side comparison of verified benefits, eligibility, and required documents.',
      compareNow: 'Compare Schemes',
      clearSelection: 'Clear',
      maxCompareNote: 'Select up to 3 schemes',
      installApp: 'Install App',
      installIOS: 'Install on iOS',
      installIOSTitle: 'Install BhashaSetu on iPhone / iPad',
      installIOSStep1: 'Tap the Share button in the Safari toolbar.',
      installIOSStep2: 'Scroll down and tap Add to Home Screen.',
      offlineBanner: 'Offline Mode — Browsing cached verified schemes.',
      close: 'Close',
    },
  },
  hi: {
    brand: {
      name: 'भाषासेतु',
      badge: 'नागरिक पोर्टल',
      tagline: 'आपकी भाषा। आपके अधिकार। आपकी पहुँच।',
    },
    nav: {
      home: 'होम',
      exploreSchemes: 'योजनाएं खोजें',
      askBhashaSetu: 'भाषासेतु से पूछें',
      documentAnalyser: 'दस्तावेज़ विश्लेषक',
      eligibilityChecker: 'पात्रता जांच',
      myDocuments: 'मेरे दस्तावेज़',
      profile: 'प्रोफ़ाइल',
      citizenPortal: 'नागरिक पोर्टल',
      guestBadge: 'अतिथि मोड',
      signedInBadge: 'लॉग इन',
      signIn: 'साइन इन',
    },
    accessibility: {
      standardText: 'सामान्य अक्षर आकार',
      largeText: 'बड़ा अक्षर आकार',
      contrastMode: 'उच्च कंट्रास्ट मोड',
      darkMode: 'डार्क मोड',
      lightMode: 'लाइट मोड',
    },
    onboarding: {
      welcomeTitle: 'भाषासेतु में आपका स्वागत है',
      welcomeSubtitle: 'अंग्रेज़ी, हिंदी या कन्नड़ में सत्यापित सरकारी योजनाएं खोजें, पात्रता जांचें और सरकारी दस्तावेज़ सरल भाषा में समझें।',
      chooseLanguage: 'अपनी पसंदीदा भाषा चुनें',
      continueGoogle: 'Google के साथ जारी रखें',
      continueGuest: 'अतिथि के रूप में जारी रखें',
      emailSignIn: 'ईमेल से साइन इन करें',
      emailSignUp: 'खाता बनाएं',
      emailLabel: 'ईमेल पता',
      passwordLabel: 'पासवर्ड (कम से कम 6 अक्षर)',
      nameLabel: 'पूरा नाम',
      submitSignIn: 'साइन इन करें',
      submitSignUp: 'खाता बनाएं',
      switchToSignUp: 'नए उपयोगकर्ता हैं? खाता बनाएं',
      switchToSignIn: 'पहले से खाता है? साइन इन करें',
      privacyNote: 'हम कभी भी आधार नंबर, ओटीपी या बैंक पासवर्ड नहीं मांगते।',
      guestModeActiveNote: 'अतिथि मोड से आप तुरंत उपयोग शुरू कर सकते हैं। सभी डिवाइस पर डेटा सहेजने के लिए कभी भी साइन इन करें।',
    },
    home: {
      heroEyebrow: 'बहुभाषी भारतीय नागरिक सेवा मार्गदर्शक',
      heroTitle: 'सरकारी योजनाएं और दस्तावेज़, अब आपकी अपनी भाषा में।',
      heroSubtitle: 'सत्यापित केंद्र व राज्य योजनाएं खोजें, नियम-आधारित पात्रता जांचें, या किसी भी सरकारी नोटिस को सरल भाषा में समझें।',
      searchPlaceholder: 'योजनाएं खोजें / Search schemes / ಯೋಜನೆಗಳನ್ನು ಹುಡುಕಿ...',
      searchButton: 'खोजें',
      quickActionsTitle: 'नागरिक सेवाएं',
      qaExploreTitle: 'योजनाएं खोजें',
      qaExploreDesc: 'श्रेणी, राज्य और लाभार्थी वर्ग के अनुसार सत्यापित योजनाएं देखें।',
      qaAskTitle: 'भाषासेतु से पूछें',
      qaAskDesc: 'हिंदी, अंग्रेज़ी, कन्नड़ या मिश्रित भाषा में सीधे प्रश्न पूछें।',
      qaDocTitle: 'दस्तावेज़ विश्लेषक',
      qaDocDesc: 'पीडीएफ या फोटो अपलोड कर मुख्य तिथियां, नियम और अगले कदम जानें।',
      qaEligTitle: 'पात्रता जांच',
      qaEligDesc: '5 सरल प्रश्नों के उत्तर देकर संभावित पात्र योजनाएं देखें।',
      popularSchemesTitle: 'लोकप्रिय सत्यापित योजनाएं',
      popularSchemesSub: 'आधिकारिक सरकारी पोर्टल लिंक और सत्यापन तिथि के साथ संकलित।',
      viewAllSchemes: 'सभी योजनाएं देखें',
      recommendedTitle: 'आपके लिए अनुशंसित योजनाएं',
      recommendedSub: 'आपके चयनित राज्य और प्रोफ़ाइल के आधार पर।',
      verifiedCatalogNote: 'प्रत्येक योजना में आधिकारिक पोर्टल लिंक और सत्यापन तिथि शामिल है।',
    },
    schemes: {
      pageTitle: 'सत्यापित सरकारी योजनाएं खोजें',
      pageSubtitle: 'आधिकारिक पोर्टल से संकलित केंद्र और राज्य सरकार की योजनाएं फ़िल्टर करें।',
      searchPlaceholder: 'योजना का नाम, लाभ या मंत्रालय खोजें...',
      allCategories: 'सभी श्रेणियां',
      allStates: 'सभी राज्य',
      allLevels: 'सभी स्तर',
      central: 'केंद्रीय योजना',
      state: 'राज्य योजना',
      joint: 'केंद्र + राज्य',
      allBeneficiaries: 'सभी लाभार्थी',
      clearFilters: 'फ़िल्टर हटाएं',
      showingCount: 'सत्यापित योजनाएं',
      noResults: 'आपके फ़िल्टर के अनुसार कोई सत्यापित योजना नहीं मिली।',
      bookmark: 'सहेजें',
      bookmarked: 'सहेजा गया',
      viewDetails: 'विवरण देखें',
      backToSchemes: 'योजना सूची पर वापस जाएं',
      description: 'योजना का परिचय',
      benefits: 'सत्यापित लाभ',
      eligibility: 'पात्रता मानदंड',
      requiredDocuments: 'आवश्यक दस्तावेज़',
      applicationSteps: 'आवेदन की प्रक्रिया',
      officialLinks: 'आधिकारिक सरकारी पोर्टल',
      applyOfficial: 'आधिकारिक आवेदन पोर्टल खोलें',
      viewSource: 'आधिकारिक स्रोत देखें',
      lastVerified: 'अंतिम सत्यापन',
      askAboutScheme: 'इस योजना के बारे में पूछें',
      checkEligibilityNow: 'अपनी पात्रता जांचें',
      disclaimer: 'यह जानकारी आधिकारिक पोर्टलों से संकलित है। आवेदन से पहले हमेशा आधिकारिक वेबसाइट पर अंतिम तिथि और शर्तें जांचें।',
    },
    eligibility: {
      badgeRuleEngine: 'नियम-आधारित पात्रता इंजन',
      liveStatutoryDb: 'सत्यापित मानदंड',
      pageTitle: 'अपनी पात्रता जांचें',
      pageSubtitle: 'केंद्र और राज्य की संभावित योजनाओं को जानने के लिए 5 सरल प्रश्नों के उत्तर दें। आधार या ओटीपी की आवश्यकता नहीं।',
      trustTitle: 'नियम-आधारित जांच + एआई व्याख्या',
      trustSubtitle: 'सत्यापित पोर्टल मानदंडों पर आधारित',
      step1Label: 'चरण 01',
      step1Title: 'नागरिक विवरण',
      step1Status: 'आयु व श्रेणी',
      step2Label: 'चरण 02',
      step2Title: 'राज्य और निवास',
      step2Status: 'राज्य व जिला',
      step3Label: 'चरण 03',
      step3Title: 'व्यवसाय और आय',
      step3Status: '5 मुख्य विवरण',
      step4Label: 'चरण 04',
      step4Title: 'पात्र योजनाएं',
      step4Status: 'तुरंत परिणाम नीचे',
      formTitle: 'सामाजिक-आर्थिक पात्रता फ़ॉर्म',
      autoSaving: 'सत्यापित नियम',
      q1Label: 'आपका मुख्य निवास राज्य कौन सा है?',
      q1DistrictPlaceholder: 'जिला (वैकल्पिक, जैसे बेंगलुरु शहरी)',
      q2Label: 'मुख्य आवेदक की आयु सीमा',
      q3Label: 'मुख्य व्यवसाय / आजीविका',
      q4Label: 'परिवार की कुल वार्षिक आय',
      q5Label: 'सामाजिक वर्ग और विशेष श्रेणी',
      q5Hint: 'लागू होने वाले सभी विकल्प चुनें',
      previousStep: 'फ़ॉर्म रीसेट करें',
      checkEligibilityBtn: 'पात्रता जांचें और व्याख्या पाएं',
      evaluatingBtn: 'जांच हो रही है...',
      saveAssessmentBtn: 'मूल्यांकन सहेजें',
      savedAssessment: 'मूल्यांकन सहेजा गया',
      privacyTitle: 'गोपनीयता आश्वासन',
      privacyBody: 'आपकी जानकारी केवल सत्यापित योजना नियमों से मिलान करने के लिए उपयोग की जाती है। कृपया आधार नंबर, ओटीपी या बैंक पिन दर्ज न करें।',
      resultsSyncBadge: 'नियम-आधारित परिणाम',
      schemesDetected: 'योजनाओं का मूल्यांकन',
      matchedSummaryPrefix: 'संभावित पात्र योजनाएं:',
      aiSummaryLabel: 'सरल व्याख्या:',
      highLikelihood: 'संभावित रूप से पात्र',
      actionRequired: 'अतिरिक्त जानकारी आवश्यक',
      likelyIneligible: 'संभवतः अपात्र',
      satisfiedCriteria: 'पूर्ण मानदंड',
      unmetCriteria: 'अपूर्ण मानदंड',
      missingInfo: 'अतिरिक्त सत्यापन आवश्यक',
      nextSteps: 'अगले कदम',
      viewGuidelines: 'दिशा-निर्देश देखें',
      downloadPdfTitle: 'पात्रता सारांश सहेजें',
      printPdfBtn: 'प्रिंट / पीडीएफ',
      disclaimer: 'यह मूल्यांकन केवल मार्गदर्शन के लिए है। अंतिम स्वीकृति संबंधित सरकारी विभाग द्वारा ही की जाती है।',
    },
    chat: {
      pageTitle: 'भाषासेतु से पूछें',
      pageSubtitle: 'हिंदी, अंग्रेज़ी, कन्नड़ या मिश्रित भाषा में सरकारी योजनाओं और दस्तावेज़ों के बारे में पूछें।',
      newChat: 'नई बातचीत',
      historyTitle: 'पिछली बातचीत',
      noHistory: 'आपकी सहेजी गई बातचीत यहाँ दिखाई देगी।',
      inputPlaceholder: 'अपना प्रश्न हिंदी, English या ಕನ್ನಡ में लिखें...',
      send: 'भेजें',
      thinking: 'सत्यापित योजनाओं की जांच हो रही है...',
      verifiedSources: 'संदर्भित सत्यापित योजनाएं',
      suggestedFollowUps: 'संबंधित अगले प्रश्न',
      starterPromptsTitle: 'उदाहरण प्रश्न आज़माएं',
      disclaimer: 'उत्तर भाषासेतु के सत्यापित योजना डेटा पर आधारित हैं। आधार, ओटीपी या बैंक पासवर्ड साझा न करें।',
    },
    documents: {
      analyserTitle: 'दस्तावेज़ विश्लेषक',
      analyserSubtitle: 'सरकारी नोटिस, परिपत्र या आवेदन प्रपत्र (PDF, JPG, PNG, अधिकतम 10 MB) अपलोड कर सरल विश्लेषण प्राप्त करें।',
      myDocsTitle: 'मेरे दस्तावेज़',
      myDocsSubtitle: 'अपने अपलोड किए गए दस्तावेज़ और उनका विश्लेषण देखें।',
      dropzoneTitle: 'यहाँ PDF या छवि फ़ाइल छोड़ें, या डिवाइस से चुनें',
      dropzoneSubtitle: 'समर्थित: PDF, JPG, JPEG, PNG • अधिकतम 10 MB • केवल आपके खाते के लिए निजी',
      selectFileBtn: 'दस्तावेज़ चुनें',
      analyseBtn: 'विश्लेषण करें',
      analysingBtn: 'Gemini विश्लेषण कर रहा है...',
      summaryTitle: 'दस्तावेज़ सारांश',
      explicitlyStatedTitle: 'दस्तावेज़ में स्पष्ट रूप से उल्लिखित',
      importantInfo: 'महत्वपूर्ण जानकारी',
      datesAndDeadlines: 'उल्लिखित तिथियां और अंतिम तिथि',
      eligibilityReqs: 'उल्लिखित पात्रता शर्तें',
      requiredDocs: 'आवश्यक दस्तावेज़ सूची',
      instructions: 'स्पष्ट निर्देश',
      aiGuidanceTitle: 'एआई सरल व्याख्या और अगले कदम',
      plainExplanation: 'सरल भाषा में व्याख्या',
      nextSteps: 'कार्यान्वयन योग्य अगले कदम',
      notFoundTitle: 'दस्तावेज़ में नहीं मिला',
      followUpTitle: 'इस दस्तावेज़ के बारे में प्रश्न पूछें',
      followUpPlaceholder: 'तिथि, दस्तावेज़ या अगले कदम के बारे में पूछें...',
      askFollowUpBtn: 'पूछें',
      noDocumentsYet: 'अभी तक कोई दस्तावेज़ विश्लेषित नहीं किया गया है।',
      uploadFirstDoc: 'पहला दस्तावेज़ अपलोड करें',
      deleteDoc: 'हटाएं',
      viewReport: 'रिपोर्ट देखें',
      authenticityLabel: 'महत्वपूर्ण सूचना',
    },
    profile: {
      pageTitle: 'नागरिक प्रोफ़ाइल और प्राथमिकताएं',
      pageSubtitle: 'अपनी भाषा, राज्य, एक्सेसिबिलिटी, सहेजी गई योजनाएं और मूल्यांकन इतिहास प्रबंधित करें।',
      accountSection: 'खाता और पहचान',
      preferencesSection: 'भाषा और सुविधाएं',
      savedSchemesSection: 'सहेजी गई योजनाएं',
      assessmentsSection: 'सहेजे गए पात्रता मूल्यांकन',
      displayName: 'नाम',
      homeState: 'गृह राज्य',
      district: 'जिला',
      preferredLang: 'पसंदीदा भाषा',
      savePreferences: 'प्राथमिकताएं सहेजें',
      savedSuccess: 'प्राथमिकताएं सहेजी गईं।',
      signOut: 'साइन आउट',
      upgradeGuestPrompt: 'आप अतिथि मोड में हैं। सभी डिवाइस पर डेटा सहेजने के लिए Google या ईमेल से साइन इन करें।',
      noBookmarks: 'अभी तक कोई योजना सहेजी नहीं गई है।',
      noAssessments: 'अभी तक कोई पात्रता मूल्यांकन सहेजा नहीं गया है।',
    },
    footer: {
      trustLine: 'भाषासेतु • आधिकारिक भारतीय सरकारी पोर्टलों पर आधारित • गोपनीयता-सुरक्षित मार्गदर्शन',
      nationalPortal: 'राष्ट्रीय पोर्टल (india.gov.in)',
      digitalIndia: 'डिजिटल इंडिया',
      privacyLink: 'गोपनीयता एवं अस्वीकरण',
    },
    enhancements: {
      voiceStart: 'बोलकर पूछें',
      voiceListening: 'सुन रहे हैं...',
      listen: 'सुनें',
      stopListening: 'रोकें',
      checklistBtn: 'चेकलिस्ट व प्रिंट',
      checklistTitle: 'आवेदन चेकलिस्ट',
      docsReady: 'तैयार',
      copyChecklist: 'कॉपी करें',
      copied: 'कॉपी किया गया',
      shareChecklist: 'साझा करें',
      compareAdd: 'तुलना करें',
      compareAdded: 'चयनित',
      compareTitle: 'सत्यापित योजनाओं की तुलना',
      compareSubtitle: 'लाभ, पात्रता और आवश्यक दस्तावेज़ों की साथ-साथ तुलना करें।',
      compareNow: 'तुलना देखें',
      clearSelection: 'हटाएं',
      maxCompareNote: 'अधिकतम 3 योजनाएं चुनें',
      installApp: 'ऐप इंस्टॉल करें',
      installIOS: 'iOS पर इंस्टॉल करें',
      installIOSTitle: 'iPhone / iPad पर भाषासेतु इंस्टॉल करें',
      installIOSStep1: 'Safari टूलबार में Share बटन पर टैप करें।',
      installIOSStep2: 'नीचे स्क्रॉल करें और Add to Home Screen चुनें।',
      offlineBanner: 'ऑफ़लाइन मोड — कैश्ड सत्यापित योजनाएं दिखाई जा रही हैं।',
      close: 'बंद करें',
    },
  },
  kn: {
    brand: {
      name: 'ಭಾಷಾಸೇತು',
      badge: 'ನಾಗರಿಕ ಪೋರ್ಟಲ್',
      tagline: 'ನಿಮ್ಮ ಭಾಷೆ. ನಿಮ್ಮ ಹಕ್ಕುಗಳು. ನಿಮ್ಮ ಪ್ರವೇಶ.',
    },
    nav: {
      home: 'ಮುಖಪುಟ',
      exploreSchemes: 'ಯೋಜನೆಗಳು',
      askBhashaSetu: 'ಭಾಷಾಸೇತು ಕೇಳಿ',
      documentAnalyser: 'ದಾಖಲೆ ವಿಶ್ಲೇಷಕ',
      eligibilityChecker: 'ಅರ್ಹತೆ ಪರಿಶೀಲನೆ',
      myDocuments: 'ನನ್ನ ದಾಖಲೆಗಳು',
      profile: 'ಪ್ರೊಫೈಲ್',
      citizenPortal: 'ನಾಗರಿಕ ಪೋರ್ಟಲ್',
      guestBadge: 'ಅತಿಥಿ ಪ್ರವೇಶ',
      signedInBadge: 'ಲಾಗಿನ್ ಆಗಿದೆ',
      signIn: 'ಸೈನ್ ಇನ್',
    },
    accessibility: {
      standardText: 'ಸಾಮಾನ್ಯ ಅಕ್ಷರ ಗಾತ್ರ',
      largeText: 'ದೊಡ್ಡ ಅಕ್ಷರ ಗಾತ್ರ',
      contrastMode: 'ಹೆಚ್ಚಿನ ಕಾಂಟ್ರಾಸ್ಟ್ ಮೋಡ್',
      darkMode: 'ಡಾರ್ಕ್ ಮೋಡ್',
      lightMode: 'ಲೈಟ್ ಮೋಡ್',
    },
    onboarding: {
      welcomeTitle: 'ಭಾಷಾಸೇತುಗೆ ಸ್ವಾಗತ',
      welcomeSubtitle: 'ಕನ್ನಡ, ಹಿಂದಿ ಅಥವಾ ಇಂಗ್ಲಿಷ್‌ನಲ್ಲಿ ಪರಿಶೀಲಿಸಿದ ಸರ್ಕಾರಿ ಯೋಜನೆಗಳನ್ನು ಹುಡುಕಿ, ಅರ್ಹತೆ ಪರಿಶೀಲಿಸಿ ಮತ್ತು ಅಧಿಕೃತ ದಾಖಲೆಗಳನ್ನು ಸುಲಭವಾಗಿ ಅರ್ಥಮಾಡಿಕೊಳ್ಳಿ.',
      chooseLanguage: 'ನಿಮ್ಮ ಆದ್ಯತೆಯ ಭಾಷೆಯನ್ನು ಆಯ್ಕೆಮಾಡಿ',
      continueGoogle: 'Google ಮೂಲಕ ಮುಂದುವರಿಯಿರಿ',
      continueGuest: 'ಅತಿಥಿಯಾಗಿ ಮುಂದುವರಿಯಿರಿ',
      emailSignIn: 'ಇಮೇಲ್ ಮೂಲಕ ಸೈನ್ ಇನ್',
      emailSignUp: 'ಖಾತೆ ತೆರೆಯಿರಿ',
      emailLabel: 'ಇಮೇಲ್ ವಿಳಾಸ',
      passwordLabel: 'ಪಾಸ್‌ವರ್ಡ್ (ಕನಿಷ್ಠ 6 ಅಕ್ಷರಗಳು)',
      nameLabel: 'ಪೂರ್ಣ ಹೆಸರು',
      submitSignIn: 'ಸೈನ್ ಇನ್ ಮಾಡಿ',
      submitSignUp: 'ಖಾತೆ ರಚಿಸಿ',
      switchToSignUp: 'ಹೊಸ ಬಳಕೆದಾರರೇ? ಖಾತೆ ರಚಿಸಿ',
      switchToSignIn: 'ಈಗಾಗಲೇ ಖಾತೆ ಇದೆಯೇ? ಸೈನ್ ಇನ್ ಮಾಡಿ',
      privacyNote: 'ನಾವು ಎಂದಿಗೂ ಆಧಾರ್ ಸಂಖ್ಯೆ, OTP ಅಥವಾ ಬ್ಯಾಂಕ್ ಪಾಸ್‌ವರ್ಡ್ ಕೇಳುವುದಿಲ್ಲ.',
      guestModeActiveNote: 'ಅತಿಥಿ ಮೋಡ್‌ನಲ್ಲಿ ತಕ್ಷಣ ಬಳಸಬಹುದು. ನಿಮ್ಮ ಡೇಟಾವನ್ನು ಸಿಂಕ್ ಮಾಡಲು ಯಾವಾಗ ಬೇಕಾದರೂ ಸೈನ್ ಇನ್ ಮಾಡಿ.',
    },
    home: {
      heroEyebrow: 'ಬಹುಭಾಷಾ ಭಾರತೀಯ ನಾಗರಿಕ ಸೇವಾ ಮಾರ್ಗದರ್ಶಿ',
      heroTitle: 'ಸರ್ಕಾರಿ ಯೋಜನೆಗಳು ಮತ್ತು ದಾಖಲೆಗಳು, ನಿಮ್ಮ ಭಾಷೆಯಲ್ಲಿ ಸ್ಪಷ್ಟವಾಗಿ.',
      heroSubtitle: 'ಪರಿಶೀಲಿಸಿದ ಕೇಂದ್ರ ಮತ್ತು ರಾಜ್ಯ ಯೋಜನೆಗಳನ್ನು ಹುಡುಕಿ, ಅರ್ಹತೆಯನ್ನು ಪರಿಶೀಲಿಸಿ ಅಥವಾ ಅಧಿಕೃತ ದಾಖಲೆಗಳನ್ನು ಸರಳ ಕನ್ನಡದಲ್ಲಿ ಅರ್ಥಮಾಡಿಕೊಳ್ಳಿ.',
      searchPlaceholder: 'ಯೋಜನೆಗಳನ್ನು ಹುಡುಕಿ / Search schemes / योजनाएं खोजें...',
      searchButton: 'ಹುಡುಕಿ',
      quickActionsTitle: 'ನಾಗರಿಕ ಸೇವೆಗಳು',
      qaExploreTitle: 'ಯೋಜನೆಗಳನ್ನು ಅನ್ವೇಷಿಸಿ',
      qaExploreDesc: 'ವರ್ಗ, ರಾಜ್ಯ ಮತ್ತು ಫಲಾನುಭವಿಗಳ ಪ್ರಕಾರ ಪರಿಶೀಲಿಸಿದ ಯೋಜನೆಗಳನ್ನು ಫಿಲ್ಟರ್ ಮಾಡಿ.',
      qaAskTitle: 'ಭಾಷಾಸೇತು ಕೇಳಿ',
      qaAskDesc: 'ಕನ್ನಡ, ಹಿಂದಿ, ಇಂಗ್ಲಿಷ್ ಅಥವಾ ಮಿಶ್ರ ಭಾಷೆಯಲ್ಲಿ ಪ್ರಶ್ನೆಗಳನ್ನು ಕೇಳಿ.',
      qaDocTitle: 'ದಾಖಲೆ ವಿಶ್ಲೇಷಕ',
      qaDocDesc: 'PDF ಅಥವಾ ಫೋಟೋ ಅಪ್‌ಲೋಡ್ ಮಾಡಿ ಕೊನೆಯ ದಿನಾಂಕ, ನಿಯಮ ಮತ್ತು ಹಂತಗಳನ್ನು ತಿಳಿಯಿರಿ.',
      qaEligTitle: 'ಅರ್ಹತೆ ಪರಿಶೀಲನೆ',
      qaEligDesc: '5 ಸರಳ ಪ್ರಶ್ನೆಗಳಿಗೆ ಉತ್ತರಿಸಿ ನಿಮಗೆ ಸೂಕ್ತವಾದ ಯೋಜನೆಗಳನ್ನು ನೋಡಿ.',
      popularSchemesTitle: 'ಜನಪ್ರಿಯ ಪರಿಶೀಲಿಸಿದ ಯೋಜನೆಗಳು',
      popularSchemesSub: 'ಅಧಿಕೃತ ಸರ್ಕಾರಿ ಪೋರ್ಟಲ್ ಲಿಂಕ್ ಮತ್ತು ಪರಿಶೀಲನಾ ದಿನಾಂಕದೊಂದಿಗೆ ಸಂಗ್ರಹಿಸಲಾಗಿದೆ.',
      viewAllSchemes: 'ಎಲ್ಲಾ ಯೋಜನೆಗಳನ್ನು ನೋಡಿ',
      recommendedTitle: 'ನಿಮ್ಮ ಪ್ರೊಫೈಲ್‌ಗೆ ಶಿಫಾರಸು ಮಾಡಲಾದವು',
      recommendedSub: 'ನಿಮ್ಮ ಆಯ್ದ ರಾಜ್ಯ ಮತ್ತು ಆದ್ಯತೆಗಳಿಗೆ ಅನುಗುಣವಾಗಿ.',
      verifiedCatalogNote: 'ಪ್ರತಿ ಯೋಜನೆಯು ಅಧಿಕೃತ ಸರ್ಕಾರಿ ಪೋರ್ಟಲ್ ಲಿಂಕ್ ಮತ್ತು ಪರಿಶೀಲನಾ ದಿನಾಂಕವನ್ನು ಒಳಗೊಂಡಿದೆ.',
    },
    schemes: {
      pageTitle: 'ಪರಿಶೀಲಿಸಿದ ಸರ್ಕಾರಿ ಯೋಜನೆಗಳನ್ನು ಅನ್ವೇಷಿಸಿ',
      pageSubtitle: 'ಅಧಿಕೃತ ಪೋರ್ಟಲ್‌ಗಳಿಂದ ಸಂಗ್ರಹಿಸಿದ ಕೇಂದ್ರ ಮತ್ತು ರಾಜ್ಯ ಯೋಜನೆಗಳನ್ನು ಹುಡುಕಿ.',
      searchPlaceholder: 'ಯೋಜನೆ ಹೆಸರು, ಪ್ರಯೋಜನ ಅಥವಾ ಇಲಾಖೆ ಹುಡುಕಿ...',
      allCategories: 'ಎಲ್ಲಾ ವರ್ಗಗಳು',
      allStates: 'ಎಲ್ಲಾ ರಾಜ್ಯಗಳು',
      allLevels: 'ಎಲ್ಲಾ ಹಂತಗಳು',
      central: 'ಕೇಂದ್ರ ಯೋಜನೆ',
      state: 'ರಾಜ್ಯ ಯೋಜನೆ',
      joint: 'ಕೇಂದ್ರ + ರಾಜ್ಯ',
      allBeneficiaries: 'ಎಲ್ಲಾ ಫಲಾನುಭವಿಗಳು',
      clearFilters: 'ಫಿಲ್ಟರ್ ತೆರವುಗೊಳಿಸಿ',
      showingCount: 'ಪರಿಶೀಲಿಸಿದ ಯೋಜನೆಗಳು',
      noResults: 'ನಿಮ್ಮ ಫಿಲ್ಟರ್‌ಗೆ ಹೊಂದುವ ಯೋಜನೆಗಳು ಕಂಡುಬಂದಿಲ್ಲ.',
      bookmark: 'ಉಳಿಸಿ',
      bookmarked: 'ಉಳಿಸಲಾಗಿದೆ',
      viewDetails: 'ವಿವರ ನೋಡಿ',
      backToSchemes: 'ಯೋಜನೆಗಳ ಪಟ್ಟಿಗೆ ಹಿಂತಿರುಗಿ',
      description: 'ಪರಿಚಯ',
      benefits: 'ಪರಿಶೀಲಿಸಿದ ಪ್ರಯೋಜನಗಳು',
      eligibility: 'ಅರ್ಹತಾ ಮಾನದಂಡಗಳು',
      requiredDocuments: 'ಅಗತ್ಯವಿರುವ ದಾಖಲೆಗಳು',
      applicationSteps: 'ಅರ್ಜಿ ಸಲ್ಲಿಸುವ ವಿಧಾನ',
      officialLinks: 'ಅಧಿಕೃತ ಸರ್ಕಾರಿ ಪೋರ್ಟಲ್‌ಗಳು',
      applyOfficial: 'ಅಧಿಕೃತ ಅರ್ಜಿ ಪೋರ್ಟಲ್ ತೆರೆಯಿರಿ',
      viewSource: 'ಅಧಿಕೃತ ಮೂಲ ನೋಡಿ',
      lastVerified: 'ಕೊನೆಯ ಪರಿಶೀಲನೆ',
      askAboutScheme: 'ಈ ಯೋಜನೆಯ ಬಗ್ಗೆ ಕೇಳಿ',
      checkEligibilityNow: 'ನನ್ನ ಅರ್ಹತೆ ಪರಿಶೀಲಿಸಿ',
      disclaimer: 'ಮಾಹಿತಿಯನ್ನು ಅಧಿಕೃತ ಪೋರ್ಟಲ್‌ಗಳಿಂದ ಸಂಗ್ರಹಿಸಲಾಗಿದೆ. ಅರ್ಜಿ ಸಲ್ಲಿಸುವ ಮೊದಲು ಅಧಿಕೃತ ವೆಬ್‌ಸೈಟ್‌ನಲ್ಲಿ ವಿವರಗಳನ್ನು ಖಚಿತಪಡಿಸಿಕೊಳ್ಳಿ.',
    },
    eligibility: {
      badgeRuleEngine: 'ನಿಯಮ-ಆಧಾರಿತ ಅರ್ಹತಾ ಎಂಜಿನ್',
      liveStatutoryDb: 'ಪರಿಶೀಲಿಸಿದ ಮಾನದಂಡಗಳು',
      pageTitle: 'ನಾಗರಿಕ ಅರ್ಹತೆ ಮೌಲ್ಯಮಾಪನ',
      pageSubtitle: 'ನಿಮಗೆ ಅನ್ವಯವಾಗುವ ಕೇಂದ್ರ ಮತ್ತು ರಾಜ್ಯ ಯೋಜನೆಗಳನ್ನು ತಿಳಿಯಲು 5 ಸರಳ ಪ್ರಶ್ನೆಗಳಿಗೆ ಉತ್ತರಿಸಿ. ಆಧಾರ್ ಅಥವಾ OTP ಅಗತ್ಯವಿಲ್ಲ.',
      trustTitle: 'ನಿಯಮ-ಆಧಾರಿತ ಪರಿಶೀಲನೆ + AI ವಿವರಣೆ',
      trustSubtitle: 'ಪರಿಶೀಲಿಸಿದ ಪೋರ್ಟಲ್ ನಿಯಮಗಳಿಗೆ ಅನುಗುಣವಾಗಿದೆ',
      step1Label: 'ಹಂತ 01',
      step1Title: 'ನಾಗರಿಕ ವಿವರ',
      step1Status: 'ವಯಸ್ಸು ಮತ್ತು ವರ್ಗ',
      step2Label: 'ಹಂತ 02',
      step2Title: 'ಸ್ಥಳ ಮತ್ತು ನಿವಾಸ',
      step2Status: 'ರಾಜ್ಯ ಮತ್ತು ಜಿಲ್ಲೆ',
      step3Label: 'ಹಂತ 03',
      step3Title: 'ಉದ್ಯೋಗ ಮತ್ತು ಆದಾಯ',
      step3Status: '5 ಸಾಮಾಜಿಕ-ಆರ್ಥಿಕ ವಿವರಗಳು',
      step4Label: 'ಹಂತ 04',
      step4Title: 'ಹೊಂದುವ ಯೋಜನೆಗಳು',
      step4Status: 'ನೇರ ಫಲಿತಾಂಶ ಕೆಳಗಿದೆ',
      formTitle: 'ಸಾಮಾಜಿಕ-ಆರ್ಥಿಕ ಮೌಲ್ಯಮಾಪನ ಫಾರ್ಮ್',
      autoSaving: 'ಪರಿಶೀಲಿಸಿದ ನಿಯಮಗಳು',
      q1Label: 'ನಿಮ್ಮ ಪ್ರಾಥಮಿಕ ನಿವಾಸ ರಾಜ್ಯ ಯಾವುದು?',
      q1DistrictPlaceholder: 'ಜಿಲ್ಲೆ (ಐಚ್ಛಿಕ, ಉದಾ: ಬೆಂಗಳೂರು ನಗರ)',
      q2Label: 'ಪ್ರಾಥಮಿಕ ಅರ್ಜಿದಾರರ ವಯಸ್ಸಿನ ಮಿತಿ',
      q3Label: 'ಪ್ರಾಥಮಿಕ ಉದ್ಯೋಗ / ಜೀವನೋಪಾಯ',
      q4Label: 'ಕುಟುಂಬದ ಒಟ್ಟು ವಾರ್ಷಿಕ ಆದಾಯ',
      q5Label: 'ಸಾಮಾಜಿಕ ವರ್ಗ ಮತ್ತು ವಿಶೇಷ ಮಾನದಂಡಗಳು',
      q5Hint: 'ಅನ್ವಯವಾಗುವ ಎಲ್ಲವನ್ನೂ ಆಯ್ಕೆಮಾಡಿ',
      previousStep: 'ಫಾರ್ಮ್ ಮರುಹೊಂದಿಸಿ',
      checkEligibilityBtn: 'ಅರ್ಹತೆ ಪರಿಶೀಲಿಸಿ ಮತ್ತು ವಿವರಣೆ ಪಡೆಯಿರಿ',
      evaluatingBtn: 'ಪರಿಶೀಲಿಸಲಾಗುತ್ತಿದೆ...',
      saveAssessmentBtn: 'ಮೌಲ್ಯಮಾಪನ ಉಳಿಸಿ',
      savedAssessment: 'ಮೌಲ್ಯಮಾಪನ ಉಳಿಸಲಾಗಿದೆ',
      privacyTitle: 'ಗೌಪ್ಯತೆ ಭರವಸೆ',
      privacyBody: 'ನಿಮ್ಮ ವಿವರಗಳನ್ನು ಪರಿಶೀಲಿಸಿದ ಯೋಜನಾ ನಿಯಮಗಳೊಂದಿಗೆ ಹೊಂದಿಸಲು ಮಾತ್ರ ಬಳಸಲಾಗುತ್ತದೆ. ಆಧಾರ್ ಸಂಖ್ಯೆ, OTP ಅಥವಾ ಬ್ಯಾಂಕ್ ಪಿನ್ ನೀಡಬೇಡಿ.',
      resultsSyncBadge: 'ನಿಯಮ-ಆಧಾರಿತ ಫಲಿತಾಂಶ',
      schemesDetected: 'ಯೋಜನೆಗಳ ಮೌಲ್ಯಮಾಪನ',
      matchedSummaryPrefix: 'ಸಂಭಾವ್ಯ ಅರ್ಹ ಯೋಜನೆಗಳು:',
      aiSummaryLabel: 'ಸರಳ ಸಾರಾಂಶ:',
      highLikelihood: 'ಸಂಭಾವ್ಯ ಅರ್ಹತೆ',
      actionRequired: 'ಹೆಚ್ಚಿನ ಮಾಹಿತಿ ಅಗತ್ಯ',
      likelyIneligible: 'ಬಹುಶಃ ಅನರ್ಹ',
      satisfiedCriteria: 'ಪೂರೈಸಿದ ಮಾನದಂಡಗಳು',
      unmetCriteria: 'ಪೂರೈಸದ ಮಾನದಂಡಗಳು',
      missingInfo: 'ಹೆಚ್ಚುವರಿ ಪರಿಶೀಲನೆ ಅಗತ್ಯ',
      nextSteps: 'ಮುಂದಿನ ಹಂತಗಳು',
      viewGuidelines: 'ಮಾರ್ಗಸೂಚಿ ನೋಡಿ',
      downloadPdfTitle: 'ಅರ್ಹತೆ ಸಾರಾಂಶ ಉಳಿಸಿ',
      printPdfBtn: 'ಪ್ರಿಂಟ್ / PDF',
      disclaimer: 'ಈ ಮೌಲ್ಯಮಾಪನವು ಕೇವಲ ಮಾಹಿತಿಗಾಗಿ ಮಾತ್ರ. ಅಂತಿಮ ಅನುಮೋದನೆ ಸಂಬಂಧಿತ ಸರ್ಕಾರಿ ಇಲಾಖೆಗೆ ಸೇರಿದೆ.',
    },
    chat: {
      pageTitle: 'ಭಾಷಾಸೇತು ಕೇಳಿ',
      pageSubtitle: 'ಕನ್ನಡ, ಹಿಂದಿ, ಇಂಗ್ಲಿಷ್ ಅಥವಾ ಮಿಶ್ರ ಭಾಷೆಯಲ್ಲಿ ಸರ್ಕಾರಿ ಯೋಜನೆಗಳು ಮತ್ತು ದಾಖಲೆಗಳ ಬಗ್ಗೆ ಕೇಳಿ.',
      newChat: 'ಹೊಸ ಸಂಭಾಷಣೆ',
      historyTitle: 'ಇತ್ತೀಚಿನ ಸಂಭಾಷಣೆಗಳು',
      noHistory: 'ನಿಮ್ಮ ಉಳಿಸಿದ ಸಂಭಾಷಣೆಗಳು ಇಲ್ಲಿ ಕಾಣಿಸುತ್ತವೆ.',
      inputPlaceholder: 'ನಿಮ್ಮ ಪ್ರಶ್ನೆಯನ್ನು ಕನ್ನಡ, English ಅಥವಾ हिंदी ಯಲ್ಲಿ ಕೇಳಿ...',
      send: 'ಕಳುಹಿಸಿ',
      thinking: 'ಪರಿಶೀಲಿಸಿದ ಯೋಜನೆಗಳನ್ನು ಹುಡುಕಲಾಗುತ್ತಿದೆ...',
      verifiedSources: 'ಉಲ್ಲೇಖಿಸಲಾದ ಪರಿಶೀಲಿಸಿದ ಯೋಜನೆಗಳು',
      suggestedFollowUps: 'ಸೂಚಿಸಲಾದ ಮುಂದಿನ ಪ್ರಶ್ನೆಗಳು',
      starterPromptsTitle: 'ಈ ಪ್ರಶ್ನೆಗಳನ್ನು ಪ್ರಯತ್ನಿಸಿ',
      disclaimer: 'ಉತ್ತರಗಳು ಭಾಷಾಸೇತುವಿನ ಪರಿಶೀಲಿಸಿದ ಯೋಜನಾ ಡೇಟಾವನ್ನು ಆಧರಿಸಿವೆ. ಆಧಾರ್, OTP ಅಥವಾ ಬ್ಯಾಂಕ್ ಪಾಸ್‌ವರ್ಡ್ ಹಂಚಿಕೊಳ್ಳಬೇಡಿ.',
    },
    documents: {
      analyserTitle: 'ದಾಖಲೆ ವಿಶ್ಲೇಷಕ',
      analyserSubtitle: 'ಸರ್ಕಾರಿ ನೋಟಿಸ್, ಸುತ್ತೋಲೆ ಅಥವಾ ಅರ್ಜಿ ನಮೂನೆ (PDF, JPG, PNG, ಗರಿಷ್ಠ 10 MB) ಅಪ್‌ಲೋಡ್ ಮಾಡಿ ಸ್ಪಷ್ಟ ವಿಶ್ಲೇಷಣೆ ಪಡೆಯಿರಿ.',
      myDocsTitle: 'ನನ್ನ ದಾಖಲೆಗಳು',
      myDocsSubtitle: 'ನಿಮ್ಮ ಅಪ್‌ಲೋಡ್ ಮಾಡಿದ ದಾಖಲೆಗಳು ಮತ್ತು ವಿಶ್ಲೇಷಣೆಗಳನ್ನು ಇಲ್ಲಿ ನೋಡಿ.',
      dropzoneTitle: 'PDF ಅಥವಾ ಚಿತ್ರವನ್ನು ಇಲ್ಲಿ ಹಾಕಿ, ಅಥವಾ ಸಾಧನದಿಂದ ಆಯ್ಕೆಮಾಡಿ',
      dropzoneSubtitle: 'ಬೆಂಬಲಿತ: PDF, JPG, JPEG, PNG • ಗರಿಷ್ಠ 10 MB • ನಿಮ್ಮ ಖಾತೆಗೆ ಖಾಸಗಿ',
      selectFileBtn: 'ದಾಖಲೆ ಆಯ್ಕೆಮಾಡಿ',
      analyseBtn: 'ದಾಖಲೆ ವಿಶ್ಲೇಷಿಸಿ',
      analysingBtn: 'Gemini ವಿಶ್ಲೇಷಿಸುತ್ತಿದೆ...',
      summaryTitle: 'ದಾಖಲೆ ಸಾರಾಂಶ',
      explicitlyStatedTitle: 'ದಾಖಲೆಯಲ್ಲಿ ಸ್ಪಷ್ಟವಾಗಿ ಉಲ್ಲೇಖಿಸಿರುವುದು',
      importantInfo: 'ಪ್ರಮುಖ ಮಾಹಿತಿ',
      datesAndDeadlines: 'ದಿನಾಂಕಗಳು ಮತ್ತು ಕೊನೆಯ ದಿನಾಂಕ',
      eligibilityReqs: 'ಅರ್ಹತಾ ಷರತ್ತುಗಳು',
      requiredDocs: 'ಅಗತ್ಯ ದಾಖಲೆಗಳು',
      instructions: 'ಸ್ಪಷ್ಟ ಸೂಚನೆಗಳು',
      aiGuidanceTitle: 'AI ಸರಳ ವಿವರಣೆ ಮತ್ತು ಮುಂದಿನ ಹಂತಗಳು',
      plainExplanation: 'ಸರಳ ಭಾಷಾ ವಿವರಣೆ',
      nextSteps: 'ಕಾರ್ಯಗತಗೊಳಿಸಬಹುದಾದ ಮುಂದಿನ ಹಂತಗಳು',
      notFoundTitle: 'ದಾಖಲೆಯಲ್ಲಿ ಕಂಡುಬಂದಿಲ್ಲ',
      followUpTitle: 'ಈ ದಾಖಲೆಯ ಬಗ್ಗೆ ಮುಂದಿನ ಪ್ರಶ್ನೆ ಕೇಳಿ',
      followUpPlaceholder: 'ದಿನಾಂಕ, ಅರ್ಜಿ ಅಥವಾ ಮುಂದಿನ ಹಂತಗಳ ಬಗ್ಗೆ ಕೇಳಿ...',
      askFollowUpBtn: 'ಕೇಳಿ',
      noDocumentsYet: 'ನೀವು ಇನ್ನೂ ಯಾವುದೇ ದಾಖಲೆಗಳನ್ನು ವಿಶ್ಲೇಷಿಸಿಲ್ಲ.',
      uploadFirstDoc: 'ನಿಮ್ಮ ಮೊದಲ ದಾಖಲೆ ಅಪ್‌ಲೋಡ್ ಮಾಡಿ',
      deleteDoc: 'ಅಳಿಸಿ',
      viewReport: 'ವರದಿ ನೋಡಿ',
      authenticityLabel: 'ಪ್ರಮುಖ ಸೂಚನೆ',
    },
    profile: {
      pageTitle: 'ನಾಗರಿಕ ಪ್ರೊಫೈಲ್ ಮತ್ತು ಆದ್ಯತೆಗಳು',
      pageSubtitle: 'ನಿಮ್ಮ ಭಾಷೆ, ರಾಜ್ಯ, ಪ್ರವೇಶ ಸೌಲಭ್ಯ, ಉಳಿಸಿದ ಯೋಜನೆಗಳು ಮತ್ತು ಅರ್ಹತಾ ಇತಿಹಾಸವನ್ನು ನಿರ್ವಹಿಸಿ.',
      accountSection: 'ಖಾತೆ ಮತ್ತು ಗುರುತು',
      preferencesSection: 'ಭಾಷೆ ಮತ್ತು ಪ್ರವೇಶ ಸೌಲಭ್ಯ',
      savedSchemesSection: 'ಉಳಿಸಿದ ಯೋಜನೆಗಳು',
      assessmentsSection: 'ಉಳಿಸಿದ ಅರ್ಹತಾ ಮೌಲ್ಯಮಾಪನಗಳು',
      displayName: 'ಹೆಸರು',
      homeState: 'ಸ್ವಂತ ರಾಜ್ಯ',
      district: 'ಜಿಲ್ಲೆ',
      preferredLang: 'ಆದ್ಯತೆಯ ಭಾಷೆ',
      savePreferences: 'ಆದ್ಯತೆಗಳನ್ನು ಉಳಿಸಿ',
      savedSuccess: 'ಆದ್ಯತೆಗಳನ್ನು ಉಳಿಸಲಾಗಿದೆ.',
      signOut: 'ಸೈನ್ ಔಟ್',
      upgradeGuestPrompt: 'ನೀವು ಅತಿಥಿ ಪ್ರವೇಶದಲ್ಲಿದ್ದೀರಿ. ಎಲ್ಲಾ ಸಾಧನಗಳಲ್ಲಿ ಸಿಂಕ್ ಮಾಡಲು Google ಅಥವಾ ಇಮೇಲ್ ಮೂಲಕ ಸೈನ್ ಇನ್ ಮಾಡಿ.',
      noBookmarks: 'ಇನ್ನೂ ಯಾವುದೇ ಯೋಜನೆಗಳನ್ನು ಉಳಿಸಲಾಗಿಲ್ಲ.',
      noAssessments: 'ಇನ್ನೂ ಯಾವುದೇ ಅರ್ಹತಾ ಮೌಲ್ಯಮಾಪನಗಳನ್ನು ಉಳಿಸಲಾಗಿಲ್ಲ.',
    },
    footer: {
      trustLine: 'ಭಾಷಾಸೇತು • ಅಧಿಕೃತ ಭಾರತೀಯ ಸರ್ಕಾರಿ ಪೋರ್ಟಲ್‌ಗಳನ್ನು ಆಧರಿಸಿದೆ • ಗೌಪ್ಯತೆ-ಸುರಕ್ಷಿತ ಮಾರ್ಗದರ್ಶನ',
      nationalPortal: 'ರಾಷ್ಟ್ರೀಯ ಪೋರ್ಟಲ್ (india.gov.in)',
      digitalIndia: 'ಡಿಜಿಟಲ್ ಇಂಡಿಯಾ',
      privacyLink: 'ಗೌಪ್ಯತೆ ಮತ್ತು ಹಕ್ಕು ನಿರಾಕರಣೆ',
    },
    enhancements: {
      voiceStart: 'ಮಾತನಾಡಿ ಕೇಳಿ',
      voiceListening: 'ಆಲಿಸುತ್ತಿದೆ...',
      listen: 'ಆಲಿಸಿ',
      stopListening: 'ನಿಲ್ಲಿಸಿ',
      checklistBtn: 'ಚೆಕ್‌ಲಿಸ್ಟ್ ಮತ್ತು ಪ್ರಿಂಟ್',
      checklistTitle: 'ಅರ್ಜಿ ಚೆಕ್‌ಲಿಸ್ಟ್',
      docsReady: 'ಸಿದ್ಧ',
      copyChecklist: 'ನಕಲಿಸಿ',
      copied: 'ನಕಲಿಸಲಾಗಿದೆ',
      shareChecklist: 'ಹಂಚಿಕೊಳ್ಳಿ',
      compareAdd: 'ಹೋಲಿಸಿ',
      compareAdded: 'ಆಯ್ಕೆಯಾಗಿದೆ',
      compareTitle: 'ಪರಿಶೀಲಿಸಿದ ಯೋಜನೆಗಳ ಹೋಲಿಕೆ',
      compareSubtitle: 'ಪ್ರಯೋಜನಗಳು, ಅರ್ಹತೆ ಮತ್ತು ಅಗತ್ಯ ದಾಖಲೆಗಳನ್ನು ಅಕ್ಕಪಕ್ಕ ಹೋಲಿಸಿ.',
      compareNow: 'ಯೋಜನೆಗಳನ್ನು ಹೋಲಿಸಿ',
      clearSelection: 'ತೆರವುಗೊಳಿಸಿ',
      maxCompareNote: 'ಗರಿಷ್ಠ 3 ಯೋಜನೆಗಳನ್ನು ಆಯ್ಕೆಮಾಡಿ',
      installApp: 'ಆ್ಯಪ್ ಇನ್‌ಸ್ಟಾಲ್',
      installIOS: 'iOS ನಲ್ಲಿ ಇನ್‌ಸ್ಟಾಲ್',
      installIOSTitle: 'iPhone / iPad ನಲ್ಲಿ ಭಾಷಾಸೇತು ಇನ್‌ಸ್ಟಾಲ್ ಮಾಡಿ',
      installIOSStep1: 'Safari ಟೂಲ್‌ಬಾರ್‌ನಲ್ಲಿ Share ಬಟನ್ ಟ್ಯಾಪ್ ಮಾಡಿ.',
      installIOSStep2: 'ಕೆಳಗೆ ಸ್ಕ್ರಾಲ್ ಮಾಡಿ Add to Home Screen ಟ್ಯಾಪ್ ಮಾಡಿ.',
      offlineBanner: 'ಆಫ್‌ಲೈನ್ ಮೋಡ್ — ಕ್ಯಾಶ್ ಮಾಡಿದ ಯೋಜನೆಗಳನ್ನು ತೋರಿಸಲಾಗುತ್ತಿದೆ.',
      close: 'ಮುಚ್ಚಿ',
    },
  },
  ...EXTRA_TRANSLATIONS,
};
