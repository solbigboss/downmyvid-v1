import { initializeApp } from 'firebase/app';
import type { Auth, User } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import { getStorage } from 'firebase/storage';
import firebaseConfig from '../firebase-applet-config.json';

// Initialize Firebase App & Firestore (no Auth loaded on public routes)
export const app = initializeApp(firebaseConfig);

export const db = firebaseConfig.firestoreDatabaseId
  ? getFirestore(app, firebaseConfig.firestoreDatabaseId)
  : getFirestore(app);

export const storage = getStorage(app);

let authInstance: Auth | null = null;
let authInitPromise: Promise<Auth> | null = null;

export async function getFirebaseAuth(): Promise<Auth> {
  if (authInstance) return authInstance;
  if (!authInitPromise) {
    authInitPromise = import('firebase/auth').then(({ getAuth }) => {
      authInstance = getAuth(app);
      return authInstance;
    });
  }
  return authInitPromise;
}

export function getCurrentAuthUser(): User | null {
  return authInstance?.currentUser ?? null;
}

export async function loginWithGoogle() {
  try {
    const [{ GoogleAuthProvider, signInWithPopup }, auth] = await Promise.all([
      import('firebase/auth'),
      getFirebaseAuth(),
    ]);
    const provider = new GoogleAuthProvider();
    const result = await signInWithPopup(auth, provider);
    return result.user;
  } catch (error) {
    console.error('Google Sign-In Error:', error);
    throw error;
  }
}

export async function logoutUser() {
  try {
    const [{ signOut }, auth] = await Promise.all([
      import('firebase/auth'),
      getFirebaseAuth(),
    ]);
    await signOut(auth);
  } catch (error) {
    console.error('Logout Error:', error);
    throw error;
  }
}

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

export function handleFirestoreError(error: unknown, operationType: OperationType, path: string | null) {
  const currentUser = getCurrentAuthUser();
  const errInfo: FirestoreErrorInfo = {
    error: error instanceof Error ? error.message : String(error),
    authInfo: {
      userId: currentUser?.uid,
      email: currentUser?.email,
      emailVerified: currentUser?.emailVerified,
      isAnonymous: currentUser?.isAnonymous,
      tenantId: currentUser?.tenantId,
      providerInfo:
        currentUser?.providerData?.map((provider) => ({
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
