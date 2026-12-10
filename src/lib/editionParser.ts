/**
 * Deterministic Corpus Parser, Transliterator, and Full-Text Scanner
 *
 * - Fetches static cleaned .txt corpus files on demand and caches parsed
 *   structures in an in-memory Map<string, ParsedEdition>.
 * - Splits into chapters[], sub-headings, numbered passages[], colophons,
 *   and apparatus notes ([app.: ...] / [var.: ...] / पाठान्तरम्: ...).
 * - Automatically enriches matching passages using catalog.curatedExcerpts[].
 * - Provides fast Devanāgarī -> IAST transliteration + ASCII diacritic folding
 *   so queries work seamlessly in original script, IAST, plain ASCII, or English.
 */

import { TextEntry } from "../types";
import { CuratedExcerpt, LibraryCatalogRecord } from "../data/libraryCatalog";

export interface ParsedPassage {
  id: string;
  ref: string;
  chapterIndex: number;
  chapterId?: string;
  chapterLabel: string;
  heading?: string;
  subHeading?: string;
  text: string;
  iast: string;
  english?: string;
  apparatus?: string[];
  curatedExcerpt?: CuratedExcerpt;
  lineNumber: number;
  /** Pre-computed normalized lowercase searchable blobs for instant scanning */
  _searchScript: string;
  _searchIast: string;
  _searchAscii: string;
  _searchEnglish: string;
}

export interface ParsedChapter {
  index: number;
  id?: string;
  label: string;
  sanskritLabel?: string;
  marker?: string;
  lineNumber: number;
  subHeadings: Array<{ label: string; lineNumber: number }>;
  passages: ParsedPassage[];
  colophon?: string;
}

export interface ParsedEdition {
  workId: string;
  sourceUrl?: string;
  sourceKind: "txt-corpus" | "structured-memory";
  headerMeta: Record<string, string>;
  lineCount: number;
  byteLength: number;
  chapters: ParsedChapter[];
  totalPassages: number;
  parsedAt: number;
}

export interface SnippetPart {
  text: string;
  highlight: boolean;
}

export interface ScanMatch {
  passage: ParsedPassage;
  matchedField: "script" | "iast" | "english" | "note";
  snippetParts: SnippetPart[];
  score: number;
}

export interface ScanOptions {
  chapterIndex?: number; // omit or -1 for all chapters
  field?: "all" | "script" | "iast" | "english";
  limit?: number;
}

// In-memory cache keyed by workId + sourceUrl
const EDITION_CACHE = new Map<string, ParsedEdition>();

export function clearEditionCache(workId?: string): void {
  if (!workId) {
    EDITION_CACHE.clear();
    return;
  }
  for (const key of Array.from(EDITION_CACHE.keys())) {
    if (key.startsWith(`${workId}::`)) EDITION_CACHE.delete(key);
  }
}

// ============================================================================
// Devanāgarī -> IAST Transliterator & Diacritic Folding
// ============================================================================

const VOWELS: Record<string, string> = {
  अ: "a", आ: "ā", इ: "i", ई: "ī", उ: "u", ऊ: "ū",
  ऋ: "ṛ", ॠ: "ṝ", ऌ: "ḷ", ॡ: "ḹ", ए: "e", ऐ: "ai",
  ओ: "o", औ: "au",
};

const MATRAS: Record<string, string> = {
  "ा": "ā", "ि": "i", "ी": "ī", "ु": "u", "ू": "ū",
  "ृ": "ṛ", "ॄ": "ṝ", "ॢ": "ḷ", "ॣ": "ḹ", "े": "e", "ै": "ai",
  "ो": "o", "ौ": "au",
};

const CONSONANTS: Record<string, string> = {
  क: "k", ख: "kh", ग: "g", घ: "gh", ङ: "ṅ",
  च: "c", छ: "ch", ज: "j", झ: "jh", ञ: "ñ",
  ट: "ṭ", ठ: "ṭh", ड: "ḍ", ढ: "ḍh", ण: "ṇ",
  त: "t", थ: "th", द: "d", ध: "dh", न: "n",
  प: "p", फ: "ph", ब: "b", भ: "bh", म: "m",
  य: "y", र: "r", ल: "l", ळ: "ḷ", व: "v",
  श: "ś", ष: "ṣ", स: "s", ह: "h",
};

const DEVA_DIGITS = "०१२३४५६७८९";

const SPECIAL: Record<string, string> = {
  "ं": "ṁ",
  "ः": "ḥ",
  "ँ": "m̐",
  "ऽ": "'",
  "।": "|",
  "॥": "||",
  "ॐ": "oṁ",
  "\u200c": "",
  "\u200d": "",
};

export function containsDevanagari(text: string): boolean {
  return /[\u0900-\u097F]/.test(text);
}

export function devanagariToIast(text: string): string {
  if (!containsDevanagari(text)) return text;
  let out = "";
  const chars = Array.from(text);
  for (let i = 0; i < chars.length; i++) {
    const ch = chars[i];
    const next = chars[i + 1];
    if (CONSONANTS[ch]) {
      out += CONSONANTS[ch];
      if (next === "्") {
        i++;
      } else if (next && MATRAS[next]) {
        out += MATRAS[next];
        i++;
      } else {
        out += "a";
      }
    } else if (VOWELS[ch]) {
      out += VOWELS[ch];
    } else if (MATRAS[ch]) {
      out += MATRAS[ch];
    } else if (SPECIAL[ch] !== undefined) {
      out += SPECIAL[ch];
    } else if (DEVA_DIGITS.includes(ch)) {
      out += String(DEVA_DIGITS.indexOf(ch));
    } else if (ch === "्") {
      // skip stray virama
    } else {
      out += ch;
    }
  }
  return out;
}

export function foldDiacritics(str: string): string {
  return str
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[’‘'ʻ]/g, "")
    .replace(/sh/gi, "s")
    .toLowerCase();
}

function devaDigitsToAscii(s: string): string {
  return s.replace(/[०-९]/g, (d) => String(DEVA_DIGITS.indexOf(d)));
}

function normalizeRefKey(ref: string): string {
  return devaDigitsToAscii(ref)
    .toLowerCase()
    .replace(/^(chapter|ch\.?|prakarana|prakaraṇa|adhyaya|adhyāya|verse|sloka|śloka|sutra|sūtra|mantra|karika|kārikā)\s+/i, "")
    .replace(/[^\d.a-z]/g, "")
    .trim();
}

function buildExcerptIndex(excerpts?: CuratedExcerpt[]): Map<string, CuratedExcerpt> {
  const map = new Map<string, CuratedExcerpt>();
  if (!excerpts) return map;
  for (const ex of excerpts) {
    map.set(normalizeRefKey(ex.ref), ex);
    map.set(ex.ref.trim().toLowerCase(), ex);
  }
  return map;
}

function finalizePassage(
  p: Omit<
    ParsedPassage,
    "_searchScript" | "_searchIast" | "_searchAscii" | "_searchEnglish" | "curatedExcerpt"
  >,
  excerptIndex: Map<string, CuratedExcerpt>
): ParsedPassage {
  const iast = p.iast || devanagariToIast(p.text);
  const normRef = normalizeRefKey(p.ref);
  const curated =
    excerptIndex.get(normRef) ||
    excerptIndex.get(`${p.chapterIndex + 1}.${normRef}`) ||
    undefined;

  const englishCombined = [p.english, curated?.translation, curated?.note]
    .filter(Boolean)
    .join(" ");

  return {
    ...p,
    iast,
    curatedExcerpt: curated,
    _searchScript: p.text.toLowerCase(),
    _searchIast: iast.toLowerCase(),
    _searchAscii: foldDiacritics(iast),
    _searchEnglish: englishCombined.toLowerCase(),
  };
}

// ============================================================================
// Deterministic Raw .txt Corpus Parser
// ============================================================================

export function parseRawCorpusText(
  rawText: string,
  catalog: LibraryCatalogRecord
): ParsedEdition {
  const lines = rawText.replace(/\r\n/g, "\n").split("\n");
  const headerMeta: Record<string, string> = {};
  const excerptIndex = buildExcerptIndex(catalog.curatedExcerpts);
  const sectionMap = new Map(
    (catalog.fullTextBook?.sections || []).map((s) => [s.marker, s])
  );

  const chapters: ParsedChapter[] = [];
  let currentChapter: ParsedChapter | null = null;
  let currentSubHeading: string | undefined;

  let bufLines: string[] = [];
  let bufRef: string | null = null;
  let bufHeading: string | undefined;
  let bufEnglish: string[] = [];
  let bufApparatus: string[] = [];
  let bufStartLine = 1;

  const ensureChapter = (lineNum: number): ParsedChapter => {
    if (!currentChapter) {
      currentChapter = {
        index: chapters.length,
        id: catalog.fullTextBook?.sections?.[0]?.chapterId || `${catalog.id}-ch-1`,
        label: catalog.title,
        sanskritLabel: catalog.originalScriptTitle,
        lineNumber: lineNum,
        subHeadings: [],
        passages: [],
      };
      chapters.push(currentChapter);
    }
    return currentChapter;
  };

  const flushPassage = () => {
    if (!bufLines.length && !bufEnglish.length) {
      bufRef = null;
      bufHeading = undefined;
      bufApparatus = [];
      return;
    }
    const ch = ensureChapter(bufStartLine);
    const joined = bufLines.join("\n").trim();
    if (!joined && !bufEnglish.length) {
      bufLines = [];
      bufRef = null;
      bufHeading = undefined;
      bufApparatus = [];
      return;
    }
    const inferredRef =
      bufRef || `${ch.index + 1}.${ch.passages.length + 1}`;
    const passage = finalizePassage(
      {
        id: `${catalog.id}-p-${ch.index + 1}-${inferredRef.replace(/[^\w.-]/g, "_")}-${ch.passages.length}`,
        ref: inferredRef,
        chapterIndex: ch.index,
        chapterId: ch.id,
        chapterLabel: ch.label,
        heading: bufHeading,
        subHeading: currentSubHeading,
        text: joined,
        iast: devanagariToIast(joined),
        english: bufEnglish.length ? bufEnglish.join(" ").trim() : undefined,
        apparatus: bufApparatus.length ? [...bufApparatus] : undefined,
        lineNumber: bufStartLine,
      },
      excerptIndex
    );
    ch.passages.push(passage);
    bufLines = [];
    bufRef = null;
    bufHeading = undefined;
    bufEnglish = [];
    bufApparatus = [];
  };

  for (let i = 0; i < lines.length; i++) {
    const lineNum = i + 1;
    const trimmed = lines[i].trim();

    if (!trimmed) {
      // Blank line terminates explicit [ref] blocks cleanly when next starts
      continue;
    }

    // Header comment metadata (# Key: Value) before first chapter
    if (chapters.length === 0 && trimmed.startsWith("#")) {
      const hm = trimmed.match(/^#\s*([^:]+):\s*(.+)$/);
      if (hm) {
        headerMeta[hm[1].trim()] = hm[2].trim();
      } else if (!headerMeta.Title) {
        headerMeta.Title = trimmed.replace(/^#+\s*/, "").trim();
      }
      continue;
    }

    // Canonical chapter marker: === CHAPTER N: Label ===
    const canonicalCh = trimmed.match(/^===\s*CHAPTER\s+\d+\s*:\s*(.+?)\s*===$/i);
    if (canonicalCh) {
      flushPassage();
      currentSubHeading = undefined;
      const sec = sectionMap.get(trimmed);
      currentChapter = {
        index: chapters.length,
        id: sec?.chapterId || `${catalog.id}-ch-${chapters.length + 1}`,
        label: canonicalCh[1].trim(),
        sanskritLabel: sec?.sanskritLabel,
        marker: trimmed,
        lineNumber: lineNum,
        subHeadings: [],
        passages: [],
      };
      chapters.push(currentChapter);
      continue;
    }

    // Generic chapter heading for raw uploaded .txt corpora
    if (
      /^#\s+/.test(trimmed) ||
      (/^(?:Chapter|Adhyāya|Prakaraṇa|Pariccheda|Sarga|Khaṇḍa)\s+\d+/i.test(trimmed) &&
        trimmed.length < 120) ||
      (/^अथ\s+.+(?:अध्याय|परिच्छेद|प्रकरण|वल्ली|खण्ड)/.test(trimmed) &&
        !/॥\s*[०-९]+\s*॥/.test(trimmed))
    ) {
      flushPassage();
      currentSubHeading = undefined;
      const cleanLabel = trimmed.replace(/^#+\s*/, "").trim();
      currentChapter = {
        index: chapters.length,
        id: `${catalog.id}-ch-${chapters.length + 1}`,
        label: cleanLabel,
        lineNumber: lineNum,
        subHeadings: [],
        passages: [],
      };
      chapters.push(currentChapter);
      continue;
    }

    // Sub-heading: ## ... or --- ... ---
    if (trimmed.startsWith("## ") || /^---\s+.+\s+---$/.test(trimmed)) {
      const sub = trimmed.replace(/^##\s+/, "").replace(/^---\s+|\s+---$/g, "").trim();
      const ch = ensureChapter(lineNum);
      if (ch.passages.length === 0 && !ch.sanskritLabel && containsDevanagari(sub)) {
        ch.sanskritLabel = sub;
      } else {
        flushPassage();
        currentSubHeading = sub;
        ch.subHeadings.push({ label: sub, lineNumber: lineNum });
      }
      continue;
    }

    // Colophon detection: इति ... समाप्त / परिच्छेदः / अध्यायः
    if (
      /^इति\s/.test(trimmed) &&
      /(समाप्त|परिच्छेदः|ध्याय|प्रकरण|वल्ली|खण्ड)/.test(trimmed) &&
      bufLines.length === 0
    ) {
      const ch = ensureChapter(lineNum);
      ch.colophon = ch.colophon ? `${ch.colophon}\n${trimmed}` : trimmed;
      continue;
    }

    // Inline English annotation emitted by buildCorpus.mjs
    if (trimmed.startsWith("@en:")) {
      bufEnglish.push(trimmed.slice(4).trim());
      continue;
    }

    // Optional apparatus / variant notes
    const appMatch = trimmed.match(/^\[(?:app|var|note)\.?:\s*(.+?)\]$/i);
    if (appMatch) {
      bufApparatus.push(appMatch[1].trim());
      continue;
    }
    if (/^पाठान्तरम्\s*[:ः]/.test(trimmed)) {
      bufApparatus.push(trimmed);
      continue;
    }

    // Explicit canonical passage header: [1.1] Title
    const bracketMatch = trimmed.match(/^\[([0-9०-९]+(?:\.[0-9०-९]+)*[a-z]?)\]\s*(.*)$/i);
    if (bracketMatch) {
      flushPassage();
      ensureChapter(lineNum);
      bufRef = devaDigitsToAscii(bracketMatch[1]);
      bufHeading = bracketMatch[2]?.trim() || undefined;
      bufStartLine = lineNum;
      continue;
    }

    // Accumulate passage body line
    if (bufLines.length === 0 && !bufRef) {
      bufStartLine = lineNum;
    }
    bufLines.push(trimmed);

    // If raw text lacks [ref] markers, split on terminal Devanāgarī verse marker ॥ १॥
    if (!bufRef) {
      const endMarker = trimmed.match(/॥\s*([०-९0-9]+(?:\.[०-९0-9]+)*)\s*॥\s*$/);
      if (endMarker) {
        bufRef = devaDigitsToAscii(endMarker[1]);
        flushPassage();
      }
    }
  }

  flushPassage();

  const totalPassages = chapters.reduce((a, c) => a + c.passages.length, 0);
  return {
    workId: catalog.id,
    sourceUrl: catalog.fullTextBook?.url,
    sourceKind: "txt-corpus",
    headerMeta,
    lineCount: lines.length,
    byteLength: new TextEncoder().encode(rawText).length,
    chapters,
    totalPassages,
    parsedAt: Date.now(),
  };
}

/**
 * Fallback/instant builder from an in-memory TextEntry when a work does not have
 * a separate static .txt corpus file or while offline.
 */
export function buildEditionFromTextEntry(
  grantha: TextEntry,
  catalog: LibraryCatalogRecord
): ParsedEdition {
  const cacheKey = `${grantha.id}::memory`;
  const existing = EDITION_CACHE.get(cacheKey);
  if (existing) return existing;

  const excerptIndex = buildExcerptIndex(catalog.curatedExcerpts);
  const chapters: ParsedChapter[] = [];
  let lineCursor = 1;

  (grantha.chapters || []).forEach((ch, cIdx) => {
    const chLine = lineCursor++;
    const passages: ParsedPassage[] = (ch.verses || []).map((v, vIdx) => {
      const m = String(v.number || "").match(/(\d+(?:\.\d+)*)/);
      const ref = m ? m[1] : `${cIdx + 1}.${vIdx + 1}`;
      const pLine = lineCursor;
      lineCursor += (v.mulaSanskrit || "").split("\n").length + 2;

      return finalizePassage(
        {
          id: v.id,
          ref,
          chapterIndex: cIdx,
          chapterId: ch.id,
          chapterLabel: ch.chapterTitle,
          heading: v.title || v.number,
          text: v.mulaSanskrit || "",
          iast: v.mulaIast || devanagariToIast(v.mulaSanskrit || ""),
          english: v.englishTranslation || undefined,
          apparatus: v.commentaryNotes ? [v.commentaryNotes] : undefined,
          lineNumber: pLine,
        },
        excerptIndex
      );
    });

    chapters.push({
      index: cIdx,
      id: ch.id,
      label: ch.chapterTitle,
      sanskritLabel: ch.chapterTitleSanskrit,
      lineNumber: chLine,
      subHeadings: [],
      passages,
    });
  });

  const edition: ParsedEdition = {
    workId: grantha.id,
    sourceKind: "structured-memory",
    headerMeta: {
      Title: grantha.title,
      Author: grantha.author,
      Tradition: grantha.school,
    },
    lineCount: lineCursor,
    byteLength: 0,
    chapters,
    totalPassages: chapters.reduce((a, c) => a + c.passages.length, 0),
    parsedAt: Date.now(),
  };

  EDITION_CACHE.set(cacheKey, edition);
  return edition;
}

/**
 * Fetch the work's cleaned static .txt corpus on demand, parse it deterministically,
 * and cache the result in memory. Falls back cleanly to buildEditionFromTextEntry
 * if no static .txt pointer exists.
 */
export async function fetchAndParseEdition(
  catalog: LibraryCatalogRecord,
  fallbackGrantha?: TextEntry
): Promise<ParsedEdition> {
  const url = catalog.fullTextBook?.url;
  if (!url) {
    if (fallbackGrantha) return buildEditionFromTextEntry(fallbackGrantha, catalog);
    return {
      workId: catalog.id,
      sourceKind: "structured-memory",
      headerMeta: { Title: catalog.title },
      lineCount: 0,
      byteLength: 0,
      chapters: [],
      totalPassages: 0,
      parsedAt: Date.now(),
    };
  }

  const cacheKey = `${catalog.id}::${url}`;
  const cached = EDITION_CACHE.get(cacheKey);
  if (cached) return cached;

  try {
    const res = await fetch(url);
    if (!res.ok) throw new Error(`HTTP ${res.status} fetching ${url}`);
    const rawText = await res.text();
    const parsed = parseRawCorpusText(rawText, catalog);
    EDITION_CACHE.set(cacheKey, parsed);
    return parsed;
  } catch (err) {
    if (typeof window !== "undefined" && "caches" in window) {
      try {
        const cachedRes = await caches.match(url);
        if (cachedRes && cachedRes.ok) {
          const rawText = await cachedRes.text();
          const parsed = parseRawCorpusText(rawText, catalog);
          EDITION_CACHE.set(cacheKey, parsed);
          return parsed;
        }
      } catch {
        // ignore cache lookup error
      }
    }
    if (fallbackGrantha) {
      return buildEditionFromTextEntry(fallbackGrantha, catalog);
    }
    throw err;
  }
}

// ============================================================================
// Fast Client-Side Full-Text Scanner with Highlighted Snippets
// ============================================================================

function buildSnippet(
  source: string,
  matchStart: number,
  matchLength: number,
  radius = 64
): SnippetPart[] {
  const flat = source.replace(/\s+/g, " ").trim();
  const safeStart = Math.max(0, Math.min(matchStart, flat.length));
  const safeEnd = Math.max(safeStart, Math.min(safeStart + matchLength, flat.length));

  const winStart = Math.max(0, safeStart - radius);
  const winEnd = Math.min(flat.length, safeEnd + radius);

  const parts: SnippetPart[] = [];
  if (winStart > 0) parts.push({ text: "…", highlight: false });
  if (safeStart > winStart) {
    parts.push({ text: flat.slice(winStart, safeStart), highlight: false });
  }
  if (safeEnd > safeStart) {
    parts.push({ text: flat.slice(safeStart, safeEnd), highlight: true });
  }
  if (winEnd > safeEnd) {
    parts.push({ text: flat.slice(safeEnd, winEnd), highlight: false });
  }
  if (winEnd < flat.length) parts.push({ text: "…", highlight: false });
  return parts;
}

/**
 * Scan all (or a single) chapter across original script, IAST, diacritic-folded
 * ASCII transliteration, and English translation/notes.
 */
export function scanEdition(
  edition: ParsedEdition,
  rawQuery: string,
  options: ScanOptions = {}
): ScanMatch[] {
  const query = rawQuery.trim();
  if (!query) return [];

  const qLower = query.toLowerCase();
  const qFolded = foldDiacritics(query);
  const qIsDeva = containsDevanagari(query);
  const field = options.field || "all";
  const limit = options.limit ?? 150;
  const targetCh =
    typeof options.chapterIndex === "number" && options.chapterIndex >= 0
      ? options.chapterIndex
      : -1;

  const results: ScanMatch[] = [];

  for (const ch of edition.chapters) {
    if (targetCh !== -1 && ch.index !== targetCh) continue;

    for (const p of ch.passages) {
      let matchedField: ScanMatch["matchedField"] | null = null;
      let snippetSource = "";
      let idx = -1;
      let len = query.length;
      let score = 0;

      // 1. Original script match
      if (field === "all" || field === "script") {
        const flatScript = p.text.replace(/\s+/g, " ").trim();
        const sIdx = flatScript.toLowerCase().indexOf(qLower);
        if (sIdx !== -1) {
          matchedField = "script";
          snippetSource = flatScript;
          idx = sIdx;
          len = query.length;
          score = qIsDeva ? 100 : 90;
        }
      }

      // 2. Exact IAST match
      if (!matchedField && (field === "all" || field === "iast")) {
        const flatIast = p.iast.replace(/\s+/g, " ").trim();
        const iIdx = flatIast.toLowerCase().indexOf(qLower);
        if (iIdx !== -1) {
          matchedField = "iast";
          snippetSource = flatIast;
          idx = iIdx;
          len = query.length;
          score = 85;
        } else if (!qIsDeva && qFolded.length >= 2) {
          // Diacritic-insensitive ASCII transliteration match
          const foldedFlat = foldDiacritics(flatIast);
          const fIdx = foldedFlat.indexOf(qFolded);
          if (fIdx !== -1) {
            matchedField = "iast";
            snippetSource = flatIast;
            // Approximate position proportionally when NFD strips combining marks
            const ratio = flatIast.length / Math.max(1, foldedFlat.length);
            idx = Math.floor(fIdx * ratio);
            len = Math.max(2, Math.ceil(qFolded.length * ratio));
            score = 72;
          }
        }
      }

      // 3. English translation match
      if (!matchedField && (field === "all" || field === "english") && p.english) {
        const flatEn = p.english.replace(/\s+/g, " ").trim();
        const eIdx = flatEn.toLowerCase().indexOf(qLower);
        if (eIdx !== -1) {
          matchedField = "english";
          snippetSource = flatEn;
          idx = eIdx;
          len = query.length;
          score = 78;
        }
      }

      // 4. Apparatus / curated excerpt note match
      if (!matchedField && field === "all") {
        const noteBlob = [
          p.curatedExcerpt?.note,
          p.curatedExcerpt?.translation,
          ...(p.apparatus || []),
        ]
          .filter(Boolean)
          .join(" ")
          .replace(/\s+/g, " ")
          .trim();
        if (noteBlob) {
          const nIdx = noteBlob.toLowerCase().indexOf(qLower);
          if (nIdx !== -1) {
            matchedField = "note";
            snippetSource = noteBlob;
            idx = nIdx;
            len = query.length;
            score = 60;
          }
        }
      }

      // 5. Direct verse reference match (e.g. "2.47" or "6.1")
      if (!matchedField && p.ref.toLowerCase() === qLower) {
        matchedField = "script";
        snippetSource = p.text.replace(/\s+/g, " ").trim();
        idx = 0;
        len = Math.min(24, snippetSource.length);
        score = 95;
      }

      if (matchedField) {
        results.push({
          passage: p,
          matchedField,
          snippetParts: buildSnippet(snippetSource, idx, len),
          score,
        });
        if (results.length >= limit) break;
      }
    }
    if (results.length >= limit) break;
  }

  return results.sort((a, b) => b.score - a.score || a.passage.lineNumber - b.passage.lineNumber);
}
