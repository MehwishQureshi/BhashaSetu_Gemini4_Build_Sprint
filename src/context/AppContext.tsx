/**
 * File: src/context/AppContext.tsx
 * Responsibility: Central React context managing Firebase Auth (Google, Email/Password,
 * Anonymous Guest + graceful fallback), Firestore real-time state (profile, bookmarks,
 * documents, conversations, eligibility assessments), multilingual UI language,
 * accessibility toggles (A+, high contrast), and screen navigation.
 * Feature: Application State & Authentication Provider.
 * Dependencies: firebase/auth, src/firebase/firebaseClient.ts, src/services/firestoreRepository.ts, src/i18n/translations.ts.
 */

import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import {
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  signInAnonymously,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
  updateProfile,
  type User,
} from 'firebase/auth';
import { auth, googleAuthProvider } from '../firebase/firebaseClient.ts';
import {
  deleteDocumentRecord,
  ensureUserProfile,
  saveDocumentAnalysisRecord,
  saveEligibilityAssessmentRecord,
  subscribeUserAssessments,
  subscribeUserBookmarks,
  subscribeUserConversations,
  subscribeUserDocuments,
  toggleUserBookmark,
  updateUserProfileRecord,
} from '../services/firestoreRepository.ts';
import { TRANSLATIONS, type TranslationDictionary } from '../i18n/translations.ts';
import { isSupportedLanguage } from '../i18n/localize.ts';
import type {
  BookmarkRecord,
  ChatConversationRecord,
  DocumentAnalysisResult,
  EligibilityEvaluationResponse,
  GovernmentScheme,
  Language,
  NavSection,
  SavedDocumentRecord,
  SavedEligibilityAssessmentRecord,
  UserProfileRecord,
} from '../types/index.ts';

interface AppContextValue {
  // Auth & Identity
  firebaseUser: User | null;
  authReady: boolean;
  isLocalGuest: boolean;
  authError: string | null;
  clearAuthError: () => void;
  showAuthModal: boolean;
  setShowAuthModal: (open: boolean) => void;
  signInWithGoogle: () => Promise<void>;
  signInWithEmail: (email: string, password: string) => Promise<void>;
  signUpWithEmail: (name: string, email: string, password: string) => Promise<void>;
  continueAsGuest: () => Promise<void>;
  signOutUser: () => Promise<void>;

  // Localization, Theme & Accessibility
  language: Language;
  setLanguage: (lang: Language) => void;
  t: TranslationDictionary;
  themeMode: 'light' | 'dark';
  setThemeMode: (mode: 'light' | 'dark') => void;
  toggleThemeMode: () => void;
  largeText: boolean;
  setLargeText: (enabled: boolean) => void;
  highContrast: boolean;
  setHighContrast: (enabled: boolean) => void;

  // Navigation
  activeSection: NavSection;
  navigateTo: (section: NavSection, options?: { schemeId?: string; chatPrompt?: string; searchQuery?: string }) => void;
  selectedSchemeId: string | null;
  setSelectedSchemeId: (id: string | null) => void;
  pendingChatPrompt: string | null;
  consumePendingChatPrompt: () => string | null;
  globalSearchQuery: string;
  setGlobalSearchQuery: (q: string) => void;

  // Persisted Citizen State
  userProfile: UserProfileRecord | null;
  updatePreferences: (updates: Partial<Pick<UserProfileRecord, 'displayName' | 'preferredLanguage' | 'state' | 'district'>>) => Promise<void>;
  bookmarks: BookmarkRecord[];
  isSchemeBookmarked: (schemeId: string) => boolean;
  toggleBookmark: (scheme: GovernmentScheme) => Promise<void>;
  documents: SavedDocumentRecord[];
  saveAnalysedDocument: (analysis: DocumentAnalysisResult, file?: File) => Promise<SavedDocumentRecord>;
  removeDocument: (docRecord: SavedDocumentRecord) => Promise<void>;
  assessments: SavedEligibilityAssessmentRecord[];
  saveAssessment: (evaluation: EligibilityEvaluationResponse) => Promise<void>;
  conversations: ChatConversationRecord[];
  selectedDocumentId: string | null;
  setSelectedDocumentId: (id: string | null) => void;
}

const AppContext = createContext<AppContextValue | null>(null);

const LOCAL_PREFS_KEY = 'bhashasetu_prefs_v1';

interface StoredLocalPrefs {
  language?: Language;
  themeMode?: 'light' | 'dark';
  largeText?: boolean;
  highContrast?: boolean;
  state?: string;
  district?: string;
  displayName?: string;
  onboarded?: boolean;
}

function readLocalPrefs(): StoredLocalPrefs {
  try {
    const raw = window.localStorage.getItem(LOCAL_PREFS_KEY);
    if (!raw) return {};
    return JSON.parse(raw) as StoredLocalPrefs;
  } catch {
    return {};
  }
}

function writeLocalPrefs(next: StoredLocalPrefs): void {
  try {
    window.localStorage.setItem(LOCAL_PREFS_KEY, JSON.stringify(next));
  } catch {
    // Ignore storage quota errors
  }
}

function formatFirebaseAuthError(error: unknown): string {
  const code =
    typeof error === 'object' && error !== null && 'code' in error
      ? String((error as { code?: unknown }).code)
      : '';
  if (code === 'auth/popup-closed-by-user') return 'Sign-in window was closed before completing.';
  if (code === 'auth/invalid-credential' || code === 'auth/wrong-password' || code === 'auth/user-not-found') {
    return 'Incorrect email or password. Please check your credentials and try again.';
  }
  if (code === 'auth/email-already-in-use') return 'An account with this email already exists. Try signing in instead.';
  if (code === 'auth/weak-password') return 'Password should be at least 6 characters long.';
  if (code === 'auth/operation-not-allowed' || code === 'auth/admin-restricted-operation') {
    return 'This sign-in provider is not yet enabled in Firebase Console (Authentication > Sign-in method). You can use Google Sign-In or Guest Access right now.';
  }
  return error instanceof Error ? error.message : 'Authentication failed. Please try again.';
}

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const initialPrefs = useMemo(() => readLocalPrefs(), []);

  const [firebaseUser, setFirebaseUser] = useState<User | null>(null);
  const [authReady, setAuthReady] = useState(false);
  const [isLocalGuest, setIsLocalGuest] = useState<boolean>(Boolean(initialPrefs.onboarded));
  const [authError, setAuthError] = useState<string | null>(null);
  const [showAuthModal, setShowAuthModal] = useState<boolean>(false);

  const [language, setLanguageState] = useState<Language>(
    isSupportedLanguage(initialPrefs.language) ? initialPrefs.language : 'en'
  );
  const [themeMode, setThemeModeState] = useState<'light' | 'dark'>(() => {
    if (initialPrefs.themeMode === 'dark' || initialPrefs.themeMode === 'light') {
      return initialPrefs.themeMode;
    }
    if (typeof window !== 'undefined' && window.matchMedia?.('(prefers-color-scheme: dark)').matches) {
      return 'dark';
    }
    return 'light';
  });
  const [largeText, setLargeTextState] = useState<boolean>(Boolean(initialPrefs.largeText));
  const [highContrast, setHighContrastState] = useState<boolean>(Boolean(initialPrefs.highContrast));

  const [activeSection, setActiveSection] = useState<NavSection>('home');
  const [selectedSchemeId, setSelectedSchemeId] = useState<string | null>(null);
  const [pendingChatPrompt, setPendingChatPrompt] = useState<string | null>(null);
  const [globalSearchQuery, setGlobalSearchQuery] = useState<string>('');
  const [selectedDocumentId, setSelectedDocumentId] = useState<string | null>(null);

  const [userProfile, setUserProfile] = useState<UserProfileRecord | null>(null);
  const [bookmarks, setBookmarks] = useState<BookmarkRecord[]>([]);
  const [documents, setDocuments] = useState<SavedDocumentRecord[]>([]);
  const [assessments, setAssessments] = useState<SavedEligibilityAssessmentRecord[]>([]);
  const [conversations, setConversations] = useState<ChatConversationRecord[]>([]);

  // Apply HTML accessibility classes, theme mode, theme-color meta, and document language
  useEffect(() => {
    document.documentElement.lang = language;
    document.documentElement.classList.toggle('theme-dark', themeMode === 'dark');
    document.documentElement.classList.toggle('a11y-large-text', largeText);
    document.documentElement.classList.toggle('a11y-high-contrast', highContrast);
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute('content', themeMode === 'dark' ? '#0b1220' : '#00685f');
    }
  }, [language, themeMode, largeText, highContrast]);

  // Listen to Firebase Auth state changes
  useEffect(() => {
    const unsub = onAuthStateChanged(auth, async (user) => {
      setFirebaseUser(user);
      setAuthReady(true);
      if (user) {
        setIsLocalGuest(false);
        setShowAuthModal(false);
        try {
          const profile = await ensureUserProfile(user, language);
          setUserProfile(profile);
          setLanguageState(
            isSupportedLanguage(profile.preferredLanguage) ? profile.preferredLanguage : 'en'
          );
          setLargeTextState(profile.largeText);
          setHighContrastState(profile.highContrast);
        } catch (err) {
          console.error('Failed to sync user profile:', err);
        }
      } else {
        setUserProfile(null);
        // Only show non-blocking welcome modal if user has never onboarded
        const saved = readLocalPrefs();
        if (!saved.onboarded) {
          setShowAuthModal(true);
        }
      }
    });
    return () => unsub();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Attach Firestore real-time subscriptions ONLY when authReady && firebaseUser && userProfile exist
  useEffect(() => {
    if (!authReady || !firebaseUser || !userProfile) {
      if (!firebaseUser && !isLocalGuest) {
        setBookmarks([]);
        setDocuments([]);
        setAssessments([]);
        setConversations([]);
      }
      return;
    }

    const uid = firebaseUser.uid;
    const unsubs = [
      subscribeUserBookmarks(uid, setBookmarks),
      subscribeUserDocuments(uid, setDocuments),
      subscribeUserAssessments(uid, setAssessments),
      subscribeUserConversations(uid, setConversations),
    ];

    return () => {
      unsubs.forEach((fn) => fn());
    };
  }, [authReady, firebaseUser, userProfile, isLocalGuest]);

  const setLanguage = useCallback(
    (nextLang: Language) => {
      setLanguageState(nextLang);
      const existing = readLocalPrefs();
      writeLocalPrefs({ ...existing, language: nextLang });
      if (firebaseUser) {
        void updateUserProfileRecord(firebaseUser.uid, { preferredLanguage: nextLang }).catch(() => {});
      }
    },
    [firebaseUser]
  );

  const setLargeText = useCallback(
    (enabled: boolean) => {
      setLargeTextState(enabled);
      const existing = readLocalPrefs();
      writeLocalPrefs({ ...existing, largeText: enabled });
      if (firebaseUser) {
        void updateUserProfileRecord(firebaseUser.uid, { largeText: enabled }).catch(() => {});
      }
    },
    [firebaseUser]
  );

  const setThemeMode = useCallback((mode: 'light' | 'dark') => {
    setThemeModeState(mode);
    const existing = readLocalPrefs();
    writeLocalPrefs({ ...existing, themeMode: mode });
  }, []);

  const toggleThemeMode = useCallback(() => {
    setThemeModeState((prev) => {
      const next = prev === 'dark' ? 'light' : 'dark';
      const existing = readLocalPrefs();
      writeLocalPrefs({ ...existing, themeMode: next });
      return next;
    });
  }, []);

  const setHighContrast = useCallback(
    (enabled: boolean) => {
      setHighContrastState(enabled);
      const existing = readLocalPrefs();
      writeLocalPrefs({ ...existing, highContrast: enabled });
      if (firebaseUser) {
        void updateUserProfileRecord(firebaseUser.uid, { highContrast: enabled }).catch(() => {});
      }
    },
    [firebaseUser]
  );

  const signInWithGoogle = useCallback(async () => {
    setAuthError(null);
    try {
      await signInWithPopup(auth, googleAuthProvider);
      writeLocalPrefs({ ...readLocalPrefs(), onboarded: true });
      setShowAuthModal(false);
    } catch (error) {
      setAuthError(formatFirebaseAuthError(error));
    }
  }, []);

  const signInWithEmail = useCallback(async (email: string, password: string) => {
    setAuthError(null);
    try {
      await signInWithEmailAndPassword(auth, email.trim(), password);
      writeLocalPrefs({ ...readLocalPrefs(), onboarded: true });
      setShowAuthModal(false);
    } catch (error) {
      setAuthError(formatFirebaseAuthError(error));
    }
  }, []);

  const signUpWithEmail = useCallback(async (name: string, email: string, password: string) => {
    setAuthError(null);
    try {
      const cred = await createUserWithEmailAndPassword(auth, email.trim(), password);
      if (name.trim()) {
        await updateProfile(cred.user, { displayName: name.trim().slice(0, 120) });
      }
      writeLocalPrefs({ ...readLocalPrefs(), onboarded: true });
      setShowAuthModal(false);
    } catch (error) {
      setAuthError(formatFirebaseAuthError(error));
    }
  }, []);

  const continueAsGuest = useCallback(async () => {
    setAuthError(null);
    try {
      await signInAnonymously(auth);
      writeLocalPrefs({ ...readLocalPrefs(), onboarded: true });
      setShowAuthModal(false);
    } catch {
      // If Anonymous Auth is not yet enabled in Firebase Console, enable smooth local guest session
      setIsLocalGuest(true);
      writeLocalPrefs({ ...readLocalPrefs(), onboarded: true });
      setShowAuthModal(false);
    }
  }, []);

  const signOutUser = useCallback(async () => {
    setAuthError(null);
    if (firebaseUser) {
      await signOut(auth);
    }
    setIsLocalGuest(false);
    setBookmarks([]);
    setDocuments([]);
    setAssessments([]);
    setConversations([]);
    setShowAuthModal(true);
  }, [firebaseUser]);

  const navigateTo = useCallback(
    (
      section: NavSection,
      options?: { schemeId?: string; chatPrompt?: string; searchQuery?: string }
    ) => {
      if (options?.schemeId !== undefined) {
        setSelectedSchemeId(options.schemeId);
      } else if (section !== 'explore-schemes') {
        setSelectedSchemeId(null);
      }
      if (options?.chatPrompt) {
        setPendingChatPrompt(options.chatPrompt);
      }
      if (options?.searchQuery !== undefined) {
        setGlobalSearchQuery(options.searchQuery);
      }
      setActiveSection(section);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    []
  );

  const consumePendingChatPrompt = useCallback(() => {
    const current = pendingChatPrompt;
    if (current) setPendingChatPrompt(null);
    return current;
  }, [pendingChatPrompt]);

  const updatePreferences = useCallback(
    async (
      updates: Partial<Pick<UserProfileRecord, 'displayName' | 'preferredLanguage' | 'state' | 'district'>>
    ) => {
      if (updates.preferredLanguage) {
        setLanguageState(updates.preferredLanguage);
      }
      const existing = readLocalPrefs();
      writeLocalPrefs({
        ...existing,
        ...updates,
        language: updates.preferredLanguage || existing.language,
      });

      if (firebaseUser) {
        await updateUserProfileRecord(firebaseUser.uid, updates);
        setUserProfile((prev) =>
          prev
            ? {
                ...prev,
                ...updates,
                updatedAt: new Date().toISOString(),
              }
            : prev
        );
      }
    },
    [firebaseUser]
  );

  const isSchemeBookmarked = useCallback(
    (schemeId: string) => bookmarks.some((b) => b.schemeId === schemeId),
    [bookmarks]
  );

  const toggleBookmark = useCallback(
    async (scheme: GovernmentScheme) => {
      const exists = bookmarks.some((b) => b.schemeId === scheme.id);
      if (firebaseUser) {
        await toggleUserBookmark(firebaseUser.uid, scheme, exists);
      } else {
        setBookmarks((prev) =>
          exists
            ? prev.filter((b) => b.schemeId !== scheme.id)
            : [
                ...prev,
                {
                  userId: 'local_guest',
                  schemeId: scheme.id,
                  schemeName: scheme.name.en,
                  category: scheme.category,
                  createdAt: new Date().toISOString(),
                },
              ]
        );
      }
    },
    [bookmarks, firebaseUser]
  );

  const saveAnalysedDocument = useCallback(
    async (analysis: DocumentAnalysisResult, file?: File): Promise<SavedDocumentRecord> => {
      if (firebaseUser) {
        return saveDocumentAnalysisRecord(firebaseUser.uid, analysis, file);
      }
      const localRecord: SavedDocumentRecord = {
        id: `local_doc_${Date.now()}`,
        userId: 'local_guest',
        fileName: analysis.fileName,
        mimeType: analysis.mimeType,
        fileSizeBytes: analysis.fileSizeBytes,
        language: analysis.language,
        documentType: analysis.documentType,
        summary: analysis.summary,
        importantInformation: analysis.explicitlyStated.importantInformation,
        datesAndDeadlines: analysis.explicitlyStated.datesAndDeadlines,
        eligibilityRequirements: analysis.explicitlyStated.eligibilityRequirements,
        requiredDocuments: analysis.explicitlyStated.requiredDocuments,
        instructions: analysis.explicitlyStated.instructions,
        actionableNextSteps: analysis.aiInterpretation.actionableNextSteps,
        notFoundInDocument: analysis.notFoundInDocument,
        plainLanguageExplanation: analysis.aiInterpretation.plainLanguageExplanation,
        authenticityNotice: analysis.authenticityNotice,
        createdAt: new Date().toISOString(),
      };
      setDocuments((prev) => [localRecord, ...prev]);
      return localRecord;
    },
    [firebaseUser]
  );

  const removeDocument = useCallback(
    async (docRecord: SavedDocumentRecord) => {
      if (firebaseUser) {
        await deleteDocumentRecord(firebaseUser.uid, docRecord.id, docRecord.storagePath);
      } else {
        setDocuments((prev) => prev.filter((item) => item.id !== docRecord.id));
      }
    },
    [firebaseUser]
  );

  const saveAssessment = useCallback(
    async (evaluation: EligibilityEvaluationResponse) => {
      if (firebaseUser) {
        await saveEligibilityAssessmentRecord(firebaseUser.uid, evaluation);
      } else {
        const localAssessment: SavedEligibilityAssessmentRecord = {
          id: `local_elig_${Date.now()}`,
          userId: 'local_guest',
          state: evaluation.input.state,
          district: evaluation.input.district,
          ageBracket: evaluation.input.ageBracket,
          occupation: evaluation.input.occupation,
          incomeBracket: evaluation.input.incomeBracket,
          socialCategories: evaluation.input.socialCategories,
          language: evaluation.input.language,
          potentiallyEligibleIds: evaluation.potentiallyEligible.map((r) => r.schemeId),
          moreInfoIds: evaluation.moreInfoRequired.map((r) => r.schemeId),
          likelyIneligibleIds: evaluation.likelyNotEligible.map((r) => r.schemeId),
          aiExplanation: evaluation.aiExplanation || undefined,
          createdAt: new Date().toISOString(),
        };
        setAssessments((prev) => [localAssessment, ...prev]);
      }
    },
    [firebaseUser]
  );

  const value: AppContextValue = {
    firebaseUser,
    authReady,
    isLocalGuest,
    authError,
    clearAuthError: () => setAuthError(null),
    showAuthModal,
    setShowAuthModal,
    signInWithGoogle,
    signInWithEmail,
    signUpWithEmail,
    continueAsGuest,
    signOutUser,
    language,
    setLanguage,
    t: TRANSLATIONS[language] || TRANSLATIONS.en,
    themeMode,
    setThemeMode,
    toggleThemeMode,
    largeText,
    setLargeText,
    highContrast,
    setHighContrast,
    activeSection,
    navigateTo,
    selectedSchemeId,
    setSelectedSchemeId,
    pendingChatPrompt,
    consumePendingChatPrompt,
    globalSearchQuery,
    setGlobalSearchQuery,
    userProfile,
    updatePreferences,
    bookmarks,
    isSchemeBookmarked,
    toggleBookmark,
    documents,
    saveAnalysedDocument,
    removeDocument,
    assessments,
    saveAssessment,
    conversations,
    selectedDocumentId,
    setSelectedDocumentId,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};

export function useApp(): AppContextValue {
  const ctx = useContext(AppContext);
  if (!ctx) {
    throw new Error('useApp must be used inside AppProvider');
  }
  return ctx;
}
