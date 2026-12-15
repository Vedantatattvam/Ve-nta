import {
  GLOSSARY_DICTIONARY,
  GlossaryTerm,
  lookupTerm,
  normalizeGlossaryKey,
} from "../glossary";
import { PRESEEDED_GRANTHAS } from "../data";
import { PARAMPARA_TRADITIONS, VEDANTA_HISTORICAL_TIMELINE } from "../paramparaData";
import { EARLY_VEDANTA_RESEARCH } from "../earlyVedantaData";
import { BENGAL_VEDANTA_RESEARCH } from "../bengalVedantaData";
import { VEDANTA_TRADITION_TREE, TraditionTreeNode } from "../traditionTreeData";

export interface VerseCrossRef {
  textId: string;
  textTitle: string;
  transliteratedTitle: string;
  chapterId: string;
  chapterTitle: string;
  verseId: string;
  verseNumber: string;
  excerpt: string;
  matchSource: "Sanskrit" | "Translation" | "Bhāṣya";
}

export interface GranthaCrossRef {
  textId: string;
  title: string;
  transliteratedTitle: string;
  author: string;
  school: string;
}

export interface TraditionCrossRef {
  paramparaId: string;
  name: string;
  devanagariName: string;
  founderOrPreceptor: string;
  matchedIn: string;
}

export interface ScholarCrossRef {
  kind: "early" | "bengal";
  id: string | number;
  name: string;
  secondaryName?: string;
  tradition: string;
  matchedIn: string;
}

export interface TimelineCrossRef {
  milestoneId: string;
  epochName: string;
  yearOrCentury: string;
  title: string;
  sampradayaId: string;
  matchedIn: string;
}

export interface TreeNodeCrossRef {
  nodeId: string;
  sanskritTitle: string;
  iastTitle: string;
  author?: string;
  century?: string;
  branchName: string;
  paramparaId: string;
  granthaId?: string;
}

export interface GlossaryCrossReferences {
  verses: VerseCrossRef[];
  granthas: GranthaCrossRef[];
  traditions: TraditionCrossRef[];
  scholars: ScholarCrossRef[];
  timeline: TimelineCrossRef[];
  treeNodes: TreeNodeCrossRef[];
  totalCount: number;
}

// Very short pure-ASCII words that could collide with common English syllables unless accented or Devanāgarī
const STRICT_DIACRITIC_ONLY_KEYS = new Set([
  "anu",
  "ahi",
  "aja",
  "asat",
  "arti",
  "asha",
  "cara",
  "catu",
  "dina",
  "dura",
  "gir",
  "katha",
  "mana",
  "mata",
  "nari",
  "nasa",
  "pata",
  "prod",
  "sara",
  "sima",
  "vada",
  "vata",
  "vici",
]);

// Pure-English Wisdomlib headwords whose English word collides with ordinary prose in translations;
// skip matching the bare English headword while still indexing their Sanskrit altSpellings & Devanāgarī.
const ENGLISH_HEADWORD_SKIP_KEYS = new Set([
  "deep-sleep",
  "dream",
  "duality",
  "expression",
  "fearless",
  "figurative",
  "five-stains",
  "form",
  "formless",
  "greatness",
  "immovable",
  "intelligent",
  "light",
  "manifest",
  "motionless",
  "moving",
  "named",
  "omniscience",
  "reflection",
  "restrained",
  "sleeping",
  "soul",
  "thinking",
  "truth",
  "unborn",
  "unnamed",
]);

const ENGLISH_ALT_SKIP_TOKENS = new Set([
  "deep sleep",
  "dreaming",
  "five stains",
  "omniscient",
  "thought",
]);

function escapeRegex(s: string): string {
  return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function buildSearchPatternsForEntry(entry: GlossaryTerm): {
  latinRe: RegExp | null;
  devaRe: RegExp | null;
} {
  const key = entry.key || normalizeGlossaryKey(entry.term);
  const candidates = new Set<string>();
  if (!ENGLISH_HEADWORD_SKIP_KEYS.has(key)) {
    candidates.add(entry.term);
  }
  if (entry.altSpellings) {
    entry.altSpellings.forEach((s) => {
      if (s && s.trim().length >= 3) candidates.add(s.trim());
    });
  }

  const latinTokens: string[] = [];
  for (const cand of candidates) {
    const clean = cand.trim();
    if (clean.length < 3) continue;
    // Skip unaccented tiny ambiguous words like "asha", "aja", "ahi", "anu"
    const hasDiacritic = /[āīūṛṝḷṅñṭḍṇśṣḥṁṃ]/i.test(clean);
    if (STRICT_DIACRITIC_ONLY_KEYS.has(key) && !hasDiacritic) continue;
    if (ENGLISH_HEADWORD_SKIP_KEYS.has(key) && clean.toLowerCase() === entry.term.toLowerCase()) continue;
    if (ENGLISH_ALT_SKIP_TOKENS.has(clean.toLowerCase())) continue;
    latinTokens.push(clean);
    // Also add plain ASCII form for longer (>= 5 char) terms so English prose variants match
    const ascii = clean.normalize("NFD").replace(/[\u0300-\u036f]/g, "");
    if (ascii.length >= 5 && ascii.toLowerCase() !== clean.toLowerCase()) {
      latinTokens.push(ascii);
    }
  }

  const uniqueLatin = Array.from(new Set(latinTokens)).sort((a, b) => b.length - a.length);
  const latinRe =
    uniqueLatin.length > 0
      ? new RegExp(`(?<![\\p{L}\\p{M}])(?:${uniqueLatin.map(escapeRegex).join("|")})(?![\\p{L}\\p{M}])`, "iu")
      : null;

  let devaRe: RegExp | null = null;
  if (entry.devanagari && /[\u0900-\u097F]/.test(entry.devanagari)) {
    const cleanDeva = entry.devanagari.trim();
    if (cleanDeva.length >= 2) {
      const variants = new Set<string>([cleanDeva]);
      if (cleanDeva.endsWith("द्")) {
        variants.add(cleanDeva.slice(0, -2) + "त्");
      }
      const devaPatterns = Array.from(variants).map((v) => {
        const escaped = escapeRegex(v);
        // Allow short inflectional suffixes on >= 4 char stems (e.g. उपशमः, चित्तवृत्तिः, चिदाकाशस्य),
        // optional visarga/anusvāra on 3-char stems (e.g. योगः, अणुः),
        // and strict word boundaries on 2-char stems (e.g. चित्, चर) to prevent false matches like किञ्चित्.
        if (v.length >= 5) return `${escaped}[\\p{L}\\p{M}]{0,3}`;
        if (v.length >= 4) return `${escaped}[\\p{L}\\p{M}]{0,2}`;
        if (v.length >= 3) return `${escaped}[ःं]?`;
        return escaped;
      });
      devaRe = new RegExp(`(?<![\\p{L}\\p{M}])(?:${devaPatterns.join("|")})(?![\\p{L}\\p{M}])`, "u");
    }
  }

  return { latinRe, devaRe };
}

function matchesEntry(
  text: string | undefined,
  latinRe: RegExp | null,
  devaRe: RegExp | null
): boolean {
  if (!text) return false;
  if (latinRe && latinRe.test(text)) return true;
  if (devaRe && devaRe.test(text)) return true;
  return false;
}

const CROSS_REF_CACHE = new Map<string, GlossaryCrossReferences>();

/**
 * Computes (and memoizes) site-wide cross-references for a single glossary term across:
 * 1. Canonical Granthas metadata
 * 2. Specific Verses / Mantras / Sūtras / Bhāṣyas
 * 3. Vedānta Paramparā lineages & gurus
 * 4. Early Vedānta (Nakamura) & Bengal Vedānta masters & scholars
 */
export function getCrossReferencesForTerm(termOrKey: string): GlossaryCrossReferences {
  const entry = GLOSSARY_DICTIONARY[termOrKey] || lookupTerm(termOrKey);
  if (!entry) {
    return { verses: [], granthas: [], traditions: [], scholars: [], timeline: [], treeNodes: [], totalCount: 0 };
  }

  const cacheKey = entry.key || normalizeGlossaryKey(entry.term);
  const cached = CROSS_REF_CACHE.get(cacheKey);
  if (cached) return cached;

  const { latinRe, devaRe } = buildSearchPatternsForEntry(entry);

  const granthas: GranthaCrossRef[] = [];
  const verses: VerseCrossRef[] = [];
  const traditions: TraditionCrossRef[] = [];
  const scholars: ScholarCrossRef[] = [];
  const timeline: TimelineCrossRef[] = [];
  const treeNodes: TreeNodeCrossRef[] = [];

  // 1 & 2. Granthas and Verses
  for (const g of PRESEEDED_GRANTHAS) {
    const gMeta = `${g.title} ${g.transliteratedTitle} ${g.author} ${g.school} ${g.description} ${g.foundationalText || ""} ${g.refutationsDet || ""} ${g.supportsDet || ""}`;
    if (matchesEntry(gMeta, latinRe, devaRe)) {
      granthas.push({
        textId: g.id,
        title: g.title,
        transliteratedTitle: g.transliteratedTitle,
        author: g.author,
        school: g.school,
      });
    }

    if (!g.chapters) continue;
    for (const ch of g.chapters) {
      if (!ch.verses) continue;
      for (const v of ch.verses) {
        if (verses.length >= 24) break;
        const sanskritText = `${v.mulaSanskrit} ${v.mulaIast} ${v.padaccheda || ""}`;
        const transText = `${v.englishTranslation || ""} ${v.title || ""}`;
        const bhashyaText = `${v.bhashyaExtract || ""} ${v.commentaryNotes || ""} ${(v.bhashyas || [])
          .map(
            (b) =>
              `${b.name} ${b.devanagariName || ""} ${b.author || ""} ${b.mulaExtract || ""} ${b.mulaIast || ""} ${b.englishExplanation || ""} ${b.commentaryNotes || ""} ${(b.tikas || [])
                .map(
                  (t) =>
                    `${t.name} ${t.devanagariName || ""} ${t.author || ""} ${t.mulaExtract || ""} ${t.mulaIast || ""} ${t.englishExplanation || ""} ${t.dialecticalNotes || ""}`
                )
                .join(" ")}`
          )
          .join(" ")}`;

        let matchSource: VerseCrossRef["matchSource"] | null = null;
        let excerpt = "";

        if (matchesEntry(sanskritText, latinRe, devaRe)) {
          matchSource = "Sanskrit";
          excerpt = (v.mulaIast || v.mulaSanskrit).slice(0, 140);
        } else if (matchesEntry(transText, latinRe, devaRe)) {
          matchSource = "Translation";
          excerpt = (v.englishTranslation || "").slice(0, 140);
        } else if (matchesEntry(bhashyaText, latinRe, devaRe)) {
          matchSource = "Bhāṣya";
          excerpt = (v.bhashyaExtract || v.commentaryNotes || v.englishTranslation || "").slice(0, 140);
        }

        if (matchSource) {
          verses.push({
            textId: g.id,
            textTitle: g.title,
            transliteratedTitle: g.transliteratedTitle,
            chapterId: ch.id,
            chapterTitle: ch.chapterTitle,
            verseId: v.id,
            verseNumber: v.number,
            excerpt: excerpt.trim(),
            matchSource,
          });
        }
      }
      if (verses.length >= 24) break;
    }
  }

  // 3. Paramparā Traditions
  for (const p of PARAMPARA_TRADITIONS) {
    const coreText = `${p.name} ${p.devanagariName} ${p.englishTitle} ${p.founderOrPreceptor} ${p.primaryPhilosophy} ${p.coreDoctrine} ${p.realityModel} ${p.jivaBrahmanRelation} ${p.mokshaMeans}`;
    const guruText = p.keyGurus
      .map((g) => `${g.name} ${g.devanagariName} ${g.keyWorks.join(" ")} ${g.primaryDoctrines.join(" ")} ${g.historicalContext}`)
      .join(" ");

    if (matchesEntry(coreText, latinRe, devaRe)) {
      traditions.push({
        paramparaId: p.id,
        name: p.name,
        devanagariName: p.devanagariName,
        founderOrPreceptor: p.founderOrPreceptor,
        matchedIn: p.coreDoctrine.slice(0, 120),
      });
    } else if (matchesEntry(guruText, latinRe, devaRe)) {
      const matchedGuru = p.keyGurus.find((g) =>
        matchesEntry(`${g.name} ${g.keyWorks.join(" ")} ${g.primaryDoctrines.join(" ")} ${g.historicalContext}`, latinRe, devaRe)
      );
      traditions.push({
        paramparaId: p.id,
        name: p.name,
        devanagariName: p.devanagariName,
        founderOrPreceptor: p.founderOrPreceptor,
        matchedIn: matchedGuru ? `${matchedGuru.name} (${matchedGuru.primaryDoctrines.slice(0, 2).join(", ")})` : p.primaryPhilosophy,
      });
    }
  }

  // 4a. Early Vedānta Pre-Śaṅkara Thinkers
  for (const t of EARLY_VEDANTA_RESEARCH.preSankaraThinkers) {
    const text = `${t.name} ${t.devanagariName} ${t.philosophicalSchool} ${t.coreDoctrine} ${t.epistemologyAndOntology} ${t.nakamuraAnalysis} ${t.keyExtantFragmentsOrWorks.join(" ")}`;
    if (matchesEntry(text, latinRe, devaRe)) {
      scholars.push({
        kind: "early",
        id: t.id,
        name: t.name,
        secondaryName: t.devanagariName,
        tradition: `Early Vedānta • ${t.centuryPeriod}`,
        matchedIn: t.coreDoctrine.slice(0, 120),
      });
    }
  }

  // 4b. Bengal Vedānta Thinkers & Scholars
  for (const s of BENGAL_VEDANTA_RESEARCH.scholars) {
    const text = `${s.name} ${s.bengaliName || ""} ${s.traditionOrSchool} ${s.keyContribution} ${s.majorWorks.join(" ")}`;
    if (matchesEntry(text, latinRe, devaRe)) {
      scholars.push({
        kind: "bengal",
        id: s.id,
        name: s.name,
        secondaryName: s.bengaliName,
        tradition: `Bengal Vedānta • ${s.eraPeriod}`,
        matchedIn: s.keyContribution.slice(0, 120),
      });
    }
  }

  // 5. Historical Timeline Milestones
  for (const epoch of VEDANTA_HISTORICAL_TIMELINE) {
    for (const ms of epoch.milestones) {
      if (timeline.length >= 16) break;
      const msText = `${ms.title} ${ms.sanskritTitle} ${ms.primaryFigures.join(" ")} ${ms.keyTexts.join(" ")} ${ms.coreEventOrDebate} ${ms.dialecticalSignificance}`;
      if (matchesEntry(msText, latinRe, devaRe)) {
        timeline.push({
          milestoneId: ms.id,
          epochName: epoch.name,
          yearOrCentury: ms.yearOrCentury,
          title: ms.title,
          sampradayaId: ms.sampradayaId,
          matchedIn: ms.coreEventOrDebate.slice(0, 120),
        });
      }
    }
    if (timeline.length >= 16) break;
  }

  // 6. Vedānta Tradition Knowledge Tree (Prasthānatrayī, Bhāṣyas, Ṭīkās & Prakaraṇas)
  const seenTreeKeys = new Set<string>();
  const walkTree = (
    node: TraditionTreeNode,
    inheritedParampara: string,
    branchName: string,
    depth: number
  ) => {
    if (treeNodes.length >= 16) return;
    const currentParampara = node.paramparaId || inheritedParampara;
    const currentBranch = depth === 1 ? node.iastTitle : branchName;
    if (depth >= 1) {
      const nodeText = `${node.sanskritTitle} ${node.iastTitle} ${node.englishSubtitle || ""} ${node.author || ""} ${node.readerNote || ""}`;
      if (matchesEntry(nodeText, latinRe, devaRe)) {
        const dedupeKey = `${currentParampara}::${node.iastTitle.toLowerCase()}`;
        if (!seenTreeKeys.has(dedupeKey)) {
          seenTreeKeys.add(dedupeKey);
          treeNodes.push({
            nodeId: node.id,
            sanskritTitle: node.sanskritTitle,
            iastTitle: node.iastTitle,
            author: node.author,
            century: node.century,
            branchName: currentBranch,
            paramparaId: currentParampara,
            granthaId: node.granthaId,
          });
        }
      }
    }
    if (node.children) {
      for (const child of node.children) {
        walkTree(child, currentParampara, currentBranch, depth + 1);
        if (treeNodes.length >= 16) break;
      }
    }
  };
  walkTree(VEDANTA_TRADITION_TREE, "all", VEDANTA_TRADITION_TREE.iastTitle, 0);

  const totalCount =
    granthas.length +
    verses.length +
    traditions.length +
    scholars.length +
    timeline.length +
    treeNodes.length;
  const result: GlossaryCrossReferences = {
    verses,
    granthas,
    traditions,
    scholars,
    timeline,
    treeNodes,
    totalCount,
  };
  CROSS_REF_CACHE.set(cacheKey, result);
  return result;
}

// Single precompiled Unicode word automaton for fast extraction of glossary terms inside any passage
const AUTO_MATCH_COMPILED: { regex: RegExp | null; tokenToKey: Map<string, string> } = (() => {
  const tokenToKey = new Map<string, string>();
  const latinDisplays: string[] = [];
  const devaDisplays: string[] = [];

  for (const [key, gt] of Object.entries(GLOSSARY_DICTIONARY)) {
    const addCandidate = (raw: string) => {
      const clean = raw.trim();
      if (!clean || clean.length < 3) return;
      const hasDiacritic = /[āīūṛṝḷṅñṭḍṇśṣḥṁṃ]/i.test(clean);
      if (STRICT_DIACRITIC_ONLY_KEYS.has(key) && !hasDiacritic) return;
      const lower = clean.toLowerCase();
      if (ENGLISH_HEADWORD_SKIP_KEYS.has(key) && lower === gt.term.toLowerCase()) return;
      if (ENGLISH_ALT_SKIP_TOKENS.has(lower)) return;
      if (!tokenToKey.has(lower)) {
        tokenToKey.set(lower, key);
        latinDisplays.push(clean);
      }
    };

    if (!ENGLISH_HEADWORD_SKIP_KEYS.has(key)) {
      addCandidate(gt.term);
    }
    if (gt.altSpellings) {
      gt.altSpellings.forEach((alt) => addCandidate(alt));
    }
    if (gt.devanagari && gt.devanagari.trim().length >= 3 && /[\u0900-\u097F]/.test(gt.devanagari)) {
      const d = gt.devanagari.trim();
      if (!tokenToKey.has(d)) {
        tokenToKey.set(d, key);
        devaDisplays.push(d);
      }
    }
  }

  latinDisplays.sort((a, b) => b.length - a.length);
  devaDisplays.sort((a, b) => b.length - a.length);
  if (latinDisplays.length === 0 && devaDisplays.length === 0) {
    return { regex: null, tokenToKey };
  }

  const branches: string[] = [];
  if (latinDisplays.length > 0) {
    branches.push(`(?:${latinDisplays.map(escapeRegex).join("|")})`);
  }
  if (devaDisplays.length > 0) {
    branches.push(`(?:${devaDisplays.map(escapeRegex).join("|")})[ःं]?`);
  }

  const patternStr = `(?<![\\p{L}\\p{M}])(${branches.join("|")})(?![\\p{L}\\p{M}])`;
  return {
    regex: new RegExp(patternStr, "giu"),
    tokenToKey,
  };
})();

export function getGlossaryAutoMatcher() {
  return AUTO_MATCH_COMPILED;
}

/**
 * Extracts distinct glossary entries present in any passage/verse/commentary text.
 * Used for showing "Glossary & Cross-References" chips on verses, doctrines, and thinker cards.
 */
export function extractTermsInText(text: string, maxTerms = 12): GlossaryTerm[] {
  if (!text || !AUTO_MATCH_COMPILED.regex) return [];
  const { regex, tokenToKey } = AUTO_MATCH_COMPILED;
  regex.lastIndex = 0;

  const seenKeys = new Set<string>();
  const matched: GlossaryTerm[] = [];

  let match: RegExpExecArray | null;
  while ((match = regex.exec(text)) !== null) {
    const token = match[0];
    const resolvedKey =
      tokenToKey.get(token.toLowerCase()) ||
      tokenToKey.get(token) ||
      lookupTerm(token)?.key;

    if (resolvedKey && !seenKeys.has(resolvedKey) && GLOSSARY_DICTIONARY[resolvedKey]) {
      seenKeys.add(resolvedKey);
      matched.push(GLOSSARY_DICTIONARY[resolvedKey]);
      if (matched.length >= maxTerms) break;
    }
  }

  return matched;
}
