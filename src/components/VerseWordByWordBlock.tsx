import React, { useEffect, useMemo, useRef, useState } from "react";
import {
  AlertTriangle,
  Check,
  ChevronDown,
  ChevronUp,
  Copy,
  Loader2,
  LogIn,
  PencilLine,
  RefreshCw,
  ShieldCheck,
  X,
} from "lucide-react";
import {
  DEFAULT_TRANSLATION_LANGUAGE,
  SCHEDULED_LANGUAGES,
  ScheduledLanguageCode,
  getLanguageSpec,
  resolveLanguageTypography,
} from "../config/scheduledLanguages";
import {
  MEANING_NOT_AVAILABLE_MESSAGE,
  StoredAnalysisRecord,
  WordByWordItem,
  fetchWordByWordGloss,
  getCachedRecord,
  sanitizeClientErrorMessage,
} from "../services/multilingualLibraryService";
import { useAuthProofread } from "../context/AuthProofreadContext";
import {
  AiProvenanceBadge,
  ProvenanceBadgeStatus,
} from "./AiProvenanceBadge";

interface VerseWordByWordBlockProps {
  textId: string;
  verseId: string;
  mulaSanskrit: string;
  /** Currently selected translation language (ALWAYS defaults to 'en' on new texts) */
  translationLang?: ScheduledLanguageCode;
  /** Optional script variant for multi-script Scheduled Languages */
  scriptVariant?: string;
  /** Optional handler to propagate language change back to the parent toolbar */
  onChangeTranslationLang?: (lang: ScheduledLanguageCode) => void;
  onChangeScriptVariant?: (variantId: string) => void;
  existingPadaccheda?: string;
  referenceEnglish?: string;
  contextTitle?: string;
  verseNumber?: string;
  tradition?: string;
  /** Optional transliterator from BharatiyaLipiContext for Indic mode */
  renderScript?: (devanagari: string) => string;
  /** Label for the Indic script toggle button (defaults to 'देव') */
  indicToggleLabel?: string;
  /** Controlled global expansion (e.g. from toolbar प्रतिपदार्थः toggle) */
  forceExpanded?: boolean;
  /** Start expanded on mount (defaults to false for clean lazy reading) */
  defaultExpanded?: boolean;
  /** Compact spacing for side-by-side comparison / simple reader */
  compact?: boolean;
}

function stripCommentaryLines(raw: string): string {
  return raw
    .split(/\r?\n/)
    .filter((line) => {
      const t = line.trim();
      return !/^(भाष्यम्|वृत्तिः|टीका|commentary|bh[āa][ṣs]ya|v[ṛr]tti)\s*:/i.test(t);
    })
    .join("\n")
    .trim();
}

function parseApprovedWordItems(raw: string | undefined): WordByWordItem[] | null {
  if (!raw?.trim()) return null;
  try {
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed) && parsed.length > 0) {
      const valid = parsed
        .filter(
          (x): x is WordByWordItem =>
            x &&
            typeof x.devanagari === "string" &&
            (typeof x.vernacular === "string" || typeof x.english === "string")
        )
        .map((x) => ({
          ...x,
          english: String(x.english || x.vernacular || "").trim() || "—",
          vernacular: String(x.vernacular || x.english || "").trim() || "—",
        }));
      return valid.length > 0 ? valid : null;
    }
  } catch {
    // ignore invalid JSON
  }
  return null;
}

/**
 * Interlinear Word-by-Word (प्रतिपदार्थः) Translation Component
 *
 * Root text only (sūtra, śloka, kārikā, mantra), three rows per word:
 *   - Top: English meaning (always shown)
 *   - Middle: Sanskrit word in reader's chosen script with Devanāgarī (active Lipi) / IAST switch
 *   - Bottom: Meaning in the reader's chosen language (shown ONLY when that language is not English)
 */
export const VerseWordByWordBlock: React.FC<VerseWordByWordBlockProps> = ({
  textId,
  verseId,
  mulaSanskrit,
  translationLang = DEFAULT_TRANSLATION_LANGUAGE,
  scriptVariant,
  onChangeTranslationLang,
  onChangeScriptVariant,
  existingPadaccheda,
  referenceEnglish,
  contextTitle,
  verseNumber,
  tradition,
  renderScript,
  indicToggleLabel = "देव",
  forceExpanded = false,
  defaultExpanded = false,
  compact = false,
}) => {
  const {
    user,
    canModerateItem,
    twoPersonCheck,
    enqueueAiGeneratedForReview,
    signInWithGoogle,
    isSigningIn,
    getApprovedReview,
    submitLayerReview,
  } = useAuthProofread();

  const [localExpanded, setLocalExpanded] = useState<boolean>(defaultExpanded);
  const isExpanded = forceExpanded || localExpanded;

  const [localLang, setLocalLang] = useState<ScheduledLanguageCode>(translationLang);
  const [localScriptVariant, setLocalScriptVariant] = useState<string | undefined>(
    scriptVariant
  );

  useEffect(() => {
    setLocalLang(translationLang);
    setLocalScriptVariant(scriptVariant);
  }, [translationLang, scriptVariant]);

  useEffect(() => {
    setLocalExpanded(defaultExpanded);
    if (!onChangeTranslationLang) {
      setLocalLang(DEFAULT_TRANSLATION_LANGUAGE);
      setLocalScriptVariant("latn");
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [textId]);

  const activeLang = onChangeTranslationLang ? translationLang : localLang;
  const activeSpec = getLanguageSpec(activeLang);
  const activeScriptVariant =
    (onChangeTranslationLang ? scriptVariant : localScriptVariant) ||
    activeSpec.defaultScript;
  const typo = resolveLanguageTypography(activeLang, activeScriptVariant);

  const approvedReview = getApprovedReview(
    textId,
    verseId,
    "word_by_word",
    activeLang,
    activeScriptVariant
  );
  const approvedItems = useMemo(
    () => parseApprovedWordItems(approvedReview?.text),
    [approvedReview?.text]
  );

  const [wordScript, setWordScript] = useState<"indic" | "iast">("indic");
  const [showGrammar, setShowGrammar] = useState<boolean>(false);
  const [copied, setCopied] = useState<boolean>(false);
  const [isEditing, setIsEditing] = useState<boolean>(false);
  const [draftItems, setDraftItems] = useState<WordByWordItem[]>([]);
  const [draftReason, setDraftReason] = useState<string>("");
  const [submittingReview, setSubmittingReview] = useState<boolean>(false);
  const [reviewFeedback, setReviewFeedback] = useState<{
    type: "success" | "error";
    message: string;
  } | null>(null);

  const containerRef = useRef<HTMLDivElement | null>(null);
  const [isVisible, setIsVisible] = useState<boolean>(false);

  const [record, setRecord] = useState<StoredAnalysisRecord | null>(() => {
    if (!mulaSanskrit?.trim()) return null;
    return getCachedRecord({
      textId,
      verseId,
      analysisType: "word_by_word",
      targetLanguage: activeLang,
      scriptVariant: activeScriptVariant,
      sourceText: mulaSanskrit,
    });
  });
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  // Lazy visibility detection so long chapters only fetch when scrolled near viewport
  useEffect(() => {
    if (!isExpanded) {
      setIsVisible(false);
      return;
    }
    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      setIsVisible(true);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setIsVisible(true);
          io.disconnect();
        }
      },
      { rootMargin: "220px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [isExpanded, textId, verseId, activeLang, activeScriptVariant]);

  const rootSanskrit = useMemo(
    () => stripCommentaryLines(mulaSanskrit || ""),
    [mulaSanskrit]
  );

  const loadGloss = async (forceRefresh = false) => {
    if (!rootSanskrit?.trim()) return;
    setLoading(true);
    setError(null);
    try {
      const rec = await fetchWordByWordGloss({
        textId,
        verseId,
        mulaSanskrit: rootSanskrit,
        targetLanguage: activeLang,
        scriptVariant: activeScriptVariant,
        existingPadaccheda,
        referenceEnglish,
        contextTitle,
        verseNumber,
        tradition,
        forceRefresh,
      });
      setRecord(rec);
      if (
        rec &&
        rec.reviewStatus === "ai_generated" &&
        rec.wordByWordItems &&
        rec.wordByWordItems.length > 0
      ) {
        void enqueueAiGeneratedForReview({
          textId,
          textTitle: contextTitle || textId,
          verseId,
          verseNumber: verseNumber || verseId,
          layer: "word_by_word",
          language: activeLang,
          scriptVariant: activeScriptVariant,
          oldValue: "",
          newValue: JSON.stringify(rec.wordByWordItems),
        });
      }
    } catch (err: any) {
      setError(sanitizeClientErrorMessage(err?.message, true));
    } finally {
      setLoading(false);
    }
  };

  // Sync cache or auto-fetch when expanded & visible
  useEffect(() => {
    setError(null);
    setIsEditing(false);
    setReviewFeedback(null);
    if (!rootSanskrit?.trim()) {
      setRecord(null);
      return;
    }
    if (approvedItems) return;

    const cached = getCachedRecord({
      textId,
      verseId,
      analysisType: "word_by_word",
      targetLanguage: activeLang,
      scriptVariant: activeScriptVariant,
      sourceText: rootSanskrit,
    });
    if (cached && cached.wordByWordItems && cached.wordByWordItems.length > 0) {
      setRecord(cached);
      return;
    }
    setRecord(null);
    if (isExpanded && isVisible) {
      void loadGloss(false);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [
    textId,
    verseId,
    activeLang,
    activeScriptVariant,
    rootSanskrit,
    isExpanded,
    isVisible,
    approvedReview?.id,
  ]);

  if (!rootSanskrit?.trim()) return null;

  const items: WordByWordItem[] = approvedItems || record?.wordByWordItems || [];
  const badgeStatus: ProvenanceBadgeStatus = approvedItems
    ? "human_reviewed"
    : "ai_unreviewed";
  const scheduledList = SCHEDULED_LANGUAGES.filter((l) => l.isScheduledIndian);
  const showBottomVernacular = activeLang !== "en";

  const handleLangSelect = (next: ScheduledLanguageCode) => {
    const nextSpec = getLanguageSpec(next);
    if (onChangeTranslationLang) {
      onChangeTranslationLang(next);
      onChangeScriptVariant?.(nextSpec.defaultScript);
    } else {
      setLocalLang(next);
      setLocalScriptVariant(nextSpec.defaultScript);
    }
  };

  const handleCopy = async () => {
    if (items.length === 0) return;
    const text = items
      .map((it) => {
        const w =
          wordScript === "iast"
            ? it.iast
            : renderScript
            ? renderScript(it.devanagari)
            : it.devanagari;
        const englishMeaning = it.english?.trim() || it.vernacular?.trim() || "—";
        const vernacularMeaning = it.vernacular?.trim() || englishMeaning;
        const gloss = showBottomVernacular
          ? `${englishMeaning} / ${vernacularMeaning}`
          : englishMeaning;
        return `${w}: ${gloss}`;
      })
      .join(" · ");
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // ignore clipboard errors
    }
  };

  const handleSubmitReview = async (approveImmediately: boolean) => {
    if (draftItems.length === 0) return;
    setSubmittingReview(true);
    setReviewFeedback(null);
    try {
      const cleaned = draftItems.map((it) => ({
        ...it,
        vernacular: it.vernacular.trim() || it.english?.trim() || "—",
        english: (it.english || it.vernacular || "").trim(),
      }));
      const res = await submitLayerReview({
        textId,
        textTitle: contextTitle || textId,
        verseId,
        verseNumber: verseNumber || verseId,
        layer: "word_by_word",
        language: activeLang,
        scriptVariant: activeScriptVariant,
        oldValue: JSON.stringify(items),
        newValue: JSON.stringify(cleaned),
        reason:
          draftReason.trim() ||
          `Scholar review of ${activeSpec.englishName} pratipadārtha`,
        approveImmediately,
      });
      setIsEditing(false);
      setDraftReason("");
      setReviewFeedback({
        type: "success",
        message:
          res.status === "approved"
            ? "Approved and published live as Human-Reviewed for all readers."
            : "Saved to the shared Review Queue (pending approval).",
      });
    } catch (err: any) {
      setReviewFeedback({
        type: "error",
        message: err?.message || "Could not submit pratipadārtha review.",
      });
    } finally {
      setSubmittingReview(false);
    }
  };

  // Quiet collapsed trigger when neither globally active nor opened for this verse
  if (!isExpanded) {
    return (
      <div className={compact ? "pt-1" : "pt-1.5"}>
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            setLocalExpanded(true);
          }}
          className="inline-flex items-center gap-1.5 text-xs font-serif font-semibold text-[#7A3E00] hover:text-[#2D2319] transition cursor-pointer group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#bf953f]/60 rounded py-1"
          title="Open interlinear Word-by-Word translation (प्रतिपदार्थः)"
        >
          <span className="border-b border-[#bf953f]/50 group-hover:border-[#7A3E00] pb-px">
            Word by Word
          </span>
          <span
            className="text-[#8c6011] font-normal text-[12px]"
            style={{ fontFamily: "'Tiro Devanagari Sanskrit', serif" }}
          >
            · प्रतिपदार्थः
          </span>
          <ChevronDown className="w-3.5 h-3.5 text-[#8c6011] group-hover:translate-y-0.5 transition-transform" />
        </button>
      </div>
    );
  }

  return (
    <section
      ref={containerRef}
      aria-label="Word by Word Interlinear Translation"
      onClick={(e) => e.stopPropagation()}
      className={`border-t border-[#bf953f]/25 ${
        compact ? "pt-3.5 mt-2.5 space-y-3" : "pt-4 mt-3 space-y-4"
      }`}
    >
      {/* Header Row: Title + Shared Badge on left, Language Selector + देव/IAST + Review & Approve on right */}
      <div className="flex flex-wrap items-center justify-between gap-2.5">
        <div className="flex flex-wrap items-center gap-2">
          <h4 className="font-serif font-bold text-[15px] sm:text-base text-[#2D2319] tracking-tight">
            Word by Word
          </h4>
          <span
            className="text-xs text-[#8c6011]"
            style={{ fontFamily: "'Tiro Devanagari Sanskrit', serif" }}
          >
            प्रतिपदार्थः
          </span>
          {items.length > 0 && !loading && (
            <>
              <span className="text-[11px] text-[#8c7358] font-mono">
                · {items.length} {items.length === 1 ? "word" : "words"}
              </span>
              <AiProvenanceBadge status={badgeStatus} size="xs" />
            </>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {/* Quick vernacular language selector for the gloss line above the words */}
          <select
            aria-label="Word-by-word gloss language"
            value={activeLang}
            onChange={(e) => handleLangSelect(e.target.value as ScheduledLanguageCode)}
            className="rounded-lg border border-[#bf953f]/35 bg-[#FFFDF8] px-2 py-1 text-[11px] font-serif font-semibold text-[#4a3928] hover:border-[#bf953f]/60 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#bf953f]/50 cursor-pointer"
          >
            <option value="en">English</option>
            <optgroup label="22 Scheduled Languages">
              {scheduledList.map((lang) => (
                <option key={lang.code} value={lang.code}>
                  {lang.englishName} ({lang.nativeName})
                </option>
              ))}
            </optgroup>
          </select>

          {/* Segmented Script Toggle: देव | IAST */}
          <div
            className="inline-flex items-center rounded-lg border border-[#bf953f]/35 bg-[#FAF5EC] p-0.5"
            role="group"
            aria-label="Sanskrit word script"
          >
            <button
              type="button"
              onClick={() => setWordScript("indic")}
              aria-pressed={wordScript === "indic"}
              style={{ fontFamily: "'Tiro Devanagari Sanskrit', serif" }}
              className={`px-2.5 py-0.5 rounded-md text-xs font-semibold transition cursor-pointer ${
                wordScript === "indic"
                  ? "bg-white text-[#7A3E00] shadow-xs border border-[#bf953f]/40"
                  : "text-[#7a634a] hover:text-[#2D2319]"
              }`}
              title="Show Sanskrit words in Devanāgarī / active Indic script"
            >
              {indicToggleLabel}
            </button>
            <button
              type="button"
              onClick={() => setWordScript("iast")}
              aria-pressed={wordScript === "iast"}
              className={`px-2.5 py-0.5 rounded-md text-[11px] font-serif font-semibold transition cursor-pointer ${
                wordScript === "iast"
                  ? "bg-white text-[#7A3E00] shadow-xs border border-[#bf953f]/40"
                  : "text-[#7a634a] hover:text-[#2D2319]"
              }`}
              title="Show Sanskrit words in Roman IAST transliteration"
            >
              IAST
            </button>
          </div>

          {items.length > 0 && !loading && (
            <>
              <button
                type="button"
                onClick={() => setShowGrammar((v) => !v)}
                aria-pressed={showGrammar}
                className={`px-2 py-1 rounded-md text-[11px] font-mono transition cursor-pointer border ${
                  showGrammar
                    ? "bg-[#FAF1E2] text-[#7A3E00] border-[#bf953f]/50 font-semibold"
                    : "bg-transparent text-[#7a634a] border-transparent hover:border-[#bf953f]/30 hover:text-[#2D2319]"
                }`}
                title="Toggle brief Pāṇinian grammatical tags below each word"
              >
                Gram.
              </button>
              <button
                type="button"
                onClick={() => {
                  setDraftItems(items.map((it) => ({ ...it })));
                  setReviewFeedback(null);
                  setIsEditing((v) => !v);
                }}
                className="inline-flex items-center gap-1 px-2 py-1 rounded-md border border-[#bf953f]/35 bg-[#FFFDF8] hover:bg-[#FAF1E2] text-[10px] font-mono font-semibold text-[#7A3E00] transition cursor-pointer"
                title="Review, edit, or approve word-by-word meanings in Firestore"
              >
                <PencilLine className="w-3 h-3" />
                <span>Review &amp; Approve</span>
              </button>
              <button
                type="button"
                onClick={handleCopy}
                className="p-1.5 rounded-md text-[#7a634a] hover:text-[#7A3E00] hover:bg-[#FAF1E2] transition cursor-pointer"
                title={copied ? "Copied word-by-word gloss" : "Copy word-by-word gloss"}
                aria-label="Copy word-by-word gloss"
              >
                {copied ? (
                  <Check className="w-3.5 h-3.5 text-emerald-700" />
                ) : (
                  <Copy className="w-3.5 h-3.5" />
                )}
              </button>
              {!approvedItems && (
                <button
                  type="button"
                  onClick={() => void loadGloss(true)}
                  className="p-1.5 rounded-md text-[#7a634a] hover:text-[#7A3E00] hover:bg-[#FAF1E2] transition cursor-pointer"
                  title="Regenerate word-by-word gloss"
                  aria-label="Regenerate word-by-word gloss"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                </button>
              )}
            </>
          )}

          {!forceExpanded && (
            <button
              type="button"
              onClick={() => setLocalExpanded(false)}
              className="p-1.5 rounded-md text-[#7a634a] hover:text-[#2D2319] hover:bg-[#FAF1E2] transition cursor-pointer"
              title="Hide Word by Word for this verse"
              aria-label="Hide Word by Word"
            >
              <ChevronUp className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>

      {/* Loading State */}
      {loading && (
        <div className="flex items-center gap-2 py-4 text-xs font-serif text-[#8c6011]">
          <Loader2 className="w-4 h-4 animate-spin shrink-0" />
          <span>
            Preparing word-by-word {activeSpec.englishName} gloss ({typo.scriptName})…
          </span>
        </div>
      )}

      {/* Error / Meaning Unavailable State */}
      {error && !loading && (
        sanitizeClientErrorMessage(error, true) === MEANING_NOT_AVAILABLE_MESSAGE ? (
          <div className="py-2 px-1 text-xs font-serif italic text-[#7a634a]">
            {MEANING_NOT_AVAILABLE_MESSAGE}
          </div>
        ) : (
          <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-xs text-red-900">
            <div className="flex items-center gap-1.5">
              <AlertTriangle className="w-3.5 h-3.5 text-red-600 shrink-0" />
              <span>{sanitizeClientErrorMessage(error, true)}</span>
            </div>
            <button
              type="button"
              onClick={() => void loadGloss(true)}
              className="px-2.5 py-1 rounded-md bg-white border border-red-300 text-red-800 font-semibold hover:bg-red-100 cursor-pointer"
            >
              Retry
            </button>
          </div>
        )
      )}

      {/* Review confirmation/error feedback */}
      {reviewFeedback && (
        <div
          className={`flex items-center justify-between gap-2 rounded-lg border px-2.5 py-1.5 text-[11px] font-serif ${
            reviewFeedback.type === "success"
              ? "bg-emerald-50 border-emerald-300 text-emerald-900"
              : "bg-red-50 border-red-300 text-red-900"
          }`}
        >
          <span>{reviewFeedback.message}</span>
          <button
            type="button"
            onClick={() => setReviewFeedback(null)}
            className="text-[10px] font-mono underline cursor-pointer"
          >
            Dismiss
          </button>
        </div>
      )}

      {/* Firestore-backed Review & Approve Drawer for Word-by-Word meanings */}
      {isEditing && !loading && (
        <div className="space-y-2.5 rounded-lg border border-[#bf953f]/40 bg-[#FAF5EC] p-3">
          {!user ? (
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-serif text-[#5c4731]">
              <span>
                Sign in with a verified Google account to review{" "}
                <strong>{activeSpec.englishName}</strong> word-by-word meanings.
              </span>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => setIsEditing(false)}
                  className="px-2 py-1 rounded-md border border-[#bf953f]/30 bg-white text-[11px] text-[#6e5842] cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  disabled={isSigningIn}
                  onClick={() => void signInWithGoogle()}
                  className="inline-flex items-center gap-1 px-3 py-1 rounded-md bg-[#8c6011] text-white text-[11px] font-semibold cursor-pointer disabled:opacity-50"
                >
                  <LogIn className="w-3 h-3" />
                  <span>{isSigningIn ? "Signing in…" : "Sign in"}</span>
                </button>
              </div>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2 max-h-64 overflow-y-auto pr-1">
                {draftItems.map((it, idx) => (
                  <div
                    key={`${idx}-${it.devanagari}`}
                    className="rounded-md border border-[#bf953f]/30 bg-white p-2 space-y-1"
                  >
                    <div className="flex items-baseline justify-between gap-1">
                      <span
                        className="text-sm font-semibold text-[#7A3E00]"
                        style={{ fontFamily: "'Tiro Devanagari Sanskrit', serif" }}
                      >
                        {it.devanagari}
                      </span>
                      <span className="text-[10px] font-serif italic text-[#8c7358]">
                        {it.iast}
                      </span>
                    </div>
                    <input
                      type="text"
                      value={it.english || it.vernacular || ""}
                      placeholder="English meaning"
                      onChange={(e) => {
                        const val = e.target.value;
                        setDraftItems((prev) =>
                          prev.map((row, rIdx) =>
                            rIdx === idx
                              ? {
                                  ...row,
                                  english: val,
                                  vernacular: !showBottomVernacular ? val : row.vernacular,
                                }
                              : row
                          )
                        );
                      }}
                      className="w-full rounded border border-[#bf953f]/35 bg-[#FFFDF8] px-1.5 py-0.5 text-xs text-[#2D2319] focus:outline-none focus:border-[#8c6011]"
                    />
                    {showBottomVernacular && (
                      <input
                        type="text"
                        value={it.vernacular || ""}
                        placeholder={`${activeSpec.englishName} meaning`}
                        dir={typo.dir}
                        lang={typo.lang}
                        style={{ fontFamily: typo.fontFamily }}
                        onChange={(e) => {
                          const val = e.target.value;
                          setDraftItems((prev) =>
                            prev.map((row, rIdx) =>
                              rIdx === idx
                                ? {
                                    ...row,
                                    vernacular: val,
                                  }
                                : row
                            )
                          );
                        }}
                        className="w-full rounded border border-[#bf953f]/35 bg-[#FFFDF8] px-1.5 py-0.5 text-xs text-[#5c4731] focus:outline-none focus:border-[#8c6011]"
                      />
                    )}
                  </div>
                ))}
              </div>
              <input
                type="text"
                value={draftReason}
                onChange={(e) => setDraftReason(e.target.value)}
                placeholder="Optional note or basis for word gloss corrections…"
                className="w-full rounded-md border border-[#bf953f]/35 bg-white px-2.5 py-1 text-[11px] font-serif text-[#4a3928] focus:outline-none focus:border-[#8c6011]"
              />
              <div className="flex flex-wrap items-center justify-end gap-1.5">
                <button
                  type="button"
                  disabled={submittingReview}
                  onClick={() => setIsEditing(false)}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md border border-[#bf953f]/30 bg-white text-[11px] text-[#6e5842] cursor-pointer"
                >
                  <X className="w-3 h-3" /> Cancel
                </button>
                <button
                  type="button"
                  disabled={submittingReview}
                  onClick={() => void handleSubmitReview(false)}
                  className="inline-flex items-center gap-1 px-3 py-1 rounded-md bg-[#8c6011] text-white text-[11px] font-semibold cursor-pointer disabled:opacity-50"
                >
                  {submittingReview && <Loader2 className="w-3 h-3 animate-spin" />}
                  <span>Submit for Approval</span>
                </button>
                {canModerateItem(textId, activeLang) && (
                  <button
                    type="button"
                    disabled={submittingReview}
                    onClick={() => void handleSubmitReview(true)}
                    className="inline-flex items-center gap-1 px-3 py-1 rounded-md bg-emerald-700 hover:bg-emerald-800 text-white text-[11px] font-semibold cursor-pointer disabled:opacity-50"
                  >
                    <ShieldCheck className="w-3 h-3" />
                    <span>{twoPersonCheck ? "1st Approve" : "Approve & Publish"}</span>
                  </button>
                )}
              </div>
            </>
          )}
        </div>
      )}

      {/* Open, Unboxed Interlinear Word Columns */}
      {!loading && !error && !isEditing && items.length > 0 && (
        <div
          className={`flex flex-wrap items-end ${
            compact ? "gap-x-5 gap-y-4 py-1" : "gap-x-7 gap-y-6 py-2"
          }`}
        >
          {items.map((item, idx) => {
            const displayWord =
              wordScript === "iast"
                ? item.iast || item.devanagari
                : renderScript
                ? renderScript(item.devanagari)
                : item.devanagari;

            const topEnglishMeaning =
              item.english?.trim() || item.vernacular?.trim() || "—";
            const bottomVernacularMeaning =
              item.vernacular?.trim() || topEnglishMeaning;

            return (
              <div
                key={`${idx}-${item.devanagari}`}
                title={
                  item.grammar
                    ? `${item.devanagari} (${item.iast}) — ${item.grammar}`
                    : `${item.devanagari} (${item.iast})`
                }
                className="inline-flex flex-col items-center text-center max-w-[190px] pb-1 border-b border-transparent hover:border-[#bf953f]/45 transition-colors"
              >
                {/* ROW 1 (TOP): English meaning (always displayed) */}
                <span
                  lang="en"
                  className="text-[#1F1914] font-serif font-medium leading-snug mb-1"
                  style={{
                    fontSize: `${compact ? 0.78 : 0.84}rem`,
                    lineHeight: 1.35,
                  }}
                >
                  {topEnglishMeaning}
                </span>

                {/* ROW 2 (MIDDLE): Sanskrit word in reader's chosen script with Devanāgarī / IAST switch */}
                <span
                  lang={wordScript === "iast" ? "sa-Latn" : "sa"}
                  className={
                    wordScript === "iast"
                      ? `text-[#7A3E00] font-serif italic leading-tight ${
                          compact ? "text-[17px]" : "text-[19px] sm:text-[21px]"
                        }`
                      : `text-[#7A3E00] font-indic leading-tight ${
                          compact ? "text-[20px]" : "text-[22px] sm:text-[25px]"
                        }`
                  }
                  style={
                    wordScript === "indic" && !renderScript
                      ? {
                          fontFamily:
                            "'Tiro Devanagari Sanskrit', 'Noto Serif Devanagari', serif",
                        }
                      : undefined
                  }
                >
                  {displayWord}
                </span>

                {/* ROW 3 (BOTTOM): Meaning in reader's chosen language (shown ONLY when that language is not English) */}
                {showBottomVernacular && (
                  <span
                    dir={typo.dir}
                    lang={typo.lang}
                    className="mt-1 text-[#5C4731] font-medium leading-snug"
                    style={{
                      fontFamily: typo.fontFamily,
                      fontSize: `${(compact ? 0.72 : 0.78) * typo.fontSizeScale}rem`,
                      lineHeight: activeLang === "ur" ? 1.85 : 1.35,
                    }}
                  >
                    {bottomVernacularMeaning}
                  </span>
                )}

                {/* Per-word provenance micro-badge on every machine-filled meaning */}
                {badgeStatus === "ai_unreviewed" && (
                  <AiProvenanceBadge
                    status="ai_unreviewed"
                    size="micro"
                    className="mt-1 opacity-80"
                  />
                )}

                {/* OPTIONAL: Pāṇinian grammatical tag when toggled on */}
                {showGrammar && item.grammar && (
                  <span className="mt-0.5 text-[10px] font-mono text-[#8c7358] leading-tight">
                    {item.grammar}
                  </span>
                )}
              </div>
            );
          })}
        </div>
      )}

      {/* Optional scholarly uncertainty note */}
      {!loading && !error && !approvedItems && record?.uncertaintyFlag && (
        <p className="text-[11px] text-amber-900 bg-amber-50/80 border-l-2 border-amber-400 pl-2.5 py-1">
          <strong>Scholarly Note:</strong> {record.uncertaintyFlag}
        </p>
      )}
    </section>
  );
};
