import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
  useMemo,
  useRef,
} from "react";
import { User } from "firebase/auth";
import {
  collection,
  doc,
  getDoc,
  setDoc,
  updateDoc,
  onSnapshot,
  query,
  where,
  orderBy,
  limit,
  serverTimestamp,
  writeBatch,
} from "firebase/firestore";
import {
  db,
  ADMIN_EMAIL,
  initAuthListener,
  googleSignIn,
  logout,
  getAccessToken,
  clearAccessToken,
  OperationType,
  handleFirestoreError,
} from "../firebase";
import {
  ProofreadField,
  ProofreadSubmissionRecord,
  DriveSyncResult,
  syncProofreadSheetToDrive,
  syncCatalogSheetToDrive,
  downloadGoogleSheetAsXlsx,
} from "../utils/driveSync";
import {
  CatalogInventoryResult,
  computeCatalogInventory,
  buildCatalogInventoryCsv,
} from "../utils/catalogInventory";
import { PRESEEDED_GRANTHAS } from "../data";
import { GranthaVerse } from "../types";

export interface ReadingHistoryItem {
  id: string;
  userId: string;
  textId: string;
  textTitle: string;
  chapterId?: string;
  chapterTitle?: string;
  verseId?: string;
  verseNumber?: string;
  actionType: "read" | "proofread_submitted";
  visitedAt?: any;
  updatedAt?: any;
}

export interface ApprovedCorrectionRecord {
  id: string;
  textId: string;
  chapterId?: string;
  verseId: string;
  field: ProofreadField;
  originalText: string;
  correctedText: string;
  submissionId: string;
  approvedByUid: string;
  createdAt?: any;
  updatedAt?: any;
}

export type CommonCoreLayer =
  | ProofreadField
  | "sarala"
  | "translation"
  | "word_by_word"
  | "grammatical_note";

export interface CorrectionRecord {
  id: string;
  textId: string;
  verseId: string;
  layer: CommonCoreLayer;
  language: string;
  oldValue: string;
  newValue: string;
  userId: string;
  status: "pending" | "approved" | "rejected";
  createdAt?: any;
  reviewedBy: string | null;
  reviewedAt: any | null;
  textTitle?: string;
  chapterId?: string;
  verseNumber?: string;
  scriptVariant?: string;
  reason?: string;
  reviewerNote?: string;
  reviewId?: string;
  updatedAt?: any;
}

export interface ReviewRecord {
  id: string;
  textId: string;
  verseId: string;
  layer: CommonCoreLayer;
  language: string;
  text: string;
  reviewerId: string;
  approvedBy: string;
  approvedAt?: any;
  scriptVariant?: string;
  correctionId?: string;
  updatedAt?: any;
}

export interface DriveSyncStateRecord {
  id: string;
  spreadsheetFileId: string;
  spreadsheetUrl: string;
  fileName: string;
  syncedCount: number;
  lastSyncedByUid: string;
  catalogSignature?: string;
  updatedAt?: any;
}

export interface UserProfileRecord {
  uid: string;
  displayName: string;
  email: string;
  photoURL?: string;
  role: "reader" | "admin";
  occupation?: string;
  interestedInVolunteering?: boolean;
  institutionName?: string;
  phoneNumber?: string;
  profileCompleted?: boolean;
  createdAt?: any;
  updatedAt?: any;
}

export interface ProofreadDraftTarget {
  textId: string;
  textTitle: string;
  chapterId?: string;
  chapterTitle?: string;
  verseId: string;
  verseNumber: string;
  initialField?: ProofreadField;
  verseSnapshot: Partial<Record<ProofreadField, string>>;
}

interface AuthProofreadContextValue {
  user: User | null;
  authReady: boolean;
  userProfile: UserProfileRecord | null;
  profileLoaded: boolean;
  isAdmin: boolean;
  hasDriveToken: boolean;
  isSigningIn: boolean;
  signInWithGoogle: () => Promise<void>;
  signOutUser: () => Promise<void>;
  saveUserRegistration: (params: {
    occupation: string;
    interestedInVolunteering: boolean;
    institutionName: string;
    phoneNumber: string;
  }) => Promise<void>;
  isRegistrationModalOpen: boolean;
  openRegistrationModal: () => void;
  closeRegistrationModal: () => void;
  allUsers: UserProfileRecord[];
  approvedCorrections: ApprovedCorrectionRecord[];
  approvedReviews: ReviewRecord[];
  myCorrections: CorrectionRecord[];
  allCorrections: CorrectionRecord[];
  mySubmissions: ProofreadSubmissionRecord[];
  allSubmissions: ProofreadSubmissionRecord[];
  missingCorrectionsSubmissions: ProofreadSubmissionRecord[];
  readingHistory: ReadingHistoryItem[];
  driveSyncState: DriveSyncStateRecord | null;
  catalogDriveSyncState: DriveSyncStateRecord | null;
  catalogInventory: CatalogInventoryResult;
  catalogNeedsDriveSync: boolean;
  pendingCount: number;
  getApprovedCorrection: (
    textId: string,
    verseId: string,
    field: ProofreadField
  ) => ApprovedCorrectionRecord | undefined;
  getApprovedReview: (
    textId: string,
    verseId: string,
    layer: CommonCoreLayer,
    language: string,
    scriptVariant?: string
  ) => ReviewRecord | undefined;
  getVerseApprovedCorrections: (
    textId: string,
    verseId: string
  ) => ApprovedCorrectionRecord[];
  resolveVerseField: (
    textId: string,
    verse: GranthaVerse,
    field: ProofreadField
  ) => string;
  recordReadingVisit: (params: {
    textId: string;
    textTitle: string;
    chapterId?: string;
    chapterTitle?: string;
    verseId?: string;
    verseNumber?: string;
    actionType?: "read" | "proofread_submitted";
  }) => Promise<void>;
  submitProofread: (params: {
    textId: string;
    textTitle: string;
    chapterId?: string;
    chapterTitle?: string;
    verseId: string;
    verseNumber: string;
    field: ProofreadField;
    originalText: string;
    proposedText: string;
    reason: string;
  }) => Promise<string>;
  reviewProofread: (params: {
    submission: ProofreadSubmissionRecord;
    decision: "approved" | "rejected";
    finalText?: string;
    reviewerNote?: string;
  }) => Promise<void>;
  submitLayerReview: (params: {
    textId: string;
    textTitle?: string;
    chapterId?: string;
    verseId: string;
    verseNumber?: string;
    layer: CommonCoreLayer;
    language: string;
    scriptVariant?: string;
    oldValue: string;
    newValue: string;
    reason?: string;
    approveImmediately?: boolean;
  }) => Promise<{ correctionId: string; status: "pending" | "approved" }>;
  moderateCorrection: (params: {
    correction: CorrectionRecord;
    decision: "approved" | "rejected";
    finalText?: string;
    reviewerNote?: string;
  }) => Promise<void>;
  syncSubmissionToCorrections: (submission: ProofreadSubmissionRecord) => Promise<void>;
  syncAllMissingToCorrections: () => Promise<number>;
  syncSubmissionsToDrive: (options?: {
    overwriteExisting?: boolean;
  }) => Promise<DriveSyncResult>;
  syncCatalogToDrive: (options?: {
    overwriteExisting?: boolean;
  }) => Promise<DriveSyncResult>;
  exportCatalogXlsx: () => Promise<void>;
  proofreadModalTarget: ProofreadDraftTarget | null;
  openProofreadModal: (target: ProofreadDraftTarget) => void;
  closeProofreadModal: () => void;
  asyncError: string | null;
  clearAsyncError: () => void;
}

const AuthProofreadContext = createContext<
  AuthProofreadContextValue | undefined
>(undefined);

/**
 * Generates deterministic ID matching ^[a-zA-Z0-9_-]+$ and <= 128 chars
 */
export function sanitizeFirestoreId(raw: string): string {
  const cleaned = raw.replace(/[^a-zA-Z0-9_-]/g, "_").replace(/_+/g, "_");
  if (!cleaned) return "item";
  if (cleaned.length <= 120) return cleaned;
  // Deterministic short hash suffix to prevent truncation collisions
  let hash = 0;
  for (let i = 0; i < raw.length; i++) {
    hash = (hash * 31 + raw.charCodeAt(i)) >>> 0;
  }
  return `${cleaned.slice(0, 108)}_${hash.toString(36)}`;
}

export function makeCorrectionId(
  textId: string,
  verseId: string,
  field: ProofreadField
): string {
  return sanitizeFirestoreId(`${textId}__${verseId}__${field}`);
}

export function makeReviewId(
  textId: string,
  verseId: string,
  layer: CommonCoreLayer,
  language: string,
  scriptVariant?: string
): string {
  const variant = scriptVariant ? `__${scriptVariant}` : "";
  return sanitizeFirestoreId(`${textId}__${verseId}__${layer}__${language}${variant}`);
}

function defaultLanguageForField(field: ProofreadField): string {
  if (field === "englishTranslation" || field === "commentaryNotes") return "en";
  return "sa";
}

function getTimestampMillis(ts: any): number {
  if (!ts) return 0;
  if (typeof ts.toMillis === "function") return ts.toMillis();
  if (ts instanceof Date) return ts.getTime();
  return 0;
}

const PENDING_CORRECTION_QUEUE_KEY = "vt_pending_correction_mirrors_v1";

interface QueuedCorrectionMirror {
  id: string;
  textId: string;
  verseId: string;
  layer: ProofreadField;
  language: string;
  oldValue: string;
  newValue: string;
  userId: string;
  textTitle: string;
  chapterId?: string;
  verseNumber: string;
  reason: string;
}

function readQueuedCorrections(): QueuedCorrectionMirror[] {
  try {
    const raw = localStorage.getItem(PENDING_CORRECTION_QUEUE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function writeQueuedCorrections(items: QueuedCorrectionMirror[]): void {
  try {
    if (items.length === 0) {
      localStorage.removeItem(PENDING_CORRECTION_QUEUE_KEY);
    } else {
      localStorage.setItem(PENDING_CORRECTION_QUEUE_KEY, JSON.stringify(items));
    }
  } catch {
    // ignore storage limits
  }
}

function enqueueQueuedCorrection(item: QueuedCorrectionMirror): void {
  const current = readQueuedCorrections().filter((q) => q.id !== item.id);
  current.push(item);
  writeQueuedCorrections(current);
}

async function sleepMs(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export function AuthProofreadProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [user, setUser] = useState<User | null>(null);
  const [authReady, setAuthReady] = useState(false);
  const [hasDriveToken, setHasDriveToken] = useState(false);
  const [isAdminFromDoc, setIsAdminFromDoc] = useState(false);
  const [isSigningIn, setIsSigningIn] = useState(false);
  const [profileReadyUid, setProfileReadyUid] = useState<string | null>(null);

  const [userProfile, setUserProfile] = useState<UserProfileRecord | null>(
    null
  );
  const [profileLoaded, setProfileLoaded] = useState(false);
  const [isRegistrationModalOpen, setIsRegistrationModalOpen] = useState(false);
  const [dismissedRegistrationPrompt, setDismissedRegistrationPrompt] =
    useState(false);
  const [allUsers, setAllUsers] = useState<UserProfileRecord[]>([]);

  const [approvedCorrections, setApprovedCorrections] = useState<
    ApprovedCorrectionRecord[]
  >([]);
  const [approvedReviews, setApprovedReviews] = useState<ReviewRecord[]>([]);
  const [myCorrections, setMyCorrections] = useState<CorrectionRecord[]>([]);
  const [allCorrections, setAllCorrections] = useState<CorrectionRecord[]>([]);
  const [mySubmissions, setMySubmissions] = useState<
    ProofreadSubmissionRecord[]
  >([]);
  const [allSubmissions, setAllSubmissions] = useState<
    ProofreadSubmissionRecord[]
  >([]);
  const [readingHistory, setReadingHistory] = useState<ReadingHistoryItem[]>(
    []
  );
  const [driveSyncState, setDriveSyncState] =
    useState<DriveSyncStateRecord | null>(null);
  const [catalogDriveSyncState, setCatalogDriveSyncState] =
    useState<DriveSyncStateRecord | null>(null);

  const [proofreadModalTarget, setProofreadModalTarget] =
    useState<ProofreadDraftTarget | null>(null);
  const [asyncError, setAsyncError] = useState<string | null>(null);

  // Guard against duplicate history writes in the same session within 2 minutes
  const recentVisitTimestampsRef = useRef<Map<string, number>>(new Map());
  const profilePromiseRef = useRef<Promise<void> | null>(null);

  const isEmailAdmin = Boolean(
    user?.emailVerified &&
      user.email?.toLowerCase() === ADMIN_EMAIL.toLowerCase()
  );
  const isAdmin = isEmailAdmin || isAdminFromDoc;

  // Ensure /users/{uid} exists cleanly before any history/submission writes
  const ensureUserProfile = useCallback(async (currentUser: User) => {
    if (!currentUser.emailVerified || !currentUser.email) return;
    const userPath = `users/${currentUser.uid}`;
    const userRef = doc(db, "users", currentUser.uid);
    try {
      const snap = await getDoc(userRef);
      const safeName = (
        currentUser.displayName ||
        currentUser.email.split("@")[0] ||
        "Scholar"
      ).slice(0, 120);
      const safeEmail = currentUser.email.slice(0, 200);
      const safePhoto = currentUser.photoURL
        ? currentUser.photoURL.slice(0, 500)
        : undefined;

      if (!snap.exists()) {
        await setDoc(userRef, {
          uid: currentUser.uid,
          displayName: safeName,
          email: safeEmail,
          ...(safePhoto ? { photoURL: safePhoto } : {}),
          role: "reader",
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
      } else {
        await updateDoc(userRef, {
          displayName: safeName,
          email: safeEmail,
          ...(safePhoto ? { photoURL: safePhoto } : {}),
          updatedAt: serverTimestamp(),
        });
      }
      setProfileReadyUid(currentUser.uid);
    } catch (error) {
      handleFirestoreError(error, OperationType.WRITE, userPath);
    }
  }, []);

  // 1. Auth State Listener + Profile Sync + Admin Role Lookup
  useEffect(() => {
    const unsubscribe = initAuthListener((nextUser, tokenAvailable) => {
      setUser(nextUser);
      setHasDriveToken(tokenAvailable);
      setAuthReady(true);

      if (!nextUser) {
        setIsAdminFromDoc(false);
        setProfileReadyUid(null);
        setUserProfile(null);
        setProfileLoaded(false);
        setIsRegistrationModalOpen(false);
        setDismissedRegistrationPrompt(false);
        setAllUsers([]);
        setMySubmissions([]);
        setAllSubmissions([]);
        setMyCorrections([]);
        setAllCorrections([]);
        setReadingHistory([]);
        setDriveSyncState(null);
        setCatalogDriveSyncState(null);
        recentVisitTimestampsRef.current.clear();
        return;
      }

      profilePromiseRef.current = ensureUserProfile(nextUser).catch((err) => {
        console.error("Failed to sync user profile:", err);
      });

      // Check optional /admins/{uid} grant
      getDoc(doc(db, "admins", nextUser.uid))
        .then((snap) => {
          setIsAdminFromDoc(snap.exists());
        })
        .catch(() => {
          setIsAdminFromDoc(false);
        });
    });

    return () => unsubscribe();
  }, [ensureUserProfile]);

  // 2. Public listener: Approved Corrections (Zero-PII overlay visible to all visitors)
  useEffect(() => {
    const path = "approvedCorrections";
    const correctionsQuery = query(collection(db, path), limit(500));
    const unsub = onSnapshot(
      correctionsQuery,
      (snapshot) => {
        const items: ApprovedCorrectionRecord[] = snapshot.docs.map((d) => ({
          id: d.id,
          ...(d.data() as Omit<ApprovedCorrectionRecord, "id">),
        }));
        setApprovedCorrections(items);
      },
      (error) => {
        if (error?.code === "unavailable") {
          return;
        }
        handleFirestoreError(error, OperationType.LIST, path);
      }
    );
    const reviewsPath = "reviews";
    const reviewsQuery = query(collection(db, reviewsPath), limit(1000));
    const unsubReviews = onSnapshot(
      reviewsQuery,
      (snapshot) => {
        const items: ReviewRecord[] = snapshot.docs.map((d) => ({
          id: d.id,
          ...(d.data() as Omit<ReviewRecord, "id">),
        }));
        setApprovedReviews(items);
      },
      (error) => {
        if (error?.code === "unavailable" || error?.code === "permission-denied") {
          return;
        }
        handleFirestoreError(error, OperationType.LIST, reviewsPath);
      }
    );

    return () => {
      unsub();
      unsubReviews();
    };
  }, []);

  // 3. Authenticated listener: User Profile, Reading History & Personal Submissions
  useEffect(() => {
    if (!authReady || !user) return;

    const userDocPath = `users/${user.uid}`;
    const unsubProfile = onSnapshot(
      doc(db, "users", user.uid),
      (snap) => {
        if (snap.exists()) {
          const data = snap.data() as UserProfileRecord;
          setUserProfile(data);
          setProfileLoaded(true);
          if (!data.profileCompleted && !dismissedRegistrationPrompt) {
            setIsRegistrationModalOpen(true);
          }
        } else {
          setUserProfile(null);
        }
      },
      (error) => {
        handleFirestoreError(error, OperationType.GET, userDocPath);
      }
    );

    const historyPath = `users/${user.uid}/history`;
    const historyQuery = query(
      collection(db, historyPath),
      orderBy("updatedAt", "desc"),
      limit(100)
    );
    const unsubHistory = onSnapshot(
      historyQuery,
      (snapshot) => {
        const items: ReadingHistoryItem[] = snapshot.docs.map((d) => ({
          id: d.id,
          ...(d.data() as Omit<ReadingHistoryItem, "id">),
        }));
        setReadingHistory(items);
      },
      (error) => {
        handleFirestoreError(error, OperationType.LIST, historyPath);
      }
    );

    const subsPath = "proofreadSubmissions";
    const mySubsQuery = query(
      collection(db, subsPath),
      where("submitterUid", "==", user.uid)
    );
    const unsubMySubs = onSnapshot(
      mySubsQuery,
      (snapshot) => {
        const items: ProofreadSubmissionRecord[] = snapshot.docs
          .map((d) => ({
            id: d.id,
            ...(d.data() as Omit<ProofreadSubmissionRecord, "id">),
          }))
          .sort(
            (a, b) =>
              getTimestampMillis(b.createdAt) - getTimestampMillis(a.createdAt)
          );
        setMySubmissions(items);
      },
      (error) => {
        handleFirestoreError(error, OperationType.LIST, subsPath);
      }
    );

    const correctionsPath = "corrections";
    const myCorrectionsQuery = query(
      collection(db, correctionsPath),
      where("userId", "==", user.uid)
    );
    const unsubMyCorrections = onSnapshot(
      myCorrectionsQuery,
      (snapshot) => {
        const items: CorrectionRecord[] = snapshot.docs
          .map((d) => ({
            id: d.id,
            ...(d.data() as Omit<CorrectionRecord, "id">),
          }))
          .sort(
            (a, b) =>
              getTimestampMillis(b.createdAt) - getTimestampMillis(a.createdAt)
          );
        setMyCorrections(items);
      },
      (error) => {
        if (error?.code === "unavailable" || error?.code === "permission-denied") {
          return;
        }
        handleFirestoreError(error, OperationType.LIST, correctionsPath);
      }
    );

    return () => {
      unsubProfile();
      unsubHistory();
      unsubMySubs();
      unsubMyCorrections();
    };
  }, [authReady, user, dismissedRegistrationPrompt]);

  // 4. Admin listeners: All Proofreading Submissions, Registered Members & Drive Sync State
  useEffect(() => {
    if (!authReady || !user || !isAdmin) return;

    const usersPath = "users";
    const unsubUsers = onSnapshot(
      query(collection(db, usersPath), orderBy("createdAt", "desc")),
      (snapshot) => {
        const items: UserProfileRecord[] = snapshot.docs.map((d) => ({
          ...(d.data() as UserProfileRecord),
          uid: d.id,
        }));
        setAllUsers(items);
      },
      (error) => {
        handleFirestoreError(error, OperationType.LIST, usersPath);
      }
    );

    const subsPath = "proofreadSubmissions";
    const allSubsQuery = query(
      collection(db, subsPath),
      orderBy("createdAt", "desc")
    );
    const unsubAllSubs = onSnapshot(
      allSubsQuery,
      (snapshot) => {
        const items: ProofreadSubmissionRecord[] = snapshot.docs.map((d) => ({
          id: d.id,
          ...(d.data() as Omit<ProofreadSubmissionRecord, "id">),
        }));
        setAllSubmissions(items);
      },
      (error) => {
        handleFirestoreError(error, OperationType.LIST, subsPath);
      }
    );

    const syncDocPath = "appSettings/driveSync";
    const unsubSync = onSnapshot(
      doc(db, "appSettings", "driveSync"),
      (snap) => {
        if (snap.exists()) {
          setDriveSyncState({
            id: snap.id,
            ...(snap.data() as Omit<DriveSyncStateRecord, "id">),
          });
        } else {
          setDriveSyncState(null);
        }
      },
      (error) => {
        handleFirestoreError(error, OperationType.GET, syncDocPath);
      }
    );

    const catalogSyncPath = "appSettings/catalogDriveSync";
    const unsubCatalogSync = onSnapshot(
      doc(db, "appSettings", "catalogDriveSync"),
      (snap) => {
        if (snap.exists()) {
          setCatalogDriveSyncState({
            id: snap.id,
            ...(snap.data() as Omit<DriveSyncStateRecord, "id">),
          });
        } else {
          setCatalogDriveSyncState(null);
        }
      },
      (error) => {
        handleFirestoreError(error, OperationType.GET, catalogSyncPath);
      }
    );

    const allCorrectionsPath = "corrections";
    const unsubAllCorrections = onSnapshot(
      query(collection(db, allCorrectionsPath), orderBy("createdAt", "desc")),
      (snapshot) => {
        const items: CorrectionRecord[] = snapshot.docs.map((d) => ({
          id: d.id,
          ...(d.data() as Omit<CorrectionRecord, "id">),
        }));
        setAllCorrections(items);
      },
      (error) => {
        if (error?.code === "unavailable" || error?.code === "permission-denied") {
          return;
        }
        handleFirestoreError(error, OperationType.LIST, allCorrectionsPath);
      }
    );

    return () => {
      unsubUsers();
      unsubAllSubs();
      unsubAllCorrections();
      unsubSync();
      unsubCatalogSync();
    };
  }, [authReady, user, isAdmin]);

  // Flush any queued correction mirrors persisted locally from transient network failures
  useEffect(() => {
    if (!authReady || !user || !user.emailVerified) return;
    const queued = readQueuedCorrections().filter((q) => q.userId === user.uid);
    if (queued.length === 0) return;

    let cancelled = false;
    (async () => {
      const remaining: QueuedCorrectionMirror[] = readQueuedCorrections().filter(
        (q) => q.userId !== user.uid
      );
      for (const item of queued) {
        if (cancelled) return;
        try {
          const corrRef = doc(db, "corrections", item.id);
          await setDoc(corrRef, {
            id: item.id,
            textId: item.textId,
            verseId: item.verseId,
            layer: item.layer,
            language: item.language,
            oldValue: item.oldValue,
            newValue: item.newValue,
            userId: item.userId,
            status: "pending",
            createdAt: serverTimestamp(),
            reviewedBy: null,
            reviewedAt: null,
            textTitle: item.textTitle,
            ...(item.chapterId ? { chapterId: item.chapterId } : {}),
            verseNumber: item.verseNumber,
            reason: item.reason,
            updatedAt: serverTimestamp(),
          });
        } catch (err: any) {
          if (err?.code !== "already-exists" && err?.code !== "permission-denied") {
            remaining.push(item);
          }
        }
      }
      if (!cancelled) {
        writeQueuedCorrections(remaining);
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [authReady, user]);

  // Fast O(1) lookup map for approved corrections
  const approvedMap = useMemo(() => {
    const map = new Map<string, ApprovedCorrectionRecord>();
    approvedCorrections.forEach((item) => {
      map.set(item.id, item);
    });
    return map;
  }, [approvedCorrections]);

  // Fast O(1) lookup map for public Human-Reviewed Firestore /reviews
  const approvedReviewMap = useMemo(() => {
    const map = new Map<string, ReviewRecord>();
    approvedReviews.forEach((item) => {
      map.set(item.id, item);
      // Also index without scriptVariant as a clean fallback
      const baseKey = makeReviewId(item.textId, item.verseId, item.layer, item.language);
      if (!map.has(baseKey)) {
        map.set(baseKey, item);
      }
    });
    return map;
  }, [approvedReviews]);

  const getApprovedCorrection = useCallback(
    (textId: string, verseId: string, field: ProofreadField) => {
      return approvedMap.get(makeCorrectionId(textId, verseId, field));
    },
    [approvedMap]
  );

  const getApprovedReview = useCallback(
    (
      textId: string,
      verseId: string,
      layer: CommonCoreLayer,
      language: string,
      scriptVariant?: string
    ): ReviewRecord | undefined => {
      if (scriptVariant) {
        const exact = approvedReviewMap.get(
          makeReviewId(textId, verseId, layer, language, scriptVariant)
        );
        if (exact) return exact;
      }
      return approvedReviewMap.get(makeReviewId(textId, verseId, layer, language));
    },
    [approvedReviewMap]
  );

  const getVerseApprovedCorrections = useCallback(
    (textId: string, verseId: string) => {
      return approvedCorrections.filter(
        (c) => c.textId === textId && c.verseId === verseId
      );
    },
    [approvedCorrections]
  );

  const resolveVerseField = useCallback(
    (textId: string, verse: GranthaVerse, field: ProofreadField): string => {
      const approved = getApprovedCorrection(textId, verse.id, field);
      if (approved) return approved.correctedText;
      const approvedRev = getApprovedReview(
        textId,
        verse.id,
        field,
        defaultLanguageForField(field)
      );
      if (approvedRev) return approvedRev.text;
      const fallbackVal = verse[field];
      return typeof fallbackVal === "string" ? fallbackVal : "";
    },
    [getApprovedCorrection, getApprovedReview]
  );

  const signInWithGoogle = useCallback(async () => {
    setIsSigningIn(true);
    setAsyncError(null);
    setDismissedRegistrationPrompt(false);
    try {
      const result = await googleSignIn();
      setHasDriveToken(Boolean(result.accessToken));
      if (result.user) {
        await ensureUserProfile(result.user);
      }
    } catch (error: any) {
      const msg =
        error?.code === "auth/popup-closed-by-user"
          ? "Sign-in was cancelled before completing."
          : error?.message || "Google Sign-In failed.";
      setAsyncError(msg);
      throw error;
    } finally {
      setIsSigningIn(false);
    }
  }, [ensureUserProfile]);

  const saveUserRegistration = useCallback(
    async (params: {
      occupation: string;
      interestedInVolunteering: boolean;
      institutionName: string;
      phoneNumber: string;
    }) => {
      if (!user || !user.emailVerified || !user.email) {
        throw new Error("Please sign in with a verified Google account first.");
      }

      if (profileReadyUid !== user.uid) {
        if (profilePromiseRef.current) {
          await profilePromiseRef.current;
        } else {
          await ensureUserProfile(user);
        }
      }

      const userPath = `users/${user.uid}`;
      const userRef = doc(db, "users", user.uid);
      try {
        await updateDoc(userRef, {
          occupation: params.occupation.trim().slice(0, 160),
          interestedInVolunteering: Boolean(params.interestedInVolunteering),
          institutionName: params.institutionName.trim().slice(0, 200),
          phoneNumber: params.phoneNumber.trim().slice(0, 40),
          profileCompleted: true,
          updatedAt: serverTimestamp(),
        });
        setIsRegistrationModalOpen(false);
      } catch (error) {
        handleFirestoreError(error, OperationType.UPDATE, userPath);
      }
    },
    [user, profileReadyUid, ensureUserProfile]
  );

  const signOutUser = useCallback(async () => {
    await logout();
    setHasDriveToken(false);
  }, []);

  const recordReadingVisit = useCallback(
    async (params: {
      textId: string;
      textTitle: string;
      chapterId?: string;
      chapterTitle?: string;
      verseId?: string;
      verseNumber?: string;
      actionType?: "read" | "proofread_submitted";
    }) => {
      if (!user || !user.emailVerified) return;

      const actionType = params.actionType || "read";
      const historyId = sanitizeFirestoreId(
        `${params.textId}__${params.chapterId || "root"}__${params.verseId || "overview"}__${actionType}`
      );

      // Avoid repetitive Firestore writes for the same verse within 90 seconds
      const now = Date.now();
      const lastRecorded = recentVisitTimestampsRef.current.get(historyId);
      if (actionType === "read" && lastRecorded && now - lastRecorded < 90_000) {
        return;
      }
      recentVisitTimestampsRef.current.set(historyId, now);

      // Ensure parent /users/{uid} exists first (Master Gate invariant)
      if (profileReadyUid !== user.uid) {
        if (profilePromiseRef.current) {
          await profilePromiseRef.current;
        } else {
          await ensureUserProfile(user);
        }
      }

      const docPath = `users/${user.uid}/history/${historyId}`;
      const historyRef = doc(db, "users", user.uid, "history", historyId);

      try {
        const existingSnap = await getDoc(historyRef);
        const optionalFields = {
          ...(params.chapterId
            ? { chapterId: params.chapterId.slice(0, 120) }
            : {}),
          ...(params.chapterTitle
            ? { chapterTitle: params.chapterTitle.slice(0, 240) }
            : {}),
          ...(params.verseId
            ? { verseId: params.verseId.slice(0, 120) }
            : {}),
          ...(params.verseNumber
            ? { verseNumber: params.verseNumber.slice(0, 60) }
            : {}),
        };

        if (existingSnap.exists()) {
          await updateDoc(historyRef, {
            ...optionalFields,
            actionType,
            updatedAt: serverTimestamp(),
          });
        } else {
          await setDoc(historyRef, {
            id: historyId,
            userId: user.uid,
            textId: params.textId.slice(0, 120),
            textTitle: params.textTitle.slice(0, 200),
            ...optionalFields,
            actionType,
            visitedAt: serverTimestamp(),
            updatedAt: serverTimestamp(),
          });
        }
      } catch (error) {
        handleFirestoreError(error, OperationType.WRITE, docPath);
      }
    },
    [user, profileReadyUid, ensureUserProfile]
  );

  const submitProofread = useCallback(
    async (params: {
      textId: string;
      textTitle: string;
      chapterId?: string;
      chapterTitle?: string;
      verseId: string;
      verseNumber: string;
      field: ProofreadField;
      originalText: string;
      proposedText: string;
      reason: string;
    }): Promise<string> => {
      if (!user || !user.emailVerified || !user.email) {
        throw new Error("Please sign in with a verified Google account first.");
      }

      if (profileReadyUid !== user.uid) {
        await ensureUserProfile(user);
      }

      const submissionId = sanitizeFirestoreId(
        `sub_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`
      );
      const subPath = `proofreadSubmissions/${submissionId}`;

      try {
        await setDoc(doc(db, "proofreadSubmissions", submissionId), {
          id: submissionId,
          submitterUid: user.uid,
          submitterName: (
            user.displayName ||
            user.email.split("@")[0] ||
            "Reader"
          ).slice(0, 120),
          submitterEmail: user.email.slice(0, 200),
          textId: params.textId.slice(0, 120),
          textTitle: params.textTitle.slice(0, 200),
          ...(params.chapterId
            ? { chapterId: params.chapterId.slice(0, 120) }
            : {}),
          ...(params.chapterTitle
            ? { chapterTitle: params.chapterTitle.slice(0, 240) }
            : {}),
          verseId: params.verseId.slice(0, 120),
          verseNumber: params.verseNumber.slice(0, 60),
          field: params.field,
          originalText: params.originalText.slice(0, 12000),
          proposedText: params.proposedText.trim().slice(0, 12000),
          reason: params.reason.trim().slice(0, 2000),
          status: "pending",
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });

        // Reliable mirror to Common Core /corrections collection with exponential backoff + localStorage retry queue
        const mirrorPayload: QueuedCorrectionMirror = {
          id: submissionId,
          textId: params.textId.slice(0, 120),
          verseId: params.verseId.slice(0, 120),
          layer: params.field,
          language: defaultLanguageForField(params.field),
          oldValue: params.originalText.slice(0, 24000),
          newValue: params.proposedText.trim().slice(0, 24000),
          userId: user.uid,
          textTitle: params.textTitle.slice(0, 200),
          ...(params.chapterId ? { chapterId: params.chapterId.slice(0, 120) } : {}),
          verseNumber: params.verseNumber.slice(0, 60),
          reason: params.reason.trim().slice(0, 2000),
        };

        let mirrored = false;
        let lastMirrorErr: any = null;
        for (let attempt = 0; attempt < 3; attempt++) {
          try {
            await setDoc(doc(db, "corrections", submissionId), {
              ...mirrorPayload,
              status: "pending",
              createdAt: serverTimestamp(),
              reviewedBy: null,
              reviewedAt: null,
              updatedAt: serverTimestamp(),
            });
            mirrored = true;
            break;
          } catch (err) {
            lastMirrorErr = err;
            await sleepMs(250 * Math.pow(3, attempt));
          }
        }
        if (!mirrored) {
          enqueueQueuedCorrection(mirrorPayload);
          console.warn(
            `Queued /corrections mirror for ${submissionId} after retry backoff:`,
            lastMirrorErr
          );
        }

        await recordReadingVisit({
          textId: params.textId,
          textTitle: params.textTitle,
          chapterId: params.chapterId,
          chapterTitle: params.chapterTitle,
          verseId: params.verseId,
          verseNumber: params.verseNumber,
          actionType: "proofread_submitted",
        });

        return submissionId;
      } catch (error) {
        handleFirestoreError(error, OperationType.CREATE, subPath);
      }
    },
    [user, profileReadyUid, ensureUserProfile, recordReadingVisit]
  );

  const submitLayerReview = useCallback(
    async (params: {
      textId: string;
      textTitle?: string;
      chapterId?: string;
      verseId: string;
      verseNumber?: string;
      layer: CommonCoreLayer;
      language: string;
      scriptVariant?: string;
      oldValue: string;
      newValue: string;
      reason?: string;
      approveImmediately?: boolean;
    }): Promise<{ correctionId: string; status: "pending" | "approved" }> => {
      if (!user || !user.emailVerified || !user.email) {
        throw new Error("Please sign in with a verified Google account first.");
      }
      const trimmedNew = params.newValue.trim().slice(0, 24000);
      if (!trimmedNew) {
        throw new Error("Review text cannot be empty.");
      }

      if (profileReadyUid !== user.uid) {
        await ensureUserProfile(user);
      }

      const canApproveNow = Boolean(isAdmin && params.approveImmediately);
      const correctionId = sanitizeFirestoreId(
        `corr_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`
      );
      const reviewId = makeReviewId(
        params.textId,
        params.verseId,
        params.layer,
        params.language,
        params.scriptVariant
      );
      const batch = writeBatch(db);
      const corrRef = doc(db, "corrections", correctionId);

      batch.set(corrRef, {
        id: correctionId,
        textId: params.textId.slice(0, 120),
        verseId: params.verseId.slice(0, 120),
        layer: params.layer,
        language: params.language.slice(0, 24),
        oldValue: (params.oldValue || "").slice(0, 24000),
        newValue: trimmedNew,
        userId: user.uid,
        status: canApproveNow ? "approved" : "pending",
        createdAt: serverTimestamp(),
        reviewedBy: canApproveNow ? user.uid : null,
        reviewedAt: canApproveNow ? serverTimestamp() : null,
        ...(params.textTitle
          ? { textTitle: params.textTitle.slice(0, 200) }
          : {}),
        ...(params.chapterId
          ? { chapterId: params.chapterId.slice(0, 120) }
          : {}),
        ...(params.verseNumber
          ? { verseNumber: params.verseNumber.slice(0, 60) }
          : {}),
        ...(params.scriptVariant
          ? { scriptVariant: params.scriptVariant.slice(0, 32) }
          : {}),
        ...(params.reason?.trim()
          ? { reason: params.reason.trim().slice(0, 2000) }
          : {}),
        ...(canApproveNow ? { reviewId } : {}),
        updatedAt: serverTimestamp(),
      });

      if (canApproveNow) {
        const revRef = doc(db, "reviews", reviewId);
        const existingRev = approvedReviewMap.get(reviewId);
        if (existingRev) {
          batch.update(revRef, {
            text: trimmedNew,
            reviewerId: user.uid,
            approvedBy: user.uid,
            approvedAt: serverTimestamp(),
            ...(params.scriptVariant
              ? { scriptVariant: params.scriptVariant.slice(0, 32) }
              : {}),
            correctionId,
            updatedAt: serverTimestamp(),
          });
        } else {
          batch.set(revRef, {
            id: reviewId,
            textId: params.textId.slice(0, 120),
            verseId: params.verseId.slice(0, 120),
            layer: params.layer,
            language: params.language.slice(0, 24),
            text: trimmedNew,
            reviewerId: user.uid,
            approvedBy: user.uid,
            approvedAt: serverTimestamp(),
            ...(params.scriptVariant
              ? { scriptVariant: params.scriptVariant.slice(0, 32) }
              : {}),
            correctionId,
            updatedAt: serverTimestamp(),
          });
        }
      }

      try {
        await batch.commit();
        return { correctionId, status: canApproveNow ? "approved" : "pending" };
      } catch (error) {
        handleFirestoreError(error, OperationType.WRITE, `corrections/${correctionId}`);
      }
    },
    [user, isAdmin, profileReadyUid, ensureUserProfile, approvedReviewMap]
  );

  const moderateCorrection = useCallback(
    async (params: {
      correction: CorrectionRecord;
      decision: "approved" | "rejected";
      finalText?: string;
      reviewerNote?: string;
    }) => {
      if (!user || !isAdmin) {
        throw new Error("Curator/admin authorization is required.");
      }

      const { correction, decision, finalText, reviewerNote } = params;
      const effectiveText = (
        finalText !== undefined ? finalText : correction.newValue
      )
        .trim()
        .slice(0, 24000);
      const safeNote = reviewerNote?.trim()
        ? reviewerNote.trim().slice(0, 2000)
        : undefined;

      const batch = writeBatch(db);
      const corrRef = doc(db, "corrections", correction.id);

      if (decision === "approved") {
        const reviewId = makeReviewId(
          correction.textId,
          correction.verseId,
          correction.layer,
          correction.language,
          correction.scriptVariant
        );
        const revRef = doc(db, "reviews", reviewId);
        const existingRev = approvedReviewMap.get(reviewId);

        if (existingRev) {
          batch.update(revRef, {
            text: effectiveText,
            reviewerId: correction.userId,
            approvedBy: user.uid,
            approvedAt: serverTimestamp(),
            ...(correction.scriptVariant
              ? { scriptVariant: correction.scriptVariant.slice(0, 32) }
              : {}),
            correctionId: correction.id,
            updatedAt: serverTimestamp(),
          });
        } else {
          batch.set(revRef, {
            id: reviewId,
            textId: correction.textId.slice(0, 120),
            verseId: correction.verseId.slice(0, 120),
            layer: correction.layer,
            language: correction.language.slice(0, 24),
            text: effectiveText,
            reviewerId: correction.userId,
            approvedBy: user.uid,
            approvedAt: serverTimestamp(),
            ...(correction.scriptVariant
              ? { scriptVariant: correction.scriptVariant.slice(0, 32) }
              : {}),
            correctionId: correction.id,
            updatedAt: serverTimestamp(),
          });
        }

        batch.update(corrRef, {
          newValue: effectiveText,
          status: "approved",
          reviewedBy: user.uid,
          reviewedAt: serverTimestamp(),
          ...(safeNote ? { reviewerNote: safeNote } : {}),
          reviewId,
          updatedAt: serverTimestamp(),
        });
      } else {
        batch.update(corrRef, {
          status: "rejected",
          reviewedBy: user.uid,
          reviewedAt: serverTimestamp(),
          ...(safeNote ? { reviewerNote: safeNote } : {}),
          updatedAt: serverTimestamp(),
        });
      }

      try {
        await batch.commit();
      } catch (error) {
        handleFirestoreError(error, OperationType.UPDATE, `corrections/${correction.id}`);
      }
    },
    [user, isAdmin, approvedReviewMap]
  );

  const reviewProofread = useCallback(
    async (params: {
      submission: ProofreadSubmissionRecord;
      decision: "approved" | "rejected";
      finalText?: string;
      reviewerNote?: string;
    }) => {
      if (!user || !isAdmin) {
        throw new Error("Curator/admin authorization is required.");
      }

      const { submission, decision, finalText, reviewerNote } = params;
      const effectiveProposed = (
        finalText !== undefined ? finalText : submission.proposedText
      )
        .trim()
        .slice(0, 12000);

      const batch = writeBatch(db);
      const subRef = doc(db, "proofreadSubmissions", submission.id);
      const safeNote = reviewerNote?.trim()
        ? reviewerNote.trim().slice(0, 2000)
        : undefined;

      if (decision === "approved") {
        const correctionId = makeCorrectionId(
          submission.textId,
          submission.verseId,
          submission.field
        );
        const correctionRef = doc(db, "approvedCorrections", correctionId);
        const existingCorrection = approvedMap.get(correctionId);

        if (existingCorrection) {
          batch.update(correctionRef, {
            originalText: submission.originalText.slice(0, 12000),
            correctedText: effectiveProposed,
            submissionId: submission.id,
            approvedByUid: user.uid,
            updatedAt: serverTimestamp(),
          });
        } else {
          batch.set(correctionRef, {
            id: correctionId,
            textId: submission.textId.slice(0, 120),
            ...(submission.chapterId
              ? { chapterId: submission.chapterId.slice(0, 120) }
              : {}),
            verseId: submission.verseId.slice(0, 120),
            field: submission.field,
            originalText: submission.originalText.slice(0, 12000),
            correctedText: effectiveProposed,
            submissionId: submission.id,
            approvedByUid: user.uid,
            createdAt: serverTimestamp(),
            updatedAt: serverTimestamp(),
          });
        }

        batch.update(subRef, {
          proposedText: effectiveProposed,
          status: "approved",
          reviewerUid: user.uid,
          ...(safeNote ? { reviewerNote: safeNote } : {}),
          approvedCorrectionId: correctionId,
          updatedAt: serverTimestamp(),
        });

        // Also sync Common Core /corrections and /reviews alongside /approvedCorrections
        const lang = defaultLanguageForField(submission.field);
        const reviewId = makeReviewId(submission.textId, submission.verseId, submission.field, lang);
        const revRef = doc(db, "reviews", reviewId);
        const existingRev = approvedReviewMap.get(reviewId);
        if (existingRev) {
          batch.update(revRef, {
            text: effectiveProposed,
            reviewerId: submission.submitterUid,
            approvedBy: user.uid,
            approvedAt: serverTimestamp(),
            correctionId: submission.id,
            updatedAt: serverTimestamp(),
          });
        } else {
          batch.set(revRef, {
            id: reviewId,
            textId: submission.textId.slice(0, 120),
            verseId: submission.verseId.slice(0, 120),
            layer: submission.field,
            language: lang,
            text: effectiveProposed,
            reviewerId: submission.submitterUid,
            approvedBy: user.uid,
            approvedAt: serverTimestamp(),
            correctionId: submission.id,
            updatedAt: serverTimestamp(),
          });
        }

        const commonCorrRef = doc(db, "corrections", submission.id);
        const existingCommonCorr = allCorrections.some((c) => c.id === submission.id);
        if (existingCommonCorr) {
          batch.update(commonCorrRef, {
            newValue: effectiveProposed,
            status: "approved",
            reviewedBy: user.uid,
            reviewedAt: serverTimestamp(),
            ...(safeNote ? { reviewerNote: safeNote } : {}),
            reviewId,
            updatedAt: serverTimestamp(),
          });
        } else {
          batch.set(commonCorrRef, {
            id: submission.id,
            textId: submission.textId.slice(0, 120),
            verseId: submission.verseId.slice(0, 120),
            layer: submission.field,
            language: lang,
            oldValue: submission.originalText.slice(0, 24000),
            newValue: effectiveProposed,
            userId: submission.submitterUid,
            status: "approved",
            createdAt: submission.createdAt || serverTimestamp(),
            reviewedBy: user.uid,
            reviewedAt: serverTimestamp(),
            textTitle: submission.textTitle.slice(0, 200),
            ...(submission.chapterId ? { chapterId: submission.chapterId.slice(0, 120) } : {}),
            verseNumber: submission.verseNumber.slice(0, 60),
            reason: submission.reason.trim().slice(0, 2000),
            ...(safeNote ? { reviewerNote: safeNote } : {}),
            reviewId,
            updatedAt: serverTimestamp(),
          });
        }
      } else {
        batch.update(subRef, {
          status: "rejected",
          reviewerUid: user.uid,
          ...(safeNote ? { reviewerNote: safeNote } : {}),
          updatedAt: serverTimestamp(),
        });

        const lang = defaultLanguageForField(submission.field);
        const commonCorrRef = doc(db, "corrections", submission.id);
        const existingCommonCorr = allCorrections.some((c) => c.id === submission.id);
        if (existingCommonCorr) {
          batch.update(commonCorrRef, {
            status: "rejected",
            reviewedBy: user.uid,
            reviewedAt: serverTimestamp(),
            ...(safeNote ? { reviewerNote: safeNote } : {}),
            updatedAt: serverTimestamp(),
          });
        } else {
          batch.set(commonCorrRef, {
            id: submission.id,
            textId: submission.textId.slice(0, 120),
            verseId: submission.verseId.slice(0, 120),
            layer: submission.field,
            language: lang,
            oldValue: submission.originalText.slice(0, 24000),
            newValue: effectiveProposed,
            userId: submission.submitterUid,
            status: "rejected",
            createdAt: submission.createdAt || serverTimestamp(),
            reviewedBy: user.uid,
            reviewedAt: serverTimestamp(),
            textTitle: submission.textTitle.slice(0, 200),
            ...(submission.chapterId ? { chapterId: submission.chapterId.slice(0, 120) } : {}),
            verseNumber: submission.verseNumber.slice(0, 60),
            reason: submission.reason.trim().slice(0, 2000),
            ...(safeNote ? { reviewerNote: safeNote } : {}),
            updatedAt: serverTimestamp(),
          });
        }
      }

      try {
        await batch.commit();
      } catch (error) {
        handleFirestoreError(
          error,
          OperationType.WRITE,
          `proofreadSubmissions/${submission.id}`
        );
      }
    },
    [user, isAdmin, approvedMap, approvedReviewMap, allCorrections]
  );

  const missingCorrectionsSubmissions = useMemo(() => {
    if (!isAdmin) return [];
    const corrIds = new Set(allCorrections.map((c) => c.id));
    return allSubmissions.filter((s) => !corrIds.has(s.id));
  }, [isAdmin, allSubmissions, allCorrections]);

  const syncSubmissionToCorrections = useCallback(
    async (submission: ProofreadSubmissionRecord) => {
      if (!user || !isAdmin) {
        throw new Error("Curator/admin authorization is required.");
      }
      const lang = defaultLanguageForField(submission.field);
      const isReviewed = submission.status === "approved" || submission.status === "rejected";
      const reviewId =
        submission.status === "approved"
          ? makeReviewId(submission.textId, submission.verseId, submission.field, lang)
          : undefined;

      const batch = writeBatch(db);
      const corrRef = doc(db, "corrections", submission.id);
      batch.set(corrRef, {
        id: submission.id,
        textId: submission.textId.slice(0, 120),
        verseId: submission.verseId.slice(0, 120),
        layer: submission.field,
        language: lang,
        oldValue: submission.originalText.slice(0, 24000),
        newValue: submission.proposedText.trim().slice(0, 24000),
        userId: submission.submitterUid,
        status: submission.status,
        createdAt: submission.createdAt || serverTimestamp(),
        reviewedBy: isReviewed ? user.uid : null,
        reviewedAt: isReviewed ? serverTimestamp() : null,
        textTitle: submission.textTitle.slice(0, 200),
        ...(submission.chapterId ? { chapterId: submission.chapterId.slice(0, 120) } : {}),
        verseNumber: submission.verseNumber.slice(0, 60),
        reason: submission.reason.trim().slice(0, 2000),
        ...(submission.reviewerNote ? { reviewerNote: submission.reviewerNote.slice(0, 2000) } : {}),
        ...(reviewId ? { reviewId } : {}),
        updatedAt: serverTimestamp(),
      });

      if (reviewId && !approvedReviewMap.has(reviewId)) {
        const revRef = doc(db, "reviews", reviewId);
        batch.set(revRef, {
          id: reviewId,
          textId: submission.textId.slice(0, 120),
          verseId: submission.verseId.slice(0, 120),
          layer: submission.field,
          language: lang,
          text: submission.proposedText.trim().slice(0, 24000),
          reviewerId: submission.submitterUid,
          approvedBy: user.uid,
          approvedAt: serverTimestamp(),
          correctionId: submission.id,
          updatedAt: serverTimestamp(),
        });
      }

      try {
        await batch.commit();
      } catch (error) {
        handleFirestoreError(error, OperationType.WRITE, `corrections/${submission.id}`);
      }
    },
    [user, isAdmin, approvedReviewMap]
  );

  const syncAllMissingToCorrections = useCallback(async (): Promise<number> => {
    if (!user || !isAdmin) {
      throw new Error("Curator/admin authorization is required.");
    }
    let count = 0;
    for (const sub of missingCorrectionsSubmissions) {
      await syncSubmissionToCorrections(sub);
      count++;
    }
    return count;
  }, [user, isAdmin, missingCorrectionsSubmissions, syncSubmissionToCorrections]);

  const syncSubmissionsToDrive = useCallback(
    async (options?: { overwriteExisting?: boolean }): Promise<DriveSyncResult> => {
      if (!user || !isAdmin) {
        throw new Error("Only the curator/admin can sync the list to Google Drive.");
      }
      const token = getAccessToken();
      if (!token) {
        setHasDriveToken(false);
        throw new Error("DRIVE_AUTH_REQUIRED");
      }

      const existingFileId =
        options?.overwriteExisting && driveSyncState?.spreadsheetFileId
          ? driveSyncState.spreadsheetFileId
          : undefined;

      let result: DriveSyncResult;
      try {
        result = await syncProofreadSheetToDrive({
          accessToken: token,
          submissions: allSubmissions,
          existingFileId,
        });
      } catch (err: any) {
        if (
          err?.message === "DRIVE_AUTH_REQUIRED" ||
          err?.message === "DRIVE_AUTH_EXPIRED"
        ) {
          clearAccessToken();
          setHasDriveToken(false);
        }
        throw err;
      }

      const syncPath = "appSettings/driveSync";
      const syncRef = doc(db, "appSettings", "driveSync");
      try {
        if (driveSyncState) {
          await updateDoc(syncRef, {
            spreadsheetFileId: result.spreadsheetFileId.slice(0, 200),
            spreadsheetUrl: result.spreadsheetUrl.slice(0, 500),
            fileName: result.fileName.slice(0, 200),
            syncedCount: result.syncedCount,
            lastSyncedByUid: user.uid,
            updatedAt: serverTimestamp(),
          });
        } else {
          await setDoc(syncRef, {
            id: "driveSync",
            spreadsheetFileId: result.spreadsheetFileId.slice(0, 200),
            spreadsheetUrl: result.spreadsheetUrl.slice(0, 500),
            fileName: result.fileName.slice(0, 200),
            syncedCount: result.syncedCount,
            lastSyncedByUid: user.uid,
            updatedAt: serverTimestamp(),
          });
        }
      } catch (error) {
        handleFirestoreError(error, OperationType.WRITE, syncPath);
      }

      return result;
    },
    [user, isAdmin, allSubmissions, driveSyncState]
  );

  const catalogInventory = useMemo(
    () => computeCatalogInventory(PRESEEDED_GRANTHAS, approvedCorrections),
    [approvedCorrections]
  );

  const catalogNeedsDriveSync = useMemo(() => {
    if (!catalogDriveSyncState) return true;
    return catalogDriveSyncState.catalogSignature !== catalogInventory.signature;
  }, [catalogDriveSyncState, catalogInventory.signature]);

  const syncCatalogToDrive = useCallback(
    async (options?: { overwriteExisting?: boolean }): Promise<DriveSyncResult> => {
      if (!user || !isAdmin) {
        throw new Error(
          "Only the curator/admin can sync the text catalog to Google Drive."
        );
      }
      const token = getAccessToken();
      if (!token) {
        setHasDriveToken(false);
        throw new Error("DRIVE_AUTH_REQUIRED");
      }

      const existingFileId =
        options?.overwriteExisting && catalogDriveSyncState?.spreadsheetFileId
          ? catalogDriveSyncState.spreadsheetFileId
          : undefined;

      const csvContent = buildCatalogInventoryCsv(catalogInventory.rows);

      let result: DriveSyncResult;
      try {
        result = await syncCatalogSheetToDrive({
          accessToken: token,
          csvContent,
          rowCount: catalogInventory.rows.length,
          existingFileId,
        });
      } catch (err: any) {
        if (
          err?.message === "DRIVE_AUTH_REQUIRED" ||
          err?.message === "DRIVE_AUTH_EXPIRED"
        ) {
          clearAccessToken();
          setHasDriveToken(false);
        }
        throw err;
      }

      const syncPath = "appSettings/catalogDriveSync";
      const syncRef = doc(db, "appSettings", "catalogDriveSync");
      const sig = catalogInventory.signature.slice(0, 200);
      try {
        if (catalogDriveSyncState) {
          await updateDoc(syncRef, {
            spreadsheetFileId: result.spreadsheetFileId.slice(0, 200),
            spreadsheetUrl: result.spreadsheetUrl.slice(0, 500),
            fileName: result.fileName.slice(0, 200),
            syncedCount: result.syncedCount,
            lastSyncedByUid: user.uid,
            catalogSignature: sig,
            updatedAt: serverTimestamp(),
          });
        } else {
          await setDoc(syncRef, {
            id: "catalogDriveSync",
            spreadsheetFileId: result.spreadsheetFileId.slice(0, 200),
            spreadsheetUrl: result.spreadsheetUrl.slice(0, 500),
            fileName: result.fileName.slice(0, 200),
            syncedCount: result.syncedCount,
            lastSyncedByUid: user.uid,
            catalogSignature: sig,
            updatedAt: serverTimestamp(),
          });
        }
      } catch (error) {
        handleFirestoreError(error, OperationType.WRITE, syncPath);
      }

      return result;
    },
    [user, isAdmin, catalogInventory, catalogDriveSyncState]
  );

  const exportCatalogXlsx = useCallback(async () => {
    if (!user || !isAdmin) {
      throw new Error("Only the curator/admin can export from Google Drive.");
    }
    if (!catalogDriveSyncState?.spreadsheetFileId) {
      throw new Error("Create or link the Catalog Sheet in Google Drive first.");
    }
    const token = getAccessToken();
    if (!token) {
      setHasDriveToken(false);
      throw new Error("DRIVE_AUTH_REQUIRED");
    }
    try {
      await downloadGoogleSheetAsXlsx({
        accessToken: token,
        fileId: catalogDriveSyncState.spreadsheetFileId,
        fileName: `${catalogDriveSyncState.fileName || "VedantaTattvam_Text_Catalog"}.xlsx`,
      });
    } catch (err: any) {
      if (
        err?.message === "DRIVE_AUTH_REQUIRED" ||
        err?.message === "DRIVE_AUTH_EXPIRED"
      ) {
        clearAccessToken();
        setHasDriveToken(false);
      }
      throw err;
    }
  }, [user, isAdmin, catalogDriveSyncState]);

  const pendingCount = useMemo(() => {
    const subs = isAdmin ? allSubmissions : mySubmissions;
    const subIds = new Set(subs.map((s) => s.id));
    const corrs = (isAdmin ? allCorrections : myCorrections).filter(
      (c) => !subIds.has(c.id)
    );
    return (
      subs.filter((s) => s.status === "pending").length +
      corrs.filter((c) => c.status === "pending").length
    );
  }, [isAdmin, allSubmissions, mySubmissions, allCorrections, myCorrections]);

  const value: AuthProofreadContextValue = {
    user,
    authReady,
    userProfile,
    profileLoaded,
    isAdmin,
    hasDriveToken,
    isSigningIn,
    signInWithGoogle,
    signOutUser,
    saveUserRegistration,
    isRegistrationModalOpen,
    openRegistrationModal: () => setIsRegistrationModalOpen(true),
    closeRegistrationModal: () => {
      setDismissedRegistrationPrompt(true);
      setIsRegistrationModalOpen(false);
    },
    allUsers,
    approvedCorrections,
    approvedReviews,
    myCorrections,
    allCorrections,
    mySubmissions,
    allSubmissions,
    missingCorrectionsSubmissions,
    readingHistory,
    driveSyncState,
    catalogDriveSyncState,
    catalogInventory,
    catalogNeedsDriveSync,
    pendingCount,
    getApprovedCorrection,
    getApprovedReview,
    getVerseApprovedCorrections,
    resolveVerseField,
    recordReadingVisit,
    submitProofread,
    reviewProofread,
    submitLayerReview,
    moderateCorrection,
    syncSubmissionToCorrections,
    syncAllMissingToCorrections,
    syncSubmissionsToDrive,
    syncCatalogToDrive,
    exportCatalogXlsx,
    proofreadModalTarget,
    openProofreadModal: (target) => setProofreadModalTarget(target),
    closeProofreadModal: () => setProofreadModalTarget(null),
    asyncError,
    clearAsyncError: () => setAsyncError(null),
  };

  return (
    <AuthProofreadContext.Provider value={value}>
      {children}
    </AuthProofreadContext.Provider>
  );
}

export function useAuthProofread() {
  const ctx = useContext(AuthProofreadContext);
  if (!ctx) {
    throw new Error(
      "useAuthProofread must be used inside an AuthProofreadProvider"
    );
  }
  return ctx;
}
