import { initializeApp } from "firebase/app";
import {
  getAuth,
  GoogleAuthProvider,
  signInWithPopup,
  onAuthStateChanged,
  User,
} from "firebase/auth";
import {
  getFirestore,
  initializeFirestore,
  persistentLocalCache,
  persistentMultipleTabManager,
  waitForPendingWrites,
  doc,
  getDocFromServer,
  Firestore,
} from "firebase/firestore";
import firebaseConfig from "../firebase-applet-config.json";

const app = initializeApp(firebaseConfig);

const configWithOptionalDb = firebaseConfig as typeof firebaseConfig & {
  firestoreDatabaseId?: string;
};

function createFirestoreInstance(): Firestore {
  const databaseId = configWithOptionalDb.firestoreDatabaseId;
  try {
    const multiTabSettings = {
      experimentalAutoDetectLongPolling: true,
      localCache: persistentLocalCache({
        tabManager: persistentMultipleTabManager(),
      }),
    };
    return databaseId
      ? initializeFirestore(app, multiTabSettings, databaseId)
      : initializeFirestore(app, multiTabSettings);
  } catch {
    try {
      const singleTabSettings = {
        experimentalAutoDetectLongPolling: true,
        localCache: persistentLocalCache(),
      };
      return databaseId
        ? initializeFirestore(app, singleTabSettings, databaseId)
        : initializeFirestore(app, singleTabSettings);
    } catch {
      return databaseId ? getFirestore(app, databaseId) : getFirestore(app);
    }
  }
}

export const db: Firestore = createFirestoreInstance();

export async function syncPendingFirestoreWrites(): Promise<void> {
  if (typeof navigator !== "undefined" && navigator.onLine === false) {
    return;
  }
  try {
    await waitForPendingWrites(db);
  } catch {
    // Ignore transient offline wait errors; Firestore SDK keeps writes queued in IndexedDB.
  }
}

export const auth = getAuth(app);

export const ADMIN_EMAIL = "vedantatattvam@gmail.com";

export const SCOPES = ["https://www.googleapis.com/auth/drive.file"];

const provider = new GoogleAuthProvider();
SCOPES.forEach((scope) => provider.addScope(scope));
provider.setCustomParameters({ prompt: "select_account" });

// Strictly in-memory OAuth access token cache (never stored in localStorage/sessionStorage)
let cachedAccessToken: string | null = null;
let isSigningIn = false;

export enum OperationType {
  CREATE = "create",
  UPDATE = "update",
  DELETE = "delete",
  LIST = "list",
  GET = "get",
  WRITE = "write",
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
        auth.currentUser?.providerData?.map((providerItem) => ({
          providerId: providerItem.providerId,
          email: providerItem.email,
        })) || [],
    },
    operationType,
    path,
  };
  console.error("Firestore Error: ", JSON.stringify(errInfo));
  throw new Error(JSON.stringify(errInfo));
}

async function testConnection(attempt = 0) {
  if (typeof navigator !== "undefined" && navigator.onLine === false) {
    return;
  }
  try {
    await getDocFromServer(doc(db, "test", "connection"));
  } catch (error) {
    if (
      error instanceof Error &&
      error.message.includes("the client is offline")
    ) {
      if (typeof navigator !== "undefined" && navigator.onLine === false) {
        return;
      }
      if (attempt < 1) {
        setTimeout(() => void testConnection(attempt + 1), 2500);
        return;
      }
    }
  }
}
void testConnection();
if (typeof window !== "undefined") {
  window.addEventListener("online", () => {
    void syncPendingFirestoreWrites();
    void testConnection();
  });
}

export const initAuthListener = (
  onUserChange: (user: User | null, hasDriveToken: boolean) => void
) => {
  return onAuthStateChanged(auth, (user: User | null) => {
    if (!user && !isSigningIn) {
      cachedAccessToken = null;
    }
    onUserChange(user, Boolean(cachedAccessToken));
  });
};

export const googleSignIn = async (): Promise<{
  user: User;
  accessToken: string | null;
}> => {
  try {
    isSigningIn = true;
    const result = await signInWithPopup(auth, provider);
    const credential = GoogleAuthProvider.credentialFromResult(result);
    if (credential?.accessToken) {
      cachedAccessToken = credential.accessToken;
    }
    return { user: result.user, accessToken: cachedAccessToken };
  } catch (error) {
    console.error("Sign in error:", error);
    throw error;
  } finally {
    isSigningIn = false;
  }
};

export const getAccessToken = (): string | null => {
  return cachedAccessToken;
};

export const clearAccessToken = (): void => {
  cachedAccessToken = null;
};

export const logout = async (): Promise<void> => {
  await auth.signOut();
  cachedAccessToken = null;
};
