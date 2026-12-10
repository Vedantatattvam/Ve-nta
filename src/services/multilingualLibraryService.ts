/**
 * Centralized Multilingual Translation & Sanskrit Textual Analysis Service
 *
 * - Maintains separate cached records per (textId, verseId, analysisType, targetLanguage, scriptVariant, sourceHash)
 * - Dual-layer cache: in-memory Map + bounded localStorage persistence
 * - Reuses cached records automatically whenever the original source text hash is unchanged
 * - Never overwrites original repository text
 * - Supports scholar review / override status tracking without touching authoritative source data
 */

import {
  ScheduledLanguageCode,
  getLanguageSpec,
  resolveLanguageTypography,
} from "../config/scheduledLanguages";

export const MEANING_NOT_AVAILABLE_MESSAGE = "Meaning not available yet";

export function isKeyOrConfigErrorMessage(msg?: string | null): boolean {
  if (!msg) return false;
  return /ai_service_unavailable|api[\s_-]?key|gemini|env|secret|credential|unauthorized|forbidden|permission_denied|unauthenticated|not configured|not set in prompt|quota|billing|key_invalid|invalid key/i.test(
    msg
  );
}

export function sanitizeClientErrorMessage(
  msg?: string | null,
  forMeaning = false
): string {
  const trimmed = (msg || "").trim();
  if (!trimmed || isKeyOrConfigErrorMessage(trimmed)) {
    return MEANING_NOT_AVAILABLE_MESSAGE;
  }
  if (
    forMeaning &&
    /server returned error|failed to fetch|network|unable to|failed to|empty translation|timed out/i.test(
      trimmed
    )
  ) {
    return MEANING_NOT_AVAILABLE_MESSAGE;
  }
  return trimmed;
}

export type AnalysisRecordType =
  | "translation"
  | "padaccheda"
  | "word_by_word"
  | "anvaya"
  | "sarala";

export type ReviewVerificationStatus =
  | "original"
  | "curated"
  | "ai_generated"
  | "human_reviewed"
  | "verified";

export interface TechnicalTermGloss {
  term: string;
  meaning: string;
}

export interface WordByWordItem {
  devanagari: string;
  iast: string;
  vernacular: string;
  english: string;
  grammar?: string;
}

export interface StoredAnalysisRecord {
  key: string;
  textId: string;
  verseId: string;
  sourceLanguage: string;
  targetLanguage: ScheduledLanguageCode;
  scriptVariant: string;
  sourceHash: string;
  analysisType: AnalysisRecordType;
  content: string;
  /** Optional compound analysis (for Padaccheda/Sanskrit analysis) */
  samasaVigraha?: string;
  /** Optional literal / grammatical notes */
  notes?: string;
  /** Key preserved Sanskrit technical terms */
  technicalTerms?: TechnicalTermGloss[];
  /** Interlinear word-by-word items (for word_by_word records) */
  wordByWordItems?: WordByWordItem[];
  /** Ambiguity / uncertainty flag for scholarly review */
  uncertaintyFlag?: string;
  modelVersion: string;
  updatedAt: string;
  reviewStatus: ReviewVerificationStatus;
  reviewedBy?: string;
}

const STORAGE_KEY = "vt_multilingual_cache_v1";
const MAX_LOCAL_RECORDS = 400;

const memCache = new Map<string, StoredAnalysisRecord>();
const inflightRequests = new Map<string, Promise<StoredAnalysisRecord>>();
let storageHydrated = false;

/** Fast deterministic FNV-1a 32-bit hash for source text version tracking */
export function hashSourceText(text: string): string {
  let h = 0x811c9dc5;
  const s = (text || "").trim();
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 0x01000193);
  }
  return (h >>> 0).toString(36);
}

export function buildRecordKey(params: {
  textId: string;
  verseId: string;
  analysisType: AnalysisRecordType;
  targetLanguage: ScheduledLanguageCode;
  scriptVariant?: string;
  sourceHash: string;
}): string {
  const sv = params.scriptVariant || getLanguageSpec(params.targetLanguage).defaultScript;
  return `${params.textId}::${params.verseId}::${params.analysisType}::${params.targetLanguage}::${sv}::${params.sourceHash}`;
}

function hydrateFromStorage(): void {
  if (storageHydrated || typeof window === "undefined") return;
  storageHydrated = true;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return;
    const arr = JSON.parse(raw);
    if (Array.isArray(arr)) {
      for (const rec of arr) {
        if (rec && typeof rec.key === "string" && typeof rec.content === "string") {
          memCache.set(rec.key, rec as StoredAnalysisRecord);
        }
      }
    }
  } catch {
    // Ignore corrupt or blocked storage
  }
}

function persistToStorage(): void {
  if (typeof window === "undefined") return;
  try {
    const entries = Array.from(memCache.values());
    // Prioritize keeping scholar-reviewed / verified entries, then most recent
    entries.sort((a, b) => {
      const aPri = a.reviewStatus === "verified" || a.reviewStatus === "human_reviewed" ? 1 : 0;
      const bPri = b.reviewStatus === "verified" || b.reviewStatus === "human_reviewed" ? 1 : 0;
      if (aPri !== bPri) return bPri - aPri;
      return b.updatedAt.localeCompare(a.updatedAt);
    });
    const trimmed = entries.slice(0, MAX_LOCAL_RECORDS);
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(trimmed));
  } catch {
    // Quota exceeded or private browsing — keep in memory gracefully
  }
}

export function getCachedRecord(params: {
  textId: string;
  verseId: string;
  analysisType: AnalysisRecordType;
  targetLanguage: ScheduledLanguageCode;
  scriptVariant?: string;
  sourceText: string;
}): StoredAnalysisRecord | null {
  hydrateFromStorage();
  const sourceHash = hashSourceText(params.sourceText);
  const key = buildRecordKey({
    textId: params.textId,
    verseId: params.verseId,
    analysisType: params.analysisType,
    targetLanguage: params.targetLanguage,
    scriptVariant: params.scriptVariant,
    sourceHash,
  });
  return memCache.get(key) || null;
}

export function saveScholarRecord(
  record: Omit<StoredAnalysisRecord, "key" | "sourceHash" | "updatedAt"> & {
    sourceText: string;
  }
): StoredAnalysisRecord {
  hydrateFromStorage();
  const sourceHash = hashSourceText(record.sourceText);
  const sv = record.scriptVariant || getLanguageSpec(record.targetLanguage).defaultScript;
  const key = buildRecordKey({
    textId: record.textId,
    verseId: record.verseId,
    analysisType: record.analysisType,
    targetLanguage: record.targetLanguage,
    scriptVariant: sv,
    sourceHash,
  });
  const stored: StoredAnalysisRecord = {
    key,
    textId: record.textId,
    verseId: record.verseId,
    sourceLanguage: record.sourceLanguage,
    targetLanguage: record.targetLanguage,
    scriptVariant: sv,
    sourceHash,
    analysisType: record.analysisType,
    content: record.content.trim(),
    samasaVigraha: record.samasaVigraha,
    notes: record.notes,
    technicalTerms: record.technicalTerms,
    uncertaintyFlag: record.uncertaintyFlag,
    modelVersion: record.modelVersion || "scholar-edit",
    updatedAt: new Date().toISOString(),
    reviewStatus: record.reviewStatus,
    reviewedBy: record.reviewedBy,
  };
  memCache.set(key, stored);
  persistToStorage();
  return stored;
}

export function getAllCachedRecords(): StoredAnalysisRecord[] {
  hydrateFromStorage();
  return Array.from(memCache.values());
}

export function markCachedRecordReviewed(
  key: string,
  content?: string,
  reviewedByName?: string
): void {
  hydrateFromStorage();
  const existing = memCache.get(key);
  if (!existing) return;
  memCache.set(key, {
    ...existing,
    content: content !== undefined ? content : existing.content,
    reviewStatus: "human_reviewed",
    reviewedBy: reviewedByName || existing.reviewedBy,
    updatedAt: new Date().toISOString(),
  });
  persistToStorage();
}

/**
 * Translate a verse/passage into any of the 23 supported languages (English + 22 Scheduled Languages).
 * Checks cache first and deduplicates concurrent requests.
 */
export async function fetchScholarlyTranslation(params: {
  textId: string;
  verseId: string;
  sourceText: string;
  sourceLanguage: string;
  referenceEnglish?: string;
  targetLanguage: ScheduledLanguageCode;
  scriptVariant?: string;
  contextTitle?: string;
  verseNumber?: string;
  tradition?: string;
  forceRefresh?: boolean;
}): Promise<StoredAnalysisRecord> {
  hydrateFromStorage();
  const spec = getLanguageSpec(params.targetLanguage);
  const sv = params.scriptVariant || spec.defaultScript;
  const typo = resolveLanguageTypography(params.targetLanguage, sv);
  const sourceHash = hashSourceText(params.sourceText);
  const key = buildRecordKey({
    textId: params.textId,
    verseId: params.verseId,
    analysisType: "translation",
    targetLanguage: params.targetLanguage,
    scriptVariant: sv,
    sourceHash,
  });

  if (!params.forceRefresh) {
    const cached = memCache.get(key);
    if (cached) return cached;
  }

  const existing = inflightRequests.get(key);
  if (existing) return existing;

  const promise = (async (): Promise<StoredAnalysisRecord> => {
    if (typeof navigator !== "undefined" && navigator.onLine === false) {
      throw new Error(MEANING_NOT_AVAILABLE_MESSAGE);
    }

    const res = await fetch("/api/scholarly-translate", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        sourceText: params.sourceText,
        referenceEnglish: params.referenceEnglish,
        sourceLanguage: params.sourceLanguage,
        targetLanguageCode: params.targetLanguage,
        targetLanguageName: spec.englishName,
        scriptName: typo.scriptName,
        contextTitle: params.contextTitle,
        verseNumber: params.verseNumber,
        tradition: params.tradition,
      }),
    });

    if (!res.ok) {
      let msg = MEANING_NOT_AVAILABLE_MESSAGE;
      try {
        const errData = await res.json();
        if (errData?.error) {
          msg = sanitizeClientErrorMessage(errData.error, true);
        }
      } catch {
        // ignore JSON parse errors
      }
      throw new Error(msg);
    }

    const data = await res.json();
    const record: StoredAnalysisRecord = {
      key,
      textId: params.textId,
      verseId: params.verseId,
      sourceLanguage: params.sourceLanguage,
      targetLanguage: params.targetLanguage,
      scriptVariant: sv,
      sourceHash,
      analysisType: "translation",
      content: String(data.translatedText || "").trim(),
      notes: data.literalNotes || undefined,
      technicalTerms: Array.isArray(data.technicalTerms) ? data.technicalTerms : undefined,
      uncertaintyFlag: data.ambiguityNote || undefined,
      modelVersion: data.model || "gemini-4-hydrogen",
      updatedAt: data.generatedAt || new Date().toISOString(),
      reviewStatus: "ai_generated",
    };

    memCache.set(key, record);
    persistToStorage();
    return record;
  })();

  inflightRequests.set(key, promise);
  try {
    return await promise;
  } finally {
    inflightRequests.delete(key);
  }
}

export interface SanskritAnalysisBundle {
  padaccheda?: StoredAnalysisRecord;
  anvaya?: StoredAnalysisRecord;
  sarala?: StoredAnalysisRecord;
}

/**
 * Fetch Pāṇinian Sanskrit textual analysis (पदच्छेदः, समासविग्रहः, अन्वयः, सरलसंस्कृतम्)
 * and store each layer as a separate cached record.
 */
export async function fetchSanskritAnalysis(params: {
  textId: string;
  verseId: string;
  mulaSanskrit: string;
  mode: "padaccheda" | "anvaya" | "sarala" | "all";
  contextTitle?: string;
  verseNumber?: string;
  existingPadaccheda?: string;
  existingAnvaya?: string;
  forceRefresh?: boolean;
}): Promise<SanskritAnalysisBundle> {
  hydrateFromStorage();
  const sourceHash = hashSourceText(params.mulaSanskrit);

  const getOne = (t: "padaccheda" | "anvaya" | "sarala") =>
    memCache.get(
      buildRecordKey({
        textId: params.textId,
        verseId: params.verseId,
        analysisType: t,
        targetLanguage: "sa",
        scriptVariant: "deva",
        sourceHash,
      })
    );

  if (!params.forceRefresh) {
    if (params.mode !== "all") {
      const hit = getOne(params.mode);
      if (hit) return { [params.mode]: hit };
    } else {
      const p = getOne("padaccheda");
      const a = getOne("anvaya");
      const s = getOne("sarala");
      if (p && a && s) return { padaccheda: p, anvaya: a, sarala: s };
    }
  }

  if (typeof navigator !== "undefined" && navigator.onLine === false) {
    throw new Error(MEANING_NOT_AVAILABLE_MESSAGE);
  }

  const res = await fetch("/api/sanskrit-analysis", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      mulaSanskrit: params.mulaSanskrit,
      mode: params.mode,
      contextTitle: params.contextTitle,
      verseNumber: params.verseNumber,
      existingPadaccheda: params.existingPadaccheda,
      existingAnvaya: params.existingAnvaya,
    }),
  });

  if (!res.ok) {
    let msg = MEANING_NOT_AVAILABLE_MESSAGE;
    try {
      const errData = await res.json();
      if (errData?.error) {
        msg = sanitizeClientErrorMessage(errData.error, true);
      }
    } catch {
      // ignore
    }
    throw new Error(msg);
  }

  const data = await res.json();
  const now = data.generatedAt || new Date().toISOString();
  const modelVersion = data.model || "gemini-4-hydrogen";
  const out: SanskritAnalysisBundle = {};

  const storeLayer = (
    type: "padaccheda" | "anvaya" | "sarala",
    content: string,
    extra?: { samasaVigraha?: string; notes?: string }
  ) => {
    if (!content?.trim()) return;
    const key = buildRecordKey({
      textId: params.textId,
      verseId: params.verseId,
      analysisType: type,
      targetLanguage: "sa",
      scriptVariant: "deva",
      sourceHash,
    });
    const existing = memCache.get(key);
    // Never clobber scholar-verified overrides unless explicitly refreshing
    if (
      existing &&
      !params.forceRefresh &&
      (existing.reviewStatus === "human_reviewed" || existing.reviewStatus === "verified")
    ) {
      out[type] = existing;
      return;
    }
    const rec: StoredAnalysisRecord = {
      key,
      textId: params.textId,
      verseId: params.verseId,
      sourceLanguage: "Sanskrit",
      targetLanguage: "sa",
      scriptVariant: "deva",
      sourceHash,
      analysisType: type,
      content: content.trim(),
      samasaVigraha: extra?.samasaVigraha,
      notes: extra?.notes,
      uncertaintyFlag: data.uncertaintyFlag || undefined,
      modelVersion,
      updatedAt: now,
      reviewStatus: "ai_generated",
    };
    memCache.set(key, rec);
    out[type] = rec;
  };

  storeLayer("padaccheda", data.padaccheda, {
    samasaVigraha: data.samasaVigraha || undefined,
  });
  storeLayer("anvaya", data.anvaya, {
    notes: data.grammaticalNotes || undefined,
  });
  storeLayer("sarala", data.saralaSanskritam, {
    notes: data.grammaticalNotes || undefined,
  });

  persistToStorage();
  return out;
}

/**
 * Fetch interlinear word-by-word translation (प्रतिपदार्थः) for any Sanskrit mantra, śloka, or sūtra.
 * Cached per (textId, verseId, targetLanguage, scriptVariant, sourceHash) with concurrent deduplication.
 */
export async function fetchWordByWordGloss(params: {
  textId: string;
  verseId: string;
  mulaSanskrit: string;
  targetLanguage: ScheduledLanguageCode;
  scriptVariant?: string;
  existingPadaccheda?: string;
  referenceEnglish?: string;
  contextTitle?: string;
  verseNumber?: string;
  tradition?: string;
  forceRefresh?: boolean;
}): Promise<StoredAnalysisRecord> {
  hydrateFromStorage();
  const spec = getLanguageSpec(params.targetLanguage);
  const sv = params.scriptVariant || spec.defaultScript;
  const typo = resolveLanguageTypography(params.targetLanguage, sv);
  const sourceHash = hashSourceText(params.mulaSanskrit);
  const key = buildRecordKey({
    textId: params.textId,
    verseId: params.verseId,
    analysisType: "word_by_word",
    targetLanguage: params.targetLanguage,
    scriptVariant: sv,
    sourceHash,
  });

  if (!params.forceRefresh) {
    const cached = memCache.get(key);
    if (cached && Array.isArray(cached.wordByWordItems) && cached.wordByWordItems.length > 0) {
      return cached;
    }
  }

  const existing = inflightRequests.get(key);
  if (existing) return existing;

  const promise = (async (): Promise<StoredAnalysisRecord> => {
    const res = await fetch("/api/word-by-word", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        mulaSanskrit: params.mulaSanskrit,
        targetLanguageCode: params.targetLanguage,
        targetLanguageName: spec.englishName,
        scriptName: typo.scriptName,
        existingPadaccheda: params.existingPadaccheda,
        referenceEnglish: params.referenceEnglish,
        contextTitle: params.contextTitle,
        verseNumber: params.verseNumber,
        tradition: params.tradition,
      }),
    });

    if (!res.ok) {
      let msg = MEANING_NOT_AVAILABLE_MESSAGE;
      try {
        const errData = await res.json();
        if (errData?.error) {
          msg = sanitizeClientErrorMessage(errData.error, true);
        }
      } catch {
        // ignore JSON parse errors
      }
      throw new Error(msg);
    }

    const data = await res.json();
    const items: WordByWordItem[] = Array.isArray(data.items)
      ? data.items
          .map((it: any) => ({
            devanagari: String(it?.devanagari || "").trim(),
            iast: String(it?.iast || "").trim(),
            vernacular: String(it?.vernacular || it?.english || "").trim(),
            english: String(it?.english || it?.vernacular || "").trim(),
            grammar: it?.grammar ? String(it.grammar).trim() : undefined,
          }))
          .filter((it: WordByWordItem) => it.devanagari.length > 0 || it.iast.length > 0)
      : [];

    const plainText = items
      .map((it) => `${it.devanagari} (${it.iast}) — ${it.vernacular}`)
      .join(" | ");

    const record: StoredAnalysisRecord = {
      key,
      textId: params.textId,
      verseId: params.verseId,
      sourceLanguage: "Sanskrit",
      targetLanguage: params.targetLanguage,
      scriptVariant: sv,
      sourceHash,
      analysisType: "word_by_word",
      content: plainText,
      wordByWordItems: items,
      uncertaintyFlag: data.uncertaintyFlag || undefined,
      modelVersion: data.model || "gemini-4-hydrogen",
      updatedAt: data.generatedAt || new Date().toISOString(),
      reviewStatus: "ai_generated",
    };

    memCache.set(key, record);
    persistToStorage();
    return record;
  })();

  inflightRequests.set(key, promise);
  try {
    return await promise;
  } finally {
    inflightRequests.delete(key);
  }
}

export function getReviewStatusBadge(status: ReviewVerificationStatus): {
  label: string;
  shortLabel: string;
  toneClass: string;
} {
  switch (status) {
    case "original":
      return {
        label: "Original Text",
        shortLabel: "Original",
        toneClass: "bg-[#FAF1E2] text-[#7A3E00] border-[#bf953f]/40",
      };
    case "curated":
      return {
        label: "Curated Repository Edition",
        shortLabel: "Curated",
        toneClass: "bg-emerald-50 text-emerald-900 border-emerald-300/70",
      };
    case "verified":
    case "human_reviewed":
      return {
        label: "Reviewed and approved by a scholar. Stored separately from the original source text.",
        shortLabel: "Human-Reviewed",
        toneClass: "bg-emerald-50 text-emerald-900 border-emerald-400/70",
      };
    case "ai_generated":
    default:
      return {
        label: "Generated by AI. Kept apart from the original text. Not yet checked by a scholar.",
        shortLabel: "AI-Generated (Unreviewed)",
        toneClass: "bg-amber-50 text-amber-900 border-amber-300/80",
      };
  }
}
