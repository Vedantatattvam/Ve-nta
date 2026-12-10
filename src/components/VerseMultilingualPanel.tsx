import React, { useEffect, useRef, useState } from "react";
import {
  Copy,
  Check,
  RefreshCw,
  AlertTriangle,
  Sparkles,
  Loader2,
  PencilLine,
  ShieldCheck,
  X,
  LogIn,
} from "lucide-react";
import {
  ScheduledLanguageCode,
  getLanguageSpec,
  resolveLanguageTypography,
} from "../config/scheduledLanguages";
import {
  MEANING_NOT_AVAILABLE_MESSAGE,
  StoredAnalysisRecord,
  fetchSanskritAnalysis,
  fetchScholarlyTranslation,
  getCachedRecord,
  sanitizeClientErrorMessage,
} from "../services/multilingualLibraryService";
import { useAuthProofread } from "../context/AuthProofreadContext";
import {
  AiProvenanceBadge,
  ProvenanceBadgeStatus,
} from "./AiProvenanceBadge";
import { GlossaryAutoText } from "./GlossaryHover";

interface VerseMultilingualTranslationBlockProps {
  textId: string;
  verseId: string;
  sourceText: string;
  sourceLanguageLabel: string;
  /** True when the original repository text itself is English */
  isEnglishOriginal?: boolean;
  /** Curated English translation from the repository (shown by default when translationLang === 'en') */
  curatedEnglish?: string;
  translationLang: ScheduledLanguageCode;
  scriptVariant?: string;
  contextTitle?: string;
  verseNumber?: string;
  tradition?: string;
  /** Show compact styling (e.g. Simple Reader) */
  compact?: boolean;
}

/**
 * Displays the translation for a single verse/passage in the user's selected language
 * (English permanent default; all 22 Scheduled Languages supported on demand with
 * standardized typography, RTL direction, caching, shared AI provenance badge,
 * and Firestore-backed scholar Review & Approve workflow).
 */
export const VerseMultilingualTranslationBlock: React.FC<
  VerseMultilingualTranslationBlockProps
> = ({
  textId,
  verseId,
  sourceText,
  sourceLanguageLabel,
  isEnglishOriginal = false,
  curatedEnglish,
  translationLang,
  scriptVariant,
  contextTitle,
  verseNumber,
  tradition,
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

  const spec = getLanguageSpec(translationLang);
  const resolvedVariant = scriptVariant || spec.defaultScript;
  const typo = resolveLanguageTypography(translationLang, resolvedVariant);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [isVisible, setIsVisible] = useState(false);

  const approvedReview = getApprovedReview(
    textId,
    verseId,
    "translation",
    translationLang,
    resolvedVariant
  );

  const [record, setRecord] = useState<StoredAnalysisRecord | null>(() => {
    if (translationLang === "en" && curatedEnglish?.trim()) return null;
    return getCachedRecord({
      textId,
      verseId,
      analysisType: "translation",
      targetLanguage: translationLang,
      scriptVariant: resolvedVariant,
      sourceText,
    });
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [draftText, setDraftText] = useState("");
  const [draftReason, setDraftReason] = useState("");
  const [submittingReview, setSubmittingReview] = useState(false);
  const [reviewFeedback, setReviewFeedback] = useState<{
    type: "success" | "error";
    message: string;
  } | null>(null);

  // Lazy visibility detection so long chapters only call API for visible verses
  useEffect(() => {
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
      { rootMargin: "200px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [textId, verseId, translationLang, resolvedVariant]);

  const loadTranslation = async (forceRefresh = false) => {
    if (!sourceText.trim()) return;
    if (translationLang === "en" && isEnglishOriginal) return;
    if (translationLang === "en" && curatedEnglish?.trim() && !forceRefresh) return;

    setLoading(true);
    setError(null);
    try {
      const rec = await fetchScholarlyTranslation({
        textId,
        verseId,
        sourceText,
        sourceLanguage: sourceLanguageLabel,
        referenceEnglish: curatedEnglish,
        targetLanguage: translationLang,
        scriptVariant: resolvedVariant,
        contextTitle,
        verseNumber,
        tradition,
        forceRefresh,
      });
      setRecord(rec);
      if (rec && rec.reviewStatus === "ai_generated" && rec.content?.trim()) {
        void enqueueAiGeneratedForReview({
          textId,
          textTitle: contextTitle || textId,
          verseId,
          verseNumber: verseNumber || verseId,
          layer: "translation",
          language: translationLang,
          scriptVariant: resolvedVariant,
          oldValue: curatedEnglish || "",
          newValue: rec.content,
        });
      }
    } catch (err: any) {
      setError(sanitizeClientErrorMessage(err?.message, true));
    } finally {
      setLoading(false);
    }
  };

  // Sync cache or auto-fetch when language / script changes and card is visible
  useEffect(() => {
    setError(null);
    setIsEditing(false);
    setReviewFeedback(null);
    if (approvedReview) return;

    if (translationLang === "en" && (curatedEnglish?.trim() || isEnglishOriginal)) {
      setRecord(null);
      return;
    }

    const cached = getCachedRecord({
      textId,
      verseId,
      analysisType: "translation",
      targetLanguage: translationLang,
      scriptVariant: resolvedVariant,
      sourceText,
    });
    if (cached) {
      setRecord(cached);
      return;
    }
    setRecord(null);
    if (isVisible) {
      void loadTranslation(false);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [
    textId,
    verseId,
    translationLang,
    resolvedVariant,
    sourceText,
    isVisible,
    approvedReview?.id,
  ]);

  // If English original and English selected: no unnecessary translation
  if (translationLang === "en" && isEnglishOriginal) {
    return (
      <div
        ref={containerRef}
        className="rounded-xl border border-[#bf953f]/25 bg-[#FFFDF8] px-3.5 py-2.5 text-xs text-[#6e5842] font-serif italic"
      >
        Displayed in original English — select any of the 22 Scheduled Languages above to translate.
      </div>
    );
  }

  // Curator-approved Firestore /reviews takes precedence for ALL readers
  const displayText =
    approvedReview?.text ||
    record?.content ||
    (translationLang === "en" ? curatedEnglish || "" : "");

  const badgeStatus: ProvenanceBadgeStatus = approvedReview
    ? "human_reviewed"
    : record
    ? "ai_unreviewed"
    : translationLang === "en" && curatedEnglish?.trim()
    ? "curated"
    : "ai_unreviewed";

  const handleCopy = async () => {
    if (!displayText) return;
    try {
      await navigator.clipboard.writeText(displayText);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // ignore clipboard restrictions
    }
  };

  const handleSubmitReview = async (approveImmediately: boolean) => {
    if (!draftText.trim()) return;
    setSubmittingReview(true);
    setReviewFeedback(null);
    try {
      const res = await submitLayerReview({
        textId,
        textTitle: contextTitle || textId,
        verseId,
        verseNumber: verseNumber || verseId,
        layer: "translation",
        language: translationLang,
        scriptVariant: resolvedVariant,
        oldValue: displayText,
        newValue: draftText,
        reason:
          draftReason.trim() ||
          `Scholar review of ${spec.englishName} translation`,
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
        message: err?.message || "Could not submit review right now.",
      });
    } finally {
      setSubmittingReview(false);
    }
  };

  return (
    <div
      ref={containerRef}
      className={`rounded-xl border border-[#bf953f]/35 bg-[#FFFDF8] ${
        compact ? "p-3" : "p-4"
      } space-y-2`}
    >
      {/* Header row with Language Label, Shared Provenance Badge, Copy & Review & Approve */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#bf953f]/15 pb-1.5">
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="text-[11px] font-serif font-bold uppercase tracking-wider text-[#8c6011]">
            {spec.englishName}
            {spec.isScheduledIndian ? ` (${spec.nativeName})` : " Translation"}
          </span>
          {displayText && <AiProvenanceBadge status={badgeStatus} size="xs" />}
        </div>

        <div className="flex items-center gap-1">
          {displayText && !loading && (
            <>
              <button
                type="button"
                onClick={handleCopy}
                className="flex items-center gap-1 px-2 py-0.5 rounded-md border border-[#bf953f]/30 bg-[#FAF5ED] hover:bg-[#f3e5ce] text-[10px] font-mono text-[#7A3E00] transition cursor-pointer"
                title="Copy translation"
              >
                {copied ? (
                  <>
                    <Check className="w-3 h-3 text-emerald-700" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3 h-3" />
                    <span>Copy</span>
                  </>
                )}
              </button>
              <button
                type="button"
                onClick={() => {
                  setDraftText(displayText);
                  setReviewFeedback(null);
                  setIsEditing((v) => !v);
                }}
                className="flex items-center gap-1 px-2 py-0.5 rounded-md border border-[#bf953f]/35 bg-[#FFFDF8] hover:bg-[#FAF1E2] text-[10px] font-mono font-semibold text-[#7A3E00] transition cursor-pointer"
                title="Review, edit, or approve this translation in Firestore (original source text is never modified)"
              >
                <PencilLine className="w-3 h-3" />
                <span>Review &amp; Approve</span>
              </button>
            </>
          )}
          {translationLang !== "en" && !loading && !approvedReview && (
            <button
              type="button"
              onClick={() => void loadTranslation(true)}
              className="p-1 rounded-md border border-[#bf953f]/30 bg-[#FFFDF8] hover:bg-[#FAF1E2] text-[#8c6011] transition cursor-pointer"
              title="Regenerate translation"
              aria-label="Regenerate translation"
            >
              <RefreshCw className="w-3 h-3" />
            </button>
          )}
        </div>
      </div>

      {/* Loading */}
      {loading && (
        <div className="flex items-center gap-2 py-3 text-xs font-serif text-[#8c6011]">
          <Loader2 className="w-4 h-4 animate-spin" />
          <span>
            Generating scholarly {spec.englishName} translation ({typo.scriptName})…
          </span>
        </div>
      )}

      {/* Error / Meaning Unavailable */}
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
              onClick={() => void loadTranslation(true)}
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

      {/* Firestore-backed Scholar Review & Approve Drawer */}
      {isEditing && !loading && (
        <div className="space-y-2 rounded-lg border border-[#bf953f]/40 bg-[#FAF5EC] p-2.5">
          {!user ? (
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-serif text-[#5c4731]">
              <span>
                Sign in with a verified Google account to submit a scholar review for{" "}
                <strong>{spec.englishName}</strong>.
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
                  className="inline-flex items-center gap-1 px-3 py-1 rounded-md bg-[#8c6011] text-white text-[11px] font-semibold hover:brightness-110 cursor-pointer disabled:opacity-50"
                >
                  <LogIn className="w-3 h-3" />
                  <span>{isSigningIn ? "Signing in…" : "Sign in"}</span>
                </button>
              </div>
            </div>
          ) : (
            <>
              <textarea
                value={draftText}
                onChange={(e) => setDraftText(e.target.value)}
                dir={typo.dir}
                lang={typo.lang}
                rows={3}
                style={{ fontFamily: typo.fontFamily, lineHeight: typo.lineHeight }}
                className="w-full rounded-lg border border-[#bf953f]/40 bg-white p-2 text-sm text-[#2D2319] focus:outline-none focus:ring-2 focus:ring-[#bf953f]/50"
              />
              <input
                type="text"
                value={draftReason}
                onChange={(e) => setDraftReason(e.target.value)}
                placeholder="Optional note or basis for edit (commentary / grammar)…"
                className="w-full rounded-md border border-[#bf953f]/35 bg-white px-2.5 py-1 text-[11px] font-serif text-[#4a3928] focus:outline-none focus:border-[#8c6011]"
              />
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-[10px] font-mono text-[#735d45]">
                  Saved as a separate overlay; original text is read-only.
                </span>
                <div className="flex flex-wrap items-center gap-1.5">
                  <button
                    type="button"
                    disabled={submittingReview}
                    onClick={() => setIsEditing(false)}
                    className="flex items-center gap-1 px-2.5 py-1 rounded-md border border-[#bf953f]/30 bg-white text-[11px] text-[#6e5842] cursor-pointer"
                  >
                    <X className="w-3 h-3" /> Cancel
                  </button>
                  <button
                    type="button"
                    disabled={submittingReview || !draftText.trim()}
                    onClick={() => void handleSubmitReview(false)}
                    className="inline-flex items-center gap-1 px-3 py-1 rounded-md bg-[#8c6011] text-white text-[11px] font-semibold hover:brightness-110 cursor-pointer disabled:opacity-50"
                  >
                    {submittingReview && <Loader2 className="w-3 h-3 animate-spin" />}
                    <span>Submit for Approval</span>
                  </button>
                  {canModerateItem(textId, translationLang) && (
                    <button
                      type="button"
                      disabled={submittingReview || !draftText.trim()}
                      onClick={() => void handleSubmitReview(true)}
                      className="inline-flex items-center gap-1 px-3 py-1 rounded-md bg-emerald-700 hover:bg-emerald-800 text-white text-[11px] font-semibold cursor-pointer disabled:opacity-50"
                    >
                      <ShieldCheck className="w-3 h-3" />
                      <span>{twoPersonCheck ? "1st Approve" : "Approve & Publish"}</span>
                    </button>
                  )}
                </div>
              </div>
            </>
          )}
        </div>
      )}

      {/* Translated Text with Automatic Standardized Typography & Script Direction */}
      {!loading && !error && !isEditing && displayText && (
        <p
          dir={typo.dir}
          lang={typo.lang}
          className="ml-translated-text text-[#2D2319] whitespace-pre-line"
          style={{
            fontFamily: typo.fontFamily,
            lineHeight: typo.lineHeight,
            fontSize: `${(compact ? 0.96 : 1.02) * typo.fontSizeScale}rem`,
          }}
        >
          {translationLang === "en" ? <GlossaryAutoText text={displayText} /> : displayText}
        </p>
      )}

      {/* Optional preserved technical terms & ambiguity transparency notice */}
      {!loading && !error && record && !approvedReview && (
        <>
          {record.technicalTerms && record.technicalTerms.length > 0 && (
            <div className="pt-1.5 border-t border-[#bf953f]/15 flex flex-wrap gap-1.5">
              {record.technicalTerms.map((t, idx) => (
                <span
                  key={idx}
                  className="inline-block rounded-md border border-[#bf953f]/25 bg-[#FAF5EC] px-2 py-0.5 text-[11px] text-[#4a3928]"
                  style={{ fontFamily: typo.fontFamily }}
                >
                  <strong className="text-[#7A3E00]">{t.term}:</strong> {t.meaning}
                </span>
              ))}
            </div>
          )}
          {record.notes && (
            <div className="flex flex-wrap items-center gap-1.5 pt-0.5">
              <p
                dir={typo.dir}
                lang={typo.lang}
                className="text-xs text-[#6e5842] italic"
                style={{ fontFamily: typo.fontFamily }}
              >
                Note: {record.notes}
              </p>
              <AiProvenanceBadge status="ai_unreviewed" size="micro" />
            </div>
          )}
          {record.uncertaintyFlag && (
            <p className="flex items-start gap-1.5 text-[11px] text-amber-900 bg-amber-50 border border-amber-200 rounded-md px-2.5 py-1">
              <AlertTriangle className="w-3.5 h-3.5 text-amber-700 shrink-0 mt-0.5" />
              <span>
                <strong>Scholarly Note:</strong> {record.uncertaintyFlag}
              </span>
            </p>
          )}
        </>
      )}

      {/* Empty state if not auto-fetched yet */}
      {!loading && !error && !displayText && (
        <button
          type="button"
          onClick={() => void loadTranslation(false)}
          className="inline-flex items-center gap-1.5 rounded-lg border border-[#bf953f]/40 bg-[#FAF1E2] hover:bg-[#f3e5ce] px-3 py-1.5 text-xs font-serif font-bold text-[#7A3E00] transition cursor-pointer"
        >
          <Sparkles className="w-3.5 h-3.5 text-[#8c6011]" />
          <span>Translate to {spec.englishName}</span>
        </button>
      )}
    </div>
  );
};

interface VerseSaralaSanskritBlockProps {
  textId: string;
  verseId: string;
  mulaSanskrit: string;
  layer: "padaccheda" | "anvaya" | "sarala";
  existingCurated?: string;
  existingPadaccheda?: string;
  existingAnvaya?: string;
  contextTitle?: string;
  verseNumber?: string;
  /** Optional transliterator from BharatiyaLipiContext */
  renderScript?: (devanagari: string) => string;
}

const LAYER_LABELS: Record<
  "padaccheda" | "anvaya" | "sarala",
  { sanskrit: string; english: string; desc: string }
> = {
  padaccheda: {
    sanskrit: "पदच्छेदः",
    english: "Word Separation",
    desc: "External sandhi resolved; grammatical forms preserved",
  },
  anvaya: {
    sanskrit: "अन्वयः",
    english: "Sanskrit Prose Order",
    desc: "Supplied/understood words marked in [brackets]",
  },
  sarala: {
    sanskrit: "सरलसंस्कृतम्",
    english: "Simplified Sanskrit",
    desc: "Meaning explained in simple, grammatically correct Sanskrit",
  },
};

/**
 * Displays an individual Sanskrit grammatical learning layer (पदच्छेदः, अन्वयः, or सरलसंस्कृतम्).
 * Uses curator-approved Firestore /reviews first, curated repository data next,
 * or fetches Pāṇinian AI analysis on demand with shared provenance badge and Review & Approve.
 */
export const VerseSanskritLayerBlock: React.FC<VerseSaralaSanskritBlockProps> = ({
  textId,
  verseId,
  mulaSanskrit,
  layer,
  existingCurated,
  existingPadaccheda,
  existingAnvaya,
  contextTitle,
  verseNumber,
  renderScript,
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

  const meta = LAYER_LABELS[layer];
  const approvedReview = getApprovedReview(textId, verseId, layer, "sa", "deva");

  const [record, setRecord] = useState<StoredAnalysisRecord | null>(() =>
    getCachedRecord({
      textId,
      verseId,
      analysisType: layer,
      targetLanguage: "sa",
      scriptVariant: "deva",
      sourceText: mulaSanskrit,
    })
  );
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [draftText, setDraftText] = useState("");
  const [draftReason, setDraftReason] = useState("");
  const [submittingReview, setSubmittingReview] = useState(false);
  const [reviewFeedback, setReviewFeedback] = useState<{
    type: "success" | "error";
    message: string;
  } | null>(null);

  useEffect(() => {
    setRecord(
      getCachedRecord({
        textId,
        verseId,
        analysisType: layer,
        targetLanguage: "sa",
        scriptVariant: "deva",
        sourceText: mulaSanskrit,
      })
    );
    setError(null);
    setIsEditing(false);
    setReviewFeedback(null);
  }, [textId, verseId, layer, mulaSanskrit]);

  const handleGenerate = async (forceRefresh = false) => {
    if (!mulaSanskrit.trim()) return;
    setLoading(true);
    setError(null);
    try {
      const bundle = await fetchSanskritAnalysis({
        textId,
        verseId,
        mulaSanskrit,
        mode: layer,
        contextTitle,
        verseNumber,
        existingPadaccheda,
        existingAnvaya,
        forceRefresh,
      });
      const gen = bundle[layer];
      if (gen) {
        setRecord(gen);
        if (gen.reviewStatus === "ai_generated" && gen.content?.trim()) {
          void enqueueAiGeneratedForReview({
            textId,
            textTitle: contextTitle || textId,
            verseId,
            verseNumber: verseNumber || verseId,
            layer,
            language: "sa",
            scriptVariant: "deva",
            oldValue: existingCurated || "",
            newValue: gen.content,
          });
        }
      }
    } catch (err: any) {
      setError(sanitizeClientErrorMessage(err?.message, true));
    } finally {
      setLoading(false);
    }
  };

  const activeText =
    approvedReview?.text || record?.content || existingCurated?.trim() || "";
  const badgeStatus: ProvenanceBadgeStatus = approvedReview
    ? "human_reviewed"
    : record
    ? "ai_unreviewed"
    : existingCurated?.trim()
    ? "curated"
    : "ai_unreviewed";

  const handleCopy = async () => {
    if (!activeText) return;
    try {
      await navigator.clipboard.writeText(activeText);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      // ignore
    }
  };

  const handleSubmitReview = async (approveImmediately: boolean) => {
    if (!draftText.trim()) return;
    setSubmittingReview(true);
    setReviewFeedback(null);
    try {
      const res = await submitLayerReview({
        textId,
        textTitle: contextTitle || textId,
        verseId,
        verseNumber: verseNumber || verseId,
        layer,
        language: "sa",
        scriptVariant: "deva",
        oldValue: activeText,
        newValue: draftText,
        reason: draftReason.trim() || `Scholar review of ${meta.english}`,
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
        message: err?.message || "Could not submit review right now.",
      });
    } finally {
      setSubmittingReview(false);
    }
  };

  return (
    <div className="rounded-xl border border-[#bf953f]/30 bg-[#FAF5EC]/75 px-3.5 py-2.5 space-y-1.5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-1.5">
          <span
            className="text-xs font-bold text-[#7A3E00]"
            style={{ fontFamily: "'Tiro Devanagari Sanskrit', serif" }}
          >
            {meta.sanskrit}
          </span>
          <span className="text-[11px] font-serif text-[#6e5842]">
            ({meta.english})
          </span>
          {activeText && <AiProvenanceBadge status={badgeStatus} size="xs" />}
        </div>

        <div className="flex items-center gap-1">
          {activeText && !loading && (
            <>
              <button
                type="button"
                onClick={handleCopy}
                className="flex items-center gap-1 px-1.5 py-0.5 rounded border border-[#bf953f]/30 bg-white text-[10px] font-mono text-[#7A3E00] hover:bg-[#FAF1E2] cursor-pointer"
                title={`Copy ${meta.english}`}
              >
                {copied ? (
                  <Check className="w-2.5 h-2.5 text-emerald-700" />
                ) : (
                  <Copy className="w-2.5 h-2.5" />
                )}
                <span>{copied ? "Copied" : "Copy"}</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setDraftText(activeText);
                  setReviewFeedback(null);
                  setIsEditing((v) => !v);
                }}
                className="flex items-center gap-1 px-1.5 py-0.5 rounded border border-[#bf953f]/35 bg-white text-[10px] font-mono font-semibold text-[#7A3E00] hover:bg-[#FAF1E2] cursor-pointer"
                title={`Review & Approve ${meta.english}`}
              >
                <PencilLine className="w-2.5 h-2.5" />
                <span>Review &amp; Approve</span>
              </button>
            </>
          )}
          {record && !loading && !approvedReview && (
            <button
              type="button"
              onClick={() => void handleGenerate(true)}
              className="p-0.5 rounded border border-[#bf953f]/30 bg-white text-[#8c6011] hover:bg-[#FAF1E2] cursor-pointer"
              title="Regenerate analysis"
            >
              <RefreshCw className="w-2.5 h-2.5" />
            </button>
          )}
        </div>
      </div>

      {loading && (
        <div className="flex items-center gap-2 py-1.5 text-xs font-serif text-[#8c6011]">
          <Loader2 className="w-3.5 h-3.5 animate-spin" />
          <span>Analyzing Pāṇinian structure for {meta.sanskrit}…</span>
        </div>
      )}

      {error && !loading && (
        sanitizeClientErrorMessage(error, true) === MEANING_NOT_AVAILABLE_MESSAGE ? (
          <div className="py-1.5 px-1 text-xs font-serif italic text-[#7a634a]">
            {MEANING_NOT_AVAILABLE_MESSAGE}
          </div>
        ) : (
          <div className="flex items-center justify-between gap-2 text-xs text-red-900 bg-red-50 border border-red-200 rounded-md px-2.5 py-1.5">
            <span>{sanitizeClientErrorMessage(error, true)}</span>
            <button
              type="button"
              onClick={() => void handleGenerate(true)}
              className="px-2 py-0.5 rounded bg-white border border-red-300 font-semibold cursor-pointer"
            >
              Retry
            </button>
          </div>
        )
      )}

      {reviewFeedback && (
        <div
          className={`flex items-center justify-between gap-2 rounded-md border px-2.5 py-1 text-[11px] font-serif ${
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

      {isEditing && !loading && (
        <div className="space-y-2 rounded-lg border border-[#bf953f]/40 bg-white p-2.5">
          {!user ? (
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-serif text-[#5c4731]">
              <span>Sign in with a verified Google account to review {meta.sanskrit}.</span>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => setIsEditing(false)}
                  className="px-2 py-1 rounded border border-[#bf953f]/30 text-[11px] text-[#6e5842] cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  disabled={isSigningIn}
                  onClick={() => void signInWithGoogle()}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded bg-[#8c6011] text-white text-[11px] font-semibold cursor-pointer"
                >
                  <LogIn className="w-3 h-3" />
                  <span>{isSigningIn ? "Signing in…" : "Sign in"}</span>
                </button>
              </div>
            </div>
          ) : (
            <>
              <textarea
                value={draftText}
                onChange={(e) => setDraftText(e.target.value)}
                lang="sa"
                rows={2}
                style={{ fontFamily: "'Tiro Devanagari Sanskrit', 'Noto Serif Devanagari', serif" }}
                className="w-full rounded-md border border-[#bf953f]/40 bg-[#FFFDF8] p-2 text-sm text-[#2D2319] focus:outline-none focus:ring-2 focus:ring-[#bf953f]/50"
              />
              <input
                type="text"
                value={draftReason}
                onChange={(e) => setDraftReason(e.target.value)}
                placeholder="Optional Pāṇinian or commentary note…"
                className="w-full rounded-md border border-[#bf953f]/35 bg-[#FFFDF8] px-2 py-1 text-[11px] font-serif text-[#4a3928] focus:outline-none focus:border-[#8c6011]"
              />
              <div className="flex flex-wrap items-center justify-end gap-1.5">
                <button
                  type="button"
                  disabled={submittingReview}
                  onClick={() => setIsEditing(false)}
                  className="px-2 py-1 rounded border border-[#bf953f]/30 bg-white text-[11px] text-[#6e5842] cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  disabled={submittingReview || !draftText.trim()}
                  onClick={() => void handleSubmitReview(false)}
                  className="px-2.5 py-1 rounded bg-[#8c6011] text-white text-[11px] font-semibold cursor-pointer disabled:opacity-50"
                >
                  Submit for Approval
                </button>
                {canModerateItem(textId, "sa") && (
                  <button
                    type="button"
                    disabled={submittingReview || !draftText.trim()}
                    onClick={() => void handleSubmitReview(true)}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded bg-emerald-700 hover:bg-emerald-800 text-white text-[11px] font-semibold cursor-pointer disabled:opacity-50"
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

      {!loading && !error && !isEditing && activeText && (
        <>
          <p
            lang="sa"
            className="font-indic text-sm sm:text-[15px] text-[#2D2319] leading-relaxed whitespace-pre-line"
            style={{ fontFamily: "'Tiro Devanagari Sanskrit', 'Noto Serif Devanagari', serif" }}
          >
            {layer === "sarala" || !renderScript ? activeText : renderScript(activeText)}
          </p>
          {layer === "padaccheda" && record?.samasaVigraha && !approvedReview && (
            <div className="flex flex-wrap items-center gap-1.5 pt-1 border-t border-[#bf953f]/15">
              <p
                lang="sa"
                className="text-xs text-[#5c4731]"
                style={{ fontFamily: "'Tiro Devanagari Sanskrit', serif" }}
              >
                <strong className="text-[#7A3E00]">समासविग्रहः:</strong> {record.samasaVigraha}
              </p>
              <AiProvenanceBadge status="ai_unreviewed" size="micro" />
            </div>
          )}
          {record?.uncertaintyFlag && !approvedReview && (
            <p className="text-[10px] text-amber-900 bg-amber-50 border border-amber-200 rounded px-2 py-0.5">
              <strong>Review Note:</strong> {record.uncertaintyFlag}
            </p>
          )}
        </>
      )}

      {!loading && !error && !activeText && (
        <button
          type="button"
          onClick={() => void handleGenerate(false)}
          className="inline-flex items-center gap-1.5 rounded-lg border border-[#bf953f]/40 bg-white hover:bg-[#FAF1E2] px-2.5 py-1 text-xs font-serif font-bold text-[#7A3E00] transition cursor-pointer"
        >
          <Sparkles className="w-3 h-3 text-[#8c6011]" />
          <span>Generate {meta.sanskrit} ({meta.english})</span>
        </button>
      )}
    </div>
  );
};
