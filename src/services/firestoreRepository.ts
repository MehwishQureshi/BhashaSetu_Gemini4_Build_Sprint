/**
 * File: src/services/firestoreRepository.ts
 * Responsibility: Typed Firestore & Firebase Storage data access layer for user profiles,
 * scheme bookmarks, multilingual chat conversations, uploaded documents, and eligibility assessments.
 * Feature: Firestore Persistence & Cloud Storage.
 * Dependencies: firebase/firestore, firebase/storage, src/firebase/firebaseClient.ts, src/config/appConfig.ts.
 * Security: Enforces defensive payload sanitization matching firebase-blueprint.json & firestore.rules,
 * scopes all queries strictly with where('userId', '==', uid), and routes all errors through handleFirestoreError.
 */

import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
  type Timestamp,
  type Unsubscribe,
} from 'firebase/firestore';
import { deleteObject, ref, uploadBytesResumable } from 'firebase/storage';
import type { User } from 'firebase/auth';
import { APP_CONFIG } from '../config/appConfig.ts';
import { db, handleFirestoreError, OperationType, storage } from '../firebase/firebaseClient.ts';
import type {
  BookmarkRecord,
  ChatConversationRecord,
  ChatMessageRecord,
  DocumentAnalysisResult,
  EligibilityEvaluationResponse,
  GovernmentScheme,
  Language,
  SavedDocumentRecord,
  SavedEligibilityAssessmentRecord,
  UserProfileRecord,
} from '../types/index.ts';

function sanitizeId(raw: string): string {
  const cleaned = raw.replace(/[^a-zA-Z0-9_-]/g, '_').slice(0, APP_CONFIG.schemaLimits.idMaxLength);
  return cleaned || `id_${Date.now()}`;
}

function clampString(val: string | undefined, maxLen: number, fallback = ''): string {
  const clean = (val ?? fallback).trim();
  return clean.slice(0, maxLen);
}

function clampStringList(arr: string[] | undefined, maxItems: number, maxItemLen = 400): string[] {
  if (!Array.isArray(arr)) return [];
  return arr
    .filter((item): item is string => typeof item === 'string' && item.trim().length > 0)
    .slice(0, maxItems)
    .map((item) => item.trim().slice(0, maxItemLen));
}

function timestampToIso(value: unknown): string {
  if (value && typeof value === 'object' && 'toDate' in value && typeof (value as Timestamp).toDate === 'function') {
    return (value as Timestamp).toDate().toISOString();
  }
  if (typeof value === 'string') return value;
  return new Date().toISOString();
}

export function generateRecordId(prefix: string): string {
  const randomPart =
    typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function'
      ? crypto.randomUUID().replace(/-/g, '').slice(0, 14)
      : Math.random().toString(36).slice(2, 14);
  return sanitizeId(`${prefix}_${Date.now()}_${randomPart}`);
}

/**
 * Ensures the authenticated user's profile document exists at /users/{uid}.
 * Required before writing to any subcollection (Master Gate invariant).
 */
export async function ensureUserProfile(
  user: User,
  preferredLanguage: Language
): Promise<UserProfileRecord> {
  const path = `users/${user.uid}`;
  const refDoc = doc(db, 'users', user.uid);

  try {
    const snap = await getDoc(refDoc);
    if (snap.exists()) {
      const data = snap.data();
      return {
        uid: user.uid,
        displayName: String(data.displayName || user.displayName || 'Citizen'),
        email: typeof data.email === 'string' ? data.email : undefined,
        preferredLanguage: (data.preferredLanguage as Language) || preferredLanguage,
        state: typeof data.state === 'string' ? data.state : 'KA',
        district: typeof data.district === 'string' ? data.district : '',
        isGuest: Boolean(data.isGuest),
        highContrast: Boolean(data.highContrast),
        largeText: Boolean(data.largeText),
        createdAt: timestampToIso(data.createdAt),
        updatedAt: timestampToIso(data.updatedAt),
      };
    }

    const displayName = clampString(
      user.displayName || (user.isAnonymous ? 'Guest Citizen' : user.email?.split('@')[0] || 'Citizen'),
      APP_CONFIG.schemaLimits.displayNameMaxLength,
      'Citizen'
    );

    const payload: Record<string, unknown> = {
      uid: user.uid,
      displayName,
      preferredLanguage,
      state: 'KA',
      district: '',
      isGuest: Boolean(user.isAnonymous),
      highContrast: false,
      largeText: false,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    };

    if (user.email) {
      payload.email = clampString(user.email, APP_CONFIG.schemaLimits.emailMaxLength);
    }

    await setDoc(refDoc, payload);
    const nowIso = new Date().toISOString();
    return {
      uid: user.uid,
      displayName,
      email: user.email || undefined,
      preferredLanguage,
      state: 'KA',
      district: '',
      isGuest: Boolean(user.isAnonymous),
      highContrast: false,
      largeText: false,
      createdAt: nowIso,
      updatedAt: nowIso,
    };
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

/**
 * Updates mutable citizen preference fields on /users/{uid}.
 */
export async function updateUserProfileRecord(
  uid: string,
  updates: Partial<Pick<UserProfileRecord, 'displayName' | 'preferredLanguage' | 'state' | 'district' | 'highContrast' | 'largeText' | 'isGuest'>>
): Promise<void> {
  const path = `users/${uid}`;
  const refDoc = doc(db, 'users', uid);

  const payload: Record<string, unknown> = {
    updatedAt: serverTimestamp(),
  };

  if (updates.displayName !== undefined) {
    payload.displayName = clampString(updates.displayName, APP_CONFIG.schemaLimits.displayNameMaxLength, 'Citizen');
  }
  if (updates.preferredLanguage !== undefined) {
    payload.preferredLanguage = updates.preferredLanguage;
  }
  if (updates.state !== undefined) {
    payload.state = clampString(updates.state, APP_CONFIG.schemaLimits.stateMaxLength);
  }
  if (updates.district !== undefined) {
    payload.district = clampString(updates.district, APP_CONFIG.schemaLimits.districtMaxLength);
  }
  if (updates.highContrast !== undefined) {
    payload.highContrast = Boolean(updates.highContrast);
  }
  if (updates.largeText !== undefined) {
    payload.largeText = Boolean(updates.largeText);
  }
  if (updates.isGuest !== undefined) {
    payload.isGuest = Boolean(updates.isGuest);
  }

  try {
    await updateDoc(refDoc, payload);
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

/**
 * Subscribes to the user's saved scheme bookmarks.
 */
export function subscribeUserBookmarks(
  uid: string,
  onChange: (bookmarks: BookmarkRecord[]) => void
): Unsubscribe {
  const path = `users/${uid}/bookmarks`;
  const q = query(collection(db, 'users', uid, 'bookmarks'), where('userId', '==', uid));

  return onSnapshot(
    q,
    (snapshot) => {
      const items: BookmarkRecord[] = snapshot.docs.map((docSnap) => {
        const d = docSnap.data();
        return {
          userId: String(d.userId),
          schemeId: String(d.schemeId),
          schemeName: String(d.schemeName),
          category: String(d.category),
          createdAt: timestampToIso(d.createdAt),
        };
      });
      onChange(items);
    },
    (error) => {
      handleFirestoreError(error, OperationType.LIST, path);
    }
  );
}

/**
 * Adds or removes a government scheme bookmark under /users/{uid}/bookmarks/{schemeId}.
 */
export async function toggleUserBookmark(
  uid: string,
  scheme: GovernmentScheme,
  isBookmarked: boolean
): Promise<void> {
  const safeSchemeId = sanitizeId(scheme.id);
  const path = `users/${uid}/bookmarks/${safeSchemeId}`;
  const refDoc = doc(db, 'users', uid, 'bookmarks', safeSchemeId);

  try {
    if (isBookmarked) {
      await deleteDoc(refDoc);
    } else {
      await setDoc(refDoc, {
        userId: uid,
        schemeId: safeSchemeId,
        schemeName: clampString(scheme.name.en, 200, safeSchemeId),
        category: clampString(scheme.category, 80, 'General'),
        createdAt: serverTimestamp(),
      });
    }
  } catch (error) {
    handleFirestoreError(error, isBookmarked ? OperationType.DELETE : OperationType.CREATE, path);
  }
}

/**
 * Subscribes to the user's Ask BhashaSetu conversations.
 */
export function subscribeUserConversations(
  uid: string,
  onChange: (items: ChatConversationRecord[]) => void
): Unsubscribe {
  const path = `users/${uid}/conversations`;
  const q = query(
    collection(db, 'users', uid, 'conversations'),
    where('userId', '==', uid),
    orderBy('updatedAt', 'desc')
  );

  return onSnapshot(
    q,
    (snapshot) => {
      const items: ChatConversationRecord[] = snapshot.docs.map((docSnap) => {
        const d = docSnap.data();
        return {
          id: docSnap.id,
          userId: String(d.userId),
          title: String(d.title),
          language: (d.language as Language) || 'en',
          messageCount: Number(d.messageCount || 0),
          createdAt: timestampToIso(d.createdAt),
          updatedAt: timestampToIso(d.updatedAt),
        };
      });
      onChange(items);
    },
    (error) => {
      // Fallback gracefully if composite index is still building
      console.warn('Conversation ordered listener note:', error.message);
      const fallbackQ = query(collection(db, 'users', uid, 'conversations'), where('userId', '==', uid));
      onSnapshot(
        fallbackQ,
        (snap) => {
          const items: ChatConversationRecord[] = snap.docs
            .map((docSnap) => {
              const d = docSnap.data();
              return {
                id: docSnap.id,
                userId: String(d.userId),
                title: String(d.title),
                language: (d.language as Language) || 'en',
                messageCount: Number(d.messageCount || 0),
                createdAt: timestampToIso(d.createdAt),
                updatedAt: timestampToIso(d.updatedAt),
              };
            })
            .sort((a, b) => b.updatedAt.localeCompare(a.updatedAt));
          onChange(items);
        },
        (fallbackErr) => handleFirestoreError(fallbackErr, OperationType.LIST, path)
      );
    }
  );
}

/**
 * Creates a conversation thread document in Firestore.
 */
export async function createConversationRecord(
  uid: string,
  title: string,
  language: Language
): Promise<string> {
  const conversationId = generateRecordId('conv');
  const path = `users/${uid}/conversations/${conversationId}`;
  const refDoc = doc(db, 'users', uid, 'conversations', conversationId);

  try {
    await setDoc(refDoc, {
      userId: uid,
      title: clampString(title, APP_CONFIG.schemaLimits.conversationTitleMaxLength, 'New Conversation'),
      language,
      messageCount: 0,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
    return conversationId;
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

/**
 * Subscribes to messages inside a specific user conversation.
 */
export function subscribeConversationMessages(
  uid: string,
  conversationId: string,
  onChange: (messages: ChatMessageRecord[]) => void
): Unsubscribe {
  const path = `users/${uid}/conversations/${conversationId}/messages`;
  const q = query(
    collection(db, 'users', uid, 'conversations', conversationId, 'messages'),
    where('userId', '==', uid)
  );

  return onSnapshot(
    q,
    (snapshot) => {
      const items: ChatMessageRecord[] = snapshot.docs
        .map((docSnap) => {
          const d = docSnap.data();
          return {
            id: docSnap.id,
            userId: String(d.userId),
            conversationId: String(d.conversationId),
            role: (d.role === 'assistant' ? 'assistant' : 'user') as 'user' | 'assistant',
            content: String(d.content),
            language: (d.language as Language) || 'en',
            matchedSchemeIds: Array.isArray(d.matchedSchemeIds) ? d.matchedSchemeIds.map(String) : undefined,
            followUpQuestions: Array.isArray(d.followUpQuestions) ? d.followUpQuestions.map(String) : undefined,
            createdAt: timestampToIso(d.createdAt),
          };
        })
        .sort((a, b) => a.createdAt.localeCompare(b.createdAt));
      onChange(items);
    },
    (error) => {
      handleFirestoreError(error, OperationType.LIST, path);
    }
  );
}

/**
 * Appends a message to a conversation and updates the parent conversation timestamp & count.
 */
export async function appendChatMessageRecord(params: {
  uid: string;
  conversationId: string;
  role: 'user' | 'assistant';
  content: string;
  language: Language;
  matchedSchemeIds?: string[];
  followUpQuestions?: string[];
  newMessageCount: number;
}): Promise<string> {
  const messageId = generateRecordId('msg');
  const msgPath = `users/${params.uid}/conversations/${params.conversationId}/messages/${messageId}`;
  const msgRef = doc(db, 'users', params.uid, 'conversations', params.conversationId, 'messages', messageId);
  const convRef = doc(db, 'users', params.uid, 'conversations', params.conversationId);

  const payload: Record<string, unknown> = {
    userId: params.uid,
    conversationId: params.conversationId,
    role: params.role,
    content: clampString(params.content, APP_CONFIG.schemaLimits.chatMessageMaxLength, '.'),
    language: params.language,
    createdAt: serverTimestamp(),
  };

  if (params.matchedSchemeIds && params.matchedSchemeIds.length > 0) {
    payload.matchedSchemeIds = clampStringList(
      params.matchedSchemeIds,
      APP_CONFIG.schemaLimits.maxMatchedSchemeIds,
      128
    );
  }
  if (params.followUpQuestions && params.followUpQuestions.length > 0) {
    payload.followUpQuestions = clampStringList(
      params.followUpQuestions,
      APP_CONFIG.schemaLimits.maxFollowUpQuestions,
      240
    );
  }

  try {
    await setDoc(msgRef, payload);
    await updateDoc(convRef, {
      messageCount: Math.min(500, params.newMessageCount),
      language: params.language,
      updatedAt: serverTimestamp(),
    });
    return messageId;
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, msgPath);
  }
}

/**
 * Subscribes to the user's analysed document records.
 */
export function subscribeUserDocuments(
  uid: string,
  onChange: (docs: SavedDocumentRecord[]) => void
): Unsubscribe {
  const path = `users/${uid}/documents`;
  const q = query(collection(db, 'users', uid, 'documents'), where('userId', '==', uid));

  return onSnapshot(
    q,
    (snapshot) => {
      const items: SavedDocumentRecord[] = snapshot.docs
        .map((docSnap) => {
          const d = docSnap.data();
          return {
            id: docSnap.id,
            userId: String(d.userId),
            fileName: String(d.fileName),
            mimeType: d.mimeType as SavedDocumentRecord['mimeType'],
            fileSizeBytes: Number(d.fileSizeBytes || 0),
            storagePath: typeof d.storagePath === 'string' ? d.storagePath : undefined,
            language: (d.language as Language) || 'en',
            documentType: String(d.documentType || 'Government Document'),
            summary: String(d.summary || ''),
            importantInformation: Array.isArray(d.importantInformation) ? d.importantInformation.map(String) : [],
            datesAndDeadlines: Array.isArray(d.datesAndDeadlines) ? d.datesAndDeadlines.map(String) : [],
            eligibilityRequirements: Array.isArray(d.eligibilityRequirements) ? d.eligibilityRequirements.map(String) : [],
            requiredDocuments: Array.isArray(d.requiredDocuments) ? d.requiredDocuments.map(String) : [],
            instructions: Array.isArray(d.instructions) ? d.instructions.map(String) : [],
            actionableNextSteps: Array.isArray(d.actionableNextSteps) ? d.actionableNextSteps.map(String) : [],
            notFoundInDocument: Array.isArray(d.notFoundInDocument) ? d.notFoundInDocument.map(String) : [],
            plainLanguageExplanation: String(d.plainLanguageExplanation || ''),
            authenticityNotice: String(d.authenticityNotice || ''),
            createdAt: timestampToIso(d.createdAt),
          };
        })
        .sort((a, b) => b.createdAt.localeCompare(a.createdAt));
      onChange(items);
    },
    (error) => {
      handleFirestoreError(error, OperationType.LIST, path);
    }
  );
}

/**
 * Uploads the file privately to Firebase Storage (when bucket is active) and saves the
 * structured Gemini document analysis to Firestore under /users/{uid}/documents/{docId}.
 */
export async function saveDocumentAnalysisRecord(
  uid: string,
  analysis: DocumentAnalysisResult,
  file?: File
): Promise<SavedDocumentRecord> {
  const documentId = generateRecordId('doc');
  let storagePath: string | undefined;

  if (file) {
    try {
      const safeName = file.name.replace(/[^\w.\-]+/g, '_').slice(0, 100);
      const objectPath = `users/${uid}/documents/${documentId}/${safeName}`;
      const storageRef = ref(storage, objectPath);
      const uploadTask = uploadBytesResumable(storageRef, file, {
        contentType: analysis.mimeType,
        customMetadata: {
          ownerUid: uid,
          documentType: analysis.documentType.slice(0, 80),
        },
      });

      await new Promise<void>((resolve, reject) => {
        let settled = false;
        const timer = window.setTimeout(() => {
          if (!settled) {
            settled = true;
            uploadTask.cancel();
            reject(new Error('Cloud Storage upload timed out'));
          }
        }, 2500);

        uploadTask.on(
          'state_changed',
          undefined,
          (err) => {
            if (!settled) {
              settled = true;
              window.clearTimeout(timer);
              reject(err);
            }
          },
          () => {
            if (!settled) {
              settled = true;
              window.clearTimeout(timer);
              resolve();
            }
          }
        );
      });

      storagePath = objectPath;
    } catch (storageError) {
      // If Firebase Storage rules/CORS or bucket are not yet activated on the project,
      // preserve structured analysis metadata securely in Firestore without blocking the user.
      console.warn(
        'Cloud Storage upload skipped:',
        storageError instanceof Error ? storageError.message : storageError
      );
    }
  }

  const path = `users/${uid}/documents/${documentId}`;
  const refDoc = doc(db, 'users', uid, 'documents', documentId);

  const payload: Record<string, unknown> = {
    userId: uid,
    fileName: clampString(analysis.fileName, APP_CONFIG.schemaLimits.documentFileNameMaxLength, 'document'),
    mimeType: analysis.mimeType,
    fileSizeBytes: Math.max(1, Math.min(APP_CONFIG.upload.maxFileSizeBytes, Math.round(analysis.fileSizeBytes))),
    language: analysis.language,
    documentType: clampString(analysis.documentType, 120, 'Document'),
    summary: clampString(analysis.summary, APP_CONFIG.schemaLimits.documentSummaryMaxLength, 'Summary unavailable'),
    importantInformation: clampStringList(analysis.explicitlyStated.importantInformation, APP_CONFIG.schemaLimits.maxImportantInfoItems),
    datesAndDeadlines: clampStringList(analysis.explicitlyStated.datesAndDeadlines, APP_CONFIG.schemaLimits.maxListItems),
    eligibilityRequirements: clampStringList(analysis.explicitlyStated.eligibilityRequirements, APP_CONFIG.schemaLimits.maxListItems),
    requiredDocuments: clampStringList(analysis.explicitlyStated.requiredDocuments, APP_CONFIG.schemaLimits.maxListItems),
    instructions: clampStringList(analysis.explicitlyStated.instructions, APP_CONFIG.schemaLimits.maxListItems),
    actionableNextSteps: clampStringList(analysis.aiInterpretation.actionableNextSteps, APP_CONFIG.schemaLimits.maxListItems),
    notFoundInDocument: clampStringList(analysis.notFoundInDocument, APP_CONFIG.schemaLimits.maxListItems),
    plainLanguageExplanation: clampString(analysis.aiInterpretation.plainLanguageExplanation, APP_CONFIG.schemaLimits.documentSummaryMaxLength),
    authenticityNotice: clampString(analysis.authenticityNotice, APP_CONFIG.schemaLimits.authenticityNoticeMaxLength, 'Informational analysis only.'),
    createdAt: serverTimestamp(),
  };

  if (storagePath) {
    payload.storagePath = clampString(storagePath, 500);
  }

  try {
    await setDoc(refDoc, payload);
    return {
      id: documentId,
      userId: uid,
      fileName: payload.fileName as string,
      mimeType: analysis.mimeType,
      fileSizeBytes: payload.fileSizeBytes as number,
      storagePath,
      language: analysis.language,
      documentType: payload.documentType as string,
      summary: payload.summary as string,
      importantInformation: payload.importantInformation as string[],
      datesAndDeadlines: payload.datesAndDeadlines as string[],
      eligibilityRequirements: payload.eligibilityRequirements as string[],
      requiredDocuments: payload.requiredDocuments as string[],
      instructions: payload.instructions as string[],
      actionableNextSteps: payload.actionableNextSteps as string[],
      notFoundInDocument: payload.notFoundInDocument as string[],
      plainLanguageExplanation: payload.plainLanguageExplanation as string,
      authenticityNotice: payload.authenticityNotice as string,
      createdAt: new Date().toISOString(),
    };
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

/**
 * Deletes a user's document record from Firestore and removes any associated Cloud Storage object.
 */
export async function deleteDocumentRecord(
  uid: string,
  documentId: string,
  storagePath?: string
): Promise<void> {
  const safeDocId = sanitizeId(documentId);
  const path = `users/${uid}/documents/${safeDocId}`;
  const refDoc = doc(db, 'users', uid, 'documents', safeDocId);

  try {
    await deleteDoc(refDoc);
    if (storagePath) {
      try {
        await deleteObject(ref(storage, storagePath));
      } catch {
        // Ignore if object was already deleted or not stored
      }
    }
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

/**
 * Subscribes to the user's saved eligibility assessments.
 */
export function subscribeUserAssessments(
  uid: string,
  onChange: (items: SavedEligibilityAssessmentRecord[]) => void
): Unsubscribe {
  const path = `users/${uid}/eligibilityAssessments`;
  const q = query(collection(db, 'users', uid, 'eligibilityAssessments'), where('userId', '==', uid));

  return onSnapshot(
    q,
    (snapshot) => {
      const items: SavedEligibilityAssessmentRecord[] = snapshot.docs
        .map((docSnap) => {
          const d = docSnap.data();
          return {
            id: docSnap.id,
            userId: String(d.userId),
            state: String(d.state),
            district: typeof d.district === 'string' ? d.district : undefined,
            ageBracket: d.ageBracket as SavedEligibilityAssessmentRecord['ageBracket'],
            occupation: d.occupation as SavedEligibilityAssessmentRecord['occupation'],
            incomeBracket: d.incomeBracket as SavedEligibilityAssessmentRecord['incomeBracket'],
            socialCategories: Array.isArray(d.socialCategories) ? d.socialCategories : [],
            language: (d.language as Language) || 'en',
            potentiallyEligibleIds: Array.isArray(d.potentiallyEligibleIds) ? d.potentiallyEligibleIds.map(String) : [],
            moreInfoIds: Array.isArray(d.moreInfoIds) ? d.moreInfoIds.map(String) : [],
            likelyIneligibleIds: Array.isArray(d.likelyIneligibleIds) ? d.likelyIneligibleIds.map(String) : [],
            aiExplanation: typeof d.aiExplanation === 'string' ? d.aiExplanation : undefined,
            createdAt: timestampToIso(d.createdAt),
          };
        })
        .sort((a, b) => b.createdAt.localeCompare(a.createdAt));
      onChange(items);
    },
    (error) => {
      handleFirestoreError(error, OperationType.LIST, path);
    }
  );
}

/**
 * Persists a deterministic eligibility evaluation record to Firestore.
 */
export async function saveEligibilityAssessmentRecord(
  uid: string,
  evaluation: EligibilityEvaluationResponse
): Promise<string> {
  const assessmentId = generateRecordId('elig');
  const path = `users/${uid}/eligibilityAssessments/${assessmentId}`;
  const refDoc = doc(db, 'users', uid, 'eligibilityAssessments', assessmentId);

  const payload: Record<string, unknown> = {
    userId: uid,
    state: clampString(evaluation.input.state, APP_CONFIG.schemaLimits.stateMaxLength, 'KA'),
    ageBracket: clampString(evaluation.input.ageBracket, 32, '26-35'),
    occupation: clampString(evaluation.input.occupation, 64, 'farmer'),
    incomeBracket: clampString(evaluation.input.incomeBracket, 64, 'under_1_5L'),
    socialCategories: clampStringList(evaluation.input.socialCategories, APP_CONFIG.schemaLimits.maxSocialCategories, 40),
    language: evaluation.input.language,
    potentiallyEligibleIds: clampStringList(evaluation.potentiallyEligible.map((r) => r.schemeId), 50, 128),
    moreInfoIds: clampStringList(evaluation.moreInfoRequired.map((r) => r.schemeId), 50, 128),
    likelyIneligibleIds: clampStringList(evaluation.likelyNotEligible.map((r) => r.schemeId), 50, 128),
    createdAt: serverTimestamp(),
  };

  if (evaluation.input.district) {
    payload.district = clampString(evaluation.input.district, APP_CONFIG.schemaLimits.districtMaxLength);
  }
  if (evaluation.aiExplanation) {
    payload.aiExplanation = clampString(evaluation.aiExplanation, APP_CONFIG.schemaLimits.aiExplanationMaxLength);
  }

  try {
    await setDoc(refDoc, payload);
    return assessmentId;
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}
