/**
 * File: src/firebase/firebaseClient.ts
 * Responsibility: Initializes client-side Firebase App, Authentication, Cloud Firestore
 * (bound to the provisioned named databaseId), and Firebase Storage, plus startup
 * connectivity verification and structured Firestore error reporting.
 * Feature: Firebase SDK Initialization & Error Handling.
 * Dependencies: firebase/app, firebase/auth, firebase/firestore, firebase/storage, firebase-applet-config.json.
 * Security: Uses public Firebase web client config only; security is enforced by firestore.rules.
 */

import { initializeApp, getApps, type FirebaseApp } from 'firebase/app';
import { getAuth, GoogleAuthProvider, type Auth } from 'firebase/auth';
import { doc, getDocFromServer, getFirestore, type Firestore } from 'firebase/firestore';
import { getStorage, type FirebaseStorage } from 'firebase/storage';

interface FirebaseWebConfig {
  projectId: string;
  appId: string;
  apiKey: string;
  authDomain: string;
  firestoreDatabaseId?: string;
  storageBucket?: string;
  messagingSenderId?: string;
  measurementId?: string;
}

// Loads firebase-applet-config.json when present (AI Studio / local setup) without
// failing external builds where the file is gitignored and VITE_FIREBASE_* env vars are used.
const localConfigModules = import.meta.glob<{ default: Partial<FirebaseWebConfig> }>(
  '../../firebase-applet-config.json',
  { eager: true }
);
const localFileConfig: Partial<FirebaseWebConfig> =
  Object.values(localConfigModules)[0]?.default ?? {};

const firebaseConfig: FirebaseWebConfig = {
  apiKey: localFileConfig.apiKey || import.meta.env.VITE_FIREBASE_API_KEY || '',
  authDomain: localFileConfig.authDomain || import.meta.env.VITE_FIREBASE_AUTH_DOMAIN || '',
  projectId: localFileConfig.projectId || import.meta.env.VITE_FIREBASE_PROJECT_ID || '',
  storageBucket: localFileConfig.storageBucket || import.meta.env.VITE_FIREBASE_STORAGE_BUCKET || '',
  messagingSenderId:
    localFileConfig.messagingSenderId || import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID || '',
  appId: localFileConfig.appId || import.meta.env.VITE_FIREBASE_APP_ID || '',
  firestoreDatabaseId:
    localFileConfig.firestoreDatabaseId ||
    import.meta.env.VITE_FIREBASE_FIRESTORE_DATABASE_ID ||
    '(default)',
  measurementId: localFileConfig.measurementId || import.meta.env.VITE_FIREBASE_MEASUREMENT_ID || '',
};

export enum OperationType {
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  LIST = 'list',
  GET = 'get',
  WRITE = 'write',
}

export interface FirestoreErrorInfo {
  error: string;
  operationType: OperationType;
  path: string | null;
  authInfo: {
    userId?: string | null;
    email?: string | null;
    emailVerified?: boolean | null;
    isAnonymous?: boolean | null;
    tenantId?: string | null;
    providerInfo?: {
      providerId?: string | null;
      email?: string | null;
    }[];
  };
}

const app: FirebaseApp = getApps().length > 0 ? getApps()[0] : initializeApp(firebaseConfig);

export const db: Firestore = getFirestore(app, firebaseConfig.firestoreDatabaseId || '(default)');
export const auth: Auth = getAuth(app);
export const storage: FirebaseStorage = getStorage(app);
storage.maxUploadRetryTime = 3000;
storage.maxOperationRetryTime = 3000;
export const googleAuthProvider = new GoogleAuthProvider();
googleAuthProvider.setCustomParameters({ prompt: 'select_account' });

/**
 * Wraps Firestore permission and network errors in a structured JSON diagnostic
 * payload conforming to FirestoreErrorInfo.
 */
export function handleFirestoreError(
  error: unknown,
  operationType: OperationType,
  path: string | null
): never {
  const errInfo: FirestoreErrorInfo = {
    error: error instanceof Error ? error.message : String(error),
    authInfo: {
      userId: auth.currentUser?.uid ?? null,
      email: auth.currentUser?.email ?? null,
      emailVerified: auth.currentUser?.emailVerified ?? null,
      isAnonymous: auth.currentUser?.isAnonymous ?? null,
      tenantId: auth.currentUser?.tenantId ?? null,
      providerInfo:
        auth.currentUser?.providerData?.map((provider) => ({
          providerId: provider.providerId,
          email: provider.email,
        })) || [],
    },
    operationType,
    path,
  };
  console.error('Firestore Error: ', JSON.stringify(errInfo));
  throw new Error(JSON.stringify(errInfo));
}

/**
 * Startup connectivity check verifying Firestore reachability and catching
 * misconfigured database/offline errors early.
 */
async function testConnection(): Promise<void> {
  try {
    await getDocFromServer(doc(db, 'test', 'connection'));
  } catch (error) {
    if (error instanceof Error && error.message.includes('the client is offline')) {
      console.error('Please check your Firebase configuration.');
    }
  }
}

void testConnection();
