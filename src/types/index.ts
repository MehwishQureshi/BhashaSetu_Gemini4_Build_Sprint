/**
 * File: src/types/index.ts
 * Responsibility: Shared TypeScript domain models, API contracts, and entity interfaces
 * across BhashaSetu frontend components and server-side services.
 * Feature: Core Shared Types.
 * Dependencies: None (pure type definitions).
 * Security: Never include secret credentials, passwords, or raw auth tokens in shared models.
 */

export type Language = 'en' | 'hi' | 'kn' | 'ta' | 'te' | 'mr' | 'bn';

export type NavSection =
  | 'home'
  | 'explore-schemes'
  | 'ask-bhashasetu'
  | 'document-analyser'
  | 'eligibility-checker'
  | 'my-documents'
  | 'profile';

export type SchemeLevel = 'central' | 'state' | 'joint';

export type SchemeCategory =
  | 'Agriculture'
  | 'Healthcare'
  | 'Education'
  | 'Housing & Energy'
  | 'Women & Family'
  | 'Employment & Youth'
  | 'Micro-Enterprise'
  | 'Social Security';

export type AgeBracket = '18-25' | '26-35' | '36-55' | '56+';

export type OccupationType =
  | 'farmer'
  | 'salaried'
  | 'vendor_self_employed'
  | 'unemployed_graduate'
  | 'student'
  | 'homemaker';

export type IncomeBracket = 'under_1_5L' | '1_5L_to_3L' | '3L_to_6L' | 'above_6L';

export type SocialCategoryTag =
  | 'OBC'
  | 'SC_ST'
  | 'Minority'
  | 'PWD'
  | 'FemaleHeaded'
  | 'None';

export interface LocalizedText {
  en: string;
  hi: string;
  kn: string;
  ta?: string;
  te?: string;
  mr?: string;
  bn?: string;
}

export interface DeterministicEligibilityRules {
  allowedStates: string[]; // ['ALL'] or state codes like ['KA']
  allowedAgeBrackets?: AgeBracket[];
  allowedOccupations?: OccupationType[];
  excludedOccupations?: OccupationType[];
  maxIncomeBrackets?: IncomeBracket[];
  preferredSocialCategories?: SocialCategoryTag[];
  requiresSecondaryVerification?: boolean;
  secondaryVerificationNote?: LocalizedText;
  disqualificationReasonTemplate?: LocalizedText;
}

export interface GovernmentScheme {
  id: string;
  name: LocalizedText;
  category: SchemeCategory;
  level: SchemeLevel;
  state: string; // 'All India' or 'Karnataka' etc.
  stateCode: string; // 'ALL' or 'KA'
  ministryOrDepartment: string;
  gazetteOrPortalRef: string;
  beneficiaryGroups: string[];
  shortBenefit: LocalizedText;
  description: LocalizedText;
  benefits: LocalizedText[];
  eligibilityCriteria: LocalizedText[];
  requiredDocuments: LocalizedText[];
  applicationSteps: LocalizedText[];
  officialApplicationUrl: string;
  officialSourceUrl: string;
  lastVerifiedDate: string;
  popular?: boolean;
  rules: DeterministicEligibilityRules;
}

export interface EligibilityInput {
  state: string; // State code e.g. 'KA', 'MH', 'UP', 'TN', 'RJ', 'DL', 'ALL'
  district?: string;
  ageBracket: AgeBracket;
  occupation: OccupationType;
  incomeBracket: IncomeBracket;
  socialCategories: SocialCategoryTag[];
  language: Language;
  ownsAgriculturalLand?: boolean;
  isRecentGraduate?: boolean;
  hasActiveElectricityConnection?: boolean;
}

export type EligibilityOutcome =
  | 'potentially_eligible'
  | 'more_info_required'
  | 'likely_not_eligible';

export interface SchemeEligibilityResult {
  schemeId: string;
  scheme: GovernmentScheme;
  outcome: EligibilityOutcome;
  satisfiedCriteria: string[];
  unmetCriteria: string[];
  missingInformation: string[];
  nextSteps: string[];
}

export interface EligibilityEvaluationResponse {
  evaluatedAt: string;
  input: EligibilityInput;
  potentiallyEligible: SchemeEligibilityResult[];
  moreInfoRequired: SchemeEligibilityResult[];
  likelyNotEligible: SchemeEligibilityResult[];
  aiExplanation: string | null;
  aiExplanationStatus: 'generated' | 'unavailable';
  aiExplanationError?: string;
  disclaimer: string;
}

export interface ChatTurnInput {
  role: 'user' | 'assistant';
  content: string;
}

export interface ChatRequestPayload {
  message: string;
  language: Language;
  history?: ChatTurnInput[];
  userContext?: {
    state?: string;
    occupation?: string;
  };
}

export interface ChatResponsePayload {
  answer: string;
  matchedSchemeIds: string[];
  matchedSchemes: GovernmentScheme[];
  followUpQuestions: string[];
  languageDetected: Language;
  disclaimer: string;
}

export interface ChatMessageRecord {
  id: string;
  userId: string;
  conversationId: string;
  role: 'user' | 'assistant';
  content: string;
  language: Language;
  matchedSchemeIds?: string[];
  followUpQuestions?: string[];
  createdAt: string;
}

export interface ChatConversationRecord {
  id: string;
  userId: string;
  title: string;
  language: Language;
  messageCount: number;
  createdAt: string;
  updatedAt: string;
}

export interface DocumentAnalysisResult {
  fileName: string;
  mimeType: 'application/pdf' | 'image/jpeg' | 'image/png';
  fileSizeBytes: number;
  language: Language;
  documentType: string;
  summary: string;
  explicitlyStated: {
    importantInformation: string[];
    datesAndDeadlines: string[];
    eligibilityRequirements: string[];
    requiredDocuments: string[];
    instructions: string[];
  };
  aiInterpretation: {
    plainLanguageExplanation: string;
    actionableNextSteps: string[];
    relatedSchemeIds: string[];
  };
  notFoundInDocument: string[];
  authenticityNotice: string;
}

export interface SavedDocumentRecord {
  id: string;
  userId: string;
  fileName: string;
  mimeType: 'application/pdf' | 'image/jpeg' | 'image/png';
  fileSizeBytes: number;
  storagePath?: string;
  language: Language;
  documentType: string;
  summary: string;
  importantInformation: string[];
  datesAndDeadlines: string[];
  eligibilityRequirements: string[];
  requiredDocuments: string[];
  instructions: string[];
  actionableNextSteps: string[];
  notFoundInDocument: string[];
  plainLanguageExplanation: string;
  authenticityNotice: string;
  createdAt: string;
}

export interface UserProfileRecord {
  uid: string;
  displayName: string;
  email?: string;
  preferredLanguage: Language;
  state?: string;
  district?: string;
  isGuest: boolean;
  highContrast: boolean;
  largeText: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface BookmarkRecord {
  userId: string;
  schemeId: string;
  schemeName: string;
  category: string;
  createdAt: string;
}

export interface SavedEligibilityAssessmentRecord {
  id: string;
  userId: string;
  state: string;
  district?: string;
  ageBracket: AgeBracket;
  occupation: OccupationType;
  incomeBracket: IncomeBracket;
  socialCategories: SocialCategoryTag[];
  language: Language;
  potentiallyEligibleIds: string[];
  moreInfoIds: string[];
  likelyIneligibleIds: string[];
  aiExplanation?: string;
  createdAt: string;
}

export interface ApiEnvelope<T> {
  ok: boolean;
  data?: T;
  error?: {
    code: string;
    message: string;
    details?: string;
  };
  requestId?: string;
}
