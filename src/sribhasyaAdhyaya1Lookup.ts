import { GranthaVerse } from "./types";
import { SRIBHASHYA_PADA_1_REST } from "./sribhasyaPada1Data";
import { SRIBHASHYA_PADA_2 } from "./sribhasyaPada2Data";
import { SRIBHASHYA_PADA_3 } from "./sribhasyaPada3Data";
import { SRIBHASHYA_PADA_4 } from "./sribhasyaPada4Data";
import { SRIBHASHYA_ADHYAYA_2_CHAPTERS } from "./sribhasyaAdhyaya2Data";
import { SRIBHASHYA_ADHYAYA_3_CHAPTERS } from "./sribhasyaAdhyaya3Data";
import { SRIBHASHYA_ADHYAYA_4_CHAPTERS } from "./sribhasyaAdhyaya4Data";

/**
 * Aligns Śāṅkara-numbered Brahmasūtra IDs (used in BRAHMASUTRA_ADHYAYA_1..4)
 * with Bhagavān Śrī Rāmānuja's Śrībhāṣya sūtra numbering across all 4 Adhyāyas.
 */
const SANKARA_TO_RAMANUJA_ID: Record<string, string> = {
  // Adhyāya 1
  "bs-1-1-12": "sb-1-1-13", // आनन्दमयोऽभ्यासात्
  "bs-1-1-22": "sb-1-1-23", // आकाशस्तल्लिङ्गात्
  "bs-1-2-18": "sb-1-2-19", // अन्तर्याम्यधिदैवादिषु
  "bs-1-3-8": "sb-1-3-7",   // भूमा सम्प्रसादादध्युपदेशात्
  "bs-1-3-10": "sb-1-3-9",  // अक्षरमम्बरान्तधृतेः
  // Adhyāya 2
  "bs-2-1-14": "sb-2-1-15", // तदनन्यत्वमारम्भणशब्दादिभ्यः
  "bs-2-2-28": "sb-2-2-27", // नाभाव उपलब्धेः
  "bs-2-2-29": "sb-2-2-28", // वैधर्म्याच्च न स्वप्नादिवत्
  "bs-2-3-43": "sb-2-3-42", // अंशो नानाव्यपदेशात्
  "bs-2-3-50": "sb-2-3-49", // आभास एव च
  // Adhyāya 3
  "bs-3-2-22": "sb-3-2-21", // प्रकृतैतावत्त्वं हि प्रतिषेधति
  // Adhyāya 4
  "bs-4-4-23": "sb-4-4-22", // अनावृत्तिः शब्दादनावृत्तिः शब्दात्
};

let cachedVerseMap: Map<string, GranthaVerse> | null = null;

function getVerseMap(): Map<string, GranthaVerse> {
  if (cachedVerseMap) return cachedVerseMap;
  const map = new Map<string, GranthaVerse>();
  for (const ch of [
    SRIBHASHYA_PADA_1_REST,
    SRIBHASHYA_PADA_2,
    SRIBHASHYA_PADA_3,
    SRIBHASHYA_PADA_4,
    ...SRIBHASHYA_ADHYAYA_2_CHAPTERS,
    ...SRIBHASHYA_ADHYAYA_3_CHAPTERS,
    ...SRIBHASHYA_ADHYAYA_4_CHAPTERS,
  ]) {
    for (const v of ch.verses) {
      map.set(v.id, v);
    }
  }
  cachedVerseMap = map;
  return map;
}

/**
 * Returns the verbatim Sanskrit Śrībhāṣya text for any Brahmasūtra verse ID
 * across Adhyāyas 1–4 (e.g., "bs-1-1-2" .. "bs-4-4-23" or "sb-1-1-2" .. "sb-4-4-22").
 */
export function getSribhashyaText(verseIdOrNum?: string): string | undefined {
  if (!verseIdOrNum) return undefined;
  const normalized = verseIdOrNum.toLowerCase().trim();
  const mappedId =
    SANKARA_TO_RAMANUJA_ID[normalized] ||
    (/^bs-[1-4]-/.test(normalized) ? normalized.replace(/^bs-/, "sb-") : normalized);

  const verse = getVerseMap().get(mappedId);
  return verse?.mulaSanskrit;
}

/** Backwards-compatible alias retained for callers importing Adhyāya 1 lookup. */
export const getSribhashyaAdhyaya1Text = getSribhashyaText;
