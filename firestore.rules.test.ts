/**
 * File: firestore.rules.test.ts
 * Responsibility: Security test specification covering the "Dirty Dozen" adversarial payloads
 * against BhashaSetu's Firestore security rules.
 * Feature: Firebase Security Rules Verification.
 * Dependencies: Node test runner / Firestore Rules Unit Testing specification.
 */

export interface SecurityTestCase {
  id: string;
  name: string;
  path: string;
  operation: 'get' | 'list' | 'create' | 'update' | 'delete';
  actorUid: string | null;
  emailVerified?: boolean;
  email?: string;
  payload?: Record<string, unknown>;
  expectedResult: 'PERMISSION_DENIED' | 'ALLOW';
  enforcedByRule: string;
}

export const DIRTY_DOZEN_SECURITY_TESTS: SecurityTestCase[] = [
  {
    id: 'DD-01',
    name: 'Identity spoofing on profile create',
    path: '/users/uidA',
    operation: 'create',
    actorUid: 'uidA',
    payload: { uid: 'uidB', displayName: 'Spoof', preferredLanguage: 'en', isGuest: false, highContrast: false, largeText: false },
    expectedResult: 'PERMISSION_DENIED',
    enforcedByRule: 'isValidUserProfile requires data.uid == request.auth.uid',
  },
  {
    id: 'DD-02',
    name: 'Shadow field injection (isAdmin)',
    path: '/users/uidA',
    operation: 'create',
    actorUid: 'uidA',
    payload: { uid: 'uidA', displayName: 'Citizen', preferredLanguage: 'en', isGuest: false, highContrast: false, largeText: false, isAdmin: true },
    expectedResult: 'PERMISSION_DENIED',
    enforcedByRule: 'data.keys().hasOnly(...) rejects unknown keys',
  },
  {
    id: 'DD-03',
    name: 'Cross-user PII profile read',
    path: '/users/uidA',
    operation: 'get',
    actorUid: 'uidB',
    expectedResult: 'PERMISSION_DENIED',
    enforcedByRule: 'allow get: if isOwner(userId)',
  },
  {
    id: 'DD-04',
    name: 'Orphaned bookmark creation without parent user doc',
    path: '/users/uidOrphan/bookmarks/pm-kisan',
    operation: 'create',
    actorUid: 'uidOrphan',
    payload: { userId: 'uidOrphan', schemeId: 'pm-kisan', schemeName: 'PM-KISAN', category: 'Agriculture' },
    expectedResult: 'PERMISSION_DENIED',
    enforcedByRule: 'Master Gate exists(/databases/$(database)/documents/users/$(userId))',
  },
  {
    id: 'DD-05',
    name: 'Backdated timestamp forgery on conversation create',
    path: '/users/uidA/conversations/conv-1',
    operation: 'create',
    actorUid: 'uidA',
    payload: { userId: 'uidA', title: 'Help', language: 'en', messageCount: 0, createdAt: '2020-01-01T00:00:00Z' },
    expectedResult: 'PERMISSION_DENIED',
    enforcedByRule: 'incoming().createdAt == request.time',
  },
  {
    id: 'DD-06',
    name: 'Immutable createdAt tampering on profile update',
    path: '/users/uidA',
    operation: 'update',
    actorUid: 'uidA',
    payload: { createdAt: '2025-01-01T00:00:00Z' },
    expectedResult: 'PERMISSION_DENIED',
    enforcedByRule: 'incoming().createdAt == existing().createdAt && affectedKeys().hasOnly(...)',
  },
  {
    id: 'DD-07',
    name: 'Value poisoning on preferredLanguage update',
    path: '/users/uidA',
    operation: 'update',
    actorUid: 'uidA',
    payload: { preferredLanguage: 'unsupported_lang' },
    expectedResult: 'PERMISSION_DENIED',
    enforcedByRule: 'isValidUserProfile enforces preferredLanguage in ["en", "hi", "kn"]',
  },
  {
    id: 'DD-08',
    name: 'Invalid document ID characters (ID poisoning)',
    path: '/users/uidA/documents/bad$$id!@#',
    operation: 'create',
    actorUid: 'uidA',
    payload: { userId: 'uidA', fileName: 'test.pdf' },
    expectedResult: 'PERMISSION_DENIED',
    enforcedByRule: 'isValidId(documentId) enforces ^[a-zA-Z0-9_\\-]+$',
  },
  {
    id: 'DD-09',
    name: 'Array flooding on document record',
    path: '/users/uidA/documents/doc-1',
    operation: 'create',
    actorUid: 'uidA',
    payload: { userId: 'uidA', importantInformation: Array.from({ length: 40 }, () => 'item') },
    expectedResult: 'PERMISSION_DENIED',
    enforcedByRule: 'isValidStringList(data.importantInformation, 25)',
  },
  {
    id: 'DD-10',
    name: 'Non-admin write to verified schemes catalog',
    path: '/schemes/fake-scheme',
    operation: 'create',
    actorUid: 'uidA',
    payload: { id: 'fake-scheme', name: 'Fake Grant' },
    expectedResult: 'PERMISSION_DENIED',
    enforcedByRule: 'allow write on /schemes restricted to isAdmin()',
  },
  {
    id: 'DD-11',
    name: 'Unverified admin email spoofing on schemes write',
    path: '/schemes/pm-kisan',
    operation: 'update',
    actorUid: 'spoofUid',
    email: 'devstar3837@gcplab.me',
    emailVerified: false,
    expectedResult: 'PERMISSION_DENIED',
    enforcedByRule: 'isAdmin() requires request.auth.token.email_verified == true',
  },
  {
    id: 'DD-12',
    name: 'Orphaned chat message without existing parent conversation',
    path: '/users/uidA/conversations/missing-conv/messages/msg-1',
    operation: 'create',
    actorUid: 'uidA',
    payload: { userId: 'uidA', conversationId: 'missing-conv', role: 'user', content: 'hi', language: 'en' },
    expectedResult: 'PERMISSION_DENIED',
    enforcedByRule: 'exists(/databases/$(database)/documents/users/$(userId)/conversations/$(conversationId))',
  },
];
