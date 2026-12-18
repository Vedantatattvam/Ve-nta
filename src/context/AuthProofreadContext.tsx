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
  getDocs,
  setDoc,
  updateDoc,
  deleteDoc,
  onSnapshot,
  query,
  where,
  orderBy,
  limit,
  serverTimestamp,
  writeBatch,
  increment,
  Unsubscribe,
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
import {
  StoredAnalysisRecord,
  getAllCachedRecords,
  markCachedRecordReviewed,
} from "../services/multilingualLibraryService";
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

export type StaffRoleType = "owner" | "admin" | "reviewer";
export type EffectiveRoleType = StaffRoleType | "reader";

export interface RoleAssignmentRecord {
  email: string;
  displayName?: string;
  role: StaffRoleType;
  languages: string[];
  texts: string[];
  active: boolean;
  addedBy: string;
  addedAt?: any;
  updatedAt?: any;
  note?: string;
  showInPublicCredits?: boolean;
}

export interface PublicReviewerCreditRecord {
  id: string;
  displayName: string;
  role: StaffRoleType;
  languages: string[];
  texts: string[];
  active: boolean;
  approvedCount?: number;
  editedCount?: number;
  rejectedCount?: number;
  lastActiveAt?: any;
  updatedAt?: any;
}

export type AuditActionType =
  | "approve"
  | "first_approve"
  | "edit_and_approve"
  | "reject"
  | "role_add"
  | "role_update"
  | "role_pause"
  | "role_resume"
  | "role_remove"
  | "two_person_toggle";

export interface AuditLogEntryRecord {
  id: string;
  action: AuditActionType;
  itemId: string;
  by: string;
  byUid: string;
  byRole: StaffRoleType;
  at?: any;
  before: string;
  after: string;
  textId?: string;
  language?: string;
  layer?: string;
  note?: string;
}

export type ModerationOutcome = "approved" | "first_approval" | "rejected";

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
  sourceType?: "reader_suggestion" | "ai_generated" | "legacy_proofread";
  submitterName?: string;
  approvals?: string[];
  editedByReviewer?: boolean;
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
  reviewerName?: string;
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
  effectiveRole: EffectiveRoleType;
  isOwner: boolean;
  isAdmin: boolean;
  isReviewer: boolean;
  isStaff: boolean;
  myRoleDoc: RoleAssignmentRecord | null;
  allRoles: RoleAssignmentRecord[];
  publicReviewers: PublicReviewerCreditRecord[];
  auditLog: AuditLogEntryRecord[];
  twoPersonCheck: boolean;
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
  localAiRecords: StoredAnalysisRecord[];
  missingCorrectionsSubmissions: ProofreadSubmissionRecord[];
  readingHistory: ReadingHistoryItem[];
  driveSyncState: DriveSyncStateRecord | null;
  catalogDriveSyncState: DriveSyncStateRecord | null;
  catalogInventory: CatalogInventoryResult;
  catalogNeedsDriveSync: boolean;
  pendingCount: number;
  waitingQueueCount: number;
  isItemInScope: (textId: string, language: string) => boolean;
  canModerateItem: (textId: string, language: string) => boolean;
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
  }) => Promise<ModerationOutcome>;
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
  enqueueAiGeneratedForReview: (params: {
    textId: string;
    textTitle?: string;
    verseId: string;
    verseNumber?: string;
    layer: CommonCoreLayer;
    language: string;
    scriptVariant?: string;
    oldValue: string;
    newValue: string;
  }) => Promise<void>;
  moderateCorrection: (params: {
    correction: CorrectionRecord;
    decision: "approved" | "rejected";
    finalText?: string;
    reviewerNote?: string;
  }) => Promise<ModerationOutcome>;
  approveLocalAiRecord: (params: {
    record: StoredAnalysisRecord;
    decision: "approved" | "rejected";
    finalText?: string;
    reviewerNote?: string;
    oldValue?: string;
    textTitle?: string;
    verseNumber?: string;
  }) => Promise<ModerationOutcome>;
  setTwoPersonCheck: (enabled: boolean) => Promise<void>;
  upsertRoleAssignment: (params: {
    email: string;
    displayName?: string;
    role: StaffRoleType;
    languages: string[];
    texts: string[];
    active: boolean;
    note?: string;
    showInPublicCredits?: boolean;
  }) => Promise<void>;
  toggleRoleActive: (email: string, active: boolean) => Promise<void>;
  removeRoleAssignment: (email: string) => Promise<void>;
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

export function sanitizeFirestoreId(raw: string): string {
  const cleaned = raw.replace(/[^a-zA-Z0-9_-]/g, "_").replace(/_+/g, "_");
  if (!cleaned) return "item";
  if (cleaned.length <= 120) return cleaned;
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

export function makeAiCorrectionId(
  textId: string,
  verseId: string,
  layer: CommonCoreLayer,
  language: string,
  scriptVariant?: string
): string {
  const sv = scriptVariant ? `__${scriptVariant}` : "";
  return sanitizeFirestoreId(`ai__${textId}__${verseId}__${layer}__${language}${sv}`);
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

function makePublicReviewerPlaceholderId(email: string): string {
  return sanitizeFirestoreId(`role_${email.toLowerCase()}`);
}

function safePublicDisplayName(rawName: string | undefined, fallbackEmail?: string): string {
  const base = (rawName || "").trim();
  const withoutAt = base.includes("@") ? base.split("@")[0] : base;
  const candidate = withoutAt.trim() || (fallbackEmail ? fallbackEmail.split("@")[0] : "Volunteer Scholar");
  return candidate.replace(/@/g, "").slice(0, 120) || "Volunteer Scholar";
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

function chunkArray<T>(arr: T[], size: number): T[][] {
  const out: T[][] = [];
  for (let i = 0; i < arr.length; i += size) {
    out.push(arr.slice(i, i + size));
  }
  return out;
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

  const [userProfile, setUserProfile] = useState<UserProfileRecord | null>(null);
  const [profileLoaded, setProfileLoaded] = useState(false);
  const [isRegistrationModalOpen, setIsRegistrationModalOpen] = useState(false);
  const [dismissedRegistrationPrompt, setDismissedRegistrationPrompt] = useState(false);
  const [allUsers, setAllUsers] = useState<UserProfileRecord[]>([]);

  const [myRoleDoc, setMyRoleDoc] = useState<RoleAssignmentRecord | null>(null);
  const [allRoles, setAllRoles] = useState<RoleAssignmentRecord[]>([]);
  const [publicReviewers, setPublicReviewers] = useState<PublicReviewerCreditRecord[]>([]);
  const [auditLog, setAuditLog] = useState<AuditLogEntryRecord[]>([]);
  const [twoPersonCheck, setTwoPersonCheckState] = useState<boolean>(false);
  const [localCacheTick, setLocalCacheTick] = useState<number>(0);

  const [approvedCorrections, setApprovedCorrections] = useState<ApprovedCorrectionRecord[]>([]);
  const [approvedReviews, setApprovedReviews] = useState<ReviewRecord[]>([]);
  const [myCorrections, setMyCorrections] = useState<CorrectionRecord[]>([]);
  const [allCorrections, setAllCorrections] = useState<CorrectionRecord[]>([]);
  const [mySubmissions, setMySubmissions] = useState<ProofreadSubmissionRecord[]>([]);
  const [allSubmissions, setAllSubmissions] = useState<ProofreadSubmissionRecord[]>([]);
  const [readingHistory, setReadingHistory] = useState<ReadingHistoryItem[]>([]);
  const [driveSyncState, setDriveSyncState] = useState<DriveSyncStateRecord | null>(null);
  const [catalogDriveSyncState, setCatalogDriveSyncState] = useState<DriveSyncStateRecord | null>(null);

  const [proofreadModalTarget, setProofreadModalTarget] = useState<ProofreadDraftTarget | null>(null);
  const [asyncError, setAsyncError] = useState<string | null>(null);

  const recentVisitTimestampsRef = useRef<Map<string, number>>(new Map());
  const profilePromiseRef = useRef<Promise<void> | null>(null);
  const enqueuedAiIdsRef = useRef<Set<string>>(new Set());

  const callerLowerEmail = useMemo(
    () => (user?.emailVerified && user.email ? user.email.toLowerCase() : ""),
    [user]
  );

  const isBootstrappedOwner = Boolean(
    callerLowerEmail && callerLowerEmail === ADMIN_EMAIL.toLowerCase()
  );

  const effectiveRole: EffectiveRoleType = useMemo(() => {
    if (!user?.emailVerified) return "reader";
    if (isBootstrappedOwner) return "owner";
    if (myRoleDoc && myRoleDoc.active) {
      if (myRoleDoc.role === "owner") return "owner";
      if (myRoleDoc.role === "admin") return "admin";
      if (myRoleDoc.role === "reviewer") return "reviewer";
    }
    if (isAdminFromDoc) return "admin";
    return "reader";
  }, [user?.emailVerified, isBootstrappedOwner, myRoleDoc, isAdminFromDoc]);

  const isOwner = effectiveRole === "owner";
  const isAdmin = effectiveRole === "owner" || effectiveRole === "admin";
  const isReviewer = effectiveRole === "reviewer";
  const isStaff = isAdmin || isReviewer;

  const isItemInScope = useCallback(
    (textId: string, language: string): boolean => {
      if (isAdmin) return true;
      if (!isReviewer || !myRoleDoc || !myRoleDoc.active) return false;
      const langMatch =
        myRoleDoc.languages.includes("all") || myRoleDoc.languages.includes(language);
      const textMatch =
        myRoleDoc.texts.includes("all") || myRoleDoc.texts.includes(textId);
      return langMatch && textMatch;
    },
    [isAdmin, isReviewer, myRoleDoc]
  );

  const canModerateItem = useCallback(
    (textId: string, language: string): boolean => {
      if (!user || !user.emailVerified) return false;
      return isItemInScope(textId, language);
    },
    [user, isItemInScope]
  );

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
      if ((error as { code?: string })?.code === "unavailable") return;
      handleFirestoreError(error, OperationType.WRITE, userPath);
    }
  }, []);

  // 1. Auth State Listener + Profile Sync + Legacy /admins Lookup
  useEffect(() => {
    const unsubscribe = initAuthListener((nextUser, tokenAvailable) => {
      setUser(nextUser);
      setHasDriveToken(tokenAvailable);
      setAuthReady(true);

      if (!nextUser) {
        setIsAdminFromDoc(false);
        setMyRoleDoc(null);
        setAllRoles([]);
        setAuditLog([]);
        setTwoPersonCheckState(false);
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

  // 1b. Live subscription to caller's own /roles/{lowerEmail}
  useEffect(() => {
    if (!authReady || !user || !callerLowerEmail) {
      setMyRoleDoc(null);
      return;
    }

    const roleRef = doc(db, "roles", callerLowerEmail);
    const unsubRole = onSnapshot(
      roleRef,
      (snap) => {
        if (snap.exists()) {
          setMyRoleDoc({
            ...(snap.data() as RoleAssignmentRecord),
            email: snap.id,
          });
        } else {
          setMyRoleDoc(null);
        }
      },
      (error) => {
        if (error?.code === "permission-denied" || error?.code === "unavailable") {
          setMyRoleDoc(null);
          return;
        }
        handleFirestoreError(error, OperationType.GET, `roles/${callerLowerEmail}`);
      }
    );

    return () => unsubRole();
  }, [authReady, user, callerLowerEmail]);

  // 2. Public data: one-time getDocs for readers (avoids boot WebChannel listen storms/errors),
  //    plus live onSnapshot sync when signed in as staff.
  useEffect(() => {
    const correctionsPath = "approvedCorrections";
    const reviewsPath = "reviews";
    const pubRevPath = "publicReviewers";

    const correctionsQuery = query(collection(db, correctionsPath), limit(500));
    const reviewsQuery = query(collection(db, reviewsPath), limit(1000));
    const pubRevQuery = query(collection(db, pubRevPath), limit(300));

    let cancelled = false;

    const loadPublicOnce = async () => {
      try {
        const snap = await getDocs(correctionsQuery);
        if (!cancelled) {
          setApprovedCorrections(
            snap.docs.map((d) => ({
              id: d.id,
              ...(d.data() as Omit<ApprovedCorrectionRecord, "id">),
            }))
          );
        }
      } catch (error: any) {
        if (error?.code !== "unavailable" && error?.code !== "permission-denied") {
          handleFirestoreError(error, OperationType.LIST, correctionsPath);
        }
      }

      try {
        const snap = await getDocs(reviewsQuery);
        if (!cancelled) {
          setApprovedReviews(
            snap.docs.map((d) => ({
              id: d.id,
              ...(d.data() as Omit<ReviewRecord, "id">),
            }))
          );
        }
      } catch (error: any) {
        if (error?.code !== "unavailable" && error?.code !== "permission-denied") {
          handleFirestoreError(error, OperationType.LIST, reviewsPath);
        }
      }

      try {
        const snap = await getDocs(pubRevQuery);
        if (!cancelled) {
          setPublicReviewers(
            snap.docs.map((d) => ({
              ...(d.data() as PublicReviewerCreditRecord),
              id: d.id,
            }))
          );
        }
      } catch (error: any) {
        if (error?.code !== "unavailable" && error?.code !== "permission-denied") {
          handleFirestoreError(error, OperationType.LIST, pubRevPath);
        }
      }
    };

    if (!authReady) {
      return;
    }

    if (!user || !isStaff) {
      void loadPublicOnce();
      const onOnline = () => {
        void loadPublicOnce();
      };
      window.addEventListener("online", onOnline);
      return () => {
        cancelled = true;
        window.removeEventListener("online", onOnline);
      };
    }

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
        if (error?.code === "unavailable") return;
        handleFirestoreError(error, OperationType.LIST, correctionsPath);
      }
    );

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
        if (error?.code === "unavailable" || error?.code === "permission-denied") return;
        handleFirestoreError(error, OperationType.LIST, reviewsPath);
      }
    );

    const unsubPubReviewers = onSnapshot(
      pubRevQuery,
      (snapshot) => {
        const items: PublicReviewerCreditRecord[] = snapshot.docs.map((d) => ({
          ...(d.data() as PublicReviewerCreditRecord),
          id: d.id,
        }));
        setPublicReviewers(items);
      },
      (error) => {
        if (error?.code === "unavailable" || error?.code === "permission-denied") return;
        handleFirestoreError(error, OperationType.LIST, pubRevPath);
      }
    );

    return () => {
      cancelled = true;
      unsub();
      unsubReviews();
      unsubPubReviewers();
    };
  }, [authReady, user, isStaff]);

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
        if (error?.code === "unavailable") return;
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
        if (error?.code === "unavailable") return;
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
        if (error?.code === "unavailable") return;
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
        if (error?.code === "unavailable" || error?.code === "permission-denied") return;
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

  // 4. Staff Shared Listeners: /appSettings/moderation & /auditLog
  useEffect(() => {
    if (!authReady || !user || !isStaff) {
      setAuditLog([]);
      setTwoPersonCheckState(false);
      return;
    }

    const unsubModerationSetting = onSnapshot(
      doc(db, "appSettings", "moderation"),
      (snap) => {
        if (snap.exists()) {
          setTwoPersonCheckState(Boolean(snap.data()?.twoPersonCheck));
        } else {
          setTwoPersonCheckState(false);
        }
      },
      (error) => {
        if (error?.code === "unavailable" || error?.code === "permission-denied") return;
        handleFirestoreError(error, OperationType.GET, "appSettings/moderation");
      }
    );

    const unsubAuditLog = onSnapshot(
      query(collection(db, "auditLog"), orderBy("at", "desc"), limit(400)),
      (snapshot) => {
        const items: AuditLogEntryRecord[] = snapshot.docs.map((d) => ({
          id: d.id,
          ...(d.data() as Omit<AuditLogEntryRecord, "id">),
        }));
        setAuditLog(items);
      },
      (error) => {
        if (error?.code === "unavailable" || error?.code === "permission-denied") return;
        handleFirestoreError(error, OperationType.LIST, "auditLog");
      }
    );

    return () => {
      unsubModerationSetting();
      unsubAuditLog();
    };
  }, [authReady, user, isStaff]);

  // 5. Admin & Owner Listeners: All /roles, /users, /proofreadSubmissions, /corrections, Drive Sync
  useEffect(() => {
    if (!authReady || !user || !isAdmin) {
      if (!isReviewer) {
        setAllCorrections([]);
        setAllSubmissions([]);
      }
      if (!isAdmin) {
        setAllRoles([]);
        setAllUsers([]);
      }
      return;
    }

    const unsubRoles = onSnapshot(
      query(collection(db, "roles"), limit(300)),
      (snapshot) => {
        const items: RoleAssignmentRecord[] = snapshot.docs.map((d) => ({
          ...(d.data() as RoleAssignmentRecord),
          email: d.id,
        }));
        setAllRoles(items);
      },
      (error) => {
        if (error?.code === "unavailable" || error?.code === "permission-denied") return;
        handleFirestoreError(error, OperationType.LIST, "roles");
      }
    );

    const unsubUsers = onSnapshot(
      query(collection(db, "users"), orderBy("createdAt", "desc"), limit(500)),
      (snapshot) => {
        const items: UserProfileRecord[] = snapshot.docs.map((d) => ({
          ...(d.data() as UserProfileRecord),
          uid: d.id,
        }));
        setAllUsers(items);
      },
      (error) => {
        if (error?.code === "unavailable") return;
        handleFirestoreError(error, OperationType.LIST, "users");
      }
    );

    const unsubAllSubs = onSnapshot(
      query(collection(db, "proofreadSubmissions"), orderBy("createdAt", "desc"), limit(500)),
      (snapshot) => {
        const items: ProofreadSubmissionRecord[] = snapshot.docs.map((d) => ({
          id: d.id,
          ...(d.data() as Omit<ProofreadSubmissionRecord, "id">),
        }));
        setAllSubmissions(items);
      },
      (error) => {
        if (error?.code === "unavailable") return;
        handleFirestoreError(error, OperationType.LIST, "proofreadSubmissions");
      }
    );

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
        if (error?.code === "unavailable") return;
        handleFirestoreError(error, OperationType.GET, "appSettings/driveSync");
      }
    );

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
        if (error?.code === "unavailable") return;
        handleFirestoreError(error, OperationType.GET, "appSettings/catalogDriveSync");
      }
    );

    const unsubAllCorrections = onSnapshot(
      query(collection(db, "corrections"), orderBy("createdAt", "desc"), limit(500)),
      (snapshot) => {
        const items: CorrectionRecord[] = snapshot.docs.map((d) => ({
          id: d.id,
          ...(d.data() as Omit<CorrectionRecord, "id">),
        }));
        setAllCorrections(items);
      },
      (error) => {
        if (error?.code === "unavailable" || error?.code === "permission-denied") return;
        handleFirestoreError(error, OperationType.LIST, "corrections");
      }
    );

    return () => {
      unsubRoles();
      unsubUsers();
      unsubAllSubs();
      unsubAllCorrections();
      unsubSync();
      unsubCatalogSync();
    };
  }, [authReady, user, isAdmin, isReviewer]);

  // 6. Scoped Active Reviewer Listeners (strictly matches Firestore list constraints)
  useEffect(() => {
    if (!authReady || !user || isAdmin || !isReviewer || !myRoleDoc || !myRoleDoc.active) {
      return;
    }

    const langs = myRoleDoc.languages || [];
    const texts = myRoleDoc.texts || [];
    if (langs.length === 0 || texts.length === 0) {
      setAllCorrections([]);
      setAllSubmissions([]);
      return;
    }

    const hasAllLangs = langs.includes("all");
    const hasAllTexts = texts.includes("all");

    const corrBuckets = new Map<string, CorrectionRecord[]>();
    const subBuckets = new Map<string, ProofreadSubmissionRecord[]>();
    const unsubs: Unsubscribe[] = [];

    const flushCorrections = () => {
      const merged = new Map<string, CorrectionRecord>();
      corrBuckets.forEach((arr) => {
        arr.forEach((item) => merged.set(item.id, item));
      });
      setAllCorrections(
        Array.from(merged.values()).sort(
          (a, b) => getTimestampMillis(b.createdAt) - getTimestampMillis(a.createdAt)
        )
      );
    };

    const flushSubmissions = () => {
      const merged = new Map<string, ProofreadSubmissionRecord>();
      subBuckets.forEach((arr) => {
        arr.forEach((item) => merged.set(item.id, item));
      });
      setAllSubmissions(
        Array.from(merged.values()).sort(
          (a, b) => getTimestampMillis(b.createdAt) - getTimestampMillis(a.createdAt)
        )
      );
    };

    // A) Scoped /corrections queries
    const registerCorrectionsQuery = (key: string, q: ReturnType<typeof query>) => {
      const unsub = onSnapshot(
        q,
        (snap) => {
          corrBuckets.set(
            key,
            snap.docs.map((d) => ({
              id: d.id,
              ...(d.data() as Omit<CorrectionRecord, "id">),
            }))
          );
          flushCorrections();
        },
        (err) => {
          if (err?.code === "permission-denied" || err?.code === "unavailable") return;
          handleFirestoreError(err, OperationType.LIST, "corrections");
        }
      );
      unsubs.push(unsub);
    };

    if (hasAllLangs && hasAllTexts) {
      registerCorrectionsQuery(
        "all",
        query(collection(db, "corrections"), orderBy("createdAt", "desc"), limit(400))
      );
    } else if (hasAllTexts) {
      chunkArray(langs, 10).forEach((chunk, idx) => {
        registerCorrectionsQuery(
          `lang_${idx}`,
          query(collection(db, "corrections"), where("language", "in", chunk), limit(300))
        );
      });
    } else if (hasAllLangs) {
      chunkArray(texts, 10).forEach((chunk, idx) => {
        registerCorrectionsQuery(
          `text_${idx}`,
          query(collection(db, "corrections"), where("textId", "in", chunk), limit(300))
        );
      });
    } else {
      texts.forEach((textId) => {
        chunkArray(langs, 10).forEach((langChunk, idx) => {
          registerCorrectionsQuery(
            `tl_${textId}_${idx}`,
            query(
              collection(db, "corrections"),
              where("textId", "==", textId),
              where("language", "in", langChunk),
              limit(200)
            )
          );
        });
      });
    }

    // B) Scoped /proofreadSubmissions queries (fields map cleanly to 'sa' or 'en')
    const eligibleFields: ProofreadField[] = [];
    if (hasAllLangs || langs.includes("sa")) {
      eligibleFields.push("mulaSanskrit", "mulaIast", "padaccheda", "anvaya", "bhashyaExtract");
    }
    if (hasAllLangs || langs.includes("en")) {
      eligibleFields.push("englishTranslation", "commentaryNotes");
    }

    const registerSubsQuery = (key: string, q: ReturnType<typeof query>) => {
      const unsub = onSnapshot(
        q,
        (snap) => {
          subBuckets.set(
            key,
            snap.docs.map((d) => ({
              id: d.id,
              ...(d.data() as Omit<ProofreadSubmissionRecord, "id">),
            }))
          );
          flushSubmissions();
        },
        (err) => {
          if (err?.code === "permission-denied" || err?.code === "unavailable") return;
          handleFirestoreError(err, OperationType.LIST, "proofreadSubmissions");
        }
      );
      unsubs.push(unsub);
    };

    if (eligibleFields.length === 0) {
      setAllSubmissions([]);
    } else if (hasAllLangs && hasAllTexts) {
      registerSubsQuery(
        "all",
        query(collection(db, "proofreadSubmissions"), orderBy("createdAt", "desc"), limit(400))
      );
    } else if (hasAllTexts) {
      chunkArray(eligibleFields, 10).forEach((fieldChunk, idx) => {
        registerSubsQuery(
          `f_${idx}`,
          query(collection(db, "proofreadSubmissions"), where("field", "in", fieldChunk), limit(300))
        );
      });
    } else if (hasAllLangs) {
      chunkArray(texts, 10).forEach((textChunk, idx) => {
        registerSubsQuery(
          `t_${idx}`,
          query(collection(db, "proofreadSubmissions"), where("textId", "in", textChunk), limit(300))
        );
      });
    } else {
      texts.forEach((textId) => {
        chunkArray(eligibleFields, 10).forEach((fieldChunk, idx) => {
          registerSubsQuery(
            `tf_${textId}_${idx}`,
            query(
              collection(db, "proofreadSubmissions"),
              where("textId", "==", textId),
              where("field", "in", fieldChunk),
              limit(200)
            )
          );
        });
      });
    }

    return () => {
      unsubs.forEach((u) => u());
    };
  }, [authReady, user, isAdmin, isReviewer, myRoleDoc]);

  // 7. Keep signed-in active reviewer's zero-PII /publicReviewers/{uid} record in sync when opted in
  useEffect(() => {
    if (!authReady || !user || !user.emailVerified || !isReviewer || !myRoleDoc?.active) return;
    if (myRoleDoc.showInPublicCredits === false) return;

    const uidDocExists = publicReviewers.some((r) => r.id === user.uid);
    if (uidDocExists) return;

    const placeholderId = makePublicReviewerPlaceholderId(myRoleDoc.email);
    const placeholder = publicReviewers.find((r) => r.id === placeholderId);

    const safeName = safePublicDisplayName(
      myRoleDoc.displayName || user.displayName || undefined,
      myRoleDoc.email
    );

    void setDoc(doc(db, "publicReviewers", user.uid), {
      id: user.uid,
      displayName: safeName,
      role: "reviewer",
      languages: myRoleDoc.languages,
      texts: myRoleDoc.texts,
      active: true,
      approvedCount: placeholder?.approvedCount || 0,
      editedCount: placeholder?.editedCount || 0,
      rejectedCount: placeholder?.rejectedCount || 0,
      updatedAt: serverTimestamp(),
    }).catch(() => {
      // ignore background credit sync failure
    });
  }, [authReady, user, isReviewer, myRoleDoc, publicReviewers]);

  // Flush any queued correction mirrors persisted locally from transient network failures or offline edits
  useEffect(() => {
    if (!authReady || !user || !user.emailVerified) return;

    let cancelled = false;
    const flushQueue = async () => {
      if (typeof navigator !== "undefined" && navigator.onLine === false) return;
      const queued = readQueuedCorrections().filter((q) => q.userId === user.uid);
      if (queued.length === 0) return;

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
            sourceType: "reader_suggestion",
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
    };

    void flushQueue();
    const onOnlineSync = () => {
      void flushQueue();
    };
    window.addEventListener("vedanta:online-sync", onOnlineSync);

    return () => {
      cancelled = true;
      window.removeEventListener("vedanta:online-sync", onOnlineSync);
    };
  }, [authReady, user]);

  const approvedMap = useMemo(() => {
    const map = new Map<string, ApprovedCorrectionRecord>();
    approvedCorrections.forEach((item) => {
      map.set(item.id, item);
    });
    return map;
  }, [approvedCorrections]);

  const approvedReviewMap = useMemo(() => {
    const map = new Map<string, ReviewRecord>();
    approvedReviews.forEach((item) => {
      map.set(item.id, item);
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

  const actorDisplayName = useCallback((): string => {
    if (!user) return "Curator";
    return safePublicDisplayName(
      myRoleDoc?.displayName || userProfile?.displayName || user.displayName || undefined,
      user.email || undefined
    );
  }, [user, myRoleDoc?.displayName, userProfile?.displayName]);

  const actorStaffRole = useCallback((): StaffRoleType => {
    if (effectiveRole === "owner") return "owner";
    if (effectiveRole === "admin") return "admin";
    return "reviewer";
  }, [effectiveRole]);

  const addAuditToBatch = useCallback(
    (
      batch: ReturnType<typeof writeBatch>,
      params: {
        action: AuditActionType;
        itemId: string;
        before: string;
        after: string;
        textId?: string;
        language?: string;
        layer?: string;
        note?: string;
      }
    ) => {
      if (!user) return;
      const logId = sanitizeFirestoreId(
        `log_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`
      );
      batch.set(doc(db, "auditLog", logId), {
        id: logId,
        action: params.action,
        itemId: params.itemId.slice(0, 200),
        by: actorDisplayName().slice(0, 200),
        byUid: user.uid,
        byRole: actorStaffRole(),
        at: serverTimestamp(),
        before: (params.before || "").slice(0, 16000),
        after: (params.after || "").slice(0, 16000),
        ...(params.textId ? { textId: params.textId.slice(0, 120) } : {}),
        ...(params.language ? { language: params.language.slice(0, 24) } : {}),
        ...(params.layer ? { layer: params.layer.slice(0, 64) } : {}),
        ...(params.note ? { note: params.note.slice(0, 2000) } : {}),
      });
    },
    [user, actorDisplayName, actorStaffRole]
  );

  const updateOwnPublicReviewerStats = useCallback(
    (
      batch: ReturnType<typeof writeBatch>,
      statType: "approved" | "edited" | "rejected"
    ) => {
      if (!user || !isStaff) return;
      if (myRoleDoc && myRoleDoc.showInPublicCredits === false) return;
      if (!isReviewer && myRoleDoc?.showInPublicCredits !== true) return;

      const existingOwn = publicReviewers.find((r) => r.id === user.uid);
      const revRef = doc(db, "publicReviewers", user.uid);
      const fieldUpdates = {
        ...(statType === "approved" ? { approvedCount: increment(1) } : {}),
        ...(statType === "edited" ? { editedCount: increment(1) } : {}),
        ...(statType === "rejected" ? { rejectedCount: increment(1) } : {}),
        lastActiveAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      };

      if (existingOwn) {
        batch.update(revRef, fieldUpdates);
      } else {
        batch.set(revRef, {
          id: user.uid,
          displayName: actorDisplayName(),
          role: actorStaffRole(),
          languages: myRoleDoc?.languages || ["all"],
          texts: myRoleDoc?.texts || ["all"],
          active: true,
          approvedCount: statType === "approved" ? 1 : 0,
          editedCount: statType === "edited" ? 1 : 0,
          rejectedCount: statType === "rejected" ? 1 : 0,
          lastActiveAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
      }
    },
    [user, isStaff, isReviewer, myRoleDoc, publicReviewers, actorDisplayName, actorStaffRole]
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

      const now = Date.now();
      const lastRecorded = recentVisitTimestampsRef.current.get(historyId);
      if (actionType === "read" && lastRecorded && now - lastRecorded < 90_000) {
        return;
      }
      recentVisitTimestampsRef.current.set(historyId, now);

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
          ...(params.chapterId ? { chapterId: params.chapterId.slice(0, 120) } : {}),
          ...(params.chapterTitle ? { chapterTitle: params.chapterTitle.slice(0, 240) } : {}),
          ...(params.verseId ? { verseId: params.verseId.slice(0, 120) } : {}),
          ...(params.verseNumber ? { verseNumber: params.verseNumber.slice(0, 60) } : {}),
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
          ...(params.chapterId ? { chapterId: params.chapterId.slice(0, 120) } : {}),
          ...(params.chapterTitle ? { chapterTitle: params.chapterTitle.slice(0, 240) } : {}),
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
              sourceType: "reader_suggestion",
              submitterName: (
                user.displayName ||
                user.email.split("@")[0] ||
                "Reader"
              ).slice(0, 120),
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

  const enqueueAiGeneratedForReview = useCallback(
    async (params: {
      textId: string;
      textTitle?: string;
      verseId: string;
      verseNumber?: string;
      layer: CommonCoreLayer;
      language: string;
      scriptVariant?: string;
      oldValue: string;
      newValue: string;
    }) => {
      setLocalCacheTick((t) => t + 1);
      if (!user || !user.emailVerified || !params.newValue.trim()) return;

      const reviewId = makeReviewId(
        params.textId,
        params.verseId,
        params.layer,
        params.language,
        params.scriptVariant
      );
      if (approvedReviewMap.has(reviewId)) return;

      const correctionId = makeAiCorrectionId(
        params.textId,
        params.verseId,
        params.layer,
        params.language,
        params.scriptVariant
      );
      if (enqueuedAiIdsRef.current.has(correctionId)) return;
      if (allCorrections.some((c) => c.id === correctionId)) {
        enqueuedAiIdsRef.current.add(correctionId);
        return;
      }
      enqueuedAiIdsRef.current.add(correctionId);

      try {
        const corrRef = doc(db, "corrections", correctionId);
        const existingSnap = await getDoc(corrRef);
        if (existingSnap.exists()) return;

        await setDoc(corrRef, {
          id: correctionId,
          textId: params.textId.slice(0, 120),
          verseId: params.verseId.slice(0, 120),
          layer: params.layer,
          language: params.language.slice(0, 24),
          oldValue: (params.oldValue || "").slice(0, 24000),
          newValue: params.newValue.trim().slice(0, 24000),
          userId: user.uid,
          status: "pending",
          createdAt: serverTimestamp(),
          reviewedBy: null,
          reviewedAt: null,
          ...(params.textTitle ? { textTitle: params.textTitle.slice(0, 200) } : {}),
          ...(params.verseNumber ? { verseNumber: params.verseNumber.slice(0, 60) } : {}),
          ...(params.scriptVariant ? { scriptVariant: params.scriptVariant.slice(0, 32) } : {}),
          reason: "AI-generated output awaiting scholarly verification",
          sourceType: "ai_generated",
          submitterName: "AI Draft",
          updatedAt: serverTimestamp(),
        });
      } catch {
        // Non-blocking background queueing; local cache still exposes item in /admin
      }
    },
    [user, approvedReviewMap, allCorrections]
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

      const inScope = canModerateItem(params.textId, params.language);
      const canApproveImmediately = Boolean(
        inScope && params.approveImmediately && !twoPersonCheck
      );
      const needsFirstApprovalOnly = Boolean(
        inScope && params.approveImmediately && twoPersonCheck
      );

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

      const wasEdited = trimmedNew !== (params.oldValue || "").trim();

      batch.set(corrRef, {
        id: correctionId,
        textId: params.textId.slice(0, 120),
        verseId: params.verseId.slice(0, 120),
        layer: params.layer,
        language: params.language.slice(0, 24),
        oldValue: (params.oldValue || "").slice(0, 24000),
        newValue: trimmedNew,
        userId: user.uid,
        status: canApproveImmediately ? "approved" : "pending",
        createdAt: serverTimestamp(),
        reviewedBy: canApproveImmediately ? user.uid : null,
        reviewedAt: canApproveImmediately ? serverTimestamp() : null,
        ...(params.textTitle ? { textTitle: params.textTitle.slice(0, 200) } : {}),
        ...(params.chapterId ? { chapterId: params.chapterId.slice(0, 120) } : {}),
        ...(params.verseNumber ? { verseNumber: params.verseNumber.slice(0, 60) } : {}),
        ...(params.scriptVariant ? { scriptVariant: params.scriptVariant.slice(0, 32) } : {}),
        ...(params.reason?.trim() ? { reason: params.reason.trim().slice(0, 2000) } : {}),
        sourceType: "reader_suggestion",
        submitterName: actorDisplayName(),
        ...(needsFirstApprovalOnly ? { approvals: [user.uid] } : {}),
        ...(canApproveImmediately ? { reviewId, editedByReviewer: wasEdited } : {}),
        updatedAt: serverTimestamp(),
      });

      if (canApproveImmediately) {
        const revRef = doc(db, "reviews", reviewId);
        const existingRev = approvedReviewMap.get(reviewId);
        if (existingRev) {
          batch.update(revRef, {
            text: trimmedNew,
            reviewerId: user.uid,
            reviewerName: actorDisplayName(),
            approvedBy: user.uid,
            approvedAt: serverTimestamp(),
            ...(params.scriptVariant ? { scriptVariant: params.scriptVariant.slice(0, 32) } : {}),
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
            reviewerName: actorDisplayName(),
            approvedBy: user.uid,
            approvedAt: serverTimestamp(),
            ...(params.scriptVariant ? { scriptVariant: params.scriptVariant.slice(0, 32) } : {}),
            correctionId,
            updatedAt: serverTimestamp(),
          });
        }

        addAuditToBatch(batch, {
          action: wasEdited ? "edit_and_approve" : "approve",
          itemId: correctionId,
          before: params.oldValue || "",
          after: trimmedNew,
          textId: params.textId,
          language: params.language,
          layer: params.layer,
          note: params.reason,
        });
        updateOwnPublicReviewerStats(batch, wasEdited ? "edited" : "approved");
      } else if (needsFirstApprovalOnly) {
        addAuditToBatch(batch, {
          action: "first_approve",
          itemId: correctionId,
          before: params.oldValue || "",
          after: trimmedNew,
          textId: params.textId,
          language: params.language,
          layer: params.layer,
          note: "1st of 2 approvals recorded (two-person check active)",
        });
      }

      try {
        await batch.commit();
        return {
          correctionId,
          status: canApproveImmediately ? "approved" : "pending",
        };
      } catch (error) {
        handleFirestoreError(error, OperationType.WRITE, `corrections/${correctionId}`);
      }
    },
    [
      user,
      profileReadyUid,
      ensureUserProfile,
      canModerateItem,
      twoPersonCheck,
      approvedReviewMap,
      actorDisplayName,
      addAuditToBatch,
      updateOwnPublicReviewerStats,
    ]
  );

  const moderateCorrection = useCallback(
    async (params: {
      correction: CorrectionRecord;
      decision: "approved" | "rejected";
      finalText?: string;
      reviewerNote?: string;
    }): Promise<ModerationOutcome> => {
      const { correction, decision, finalText, reviewerNote } = params;
      if (!user || !canModerateItem(correction.textId, correction.language)) {
        throw new Error(
          "You do not have permission to moderate this text or language."
        );
      }

      const effectiveText = (
        finalText !== undefined ? finalText : correction.newValue
      )
        .trim()
        .slice(0, 24000);
      const wasEdited = effectiveText !== (correction.newValue || "").trim();
      const safeNote = reviewerNote?.trim()
        ? reviewerNote.trim().slice(0, 2000)
        : decision === "rejected"
        ? "Rejected by reviewer"
        : undefined;

      const batch = writeBatch(db);
      const corrRef = doc(db, "corrections", correction.id);

      if (decision === "approved") {
        const existingApprovals = Array.isArray(correction.approvals)
          ? correction.approvals
          : [];

        if (twoPersonCheck) {
          if (existingApprovals.includes(user.uid)) {
            throw new Error(
              "You have already recorded the first approval. A second reviewer must approve."
            );
          }

          if (existingApprovals.length === 0) {
            const nextApprovals = [user.uid];
            batch.update(corrRef, {
              newValue: effectiveText,
              status: "pending",
              reviewedBy: user.uid,
              reviewedAt: serverTimestamp(),
              approvals: nextApprovals,
              editedByReviewer: Boolean(correction.editedByReviewer || wasEdited),
              ...(safeNote ? { reviewerNote: safeNote } : {}),
              updatedAt: serverTimestamp(),
            });
            addAuditToBatch(batch, {
              action: "first_approve",
              itemId: correction.id,
              before: correction.newValue,
              after: effectiveText,
              textId: correction.textId,
              language: correction.language,
              layer: correction.layer,
              note: safeNote || "1st of 2 approvals recorded",
            });

            try {
              await batch.commit();
              return "first_approval";
            } catch (error) {
              handleFirestoreError(error, OperationType.UPDATE, `corrections/${correction.id}`);
            }
          }
        }

        const nextApprovals = Array.from(new Set([...existingApprovals, user.uid]));
        const reviewId = makeReviewId(
          correction.textId,
          correction.verseId,
          correction.layer,
          correction.language,
          correction.scriptVariant
        );
        const revRef = doc(db, "reviews", reviewId);
        const existingRev = approvedReviewMap.get(reviewId);
        const finalEditedFlag = Boolean(correction.editedByReviewer || wasEdited);

        if (existingRev) {
          batch.update(revRef, {
            text: effectiveText,
            reviewerId: user.uid,
            reviewerName: actorDisplayName(),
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
            reviewerId: user.uid,
            reviewerName: actorDisplayName(),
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
          approvals: nextApprovals,
          editedByReviewer: finalEditedFlag,
          ...(safeNote ? { reviewerNote: safeNote } : {}),
          reviewId,
          updatedAt: serverTimestamp(),
        });

        addAuditToBatch(batch, {
          action: finalEditedFlag ? "edit_and_approve" : "approve",
          itemId: correction.id,
          before: correction.oldValue || correction.newValue,
          after: effectiveText,
          textId: correction.textId,
          language: correction.language,
          layer: correction.layer,
          note: safeNote,
        });
        updateOwnPublicReviewerStats(batch, finalEditedFlag ? "edited" : "approved");

        try {
          await batch.commit();
          return "approved";
        } catch (error) {
          handleFirestoreError(error, OperationType.UPDATE, `corrections/${correction.id}`);
        }
      } else {
        batch.update(corrRef, {
          status: "rejected",
          reviewedBy: user.uid,
          reviewedAt: serverTimestamp(),
          ...(safeNote ? { reviewerNote: safeNote } : {}),
          updatedAt: serverTimestamp(),
        });

        addAuditToBatch(batch, {
          action: "reject",
          itemId: correction.id,
          before: correction.newValue,
          after: "[REJECTED]",
          textId: correction.textId,
          language: correction.language,
          layer: correction.layer,
          note: safeNote,
        });
        updateOwnPublicReviewerStats(batch, "rejected");

        try {
          await batch.commit();
          return "rejected";
        } catch (error) {
          handleFirestoreError(error, OperationType.UPDATE, `corrections/${correction.id}`);
        }
      }
    },
    [
      user,
      canModerateItem,
      twoPersonCheck,
      approvedReviewMap,
      actorDisplayName,
      addAuditToBatch,
      updateOwnPublicReviewerStats,
    ]
  );

  const reviewProofread = useCallback(
    async (params: {
      submission: ProofreadSubmissionRecord;
      decision: "approved" | "rejected";
      finalText?: string;
      reviewerNote?: string;
    }): Promise<ModerationOutcome> => {
      const { submission, decision, finalText, reviewerNote } = params;
      const lang = defaultLanguageForField(submission.field);
      if (!user || !canModerateItem(submission.textId, lang)) {
        throw new Error(
          "You do not have permission to moderate this text or language."
        );
      }

      const effectiveProposed = (
        finalText !== undefined ? finalText : submission.proposedText
      )
        .trim()
        .slice(0, 12000);
      const wasEdited = effectiveProposed !== (submission.proposedText || "").trim();
      const safeNote = reviewerNote?.trim()
        ? reviewerNote.trim().slice(0, 2000)
        : decision === "rejected"
        ? "Rejected by reviewer"
        : undefined;

      const batch = writeBatch(db);
      const subRef = doc(db, "proofreadSubmissions", submission.id);

      if (decision === "approved") {
        const existingApprovals = Array.isArray(submission.approvals)
          ? submission.approvals
          : [];

        if (twoPersonCheck) {
          if (existingApprovals.includes(user.uid)) {
            throw new Error(
              "You have already recorded the first approval. A second reviewer must approve."
            );
          }

          if (existingApprovals.length === 0) {
            const nextApprovals = [user.uid];
            batch.update(subRef, {
              proposedText: effectiveProposed,
              status: "pending",
              reviewerUid: user.uid,
              approvals: nextApprovals,
              ...(safeNote ? { reviewerNote: safeNote } : {}),
              updatedAt: serverTimestamp(),
            });

            const commonCorr = allCorrections.find((c) => c.id === submission.id);
            if (commonCorr) {
              batch.update(doc(db, "corrections", submission.id), {
                newValue: effectiveProposed,
                status: "pending",
                reviewedBy: user.uid,
                reviewedAt: serverTimestamp(),
                approvals: nextApprovals,
                editedByReviewer: wasEdited,
                ...(safeNote ? { reviewerNote: safeNote } : {}),
                updatedAt: serverTimestamp(),
              });
            }

            addAuditToBatch(batch, {
              action: "first_approve",
              itemId: submission.id,
              before: submission.proposedText,
              after: effectiveProposed,
              textId: submission.textId,
              language: lang,
              layer: submission.field,
              note: safeNote || "1st of 2 approvals recorded",
            });

            try {
              await batch.commit();
              return "first_approval";
            } catch (error) {
              handleFirestoreError(
                error,
                OperationType.WRITE,
                `proofreadSubmissions/${submission.id}`
              );
            }
          }
        }

        const nextApprovals = Array.from(new Set([...existingApprovals, user.uid]));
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
            ...(submission.chapterId ? { chapterId: submission.chapterId.slice(0, 120) } : {}),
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
          approvals: nextApprovals,
          ...(safeNote ? { reviewerNote: safeNote } : {}),
          approvedCorrectionId: correctionId,
          updatedAt: serverTimestamp(),
        });

        const reviewId = makeReviewId(
          submission.textId,
          submission.verseId,
          submission.field,
          lang
        );
        const revRef = doc(db, "reviews", reviewId);
        const existingRev = approvedReviewMap.get(reviewId);
        if (existingRev) {
          batch.update(revRef, {
            text: effectiveProposed,
            reviewerId: user.uid,
            reviewerName: actorDisplayName(),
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
            reviewerId: user.uid,
            reviewerName: actorDisplayName(),
            approvedBy: user.uid,
            approvedAt: serverTimestamp(),
            correctionId: submission.id,
            updatedAt: serverTimestamp(),
          });
        }

        const commonCorrRef = doc(db, "corrections", submission.id);
        const existingCommonCorr = allCorrections.find((c) => c.id === submission.id);
        const finalEditedFlag = Boolean(existingCommonCorr?.editedByReviewer || wasEdited);
        if (existingCommonCorr) {
          batch.update(commonCorrRef, {
            newValue: effectiveProposed,
            status: "approved",
            reviewedBy: user.uid,
            reviewedAt: serverTimestamp(),
            approvals: nextApprovals,
            editedByReviewer: finalEditedFlag,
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
            approvals: nextApprovals,
            editedByReviewer: finalEditedFlag,
            sourceType: "legacy_proofread",
            updatedAt: serverTimestamp(),
          });
        }

        addAuditToBatch(batch, {
          action: finalEditedFlag ? "edit_and_approve" : "approve",
          itemId: submission.id,
          before: submission.originalText || submission.proposedText,
          after: effectiveProposed,
          textId: submission.textId,
          language: lang,
          layer: submission.field,
          note: safeNote,
        });
        updateOwnPublicReviewerStats(batch, finalEditedFlag ? "edited" : "approved");

        try {
          await batch.commit();
          return "approved";
        } catch (error) {
          handleFirestoreError(
            error,
            OperationType.WRITE,
            `proofreadSubmissions/${submission.id}`
          );
        }
      } else {
        batch.update(subRef, {
          status: "rejected",
          reviewerUid: user.uid,
          ...(safeNote ? { reviewerNote: safeNote } : {}),
          updatedAt: serverTimestamp(),
        });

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
            sourceType: "legacy_proofread",
            updatedAt: serverTimestamp(),
          });
        }

        addAuditToBatch(batch, {
          action: "reject",
          itemId: submission.id,
          before: submission.proposedText,
          after: "[REJECTED]",
          textId: submission.textId,
          language: lang,
          layer: submission.field,
          note: safeNote,
        });
        updateOwnPublicReviewerStats(batch, "rejected");

        try {
          await batch.commit();
          return "rejected";
        } catch (error) {
          handleFirestoreError(
            error,
            OperationType.WRITE,
            `proofreadSubmissions/${submission.id}`
          );
        }
      }
    },
    [
      user,
      canModerateItem,
      twoPersonCheck,
      approvedMap,
      approvedReviewMap,
      allCorrections,
      actorDisplayName,
      addAuditToBatch,
      updateOwnPublicReviewerStats,
    ]
  );

  const approveLocalAiRecord = useCallback(
    async (params: {
      record: StoredAnalysisRecord;
      decision: "approved" | "rejected";
      finalText?: string;
      reviewerNote?: string;
      oldValue?: string;
      textTitle?: string;
      verseNumber?: string;
    }): Promise<ModerationOutcome> => {
      const { record, decision, finalText, reviewerNote, oldValue, textTitle, verseNumber } =
        params;
      if (!user || !canModerateItem(record.textId, record.targetLanguage)) {
        throw new Error(
          "You do not have permission to moderate this text or language."
        );
      }

      const rawBase =
        record.analysisType === "word_by_word" && record.wordByWordItems?.length
          ? JSON.stringify(record.wordByWordItems)
          : record.content;
      const effectiveText = (finalText !== undefined ? finalText : rawBase)
        .trim()
        .slice(0, 24000);
      const wasEdited = effectiveText !== rawBase.trim();
      const safeNote = reviewerNote?.trim()
        ? reviewerNote.trim().slice(0, 2000)
        : decision === "rejected"
        ? "Rejected by reviewer"
        : undefined;

      const corrId = makeAiCorrectionId(
        record.textId,
        record.verseId,
        record.analysisType,
        record.targetLanguage,
        record.scriptVariant
      );
      const existingCorr = allCorrections.find((c) => c.id === corrId);
      if (existingCorr) {
        const res = await moderateCorrection({
          correction: existingCorr,
          decision,
          finalText: effectiveText,
          reviewerNote: safeNote,
        });
        if (res === "approved") {
          markCachedRecordReviewed(record.key, effectiveText, actorDisplayName());
          setLocalCacheTick((t) => t + 1);
        }
        return res;
      }

      const batch = writeBatch(db);
      const corrRef = doc(db, "corrections", corrId);

      if (decision === "approved" && twoPersonCheck) {
        batch.set(corrRef, {
          id: corrId,
          textId: record.textId.slice(0, 120),
          verseId: record.verseId.slice(0, 120),
          layer: record.analysisType,
          language: record.targetLanguage.slice(0, 24),
          oldValue: (oldValue || "").slice(0, 24000),
          newValue: effectiveText,
          userId: user.uid,
          status: "pending",
          createdAt: serverTimestamp(),
          reviewedBy: null,
          reviewedAt: null,
          ...(textTitle ? { textTitle: textTitle.slice(0, 200) } : {}),
          ...(verseNumber ? { verseNumber: verseNumber.slice(0, 60) } : {}),
          ...(record.scriptVariant ? { scriptVariant: record.scriptVariant.slice(0, 32) } : {}),
          sourceType: "ai_generated",
          submitterName: "AI Draft",
          approvals: [user.uid],
          editedByReviewer: wasEdited,
          ...(safeNote ? { reviewerNote: safeNote } : {}),
          updatedAt: serverTimestamp(),
        });
        addAuditToBatch(batch, {
          action: "first_approve",
          itemId: corrId,
          before: rawBase,
          after: effectiveText,
          textId: record.textId,
          language: record.targetLanguage,
          layer: record.analysisType,
          note: safeNote || "1st of 2 approvals recorded",
        });
        try {
          await batch.commit();
          return "first_approval";
        } catch (error) {
          handleFirestoreError(error, OperationType.WRITE, `corrections/${corrId}`);
        }
      }

      if (decision === "approved") {
        const reviewId = makeReviewId(
          record.textId,
          record.verseId,
          record.analysisType,
          record.targetLanguage,
          record.scriptVariant
        );
        const revRef = doc(db, "reviews", reviewId);
        const existingRev = approvedReviewMap.get(reviewId);

        batch.set(corrRef, {
          id: corrId,
          textId: record.textId.slice(0, 120),
          verseId: record.verseId.slice(0, 120),
          layer: record.analysisType,
          language: record.targetLanguage.slice(0, 24),
          oldValue: (oldValue || "").slice(0, 24000),
          newValue: effectiveText,
          userId: user.uid,
          status: "approved",
          createdAt: serverTimestamp(),
          reviewedBy: user.uid,
          reviewedAt: serverTimestamp(),
          ...(textTitle ? { textTitle: textTitle.slice(0, 200) } : {}),
          ...(verseNumber ? { verseNumber: verseNumber.slice(0, 60) } : {}),
          ...(record.scriptVariant ? { scriptVariant: record.scriptVariant.slice(0, 32) } : {}),
          sourceType: "ai_generated",
          submitterName: "AI Draft",
          approvals: [user.uid],
          editedByReviewer: wasEdited,
          reviewId,
          ...(safeNote ? { reviewerNote: safeNote } : {}),
          updatedAt: serverTimestamp(),
        });

        if (existingRev) {
          batch.update(revRef, {
            text: effectiveText,
            reviewerId: user.uid,
            reviewerName: actorDisplayName(),
            approvedBy: user.uid,
            approvedAt: serverTimestamp(),
            ...(record.scriptVariant ? { scriptVariant: record.scriptVariant.slice(0, 32) } : {}),
            correctionId: corrId,
            updatedAt: serverTimestamp(),
          });
        } else {
          batch.set(revRef, {
            id: reviewId,
            textId: record.textId.slice(0, 120),
            verseId: record.verseId.slice(0, 120),
            layer: record.analysisType,
            language: record.targetLanguage.slice(0, 24),
            text: effectiveText,
            reviewerId: user.uid,
            reviewerName: actorDisplayName(),
            approvedBy: user.uid,
            approvedAt: serverTimestamp(),
            ...(record.scriptVariant ? { scriptVariant: record.scriptVariant.slice(0, 32) } : {}),
            correctionId: corrId,
            updatedAt: serverTimestamp(),
          });
        }

        addAuditToBatch(batch, {
          action: wasEdited ? "edit_and_approve" : "approve",
          itemId: corrId,
          before: rawBase,
          after: effectiveText,
          textId: record.textId,
          language: record.targetLanguage,
          layer: record.analysisType,
          note: safeNote,
        });
        updateOwnPublicReviewerStats(batch, wasEdited ? "edited" : "approved");

        try {
          await batch.commit();
          markCachedRecordReviewed(record.key, effectiveText, actorDisplayName());
          setLocalCacheTick((t) => t + 1);
          return "approved";
        } catch (error) {
          handleFirestoreError(error, OperationType.WRITE, `corrections/${corrId}`);
        }
      } else {
        batch.set(corrRef, {
          id: corrId,
          textId: record.textId.slice(0, 120),
          verseId: record.verseId.slice(0, 120),
          layer: record.analysisType,
          language: record.targetLanguage.slice(0, 24),
          oldValue: (oldValue || "").slice(0, 24000),
          newValue: effectiveText,
          userId: user.uid,
          status: "rejected",
          createdAt: serverTimestamp(),
          reviewedBy: user.uid,
          reviewedAt: serverTimestamp(),
          ...(textTitle ? { textTitle: textTitle.slice(0, 200) } : {}),
          ...(verseNumber ? { verseNumber: verseNumber.slice(0, 60) } : {}),
          ...(record.scriptVariant ? { scriptVariant: record.scriptVariant.slice(0, 32) } : {}),
          sourceType: "ai_generated",
          submitterName: "AI Draft",
          ...(safeNote ? { reviewerNote: safeNote } : {}),
          updatedAt: serverTimestamp(),
        });

        addAuditToBatch(batch, {
          action: "reject",
          itemId: corrId,
          before: rawBase,
          after: "[REJECTED]",
          textId: record.textId,
          language: record.targetLanguage,
          layer: record.analysisType,
          note: safeNote,
        });
        updateOwnPublicReviewerStats(batch, "rejected");

        try {
          await batch.commit();
          setLocalCacheTick((t) => t + 1);
          return "rejected";
        } catch (error) {
          handleFirestoreError(error, OperationType.WRITE, `corrections/${corrId}`);
        }
      }
    },
    [
      user,
      canModerateItem,
      allCorrections,
      moderateCorrection,
      twoPersonCheck,
      approvedReviewMap,
      actorDisplayName,
      addAuditToBatch,
      updateOwnPublicReviewerStats,
    ]
  );

  const setTwoPersonCheck = useCallback(
    async (enabled: boolean) => {
      if (!user || !isAdmin) {
        throw new Error("Only admins or owners can toggle the two-person check.");
      }
      const batch = writeBatch(db);
      const settingRef = doc(db, "appSettings", "moderation");
      const settingSnap = await getDoc(settingRef);
      if (settingSnap.exists()) {
        batch.update(settingRef, {
          twoPersonCheck: Boolean(enabled),
          updatedByUid: user.uid,
          updatedAt: serverTimestamp(),
        });
      } else {
        batch.set(settingRef, {
          id: "moderation",
          twoPersonCheck: Boolean(enabled),
          updatedByUid: user.uid,
          updatedAt: serverTimestamp(),
        });
      }
      addAuditToBatch(batch, {
        action: "two_person_toggle",
        itemId: "appSettings/moderation",
        before: String(twoPersonCheck),
        after: String(Boolean(enabled)),
        note: enabled
          ? "Two-person check enabled (requires 2 distinct moderators)"
          : "Two-person check disabled (single approval publishes live)",
      });

      try {
        await batch.commit();
      } catch (error) {
        handleFirestoreError(error, OperationType.WRITE, "appSettings/moderation");
      }
    },
    [user, isAdmin, twoPersonCheck, addAuditToBatch]
  );

  const upsertRoleAssignment = useCallback(
    async (params: {
      email: string;
      displayName?: string;
      role: StaffRoleType;
      languages: string[];
      texts: string[];
      active: boolean;
      note?: string;
      showInPublicCredits?: boolean;
    }) => {
      if (!user || !isAdmin) {
        throw new Error("Admin or owner privileges are required to manage roles.");
      }
      const normalizedEmail = params.email.trim().toLowerCase();
      if (!/^[^@/ ]+@[^@/ ]+\.[^@/ ]+$/.test(normalizedEmail)) {
        throw new Error("Please enter a valid lowercase email address.");
      }
      if (!isOwner && params.role !== "reviewer") {
        throw new Error("Only the site owner can assign or edit admin and owner roles.");
      }
      const existing = allRoles.find((r) => r.email === normalizedEmail);
      if (!isOwner && existing && existing.role !== "reviewer") {
        throw new Error("Only the site owner can modify an existing admin or owner.");
      }

      const safeLangs =
        params.languages.length === 0 || params.languages.includes("all")
          ? ["all"]
          : Array.from(new Set(params.languages)).slice(0, 30);
      const safeTexts =
        params.texts.length === 0 || params.texts.includes("all")
          ? ["all"]
          : Array.from(new Set(params.texts)).slice(0, 100);
      const safeName = params.displayName?.trim()
        ? safePublicDisplayName(params.displayName, normalizedEmail)
        : existing?.displayName || safePublicDisplayName(undefined, normalizedEmail);
      const showCredits = params.showInPublicCredits !== false;

      const batch = writeBatch(db);
      const roleRef = doc(db, "roles", normalizedEmail);

      if (existing) {
        batch.update(roleRef, {
          email: normalizedEmail,
          displayName: safeName,
          role: params.role,
          languages: safeLangs,
          texts: safeTexts,
          active: Boolean(params.active),
          addedBy: existing.addedBy,
          addedAt: existing.addedAt,
          updatedAt: serverTimestamp(),
          ...(params.note?.trim() ? { note: params.note.trim().slice(0, 500) } : {}),
          showInPublicCredits: showCredits,
        });
      } else {
        batch.set(roleRef, {
          email: normalizedEmail,
          displayName: safeName,
          role: params.role,
          languages: safeLangs,
          texts: safeTexts,
          active: Boolean(params.active),
          addedBy: (user.email || user.uid).slice(0, 200),
          addedAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
          ...(params.note?.trim() ? { note: params.note.trim().slice(0, 500) } : {}),
          showInPublicCredits: showCredits,
        });
      }

      // Maintain zero-PII public credit entry
      const matchedUser = allUsers.find(
        (u) => u.email?.toLowerCase() === normalizedEmail
      );
      const placeholderId = makePublicReviewerPlaceholderId(normalizedEmail);
      const targetPubId = matchedUser?.uid || placeholderId;
      const pubRef = doc(db, "publicReviewers", targetPubId);
      const existingPub = publicReviewers.find((r) => r.id === targetPubId);

      if (showCredits) {
        if (existingPub) {
          batch.update(pubRef, {
            displayName: safeName,
            role: params.role,
            languages: safeLangs,
            texts: safeTexts,
            active: Boolean(params.active),
            updatedAt: serverTimestamp(),
          });
        } else {
          batch.set(pubRef, {
            id: targetPubId,
            displayName: safeName,
            role: params.role,
            languages: safeLangs,
            texts: safeTexts,
            active: Boolean(params.active),
            approvedCount: 0,
            editedCount: 0,
            rejectedCount: 0,
            updatedAt: serverTimestamp(),
          });
        }
        if (matchedUser?.uid && publicReviewers.some((r) => r.id === placeholderId)) {
          batch.delete(doc(db, "publicReviewers", placeholderId));
        }
      } else if (existingPub) {
        batch.delete(pubRef);
      }

      addAuditToBatch(batch, {
        action: existing ? "role_update" : "role_add",
        itemId: normalizedEmail,
        before: existing ? `${existing.role} (${existing.active ? "active" : "paused"})` : "none",
        after: `${params.role} [${safeLangs.join(",")}] [${safeTexts.join(",")}] (${params.active ? "active" : "paused"})`,
        note: params.note,
      });

      try {
        await batch.commit();
      } catch (error) {
        handleFirestoreError(error, OperationType.WRITE, `roles/${normalizedEmail}`);
      }
    },
    [user, isAdmin, isOwner, allRoles, allUsers, publicReviewers, addAuditToBatch]
  );

  const toggleRoleActive = useCallback(
    async (email: string, active: boolean) => {
      const normalizedEmail = email.trim().toLowerCase();
      const existing = allRoles.find((r) => r.email === normalizedEmail);
      if (!existing) return;
      if (!user || !isAdmin) {
        throw new Error("Admin or owner privileges are required.");
      }
      if (!isOwner && existing.role !== "reviewer") {
        throw new Error("Only the site owner can pause or resume admins or owners.");
      }

      const batch = writeBatch(db);
      batch.update(doc(db, "roles", normalizedEmail), {
        active: Boolean(active),
        updatedAt: serverTimestamp(),
      });

      const matchedUser = allUsers.find(
        (u) => u.email?.toLowerCase() === normalizedEmail
      );
      const placeholderId = makePublicReviewerPlaceholderId(normalizedEmail);
      [matchedUser?.uid, placeholderId].forEach((pid) => {
        if (pid && publicReviewers.some((r) => r.id === pid)) {
          batch.update(doc(db, "publicReviewers", pid), {
            active: Boolean(active),
            updatedAt: serverTimestamp(),
          });
        }
      });

      addAuditToBatch(batch, {
        action: active ? "role_resume" : "role_pause",
        itemId: normalizedEmail,
        before: String(existing.active),
        after: String(Boolean(active)),
      });

      try {
        await batch.commit();
      } catch (error) {
        handleFirestoreError(error, OperationType.UPDATE, `roles/${normalizedEmail}`);
      }
    },
    [user, isAdmin, isOwner, allRoles, allUsers, publicReviewers, addAuditToBatch]
  );

  const removeRoleAssignment = useCallback(
    async (email: string) => {
      const normalizedEmail = email.trim().toLowerCase();
      const existing = allRoles.find((r) => r.email === normalizedEmail);
      if (!existing) return;
      if (!user || !isAdmin) {
        throw new Error("Admin or owner privileges are required.");
      }
      if (!isOwner && existing.role !== "reviewer") {
        throw new Error("Only the site owner can remove admin or owner assignments.");
      }

      const batch = writeBatch(db);
      batch.delete(doc(db, "roles", normalizedEmail));

      const matchedUser = allUsers.find(
        (u) => u.email?.toLowerCase() === normalizedEmail
      );
      const placeholderId = makePublicReviewerPlaceholderId(normalizedEmail);
      [matchedUser?.uid, placeholderId].forEach((pid) => {
        if (pid && publicReviewers.some((r) => r.id === pid)) {
          batch.delete(doc(db, "publicReviewers", pid));
        }
      });

      addAuditToBatch(batch, {
        action: "role_remove",
        itemId: normalizedEmail,
        before: `${existing.role} [${existing.languages.join(",")}]`,
        after: "[REMOVED]",
      });

      try {
        await batch.commit();
      } catch (error) {
        handleFirestoreError(error, OperationType.DELETE, `roles/${normalizedEmail}`);
      }
    },
    [user, isAdmin, isOwner, allRoles, allUsers, publicReviewers, addAuditToBatch]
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
        sourceType: "legacy_proofread",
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
          reviewerName: actorDisplayName(),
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
    [user, isAdmin, approvedReviewMap, actorDisplayName]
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

  const localAiRecords = useMemo(() => {
    void localCacheTick;
    return getAllCachedRecords().filter(
      (r) =>
        r.reviewStatus === "ai_generated" &&
        !approvedReviewMap.has(
          makeReviewId(
            r.textId,
            r.verseId,
            r.analysisType,
            r.targetLanguage,
            r.scriptVariant
          )
        )
    );
  }, [localCacheTick, approvedReviewMap]);

  const waitingQueueCount = useMemo(() => {
    if (!isStaff) return 0;
    const subs = allSubmissions.filter(
      (s) =>
        s.status === "pending" &&
        isItemInScope(s.textId, defaultLanguageForField(s.field))
    );
    const subIds = new Set(allSubmissions.map((s) => s.id));
    const corrs = allCorrections.filter(
      (c) =>
        !subIds.has(c.id) &&
        c.status === "pending" &&
        isItemInScope(c.textId, c.language)
    );
    const existingCorrKeys = new Set(
      allCorrections.map((c) =>
        makeAiCorrectionId(
          c.textId,
          c.verseId,
          c.layer,
          c.language,
          c.scriptVariant
        )
      )
    );
    const extraLocalAi = localAiRecords.filter((r) => {
      const id = makeAiCorrectionId(
        r.textId,
        r.verseId,
        r.analysisType,
        r.targetLanguage,
        r.scriptVariant
      );
      return !existingCorrKeys.has(id) && isItemInScope(r.textId, r.targetLanguage);
    });

    return subs.length + corrs.length + extraLocalAi.length;
  }, [isStaff, allSubmissions, allCorrections, localAiRecords, isItemInScope]);

  const pendingCount = useMemo(() => {
    if (isStaff) return waitingQueueCount;
    const subIds = new Set(mySubmissions.map((s) => s.id));
    const corrs = myCorrections.filter((c) => !subIds.has(c.id));
    return (
      mySubmissions.filter((s) => s.status === "pending").length +
      corrs.filter((c) => c.status === "pending").length
    );
  }, [isStaff, waitingQueueCount, mySubmissions, myCorrections]);

  const value: AuthProofreadContextValue = {
    user,
    authReady,
    userProfile,
    profileLoaded,
    effectiveRole,
    isOwner,
    isAdmin,
    isReviewer,
    isStaff,
    myRoleDoc,
    allRoles,
    publicReviewers,
    auditLog,
    twoPersonCheck,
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
    localAiRecords,
    missingCorrectionsSubmissions,
    readingHistory,
    driveSyncState,
    catalogDriveSyncState,
    catalogInventory,
    catalogNeedsDriveSync,
    pendingCount,
    waitingQueueCount,
    isItemInScope,
    canModerateItem,
    getApprovedCorrection,
    getApprovedReview,
    getVerseApprovedCorrections,
    resolveVerseField,
    recordReadingVisit,
    submitProofread,
    reviewProofread,
    submitLayerReview,
    enqueueAiGeneratedForReview,
    moderateCorrection,
    approveLocalAiRecord,
    setTwoPersonCheck,
    upsertRoleAssignment,
    toggleRoleActive,
    removeRoleAssignment,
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
