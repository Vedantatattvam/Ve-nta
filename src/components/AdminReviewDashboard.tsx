import React, { useMemo, useState, useEffect } from "react";
import {
  Check,
  X,
  SkipForward,
  Edit3,
  ShieldCheck,
  Users,
  BarChart3,
  History,
  Inbox,
  LogIn,
  BookOpen,
  Award,
  Pause,
  Play,
  Trash2,
  UserPlus,
  Filter,
  AlertCircle,
  CheckCircle2,
  Lock,
} from "lucide-react";
import {
  useAuthProofread,
  CommonCoreLayer,
  CorrectionRecord,
  StaffRoleType,
  RoleAssignmentRecord,
} from "../context/AuthProofreadContext";
import { ProofreadSubmissionRecord, PROOFREAD_FIELD_LABELS } from "../utils/driveSync";
import {
  StoredAnalysisRecord,
  getReviewStatusBadge,
} from "../services/multilingualLibraryService";
import {
  SCHEDULED_LANGUAGES,
  getLanguageSpec,
  resolveLanguageTypography,
  ScheduledLanguageCode,
} from "../config/scheduledLanguages";
import { PRESEEDED_GRANTHAS } from "../data";

interface AdminReviewDashboardProps {
  onNavigate?: (path: "/reviewer-guide" | "/reviewers" | "/home") => void;
}

type DashboardSubTab = "queue" | "history" | "volunteers" | "statistics";

interface UnifiedQueueItem {
  key: string;
  kind: "submission" | "correction" | "local_ai";
  id: string;
  textId: string;
  textTitle: string;
  verseId: string;
  verseNumber: string;
  layer: CommonCoreLayer;
  language: string;
  scriptVariant?: string;
  status: "pending" | "approved" | "rejected";
  sourceType: "reader_suggestion" | "ai_generated" | "legacy_proofread";
  currentValue: string;
  proposedValue: string;
  reason?: string;
  submitterLabel: string;
  submitterEmail?: string;
  approvals: string[];
  editedByReviewer?: boolean;
  createdAtMs: number;
  rawSubmission?: ProofreadSubmissionRecord;
  rawCorrection?: CorrectionRecord;
  rawLocalAi?: StoredAnalysisRecord;
}

const LAYER_DISPLAY: Record<string, string> = {
  ...PROOFREAD_FIELD_LABELS,
  translation: "Multilingual Translation",
  word_by_word: "Word-by-Word (Pratipadārtha)",
  sarala: "Sarala Sanskritam (सरलसंस्कृतम्)",
  grammatical_note: "Grammatical Note",
};

function toMillis(ts: any): number {
  if (!ts) return 0;
  if (typeof ts.toMillis === "function") return ts.toMillis();
  if (ts instanceof Date) return ts.getTime();
  if (typeof ts === "string") {
    const t = Date.parse(ts);
    return Number.isNaN(t) ? 0 : t;
  }
  return 0;
}

function formatShortDate(ms: number): string {
  if (!ms) return "—";
  return new Date(ms).toLocaleDateString(undefined, {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

function formatDateTime(ms: number): string {
  if (!ms) return "—";
  return new Date(ms).toLocaleString(undefined, {
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

interface DiffSegment {
  type: "same" | "del" | "add";
  text: string;
}

function computeTokenDiff(oldStr: string, newStr: string): DiffSegment[] {
  const a = (oldStr || "").trim().split(/(\s+)/);
  const b = (newStr || "").trim().split(/(\s+)/);

  if (a.length * b.length > 40000) {
    return [
      ...(oldStr.trim() ? [{ type: "del" as const, text: oldStr }] : []),
      ...(newStr.trim() ? [{ type: "add" as const, text: newStr }] : []),
    ];
  }

  const m = a.length;
  const n = b.length;
  const dp: number[][] = Array.from({ length: m + 1 }, () =>
    new Array<number>(n + 1).fill(0)
  );
  for (let i = m - 1; i >= 0; i--) {
    for (let j = n - 1; j >= 0; j--) {
      if (a[i] === b[j]) {
        dp[i][j] = 1 + dp[i + 1][j + 1];
      } else {
        dp[i][j] = Math.max(dp[i + 1][j], dp[i][j + 1]);
      }
    }
  }

  const out: DiffSegment[] = [];
  let i = 0;
  let j = 0;
  while (i < m && j < n) {
    if (a[i] === b[j]) {
      out.push({ type: "same", text: a[i] });
      i++;
      j++;
    } else if (dp[i + 1][j] >= dp[i][j + 1]) {
      out.push({ type: "del", text: a[i] });
      i++;
    } else {
      out.push({ type: "add", text: b[j] });
      j++;
    }
  }
  while (i < m) {
    out.push({ type: "del", text: a[i++] });
  }
  while (j < n) {
    out.push({ type: "add", text: b[j++] });
  }

  // Merge adjacent segments of same type for cleaner spans
  const merged: DiffSegment[] = [];
  for (const seg of out) {
    if (!seg.text) continue;
    const prev = merged[merged.length - 1];
    if (prev && prev.type === seg.type) {
      prev.text += seg.text;
    } else {
      merged.push({ ...seg });
    }
  }
  return merged;
}

function lookupCanonicalVerse(textId: string, verseId: string) {
  const grantha = PRESEEDED_GRANTHAS.find((g) => g.id === textId);
  if (!grantha) return null;
  for (const ch of grantha.chapters || []) {
    const found = ch.verses.find((v) => v.id === verseId);
    if (found) {
      return {
        textTitle: grantha.title,
        chapterTitle: ch.chapterTitle,
        verse: found,
      };
    }
  }
  return null;
}

export const AdminReviewDashboard: React.FC<AdminReviewDashboardProps> = ({
  onNavigate,
}) => {
  const {
    user,
    authReady,
    effectiveRole,
    isOwner,
    isAdmin,
    isStaff,
    myRoleDoc,
    allRoles,
    publicReviewers,
    auditLog,
    twoPersonCheck,
    isSigningIn,
    signInWithGoogle,
    allSubmissions,
    allCorrections,
    localAiRecords,
    isItemInScope,
    reviewProofread,
    moderateCorrection,
    approveLocalAiRecord,
    setTwoPersonCheck,
    upsertRoleAssignment,
    toggleRoleActive,
    removeRoleAssignment,
  } = useAuthProofread();

  const [activeTab, setActiveTab] = useState<DashboardSubTab>("queue");

  // Queue filters & active selection
  const [statusFilter, setStatusFilter] = useState<"pending" | "approved" | "rejected" | "all">("pending");
  const [layerFilter, setLayerFilter] = useState<string>("all");
  const [langFilter, setLangFilter] = useState<string>("all");
  const [textFilter, setTextFilter] = useState<string>("all");
  const [sourceFilter, setSourceFilter] = useState<string>("all");
  const [dateFilter, setDateFilter] = useState<"all" | "7d" | "30d">("all");
  const [searchFilter, setSearchFilter] = useState<string>("");
  const [selectedItemKey, setSelectedItemKey] = useState<string | null>(null);

  // Item moderation editor state
  const [editedText, setEditedText] = useState<string>("");
  const [moderationNote, setModerationNote] = useState<string>("");
  const [actionBusy, setActionBusy] = useState<boolean>(false);
  const [actionBanner, setActionBanner] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  // Audit history filters
  const [historyActionFilter, setHistoryActionFilter] = useState<string>("all");
  const [historySearch, setHistorySearch] = useState<string>("");

  // Volunteer management form state
  const [volEmail, setVolEmail] = useState<string>("");
  const [volName, setVolName] = useState<string>("");
  const [volRole, setVolRole] = useState<StaffRoleType>("reviewer");
  const [volAllLangs, setVolAllLangs] = useState<boolean>(true);
  const [volLangs, setVolLangs] = useState<string[]>([]);
  const [volAllTexts, setVolAllTexts] = useState<boolean>(true);
  const [volTexts, setVolTexts] = useState<string[]>([]);
  const [volNote, setVolNote] = useState<string>("");
  const [volShowCredits, setVolShowCredits] = useState<boolean>(true);
  const [volActive, setVolActive] = useState<boolean>(true);
  const [volEditingEmail, setVolEditingEmail] = useState<string | null>(null);
  const [volBusy, setVolBusy] = useState<boolean>(false);
  const [volMsg, setVolMsg] = useState<{ type: "success" | "error"; text: string } | null>(
    null
  );

  const textTitleLookup = useMemo(() => {
    const m = new Map<string, string>();
    PRESEEDED_GRANTHAS.forEach((g) => m.set(g.id, g.title));
    return m;
  }, []);

  // Build unified queue items strictly filtered to caller's scope
  const unifiedItems = useMemo<UnifiedQueueItem[]>(() => {
    const items: UnifiedQueueItem[] = [];
    const seenSubmissionIds = new Set<string>();
    const corrById = new Map<string, CorrectionRecord>();
    allCorrections.forEach((c) => corrById.set(c.id, c));

    for (const sub of allSubmissions) {
      seenSubmissionIds.add(sub.id);
      const lang =
        sub.field === "englishTranslation" || sub.field === "commentaryNotes"
          ? "en"
          : "sa";
      if (!isItemInScope(sub.textId, lang)) continue;
      const mirrorCorr = corrById.get(sub.id);

      items.push({
        key: `sub::${sub.id}`,
        kind: "submission",
        id: sub.id,
        textId: sub.textId,
        textTitle: sub.textTitle || textTitleLookup.get(sub.textId) || sub.textId,
        verseId: sub.verseId,
        verseNumber: sub.verseNumber || sub.verseId,
        layer: sub.field,
        language: lang,
        status: sub.status,
        sourceType: mirrorCorr?.sourceType || "reader_suggestion",
        currentValue: sub.originalText,
        proposedValue: sub.proposedText,
        reason: sub.reason,
        submitterLabel: sub.submitterName || "Reader",
        submitterEmail: isAdmin ? sub.submitterEmail : undefined,
        approvals: sub.approvals || mirrorCorr?.approvals || [],
        editedByReviewer: mirrorCorr?.editedByReviewer,
        createdAtMs: toMillis(sub.createdAt),
        rawSubmission: sub,
      });
    }

    const seenAiComposite = new Set<string>();
    for (const corr of allCorrections) {
      seenAiComposite.add(
        `${corr.textId}::${corr.verseId}::${corr.layer}::${corr.language}::${corr.scriptVariant || ""}`
      );
      if (seenSubmissionIds.has(corr.id)) continue;
      if (!isItemInScope(corr.textId, corr.language)) continue;

      items.push({
        key: `corr::${corr.id}`,
        kind: "correction",
        id: corr.id,
        textId: corr.textId,
        textTitle: corr.textTitle || textTitleLookup.get(corr.textId) || corr.textId,
        verseId: corr.verseId,
        verseNumber: corr.verseNumber || corr.verseId,
        layer: corr.layer,
        language: corr.language,
        scriptVariant: corr.scriptVariant,
        status: corr.status,
        sourceType: corr.sourceType || (corr.id.startsWith("ai__") ? "ai_generated" : "reader_suggestion"),
        currentValue: corr.oldValue || "",
        proposedValue: corr.newValue,
        reason: corr.reason,
        submitterLabel: corr.submitterName || (corr.id.startsWith("ai__") ? "AI Draft" : "Scholar / Reader"),
        approvals: corr.approvals || [],
        editedByReviewer: corr.editedByReviewer,
        createdAtMs: toMillis(corr.createdAt),
        rawCorrection: corr,
      });
    }

    for (const rec of localAiRecords) {
      const composite = `${rec.textId}::${rec.verseId}::${rec.analysisType}::${rec.targetLanguage}::${rec.scriptVariant || ""}`;
      if (seenAiComposite.has(composite)) continue;
      if (!isItemInScope(rec.textId, rec.targetLanguage)) continue;

      const canonical = lookupCanonicalVerse(rec.textId, rec.verseId);
      const val =
        rec.analysisType === "word_by_word" && rec.wordByWordItems?.length
          ? JSON.stringify(rec.wordByWordItems, null, 2)
          : rec.content;

      items.push({
        key: `local::${rec.key}`,
        kind: "local_ai",
        id: rec.key,
        textId: rec.textId,
        textTitle: canonical?.textTitle || textTitleLookup.get(rec.textId) || rec.textId,
        verseId: rec.verseId,
        verseNumber: canonical?.verse.number || rec.verseId,
        layer: rec.analysisType,
        language: rec.targetLanguage,
        scriptVariant: rec.scriptVariant,
        status: "pending",
        sourceType: "ai_generated",
        currentValue: canonical?.verse.englishTranslation || canonical?.verse.mulaSanskrit || "",
        proposedValue: val,
        reason: "Unreviewed AI output from reader session",
        submitterLabel: "AI Draft (Session)",
        approvals: [],
        createdAtMs: toMillis(rec.updatedAt),
        rawLocalAi: rec,
      });
    }

    return items.sort((a, b) => {
      if (a.status === "pending" && b.status !== "pending") return -1;
      if (a.status !== "pending" && b.status === "pending") return 1;
      return b.createdAtMs - a.createdAtMs;
    });
  }, [allSubmissions, allCorrections, localAiRecords, isItemInScope, isAdmin, textTitleLookup]);

  const filteredItems = useMemo(() => {
    const now = Date.now();
    const q = searchFilter.trim().toLowerCase();

    return unifiedItems.filter((it) => {
      if (statusFilter !== "all" && it.status !== statusFilter) return false;
      if (layerFilter !== "all" && it.layer !== layerFilter) return false;
      if (langFilter !== "all" && it.language !== langFilter) return false;
      if (textFilter !== "all" && it.textId !== textFilter) return false;
      if (sourceFilter !== "all" && it.sourceType !== sourceFilter) return false;
      if (dateFilter === "7d" && it.createdAtMs && now - it.createdAtMs > 7 * 86400_000) {
        return false;
      }
      if (dateFilter === "30d" && it.createdAtMs && now - it.createdAtMs > 30 * 86400_000) {
        return false;
      }
      if (q) {
        const hay = [
          it.textTitle,
          it.textId,
          it.verseNumber,
          it.submitterLabel,
          isAdmin ? it.submitterEmail || "" : "",
          it.proposedValue,
        ]
          .join(" ")
          .toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [
    unifiedItems,
    statusFilter,
    layerFilter,
    langFilter,
    textFilter,
    sourceFilter,
    dateFilter,
    searchFilter,
    isAdmin,
  ]);

  const activeItem = useMemo(() => {
    if (filteredItems.length === 0) return null;
    const found = filteredItems.find((x) => x.key === selectedItemKey);
    return found || filteredItems[0];
  }, [filteredItems, selectedItemKey]);

  useEffect(() => {
    if (activeItem) {
      setEditedText(activeItem.proposedValue);
      setModerationNote("");
    } else {
      setEditedText("");
      setModerationNote("");
    }
  }, [activeItem?.key]);

  const canonicalContext = useMemo(() => {
    if (!activeItem) return null;
    return lookupCanonicalVerse(activeItem.textId, activeItem.verseId);
  }, [activeItem]);

  const isEditedFromProposed = Boolean(
    activeItem && editedText.trim() !== activeItem.proposedValue.trim()
  );

  const alreadyApprovedByMe = Boolean(
    user && activeItem?.approvals.includes(user.uid)
  );

  const advanceToNext = (skipKey: string) => {
    const idx = filteredItems.findIndex((i) => i.key === skipKey);
    if (idx === -1 || filteredItems.length <= 1) {
      setSelectedItemKey(null);
      return;
    }
    const next = filteredItems[(idx + 1) % filteredItems.length];
    setSelectedItemKey(next.key);
  };

  const handleModerate = async (mode: "approve" | "edit_and_approve" | "reject") => {
    if (!activeItem) return;
    if (mode === "reject" && !moderationNote.trim()) {
      setActionBanner({
        type: "error",
        text: "Please enter a clear scholarly reason before rejecting an item.",
      });
      return;
    }
    if (mode !== "reject" && !editedText.trim()) {
      setActionBanner({
        type: "error",
        text: "Approved text cannot be empty.",
      });
      return;
    }

    setActionBusy(true);
    setActionBanner(null);
    const finalTextArg = mode === "edit_and_approve" ? editedText : activeItem.proposedValue;

    try {
      let outcome;
      if (activeItem.kind === "submission" && activeItem.rawSubmission) {
        outcome = await reviewProofread({
          submission: activeItem.rawSubmission,
          decision: mode === "reject" ? "rejected" : "approved",
          finalText: finalTextArg,
          reviewerNote: moderationNote.trim() || undefined,
        });
      } else if (activeItem.kind === "correction" && activeItem.rawCorrection) {
        outcome = await moderateCorrection({
          correction: activeItem.rawCorrection,
          decision: mode === "reject" ? "rejected" : "approved",
          finalText: finalTextArg,
          reviewerNote: moderationNote.trim() || undefined,
        });
      } else if (activeItem.kind === "local_ai" && activeItem.rawLocalAi) {
        outcome = await approveLocalAiRecord({
          record: activeItem.rawLocalAi,
          decision: mode === "reject" ? "rejected" : "approved",
          finalText: finalTextArg,
          reviewerNote: moderationNote.trim() || undefined,
          oldValue: activeItem.currentValue,
          textTitle: activeItem.textTitle,
          verseNumber: activeItem.verseNumber,
        });
      }

      setActionBanner({
        type: "success",
        text:
          outcome === "first_approval"
            ? "First approval recorded (1 of 2). A second reviewer must approve before publishing live."
            : outcome === "rejected"
            ? "Item rejected and logged in the audit history."
            : mode === "edit_and_approve"
            ? "Edited, approved, and published live as Human-Reviewed."
            : "Approved and published live as Human-Reviewed.",
      });
      advanceToNext(activeItem.key);
    } catch (err: any) {
      setActionBanner({
        type: "error",
        text: err?.message || "Could not complete moderation action.",
      });
    } finally {
      setActionBusy(false);
    }
  };

  // Filtered audit history
  const filteredAuditLog = useMemo(() => {
    const q = historySearch.trim().toLowerCase();
    return auditLog.filter((entry) => {
      if (historyActionFilter !== "all" && entry.action !== historyActionFilter) {
        return false;
      }
      if (q) {
        const hay = [
          entry.itemId,
          entry.by,
          entry.action,
          entry.textId || "",
          entry.language || "",
          entry.note || "",
        ]
          .join(" ")
          .toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [auditLog, historyActionFilter, historySearch]);

  // Per-volunteer counts from auditLog + publicReviewers
  const volunteerStatsByRole = useMemo(() => {
    const stats = new Map<
      string,
      { approved: number; edited: number; rejected: number; lastAtMs: number }
    >();

    const bump = (
      key: string,
      field: "approved" | "edited" | "rejected",
      atMs: number
    ) => {
      const k = key.toLowerCase();
      const prev = stats.get(k) || { approved: 0, edited: 0, rejected: 0, lastAtMs: 0 };
      prev[field] += 1;
      if (atMs > prev.lastAtMs) prev.lastAtMs = atMs;
      stats.set(k, prev);
    };

    for (const log of auditLog) {
      const ms = toMillis(log.at);
      if (log.action === "approve" || log.action === "first_approve") {
        bump(log.by, "approved", ms);
        bump(log.byUid, "approved", ms);
      } else if (log.action === "edit_and_approve") {
        bump(log.by, "edited", ms);
        bump(log.byUid, "edited", ms);
      } else if (log.action === "reject") {
        bump(log.by, "rejected", ms);
        bump(log.byUid, "rejected", ms);
      }
    }

    return stats;
  }, [auditLog]);

  // Overall editorial statistics
  const editorialStats = useMemo(() => {
    const waiting = unifiedItems.filter((i) => i.status === "pending").length;
    const now = Date.now();
    const weekAgo = now - 7 * 86400_000;

    const modActions = auditLog.filter((l) =>
      ["approve", "edit_and_approve", "reject"].includes(l.action)
    );
    const reviewedThisWeek = modActions.filter((l) => toMillis(l.at) >= weekAgo).length;

    // Weekly buckets (last 6 weeks)
    const weeklyBuckets: { label: string; count: number }[] = [];
    for (let w = 5; w >= 0; w--) {
      const start = now - (w + 1) * 7 * 86400_000;
      const end = now - w * 7 * 86400_000;
      const count = modActions.filter((l) => {
        const ms = toMillis(l.at);
        return ms >= start && ms < end;
      }).length;
      const label = w === 0 ? "This week" : `${w}w ago`;
      weeklyBuckets.push({ label, count });
    }
    const maxWeekly = Math.max(1, ...weeklyBuckets.map((b) => b.count));

    // % of AI outputs accepted without edit
    const moderatedAi = unifiedItems.filter(
      (i) => i.sourceType === "ai_generated" && i.status !== "pending"
    );
    const aiApprovedWithoutEdit = moderatedAi.filter(
      (i) => i.status === "approved" && !i.editedByReviewer
    ).length;
    const aiCleanRate =
      moderatedAi.length > 0
        ? Math.round((aiApprovedWithoutEdit / moderatedAi.length) * 100)
        : null;

    // By Language & By Layer
    const byLang = new Map<
      string,
      { waiting: number; approved: number; rejected: number }
    >();
    const byLayer = new Map<
      string,
      { waiting: number; approved: number; rejected: number }
    >();

    for (const item of unifiedItems) {
      const lBucket = byLang.get(item.language) || { waiting: 0, approved: 0, rejected: 0 };
      if (item.status === "pending") lBucket.waiting++;
      else if (item.status === "approved") lBucket.approved++;
      else lBucket.rejected++;
      byLang.set(item.language, lBucket);

      const lyBucket = byLayer.get(item.layer) || { waiting: 0, approved: 0, rejected: 0 };
      if (item.status === "pending") lyBucket.waiting++;
      else if (item.status === "approved") lyBucket.approved++;
      else lyBucket.rejected++;
      byLayer.set(item.layer, lyBucket);
    }

    return {
      waiting,
      totalModerated: modActions.length,
      reviewedThisWeek,
      weeklyBuckets,
      maxWeekly,
      aiModeratedCount: moderatedAi.length,
      aiApprovedWithoutEdit,
      aiCleanRate,
      byLang: Array.from(byLang.entries()).sort(
        (a, b) =>
          b[1].waiting + b[1].approved - (a[1].waiting + a[1].approved)
      ),
      byLayer: Array.from(byLayer.entries()).sort(
        (a, b) =>
          b[1].waiting + b[1].approved - (a[1].waiting + a[1].approved)
      ),
    };
  }, [unifiedItems, auditLog]);

  const startEditRole = (roleRec: RoleAssignmentRecord) => {
    setVolEditingEmail(roleRec.email);
    setVolEmail(roleRec.email);
    setVolName(roleRec.displayName || "");
    setVolRole(roleRec.role);
    const hasAllLang = roleRec.languages.includes("all");
    setVolAllLangs(hasAllLang);
    setVolLangs(hasAllLang ? [] : roleRec.languages);
    const hasAllTxt = roleRec.texts.includes("all");
    setVolAllTexts(hasAllTxt);
    setVolTexts(hasAllTxt ? [] : roleRec.texts);
    setVolNote(roleRec.note || "");
    setVolShowCredits(roleRec.showInPublicCredits !== false);
    setVolActive(roleRec.active);
    setVolMsg(null);
  };

  const resetVolForm = () => {
    setVolEditingEmail(null);
    setVolEmail("");
    setVolName("");
    setVolRole("reviewer");
    setVolAllLangs(true);
    setVolLangs([]);
    setVolAllTexts(true);
    setVolTexts([]);
    setVolNote("");
    setVolShowCredits(true);
    setVolActive(true);
  };

  const handleSaveVolunteer = async (e: React.FormEvent) => {
    e.preventDefault();
    setVolMsg(null);
    setVolBusy(true);
    try {
      await upsertRoleAssignment({
        email: volEmail,
        displayName: volName,
        role: isOwner ? volRole : "reviewer",
        languages: volAllLangs || volLangs.length === 0 ? ["all"] : volLangs,
        texts: volAllTexts || volTexts.length === 0 ? ["all"] : volTexts,
        active: volActive,
        note: volNote,
        showInPublicCredits: volShowCredits,
      });
      setVolMsg({
        type: "success",
        text: `Saved role assignment for ${volEmail.trim().toLowerCase()}.`,
      });
      resetVolForm();
    } catch (err: any) {
      setVolMsg({
        type: "error",
        text: err?.message || "Failed to save role assignment.",
      });
    } finally {
      setVolBusy(false);
    }
  };

  // Auth / Role Gates
  if (!authReady) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-16 text-center text-sm font-serif text-[#6e5842]">
        Checking curator credentials…
      </div>
    );
  }

  if (!user) {
    return (
      <div className="max-w-xl mx-auto px-4 py-16 text-center space-y-5">
        <div className="rounded-2xl border border-[#bf953f]/35 bg-[#FFFDF8] p-8 space-y-4">
          <Lock className="w-8 h-8 text-[#8c6011] mx-auto" />
          <h1 className="text-2xl font-serif font-bold text-[#2D2319]">
            Scholarly Review Dashboard
          </h1>
          <p className="text-sm font-serif text-[#5c4731] leading-relaxed">
            Sign in with your verified Google account to access your volunteer review queue or
            editorial moderation tools.
          </p>
          <button
            type="button"
            disabled={isSigningIn}
            onClick={() => void signInWithGoogle()}
            className="inline-flex items-center gap-2 rounded-lg bg-[#8c6011] hover:bg-[#734d0c] text-white px-5 py-2.5 text-sm font-serif font-semibold cursor-pointer disabled:opacity-50"
          >
            <LogIn className="w-4 h-4" />
            <span>{isSigningIn ? "Signing in…" : "Sign in with Google"}</span>
          </button>
        </div>
      </div>
    );
  }

  if (!isStaff) {
    return (
      <div className="max-w-xl mx-auto px-4 py-14 text-center space-y-5">
        <div className="rounded-2xl border border-[#bf953f]/35 bg-[#FFFDF8] p-8 space-y-4">
          <ShieldCheck className="w-8 h-8 text-[#8c6011] mx-auto" />
          <h1 className="text-2xl font-serif font-bold text-[#2D2319]">
            Reviewer Access Required
          </h1>
          <p className="text-sm font-serif text-[#5c4731] leading-relaxed">
            Your signed-in account does not currently hold an active reviewer, admin, or owner
            assignment. Administrators can add volunteer reviewers by email in Firestore.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <button
              type="button"
              onClick={() => onNavigate?.("/reviewer-guide")}
              className="rounded-lg border border-[#bf953f]/40 bg-[#FAF5EC] px-4 py-2 text-xs font-serif font-semibold text-[#7A3E00] cursor-pointer"
            >
              Read Reviewer Guide
            </button>
            <button
              type="button"
              onClick={() => onNavigate?.("/reviewers")}
              className="rounded-lg border border-[#bf953f]/40 bg-white px-4 py-2 text-xs font-serif font-semibold text-[#5c4731] cursor-pointer"
            >
              View Acknowledgements
            </button>
          </div>
        </div>
      </div>
    );
  }

  const scopeLangLabel = isAdmin
    ? "All 23 languages"
    : myRoleDoc?.languages.includes("all")
    ? "All languages"
    : (myRoleDoc?.languages || []).map((c) => getLanguageSpec(c).englishName).join(", ");
  const scopeTextLabel = isAdmin
    ? "All texts"
    : myRoleDoc?.texts.includes("all")
    ? "All texts"
    : (myRoleDoc?.texts || []).map((id) => textTitleLookup.get(id) || id).join(", ");

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 space-y-5 text-[#2D2319]">
      {/* Dashboard Top Header */}
      <header className="rounded-xl border border-[#bf953f]/35 bg-[#FFFDF8] p-4 sm:p-5 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        <div className="space-y-1.5">
          <div className="flex flex-wrap items-center gap-2.5">
            <h1 className="text-xl sm:text-2xl font-serif font-bold text-[#2D2319] tracking-tight">
              Editorial Review Dashboard
            </h1>
            <span className="text-[11px] font-mono uppercase tracking-wider px-2 py-0.5 rounded border border-[#bf953f]/40 bg-[#FAF1E2] text-[#7A3E00]">
              {effectiveRole === "owner"
                ? "Owner"
                : effectiveRole === "admin"
                ? "Admin"
                : "Volunteer Reviewer"}
            </span>
          </div>
          <p className="text-xs font-serif text-[#5c4731]">
            Scope: <strong>{scopeLangLabel}</strong> · <strong>{scopeTextLabel}</strong> · Original
            canonical texts remain read-only.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          {isAdmin && (
            <label
              className="inline-flex items-center gap-2 rounded-lg border border-[#bf953f]/35 bg-[#FAF5EC] px-3 py-1.5 text-xs font-serif text-[#2D2319] cursor-pointer"
              title="When enabled, two distinct reviewers or admins must approve an item before it publishes live."
            >
              <input
                type="checkbox"
                checked={twoPersonCheck}
                onChange={(e) => void setTwoPersonCheck(e.target.checked)}
                className="accent-[#8c6011] w-3.5 h-3.5 cursor-pointer"
              />
              <span className="font-semibold">Two-person check</span>
              <span className="text-[10px] font-mono text-[#7a634a]">
                {twoPersonCheck ? "ON (2 reviewers)" : "OFF"}
              </span>
            </label>
          )}
          <button
            type="button"
            onClick={() => onNavigate?.("/reviewer-guide")}
            className="inline-flex items-center gap-1.5 rounded-lg border border-[#bf953f]/35 bg-white hover:bg-[#FAF1E2] px-3 py-1.5 text-xs font-serif font-semibold text-[#7A3E00] cursor-pointer"
          >
            <BookOpen className="w-3.5 h-3.5" />
            <span>Reviewer Guide</span>
          </button>
          <button
            type="button"
            onClick={() => onNavigate?.("/reviewers")}
            className="inline-flex items-center gap-1.5 rounded-lg border border-[#bf953f]/35 bg-white hover:bg-[#FAF1E2] px-3 py-1.5 text-xs font-serif font-semibold text-[#7A3E00] cursor-pointer"
          >
            <Award className="w-3.5 h-3.5" />
            <span>Acknowledgements</span>
          </button>
        </div>
      </header>

      {/* Sub-Navigation Tabs */}
      <nav
        aria-label="Review dashboard sections"
        className="flex flex-wrap items-center gap-1.5 border-b border-[#bf953f]/25 pb-2"
      >
        <button
          type="button"
          onClick={() => setActiveTab("queue")}
          className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-serif font-semibold transition cursor-pointer ${
            activeTab === "queue"
              ? "bg-[#8c6011] text-white"
              : "bg-[#FFFDF8] text-[#5c4731] border border-[#bf953f]/25 hover:bg-[#FAF1E2]"
          }`}
        >
          <Inbox className="w-3.5 h-3.5" />
          <span>Queue</span>
          <span className="ml-1 font-mono text-[11px] tabular-nums opacity-90">
            ({editorialStats.waiting})
          </span>
        </button>

        <button
          type="button"
          onClick={() => setActiveTab("history")}
          className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-serif font-semibold transition cursor-pointer ${
            activeTab === "history"
              ? "bg-[#8c6011] text-white"
              : "bg-[#FFFDF8] text-[#5c4731] border border-[#bf953f]/25 hover:bg-[#FAF1E2]"
          }`}
        >
          <History className="w-3.5 h-3.5" />
          <span>History</span>
        </button>

        {isAdmin && (
          <button
            type="button"
            onClick={() => setActiveTab("volunteers")}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-serif font-semibold transition cursor-pointer ${
              activeTab === "volunteers"
                ? "bg-[#8c6011] text-white"
                : "bg-[#FFFDF8] text-[#5c4731] border border-[#bf953f]/25 hover:bg-[#FAF1E2]"
            }`}
          >
            <Users className="w-3.5 h-3.5" />
            <span>Volunteers</span>
          </button>
        )}

        <button
          type="button"
          onClick={() => setActiveTab("statistics")}
          className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-serif font-semibold transition cursor-pointer ${
            activeTab === "statistics"
              ? "bg-[#8c6011] text-white"
              : "bg-[#FFFDF8] text-[#5c4731] border border-[#bf953f]/25 hover:bg-[#FAF1E2]"
          }`}
        >
          <BarChart3 className="w-3.5 h-3.5" />
          <span>Statistics</span>
        </button>
      </nav>

      {/* TAB 1: QUEUE */}
      {activeTab === "queue" && (
        <section className="space-y-4">
          {/* Filter Bar */}
          <div className="rounded-xl border border-[#bf953f]/30 bg-[#FAF5EC] p-3 flex flex-wrap items-center gap-2.5">
            <span className="inline-flex items-center gap-1 text-[11px] font-mono uppercase text-[#7A3E00]">
              <Filter className="w-3.5 h-3.5" />
              Filters
            </span>

            <select
              aria-label="Status filter"
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value as any)}
              className="rounded-md border border-[#bf953f]/35 bg-white px-2.5 py-1 text-xs font-serif text-[#2D2319]"
            >
              <option value="pending">Waiting review</option>
              <option value="approved">Approved</option>
              <option value="rejected">Rejected</option>
              <option value="all">All statuses</option>
            </select>

            <select
              aria-label="Layer filter"
              value={layerFilter}
              onChange={(e) => setLayerFilter(e.target.value)}
              className="rounded-md border border-[#bf953f]/35 bg-white px-2.5 py-1 text-xs font-serif text-[#2D2319]"
            >
              <option value="all">All layers</option>
              {Object.entries(LAYER_DISPLAY).map(([key, label]) => (
                <option key={key} value={key}>
                  {label}
                </option>
              ))}
            </select>

            <select
              aria-label="Language filter"
              value={langFilter}
              onChange={(e) => setLangFilter(e.target.value)}
              className="rounded-md border border-[#bf953f]/35 bg-white px-2.5 py-1 text-xs font-serif text-[#2D2319]"
            >
              <option value="all">All languages</option>
              {SCHEDULED_LANGUAGES.map((l) => (
                <option key={l.code} value={l.code}>
                  {l.englishName} ({l.code})
                </option>
              ))}
            </select>

            <select
              aria-label="Text filter"
              value={textFilter}
              onChange={(e) => setTextFilter(e.target.value)}
              className="rounded-md border border-[#bf953f]/35 bg-white px-2.5 py-1 text-xs font-serif text-[#2D2319] max-w-[200px]"
            >
              <option value="all">All texts</option>
              {PRESEEDED_GRANTHAS.map((g) => (
                <option key={g.id} value={g.id}>
                  {g.title}
                </option>
              ))}
            </select>

            <select
              aria-label="Source filter"
              value={sourceFilter}
              onChange={(e) => setSourceFilter(e.target.value)}
              className="rounded-md border border-[#bf953f]/35 bg-white px-2.5 py-1 text-xs font-serif text-[#2D2319]"
            >
              <option value="all">All sources</option>
              <option value="ai_generated">AI-Generated</option>
              <option value="reader_suggestion">Reader Suggestion</option>
              <option value="legacy_proofread">Legacy Proofread</option>
            </select>

            <select
              aria-label="Date filter"
              value={dateFilter}
              onChange={(e) => setDateFilter(e.target.value as any)}
              className="rounded-md border border-[#bf953f]/35 bg-white px-2.5 py-1 text-xs font-serif text-[#2D2319]"
            >
              <option value="all">Any date</option>
              <option value="7d">Last 7 days</option>
              <option value="30d">Last 30 days</option>
            </select>

            <input
              type="text"
              value={searchFilter}
              onChange={(e) => setSearchFilter(e.target.value)}
              placeholder={isAdmin ? "Filter submitter, email, or verse…" : "Filter submitter or verse…"}
              className="flex-1 min-w-[180px] rounded-md border border-[#bf953f]/35 bg-white px-2.5 py-1 text-xs font-serif text-[#2D2319]"
            />
          </div>

          {actionBanner && (
            <div
              className={`flex items-center justify-between gap-2 rounded-lg border px-3.5 py-2 text-xs font-serif ${
                actionBanner.type === "success"
                  ? "bg-emerald-50 border-emerald-300 text-emerald-900"
                  : "bg-red-50 border-red-300 text-red-900"
              }`}
            >
              <span className="flex items-center gap-2">
                {actionBanner.type === "success" ? (
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                ) : (
                  <AlertCircle className="w-4 h-4 shrink-0" />
                )}
                <span>{actionBanner.text}</span>
              </span>
              <button
                type="button"
                onClick={() => setActionBanner(null)}
                className="text-[11px] font-mono underline cursor-pointer"
              >
                Dismiss
              </button>
            </div>
          )}

          {filteredItems.length === 0 ? (
            <div className="rounded-xl border border-[#bf953f]/30 bg-[#FFFDF8] p-10 text-center space-y-2">
              <CheckCircle2 className="w-8 h-8 text-emerald-700 mx-auto" />
              <p className="font-serif font-bold text-[#2D2319]">
                No items match the selected filters
              </p>
              <p className="text-xs font-serif text-[#6e5842]">
                All waiting items in your assigned languages and texts have been reviewed.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
              {/* Left Column: Queue List */}
              <div className="lg:col-span-4 rounded-xl border border-[#bf953f]/30 bg-[#FFFDF8] divide-y divide-[#bf953f]/15 max-h-[760px] overflow-y-auto">
                {filteredItems.map((item) => {
                  const isSel = activeItem?.key === item.key;
                  const langSpec = getLanguageSpec(item.language);
                  const prov =
                    item.status === "approved"
                      ? getReviewStatusBadge("human_reviewed")
                      : getReviewStatusBadge("ai_generated");

                  return (
                    <button
                      key={item.key}
                      type="button"
                      onClick={() => setSelectedItemKey(item.key)}
                      className={`w-full text-left p-3 transition cursor-pointer ${
                        isSel
                          ? "bg-[#FAF1E2] border-l-4 border-l-[#8c6011]"
                          : "hover:bg-[#FAF5EC]/70"
                      }`}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <span className="text-xs font-serif font-bold text-[#2D2319] line-clamp-1">
                          {item.textTitle} · {item.verseNumber}
                        </span>
                        <span className="text-[10px] font-mono text-[#7a634a] shrink-0">
                          {langSpec.englishName}
                        </span>
                      </div>
                      <div className="mt-1 flex flex-wrap items-center gap-1.5 text-[10px] font-mono text-[#6e5842]">
                        <span>{LAYER_DISPLAY[item.layer] || item.layer}</span>
                        <span>·</span>
                        <span>
                          {item.sourceType === "ai_generated" ? "AI Output" : item.submitterLabel}
                        </span>
                        {item.approvals.length > 0 && item.status === "pending" && (
                          <span className="text-amber-800 font-semibold">
                            · {item.approvals.length}/2 check
                          </span>
                        )}
                      </div>
                      <div className="mt-1 flex items-center justify-between text-[10px] font-mono">
                        <span
                          className={
                            item.status === "approved"
                              ? "text-emerald-800 font-semibold"
                              : item.status === "rejected"
                              ? "text-red-800 font-semibold"
                              : "text-amber-800 font-semibold"
                          }
                        >
                          {item.status === "approved"
                            ? prov.shortLabel
                            : item.status === "rejected"
                            ? "Rejected"
                            : "Waiting review"}
                        </span>
                        <span className="text-[#8c7358]">
                          {formatShortDate(item.createdAtMs)}
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Right Column: Side-by-Side Item Review View */}
              {activeItem && (
                <div className="lg:col-span-8 rounded-xl border border-[#bf953f]/35 bg-[#FFFDF8] p-4 sm:p-5 space-y-4">
                  {/* Metadata Header */}
                  <div className="flex flex-wrap items-start justify-between gap-3 border-b border-[#bf953f]/20 pb-3">
                    <div>
                      <h2 className="text-lg font-serif font-bold text-[#2D2319]">
                        {activeItem.textTitle} — Verse {activeItem.verseNumber}
                      </h2>
                      <p className="text-xs font-mono text-[#6e5842] mt-0.5">
                        Layer: <strong>{LAYER_DISPLAY[activeItem.layer] || activeItem.layer}</strong>{" "}
                        · Language:{" "}
                        <strong>{getLanguageSpec(activeItem.language).englishName}</strong> · Source:{" "}
                        <strong>
                          {activeItem.sourceType === "ai_generated"
                            ? "AI-generated"
                            : activeItem.submitterLabel}
                        </strong>
                        {isAdmin && activeItem.submitterEmail && (
                          <span> ({activeItem.submitterEmail})</span>
                        )}
                      </p>
                    </div>
                    {twoPersonCheck && activeItem.status === "pending" && (
                      <div className="text-xs font-mono px-2.5 py-1 rounded border border-amber-300 bg-amber-50 text-amber-900 tabular-nums">
                        Two-person check: {activeItem.approvals.length}/2 approvals
                      </div>
                    )}
                  </div>

                  {/* Side-by-Side 3-Panel Inspection */}
                  {(() => {
                    const typo = resolveLanguageTypography(
                      activeItem.language as ScheduledLanguageCode,
                      activeItem.scriptVariant
                    );
                    const diffSegments = computeTokenDiff(
                      activeItem.currentValue,
                      editedText
                    );

                    return (
                      <div className="space-y-4">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                          {/* Original Read-Only Canonical Verse */}
                          <div className="rounded-lg border border-[#bf953f]/25 bg-[#FAF5EC] p-3 space-y-1.5">
                            <p className="text-[10px] font-mono uppercase tracking-wider text-[#7A3E00]">
                              Original Source Text (Read-only)
                            </p>
                            {canonicalContext ? (
                              <div className="space-y-1.5 text-sm text-[#2D2319]">
                                <p
                                  className="leading-relaxed whitespace-pre-line"
                                  style={{
                                    fontFamily: "'Tiro Devanagari Sanskrit', serif",
                                  }}
                                >
                                  {canonicalContext.verse.mulaSanskrit}
                                </p>
                                {canonicalContext.verse.englishTranslation && (
                                  <p className="text-xs font-serif text-[#5c4731] border-t border-[#bf953f]/15 pt-1.5">
                                    <strong>Canonical English:</strong>{" "}
                                    {canonicalContext.verse.englishTranslation}
                                  </p>
                                )}
                              </div>
                            ) : (
                              <p className="text-xs font-serif italic text-[#6e5842]">
                                Verse ID: {activeItem.verseId}
                              </p>
                            )}
                          </div>

                          {/* Current Stored Value & Inline Word/Char Diff */}
                          <div className="rounded-lg border border-[#bf953f]/25 bg-white p-3 space-y-1.5">
                            <p className="text-[10px] font-mono uppercase tracking-wider text-[#6e5842]">
                              Current Value &amp; Diff vs. Proposed
                            </p>
                            <div
                              dir={typo.dir}
                              lang={typo.lang}
                              style={{ fontFamily: typo.fontFamily }}
                              className="text-xs sm:text-sm leading-relaxed whitespace-pre-wrap text-[#2D2319] max-h-48 overflow-y-auto"
                            >
                              {diffSegments.length === 0 ? (
                                <span className="italic text-[#8c7358]">
                                  No baseline value (new entry)
                                </span>
                              ) : (
                                diffSegments.map((seg, idx) =>
                                  seg.type === "del" ? (
                                    <del
                                      key={idx}
                                      className="bg-red-100 text-red-900 line-through px-0.5 rounded"
                                    >
                                      {seg.text}
                                    </del>
                                  ) : seg.type === "add" ? (
                                    <ins
                                      key={idx}
                                      className="bg-emerald-100 text-emerald-900 underline px-0.5 rounded"
                                    >
                                      {seg.text}
                                    </ins>
                                  ) : (
                                    <span key={idx}>{seg.text}</span>
                                  )
                                )
                              )}
                            </div>
                          </div>
                        </div>

                        {activeItem.reason && (
                          <p className="text-xs font-serif text-[#5c4731] bg-[#FAF5EC] border border-[#bf953f]/20 rounded-md px-3 py-1.5">
                            <strong>Note / Basis:</strong> {activeItem.reason}
                          </p>
                        )}

                        {/* Editable Proposed Value */}
                        <div className="space-y-1.5">
                          <div className="flex items-center justify-between">
                            <label
                              htmlFor="moderator-edit-textarea"
                              className="text-xs font-mono uppercase tracking-wider text-[#7A3E00]"
                            >
                              Proposed Value (Editable before approval)
                            </label>
                            {isEditedFromProposed && (
                              <span className="text-[10px] font-mono text-amber-800 font-semibold">
                                Modified from proposed draft
                              </span>
                            )}
                          </div>
                          <textarea
                            id="moderator-edit-textarea"
                            value={editedText}
                            onChange={(e) => setEditedText(e.target.value)}
                            dir={typo.dir}
                            lang={typo.lang}
                            rows={5}
                            style={{
                              fontFamily: typo.fontFamily,
                              lineHeight: typo.lineHeight,
                            }}
                            className="w-full rounded-lg border border-[#bf953f]/45 bg-white p-3 text-sm text-[#2D2319] focus:outline-none focus:ring-2 focus:ring-[#bf953f]/50"
                          />
                        </div>

                        {/* Reason / Rejection Explanation */}
                        <div className="space-y-1">
                          <label
                            htmlFor="moderator-reason-input"
                            className="text-xs font-mono text-[#6e5842]"
                          >
                            Editorial / Rejection Reason (required when rejecting)
                          </label>
                          <input
                            id="moderator-reason-input"
                            type="text"
                            value={moderationNote}
                            onChange={(e) => setModerationNote(e.target.value)}
                            placeholder="Cite grammar, lexicon, or commentary reason…"
                            className="w-full rounded-lg border border-[#bf953f]/35 bg-white px-3 py-2 text-xs font-serif text-[#2D2319] focus:outline-none focus:border-[#8c6011]"
                          />
                        </div>

                        {/* Action Buttons */}
                        <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-[#bf953f]/20">
                          <button
                            type="button"
                            disabled={actionBusy}
                            onClick={() => advanceToNext(activeItem.key)}
                            className="inline-flex items-center gap-1.5 rounded-lg border border-[#bf953f]/35 bg-white hover:bg-[#FAF1E2] px-3 py-2 text-xs font-serif font-semibold text-[#5c4731] cursor-pointer"
                          >
                            <SkipForward className="w-3.5 h-3.5" />
                            <span>Skip</span>
                          </button>

                          <div className="flex flex-wrap items-center gap-2">
                            <button
                              type="button"
                              disabled={actionBusy}
                              onClick={() => void handleModerate("reject")}
                              className="inline-flex items-center gap-1.5 rounded-lg border border-red-300 bg-red-50 hover:bg-red-100 px-3.5 py-2 text-xs font-serif font-semibold text-red-900 cursor-pointer disabled:opacity-50"
                            >
                              <X className="w-3.5 h-3.5" />
                              <span>Reject</span>
                            </button>

                            <button
                              type="button"
                              disabled={actionBusy || !isEditedFromProposed || alreadyApprovedByMe}
                              onClick={() => void handleModerate("edit_and_approve")}
                              className="inline-flex items-center gap-1.5 rounded-lg border border-[#bf953f]/50 bg-[#FAF1E2] hover:bg-[#f2e2c4] px-3.5 py-2 text-xs font-serif font-semibold text-[#7A3E00] cursor-pointer disabled:opacity-45"
                            >
                              <Edit3 className="w-3.5 h-3.5" />
                              <span>Edit &amp; Approve</span>
                            </button>

                            <button
                              type="button"
                              disabled={actionBusy || isEditedFromProposed || alreadyApprovedByMe}
                              onClick={() => void handleModerate("approve")}
                              className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-700 hover:bg-emerald-800 text-white px-4 py-2 text-xs font-serif font-semibold cursor-pointer disabled:opacity-45"
                            >
                              <Check className="w-3.5 h-3.5" />
                              <span>
                                {alreadyApprovedByMe
                                  ? "Awaiting 2nd Reviewer"
                                  : twoPersonCheck && activeItem.approvals.length === 0
                                  ? "1st Approve"
                                  : "Approve"}
                              </span>
                            </button>
                          </div>
                        </div>
                      </div>
                    );
                  })()}
                </div>
              )}
            </div>
          )}
        </section>
      )}

      {/* TAB 2: HISTORY (Immutable /auditLog) */}
      {activeTab === "history" && (
        <section className="space-y-4">
          <div className="rounded-xl border border-[#bf953f]/30 bg-[#FAF5EC] p-3 flex flex-wrap items-center gap-2.5">
            <span className="text-xs font-mono uppercase text-[#7A3E00]">Audit Log</span>
            <select
              aria-label="Filter history action"
              value={historyActionFilter}
              onChange={(e) => setHistoryActionFilter(e.target.value)}
              className="rounded-md border border-[#bf953f]/35 bg-white px-2.5 py-1 text-xs font-serif"
            >
              <option value="all">All actions</option>
              <option value="approve">Approve</option>
              <option value="first_approve">First approve (2-person)</option>
              <option value="edit_and_approve">Edit &amp; Approve</option>
              <option value="reject">Reject</option>
              <option value="role_add">Role added</option>
              <option value="role_update">Role updated</option>
              <option value="role_pause">Role paused</option>
              <option value="role_resume">Role resumed</option>
              <option value="role_remove">Role removed</option>
              <option value="two_person_toggle">Two-person toggle</option>
            </select>
            <input
              type="text"
              value={historySearch}
              onChange={(e) => setHistorySearch(e.target.value)}
              placeholder="Search actor, item ID, text, or note…"
              className="flex-1 min-w-[200px] rounded-md border border-[#bf953f]/35 bg-white px-2.5 py-1 text-xs font-serif"
            />
          </div>

          <div className="rounded-xl border border-[#bf953f]/30 bg-[#FFFDF8] overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="border-b border-[#bf953f]/25 bg-[#FAF5EC] text-[11px] font-mono uppercase text-[#7A3E00]">
                  <th className="py-2.5 px-3">When</th>
                  <th className="py-2.5 px-3">Action</th>
                  <th className="py-2.5 px-3">By</th>
                  <th className="py-2.5 px-3">Item / Context</th>
                  <th className="py-2.5 px-3">Before → After</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#bf953f]/15">
                {filteredAuditLog.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="py-8 text-center font-serif text-[#6e5842]">
                      No audit events recorded yet.
                    </td>
                  </tr>
                ) : (
                  filteredAuditLog.map((entry) => (
                    <tr key={entry.id} className="hover:bg-[#FAF5EC]/50 align-top">
                      <td className="py-2.5 px-3 font-mono text-[11px] text-[#6e5842] whitespace-nowrap">
                        {formatDateTime(toMillis(entry.at))}
                      </td>
                      <td className="py-2.5 px-3 font-mono font-semibold text-[#2D2319] whitespace-nowrap">
                        {entry.action}
                      </td>
                      <td className="py-2.5 px-3 font-serif">
                        <div className="font-semibold text-[#2D2319]">{entry.by}</div>
                        <div className="text-[10px] font-mono text-[#7a634a]">
                          {entry.byRole}
                        </div>
                      </td>
                      <td className="py-2.5 px-3 font-mono text-[11px] text-[#4a3928]">
                        <div>{entry.itemId}</div>
                        {(entry.textId || entry.language) && (
                          <div className="text-[#8c7358]">
                            {[entry.textId, entry.language, entry.layer]
                              .filter(Boolean)
                              .join(" · ")}
                          </div>
                        )}
                        {entry.note && (
                          <div className="font-serif italic text-[#5c4731] mt-0.5">
                            Note: {entry.note}
                          </div>
                        )}
                      </td>
                      <td className="py-2.5 px-3 font-serif text-[11px] max-w-md">
                        <div className="line-clamp-2 text-[#7a634a]">
                          <strong>Before:</strong> {entry.before || "—"}
                        </div>
                        <div className="line-clamp-2 text-[#2D2319] mt-0.5">
                          <strong>After:</strong> {entry.after || "—"}
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </section>
      )}

      {/* TAB 3: VOLUNTEERS & ROLES (Owner & Admin Only) */}
      {activeTab === "volunteers" && isAdmin && (
        <section className="space-y-5">
          {/* Add / Edit Volunteer Form */}
          <form
            onSubmit={handleSaveVolunteer}
            className="rounded-xl border border-[#bf953f]/35 bg-[#FFFDF8] p-4 sm:p-5 space-y-4"
          >
            <div className="flex items-center justify-between border-b border-[#bf953f]/20 pb-2.5">
              <h2 className="text-base font-serif font-bold text-[#2D2319] flex items-center gap-2">
                <UserPlus className="w-4 h-4 text-[#8c6011]" />
                <span>
                  {volEditingEmail
                    ? `Edit Role Assignment (${volEditingEmail})`
                    : "Add Volunteer Reviewer or Staff Role"}
                </span>
              </h2>
              {volEditingEmail && (
                <button
                  type="button"
                  onClick={resetVolForm}
                  className="text-xs font-mono text-[#7A3E00] underline cursor-pointer"
                >
                  Cancel edit
                </button>
              )}
            </div>

            {volMsg && (
              <div
                className={`rounded-lg border px-3 py-2 text-xs font-serif ${
                  volMsg.type === "success"
                    ? "bg-emerald-50 border-emerald-300 text-emerald-900"
                    : "bg-red-50 border-red-300 text-red-900"
                }`}
              >
                {volMsg.text}
              </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              <div>
                <label className="block text-xs font-mono text-[#6e5842] mb-1">
                  Google Email (lower-case) *
                </label>
                <input
                  type="email"
                  required
                  disabled={Boolean(volEditingEmail)}
                  value={volEmail}
                  onChange={(e) => setVolEmail(e.target.value)}
                  placeholder="scholar@university.edu"
                  className="w-full rounded-lg border border-[#bf953f]/35 bg-white px-3 py-1.5 text-xs font-mono disabled:bg-[#FAF5EC]"
                />
              </div>

              <div>
                <label className="block text-xs font-mono text-[#6e5842] mb-1">
                  Public Display Name (for Acknowledgements)
                </label>
                <input
                  type="text"
                  value={volName}
                  onChange={(e) => setVolName(e.target.value)}
                  placeholder="Dr. Ananya Sen"
                  className="w-full rounded-lg border border-[#bf953f]/35 bg-white px-3 py-1.5 text-xs font-serif"
                />
              </div>

              <div>
                <label className="block text-xs font-mono text-[#6e5842] mb-1">
                  Role *
                </label>
                <select
                  value={volRole}
                  onChange={(e) => setVolRole(e.target.value as StaffRoleType)}
                  disabled={!isOwner}
                  className="w-full rounded-lg border border-[#bf953f]/35 bg-white px-3 py-1.5 text-xs font-serif"
                >
                  <option value="reviewer">Volunteer Reviewer</option>
                  {isOwner && <option value="admin">Editorial Admin</option>}
                  {isOwner && <option value="owner">Site Owner</option>}
                </select>
                {!isOwner && (
                  <p className="text-[10px] font-serif text-[#7a634a] mt-0.5">
                    Only the Owner can assign Admin or Owner roles.
                  </p>
                )}
              </div>
            </div>

            {/* Languages Scope */}
            <div className="space-y-1.5">
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono text-[#6e5842]">Assigned Languages</span>
                <label className="inline-flex items-center gap-1.5 text-xs font-serif cursor-pointer">
                  <input
                    type="checkbox"
                    checked={volAllLangs}
                    onChange={(e) => setVolAllLangs(e.target.checked)}
                    className="accent-[#8c6011]"
                  />
                  <span>All 23 languages</span>
                </label>
              </div>
              {!volAllLangs && (
                <div className="flex flex-wrap gap-1.5 rounded-lg border border-[#bf953f]/25 bg-[#FAF5EC] p-2.5 max-h-36 overflow-y-auto">
                  {SCHEDULED_LANGUAGES.map((l) => {
                    const checked = volLangs.includes(l.code);
                    return (
                      <label
                        key={l.code}
                        className={`inline-flex items-center gap-1 px-2 py-1 rounded border text-[11px] font-serif cursor-pointer ${
                          checked
                            ? "bg-[#8c6011] text-white border-[#8c6011]"
                            : "bg-white text-[#4a3928] border-[#bf953f]/30"
                        }`}
                      >
                        <input
                          type="checkbox"
                          className="sr-only"
                          checked={checked}
                          onChange={() =>
                            setVolLangs((prev) =>
                              checked
                                ? prev.filter((x) => x !== l.code)
                                : [...prev, l.code]
                            )
                          }
                        />
                        <span>
                          {l.englishName} ({l.code})
                        </span>
                      </label>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Texts Scope */}
            <div className="space-y-1.5">
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono text-[#6e5842]">Assigned Texts</span>
                <label className="inline-flex items-center gap-1.5 text-xs font-serif cursor-pointer">
                  <input
                    type="checkbox"
                    checked={volAllTexts}
                    onChange={(e) => setVolAllTexts(e.target.checked)}
                    className="accent-[#8c6011]"
                  />
                  <span>All Vedānta texts</span>
                </label>
              </div>
              {!volAllTexts && (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-1.5 rounded-lg border border-[#bf953f]/25 bg-[#FAF5EC] p-2.5 max-h-44 overflow-y-auto">
                  {PRESEEDED_GRANTHAS.map((g) => {
                    const checked = volTexts.includes(g.id);
                    return (
                      <label
                        key={g.id}
                        className="inline-flex items-center gap-1.5 text-[11px] font-serif text-[#2D2319] cursor-pointer"
                      >
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={() =>
                            setVolTexts((prev) =>
                              checked ? prev.filter((x) => x !== g.id) : [...prev, g.id]
                            )
                          }
                          className="accent-[#8c6011]"
                        />
                        <span className="truncate">{g.title}</span>
                      </label>
                    );
                  })}
                </div>
              )}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-3 items-end">
              <div className="md:col-span-2">
                <label className="block text-xs font-mono text-[#6e5842] mb-1">
                  Private Admin Note (not shown publicly)
                </label>
                <input
                  type="text"
                  value={volNote}
                  onChange={(e) => setVolNote(e.target.value)}
                  placeholder="Specialty, institution, or assignment note…"
                  className="w-full rounded-lg border border-[#bf953f]/35 bg-white px-3 py-1.5 text-xs font-serif"
                />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2">
                <label className="inline-flex items-center gap-1.5 text-xs font-serif cursor-pointer">
                  <input
                    type="checkbox"
                    checked={volShowCredits}
                    onChange={(e) => setVolShowCredits(e.target.checked)}
                    className="accent-[#8c6011]"
                  />
                  <span>Credit on /reviewers</span>
                </label>

                <button
                  type="submit"
                  disabled={volBusy}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[#8c6011] hover:bg-[#734d0c] text-white px-4 py-2 text-xs font-serif font-semibold cursor-pointer disabled:opacity-50"
                >
                  <Check className="w-3.5 h-3.5" />
                  <span>{volEditingEmail ? "Save Changes" : "Save Role"}</span>
                </button>
              </div>
            </div>
          </form>

          {/* Existing Roles & Per-Volunteer Counts */}
          <div className="rounded-xl border border-[#bf953f]/30 bg-[#FFFDF8] overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="border-b border-[#bf953f]/25 bg-[#FAF5EC] text-[11px] font-mono uppercase text-[#7A3E00]">
                  <th className="py-2.5 px-3">Scholar / Email</th>
                  <th className="py-2.5 px-3">Role</th>
                  <th className="py-2.5 px-3">Languages</th>
                  <th className="py-2.5 px-3">Texts</th>
                  <th className="py-2.5 px-3">Activity (Appr / Edit / Rej)</th>
                  <th className="py-2.5 px-3">Status</th>
                  <th className="py-2.5 px-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#bf953f]/15">
                {allRoles.length === 0 ? (
                  <tr>
                    <td colSpan={7} className="py-8 text-center font-serif text-[#6e5842]">
                      No volunteer reviewers assigned yet. Add your first scholar above.
                    </td>
                  </tr>
                ) : (
                  allRoles.map((r) => {
                    const nameKey = (r.displayName || r.email.split("@")[0]).toLowerCase();
                    const pubMatch = publicReviewers.find(
                      (p) =>
                        p.displayName.toLowerCase() === nameKey &&
                        ((p.approvedCount || 0) + (p.editedCount || 0) + (p.rejectedCount || 0) > 0)
                    );
                    const auditMatch = volunteerStatsByRole.get(nameKey);
                    const approvedCnt = Math.max(
                      auditMatch?.approved || 0,
                      pubMatch?.approvedCount || 0
                    );
                    const editedCnt = Math.max(
                      auditMatch?.edited || 0,
                      pubMatch?.editedCount || 0
                    );
                    const rejectedCnt = Math.max(
                      auditMatch?.rejected || 0,
                      pubMatch?.rejectedCount || 0
                    );
                    const lastAtMs = Math.max(
                      auditMatch?.lastAtMs || 0,
                      toMillis(pubMatch?.lastActiveAt)
                    );
                    const canManageRow = isOwner || r.role === "reviewer";

                    return (
                      <tr key={r.email} className="hover:bg-[#FAF5EC]/50 align-top">
                        <td className="py-2.5 px-3">
                          <div className="font-serif font-bold text-[#2D2319]">
                            {r.displayName || "—"}
                          </div>
                          <div className="font-mono text-[11px] text-[#6e5842]">{r.email}</div>
                          {r.note && (
                            <div className="text-[11px] font-serif italic text-[#8c7358] mt-0.5">
                              {r.note}
                            </div>
                          )}
                        </td>
                        <td className="py-2.5 px-3 font-mono font-semibold text-[#7A3E00]">
                          {r.role}
                        </td>
                        <td className="py-2.5 px-3 font-serif">
                          {r.languages.includes("all")
                            ? "All 23"
                            : r.languages.map((c) => getLanguageSpec(c).englishName).join(", ")}
                        </td>
                        <td className="py-2.5 px-3 font-serif max-w-[180px]">
                          {r.texts.includes("all")
                            ? "All texts"
                            : r.texts.map((t) => textTitleLookup.get(t) || t).join(", ")}
                        </td>
                        <td className="py-2.5 px-3 font-mono tabular-nums">
                          <div>
                            <span className="text-emerald-800">{approvedCnt}</span> /{" "}
                            <span className="text-[#7A3E00]">{editedCnt}</span> /{" "}
                            <span className="text-red-800">{rejectedCnt}</span>
                          </div>
                          <div className="text-[10px] text-[#8c7358]">
                            Last active: {formatShortDate(lastAtMs)}
                          </div>
                        </td>
                        <td className="py-2.5 px-3 font-mono">
                          <span
                            className={
                              r.active
                                ? "text-emerald-800 font-semibold"
                                : "text-amber-800 font-semibold"
                            }
                          >
                            {r.active ? "Active" : "Paused"}
                          </span>
                        </td>
                        <td className="py-2.5 px-3 text-right whitespace-nowrap">
                          {canManageRow ? (
                            <div className="inline-flex items-center gap-1">
                              <button
                                type="button"
                                onClick={() => startEditRole(r)}
                                className="px-2 py-1 rounded border border-[#bf953f]/35 bg-white hover:bg-[#FAF1E2] text-[11px] font-mono text-[#7A3E00] cursor-pointer"
                              >
                                Edit
                              </button>
                              <button
                                type="button"
                                onClick={() => void toggleRoleActive(r.email, !r.active)}
                                title={r.active ? "Pause reviewer" : "Resume reviewer"}
                                className="p-1.5 rounded border border-[#bf953f]/35 bg-white hover:bg-[#FAF1E2] text-[#7A3E00] cursor-pointer"
                              >
                                {r.active ? (
                                  <Pause className="w-3.5 h-3.5" />
                                ) : (
                                  <Play className="w-3.5 h-3.5" />
                                )}
                              </button>
                              <button
                                type="button"
                                onClick={() => void removeRoleAssignment(r.email)}
                                title="Remove role assignment"
                                className="p-1.5 rounded border border-red-200 bg-red-50 hover:bg-red-100 text-red-800 cursor-pointer"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          ) : (
                            <span className="text-[10px] font-mono text-[#8c7358]">
                              Owner-managed
                            </span>
                          )}
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>
        </section>
      )}

      {/* TAB 4: STATISTICS */}
      {activeTab === "statistics" && (
        <section className="space-y-5">
          {/* KPI Strip */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="rounded-xl border border-[#bf953f]/30 bg-[#FFFDF8] p-4 space-y-1">
              <p className="text-[11px] font-mono uppercase tracking-wider text-[#6e5842]">
                Items Waiting
              </p>
              <p className="text-3xl font-serif font-bold text-[#7A3E00] tabular-nums">
                {editorialStats.waiting}
              </p>
              <p className="text-xs font-serif text-[#8c7358]">
                Pending in current scope
              </p>
            </div>

            <div className="rounded-xl border border-[#bf953f]/30 bg-[#FFFDF8] p-4 space-y-1">
              <p className="text-[11px] font-mono uppercase tracking-wider text-[#6e5842]">
                Reviewed This Week
              </p>
              <p className="text-3xl font-serif font-bold text-[#2D2319] tabular-nums">
                {editorialStats.reviewedThisWeek}
              </p>
              <p className="text-xs font-serif text-[#8c7358]">
                Last 7 days ({editorialStats.totalModerated} total logged)
              </p>
            </div>

            <div className="rounded-xl border border-[#bf953f]/30 bg-[#FFFDF8] p-4 space-y-1">
              <p className="text-[11px] font-mono uppercase tracking-wider text-[#6e5842]">
                AI Accepted Without Edit
              </p>
              <p className="text-3xl font-serif font-bold text-emerald-800 tabular-nums">
                {editorialStats.aiCleanRate !== null
                  ? `${editorialStats.aiCleanRate}%`
                  : "—"}
              </p>
              <p className="text-xs font-serif text-[#8c7358]">
                {editorialStats.aiModeratedCount > 0
                  ? `${editorialStats.aiApprovedWithoutEdit} of ${editorialStats.aiModeratedCount} checked AI items`
                  : "No checked AI items yet"}
              </p>
            </div>

            <div className="rounded-xl border border-[#bf953f]/30 bg-[#FFFDF8] p-4 space-y-1">
              <p className="text-[11px] font-mono uppercase tracking-wider text-[#6e5842]">
                Active Volunteer Credits
              </p>
              <p className="text-3xl font-serif font-bold text-[#2D2319] tabular-nums">
                {publicReviewers.filter((r) => r.active).length}
              </p>
              <p className="text-xs font-serif text-[#8c7358]">
                Published on /reviewers
              </p>
            </div>
          </div>

          {/* Reviewed per Week */}
          <div className="rounded-xl border border-[#bf953f]/30 bg-[#FFFDF8] p-4 sm:p-5 space-y-3">
            <h2 className="text-base font-serif font-bold text-[#2D2319]">
              Items Reviewed per Week (Last 6 Weeks)
            </h2>
            <div className="space-y-2">
              {editorialStats.weeklyBuckets.map((b) => (
                <div key={b.label} className="flex items-center gap-3 text-xs">
                  <span className="w-20 font-mono text-[#6e5842] shrink-0">{b.label}</span>
                  <div className="flex-1 h-4 rounded bg-[#FAF5EC] border border-[#bf953f]/20 overflow-hidden">
                    <div
                      className="h-full bg-[#8c6011]"
                      style={{
                        width: `${Math.round((b.count / editorialStats.maxWeekly) * 100)}%`,
                      }}
                    />
                  </div>
                  <span className="w-10 text-right font-mono font-semibold tabular-nums text-[#2D2319]">
                    {b.count}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Breakdown Tables */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <div className="rounded-xl border border-[#bf953f]/30 bg-[#FFFDF8] p-4 space-y-3">
              <h3 className="text-base font-serif font-bold text-[#2D2319]">
                Breakdown by Language
              </h3>
              <table className="w-full text-left text-xs border-collapse">
                <thead>
                  <tr className="border-b border-[#bf953f]/20 font-mono text-[11px] text-[#7A3E00]">
                    <th className="py-1.5">Language</th>
                    <th className="py-1.5 text-right">Waiting</th>
                    <th className="py-1.5 text-right">Approved</th>
                    <th className="py-1.5 text-right">Rejected</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#bf953f]/10">
                  {editorialStats.byLang.map(([code, counts]) => (
                    <tr key={code}>
                      <td className="py-1.5 font-serif text-[#2D2319]">
                        {getLanguageSpec(code).englishName}{" "}
                        <span className="font-mono text-[10px] text-[#8c7358]">({code})</span>
                      </td>
                      <td className="py-1.5 text-right font-mono tabular-nums text-amber-800">
                        {counts.waiting}
                      </td>
                      <td className="py-1.5 text-right font-mono tabular-nums text-emerald-800">
                        {counts.approved}
                      </td>
                      <td className="py-1.5 text-right font-mono tabular-nums text-red-800">
                        {counts.rejected}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="rounded-xl border border-[#bf953f]/30 bg-[#FFFDF8] p-4 space-y-3">
              <h3 className="text-base font-serif font-bold text-[#2D2319]">
                Breakdown by Layer
              </h3>
              <table className="w-full text-left text-xs border-collapse">
                <thead>
                  <tr className="border-b border-[#bf953f]/20 font-mono text-[11px] text-[#7A3E00]">
                    <th className="py-1.5">Study Layer</th>
                    <th className="py-1.5 text-right">Waiting</th>
                    <th className="py-1.5 text-right">Approved</th>
                    <th className="py-1.5 text-right">Rejected</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#bf953f]/10">
                  {editorialStats.byLayer.map(([layer, counts]) => (
                    <tr key={layer}>
                      <td className="py-1.5 font-serif text-[#2D2319]">
                        {LAYER_DISPLAY[layer] || layer}
                      </td>
                      <td className="py-1.5 text-right font-mono tabular-nums text-amber-800">
                        {counts.waiting}
                      </td>
                      <td className="py-1.5 text-right font-mono tabular-nums text-emerald-800">
                        {counts.approved}
                      </td>
                      <td className="py-1.5 text-right font-mono tabular-nums text-red-800">
                        {counts.rejected}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>
      )}
    </div>
  );
};
