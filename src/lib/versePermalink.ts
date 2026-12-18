/**
 * Canonical Verse Permalink, Section/Unit Normalization, & Citation Builder
 *
 * Implements Rules 1, 2, and 3 across all canonical works:
 *   1. Verse path: /text/{textId}/{sectionNumber}/{verseNumber} (Roman/Arabic digits only)
 *   2. Canonical URL: https://www.vedantatattvam.com/text/{textId}/{sectionNumber}/{verseNumber}
 *   3. Standardized Cite string:
 *      "{Short work title}, {Section label} {section number}, {unit} {verse number}, {verse link}"
 */

import { GranthaChapter, GranthaVerse, TextEntry } from "../types";
import { PRESEEDED_GRANTHAS } from "../data";

export const CANONICAL_WWW_ORIGIN = "https://www.vedantatattvam.com";

export type StandardizedVerseUnit = "sūtra" | "verse" | "kārikā" | "mantra";

export interface ResolvedVerseMeta {
  textId: string;
  shortWorkTitle: string;
  sectionLabel: string;
  sectionNumber: string;
  unit: StandardizedVerseUnit;
  verseNumber: string;
  path: string;
  canonicalUrl: string;
  citeText: string;
  chapterId: string;
  verseId: string;
}

export interface ResolvedWorkPathMeta {
  textId: string;
  shortWorkTitle: string;
  path: string;
  canonicalUrl: string;
}

const DIGIT_BLOCK_MAP: Array<[number, number]> = [
  [0x0966, 0x096f], // Devanāgarī
  [0x09e6, 0x09ef], // Bengali
  [0x0a66, 0x0a6f], // Gurmukhi
  [0x0ae6, 0x0aef], // Gujarati
  [0x0b66, 0x0b6f], // Odia
  [0x0be6, 0x0bef], // Tamil
  [0x0c66, 0x0c6f], // Telugu
  [0x0ce6, 0x0cef], // Kannada
  [0x0d66, 0x0d6f], // Malayalam
];

/**
 * Converts Indic numerals (Devanāgarī ०-९, Bengali, etc.) to ASCII Roman digits (0-9).
 */
export function toRomanDigits(input: string): string {
  if (!input) return "";
  let out = "";
  for (let i = 0; i < input.length; i++) {
    const code = input.charCodeAt(i);
    let replaced = false;
    for (const [start, end] of DIGIT_BLOCK_MAP) {
      if (code >= start && code <= end) {
        out += String.fromCharCode(48 + (code - start));
        replaced = true;
        break;
      }
    }
    if (!replaced) {
      out += input[i];
    }
  }
  return out;
}

/**
 * Plain work names (no "Complete", no author, no verse ranges, no Devanāgarī).
 */
const SHORT_WORK_TITLES: Record<string, string> = {
  isopanisad: "Īśāvāsyopaniṣad",
  kenopanisad: "Kenopaniṣad",
  kathopanisad: "Kaṭhopaniṣad",
  prasnopanisad: "Praśnopaniṣad",
  mundakopanisad: "Muṇḍakopaniṣad",
  mandukyopanisad: "Māṇḍūkyopaniṣad",
  aitareyopanisad: "Aitareyopaniṣad",
  taittiriyopanisad: "Taittirīyopaniṣad",
  chandogyopanisad: "Chāndogyopaniṣad",
  brhadaranyakopanisad: "Bṛhadāraṇyakopaniṣad",
  acamanopanisad: "Ācamanopaniṣad",
  brahmasutra: "Brahmasūtrāṇi",
  "brahmasutra-saktabhasya": "Brahmasūtra-Śāktabhāṣyam",
  bhagavadgita: "Śrīmad Bhagavad Gītā",
  tattvabodha: "Tattvabodhaḥ",
  mahavakyam: "Mahāvākyam",
  advaitamakaranda: "Advaitamakarandaḥ",
  advaitarasamanjari: "Advaitarasamañjarī",
  advaitapancaratnam: "Advaita Pañcaratnam",
  ganesapancaratnam: "Śrī Gaṇeśa Pañcaratnam",
  advaitanubhuti: "Advaitānubhūtiḥ",
  anatmasrivigarhana: "Anātmaśrīvigarhaṇam",
  aparokshanubhuti: "Aparokṣānubhūtiḥ",
  atmabodha: "Ātmabodhaḥ",
  upadesasahasri: "Upadeśasāhasrī",
  tattvopadesa: "Tattvopadeśaḥ",
  dasasloki: "Daśaślokī",
  kaupinapancakam: "Kaupīnapañcakam",
  jivanmuktanandalahari: "Jīvanmuktānandalaharī",
  dasaslokistuti: "Daśaślokīstutiḥ",
  dhanyastakam: "Dhanyāṣṭakam",
  nirgunamanasapuja: "Nirguṇamānasapūjā",
  nirvanamanjari: "Nirvāṇamañjarī",
  nirvanasatkam: "Nirvāṇaṣaṭkam",
  subrahmanyabhujangam: "Subrahmaṇyabhujaṅgam",
  ganesabhujangam: "Gaṇeśabhujaṅgam",
  bhavanibhujangam: "Bhavānībhujaṅgam",
  devibhujangastotram: "Devībhujaṅgastotram",
  devicatussastyupacarapujastotram: "Devīcatuḥṣaṣṭyupacārapūjāstotram",
  gauridasakam: "Gaurīdaśakam",
  kalyanavrstistava: "Kalyāṇavṛṣṭistavaḥ",
  lalitavadanaravindam: "Lalitāvadanāravindam",
  mantramatrkapuspamalastava: "Mantramātṛkāpuṣpamālāstavaḥ",
  navaratnamalika: "Navaratnamālikā",
  saundaryalahari: "Saundaryalaharī",
  tripurasundaryastakam: "Tripurasundaryaṣṭakam",
  tripurasundarimanasapujastotram: "Tripurasundarīmānasapūjāstotram",
  tripurasundarivedapadastotram: "Tripurasundarīvedapādastotram",
  anandalahari: "Ānandalaharī (20 vv.)",
  acyutastakam: "Acyutāṣṭakam",
  bhagavanmanasapuja: "Bhagavanmānasapūjā",
  govindastakam: "Govindāṣṭakam",
  hanumatpancaratnam: "Hanumatpañcaratnam",
  haristuti: "Haristutiḥ (Harimīḍe)",
  krsnastakam: "Kṛṣṇāṣṭakam",
  lakshminrsimhakarunarasastotram: "Lakṣmīnṛsiṁhakaruṇārasastotram",
  lakshminrsimhapancaratnam: "Lakṣmīnṛsiṁha Pañcaratnam",
  mohamudgara: "Mohamudgaraḥ (Bhaja Govindam)",
  pandurangastakam: "Pāṇḍuraṅgāṣṭakam",
  visnupadadikesantastotram: "Viṣṇupādādikeśāntastotram",
  ramabhujangaprayatastotram: "Śrī Rāmabhujaṅgaprayātastotram",
  visnubhujangaprayatastotram: "Śrī Viṣṇubhujaṅgaprayātastotram",
  "daksinamurti-upasakanam": "Śrī Dakṣiṇāmūrtistotram",
  naiskarmyasiddhi: "Naiṣkarmyasiddhiḥ",
  vedantasara: "Vedāntasāraḥ",
  jivanmuktiviveka: "Jīvanmuktivivekaḥ",
  pancadasi: "Pañcadaśī",
  drgdrsyaviveka: "Dṛgdṛśyavivekaḥ",
  vedantaparibhasa: "Vedāntaparibhāṣā",
  advaitasiddhi: "Advaitasiddhiḥ",
  taptacakrankanavidhvamsanam: "Taptacakrāṅkanavidhvaṁsanam",
  vivekacudamani: "Vivekacūḍāmaṇiḥ",
  sribhasya: "Śrībhāṣyam",
  yatindramatadipika: "Yatīndramatadīpikā",
  upadhikhandana: "Upādhikhaṇḍanam",
  visnutattvavinirnaya: "Viṣṇutattvavinirṇayaḥ",
  nyayamrta: "Nyāyāmṛtam",
  anubhasya: "Aṇubhāṣyam",
  "vedanta-parijata-saurabha": "Vedānta-Pārijāta-Saurabham",
  caitanyacandramrtam: "Caitanyacandrāmṛtam",
  siddhantaratna: "Siddhāntaratnam",
  "vivekananda-practical-vedanta": "Practical Vedānta",
  "aurobindo-life-divine": "The Life Divine",
  "ramana-ulladu-narpadu": "Uḷḷadu Nāṟpadu",
  "chinmayananda-holy-geeta": "The Holy Geeta",
  "radhakrishnan-idealist-view": "An Idealist View of Life",
  "swaminarayan-brahmasutra-bhashyam": "Brahmasūtra-Svāminārāyaṇa-Bhāṣyam",
  "swaminarayan-upanishad-bhashyam": "Upaniṣat-Svāminārāyaṇa-Bhāṣyam",
  "swaminarayan-gita-bhashyam": "Śrīmad-Bhagavad-Gītā-Svāminārāyaṇa-Bhāṣyam",
  "swaminarayan-siddhanta-sudha": "Svāminārāyaṇa-Siddhānta-Sudhā",
  vachanamrut: "Vacanāmṛtam",
  "vijnana-vedanta-infinite-paths": "Infinite Paths to Infinite Reality",
  "anirvan-veda-mimamsa": "Veda-Mīmāṁsā",
  "anirvan-buddhiyoga": "Buddhiyoga of the Gītā",
  "kc-bhattacharya-subject-freedom": "The Subject as Freedom",
  "nigamananda-vedanta-viveka": "Vedānta Viveka",
};

export function getShortWorkTitle(grantha: Pick<TextEntry, "id" | "title" | "transliteratedTitle">): string {
  if (SHORT_WORK_TITLES[grantha.id]) {
    return SHORT_WORK_TITLES[grantha.id];
  }
  const raw = (grantha.transliteratedTitle || grantha.title || grantha.id).trim();
  // Strip parenthetical Devanāgarī, subtitles, ranges, author tails, and "Complete"
  let clean = raw
    .replace(/\([^)]*\)/g, "")
    .replace(/\[[^\]]*\]/g, "")
    .replace(/\s+[—–-]\s+.*$/, "")
    .replace(/\s*\/.*$/, "")
    .replace(/\bComplete\b/gi, "")
    .replace(/[\u0900-\u097F]+/g, "")
    .replace(/\s+/g, " ")
    .trim();
  if (!clean) clean = grantha.title.replace(/\([^)]*\)/g, "").trim() || grantha.id;
  return clean;
}

const ORDINAL_MAP: Record<string, number> = {
  prathama: 1,
  dvitiya: 2,
  trtiya: 3,
  caturtha: 4,
  pancama: 5,
  sastha: 6,
  saptama: 7,
  astama: 8,
  first: 1,
  second: 2,
  third: 3,
  fourth: 4,
  fifth: 5,
  sixth: 6,
  seventh: 7,
  eighth: 8,
  ninth: 9,
  tenth: 10,
  eleventh: 11,
  twelfth: 12,
};

function parseOrdinalsToDigits(text: string): string {
  let result = text;
  for (const [word, num] of Object.entries(ORDINAL_MAP)) {
    const re = new RegExp(`\\b${word}\\b`, "gi");
    result = result.replace(re, String(num));
  }
  // Handle diacritic ordinals (Prathamaṁ / Dvitīya / Tṛtīya / Caturtha)
  result = result
    .replace(/prathama[ṁm]?/gi, "1")
    .replace(/dvit[īi]ya[ṁm]?/gi, "2")
    .replace(/t[ṛr]t[īi]ya[ṁm]?/gi, "3")
    .replace(/caturtha[ṁm]?/gi, "4");
  return result;
}

/**
 * Extracts real structural section label & Roman-digit section number from a chapter.
 */
function extractRawSectionInfo(
  grantha: TextEntry,
  chapter: GranthaChapter,
  chapterIndex: number
): { sectionLabel: string; sectionNumber: string } {
  const titleAscii = toRomanDigits(chapter.chapterTitle || "");
  const titleWithOrd = parseOrdinalsToDigits(titleAscii);
  const head = titleWithOrd.split(":")[0].trim();

  // Special case: Svāminārāyaṇa Upaniṣad Bhāṣyam chapters are named after individual Upaniṣads
  if (grantha.id === "swaminarayan-upanishad-bhashyam") {
    return {
      sectionLabel: "Upaniṣad",
      sectionNumber: String(chapterIndex + 1),
    };
  }

  // Special case: Māṇḍūkya Upaniṣad & Kārikā (Chapter 0 = Mūla, Chapters 1..4 = Prakaraṇa 1..4)
  if (grantha.id === "mandukyopanisad") {
    if (chapterIndex === 0 || chapter.id === "mandukya-mula") {
      return { sectionLabel: "Mūla", sectionNumber: "1" };
    }
    return { sectionLabel: "Prakaraṇa", sectionNumber: String(chapterIndex + 1) };
  }

  // Explicit multi-level headings
  // e.g., "1 Muṇḍaka, 1 Khaṇḍa" -> Muṇḍaka 1.1
  const mundakaKhanda = head.match(/(\d+)\s+Muṇḍaka,\s*(\d+)\s+Khaṇḍa/i);
  if (mundakaKhanda) {
    return {
      sectionLabel: "Muṇḍaka",
      sectionNumber: `${mundakaKhanda[1]}.${mundakaKhanda[2]}`,
    };
  }

  // e.g., "Adhyāya 1, Vallī 1" (Kaṭha) -> Vallī 1.1
  const adhyayaValli = head.match(/Adhyāya\s+(\d+),\s*Vallī\s+(\d+)/i);
  if (adhyayaValli) {
    return {
      sectionLabel: "Vallī",
      sectionNumber: `${adhyayaValli[1]}.${adhyayaValli[2]}`,
    };
  }

  // e.g., "Adhyāya 1, Khaṇḍa 1" (Aitareya) -> Khaṇḍa 1.1
  const adhyayaKhanda = head.match(/Adhyāya\s+(\d+),\s*Khaṇḍa\s+(\d+)/i);
  if (adhyayaKhanda) {
    return {
      sectionLabel: "Khaṇḍa",
      sectionNumber: `${adhyayaKhanda[1]}.${adhyayaKhanda[2]}`,
    };
  }

  // e.g., "Adhyāya 1, Pāda 1" -> Pāda 1.1
  const adhyayaPada = head.match(/Adhyāya\s+(\d+),\s*Pāda\s+(\d+)/i);
  if (adhyayaPada) {
    return {
      sectionLabel: "Pāda",
      sectionNumber: `${adhyayaPada[1]}.${adhyayaPada[2]}`,
    };
  }

  // e.g., "Book 1, Chapter 4" (The Life Divine) -> Chapter 1.4
  const bookChap = head.match(/Book\s+(\d+),\s*Chapter\s+(\d+)/i);
  if (bookChap) {
    return {
      sectionLabel: "Chapter",
      sectionNumber: `${bookChap[1]}.${bookChap[2]}`,
    };
  }

  // e.g., "Chapter 9: Adhyāya 1, Pāda 1 ..." (Śrībhāṣyam) -> Chapter 9
  const chapLead = titleWithOrd.match(/^Chapter\s+(\d+(?:\.\d+)?)\b/i);
  if (chapLead) {
    return { sectionLabel: "Chapter", sectionNumber: chapLead[1] };
  }

  // Taittirīyopaniṣad Vallīs
  if (grantha.id === "taittiriyopanisad") {
    const partMatch = titleWithOrd.match(/Part\s+(\d+)/i);
    if (/Śīkṣāvallī/i.test(head)) {
      return { sectionLabel: "Vallī", sectionNumber: partMatch ? `1.${partMatch[1]}` : "1" };
    }
    if (/Brahmānandavallī/i.test(head)) {
      return { sectionLabel: "Vallī", sectionNumber: partMatch ? `2.${partMatch[1]}` : "2" };
    }
    if (/Bhṛguvallī/i.test(head)) {
      return { sectionLabel: "Vallī", sectionNumber: "3" };
    }
  }

  // Known canonical section terms
  const SECTION_KEYWORDS: Array<[RegExp, string]> = [
    [/\bUllāsa\b/i, "Ullāsa"],
    [/\bĀhnika\b/i, "Āhnika"],
    [/\bSarga\b/i, "Sarga"],
    [/\bKhaṇḍa\b/i, "Khaṇḍa"],
    [/\bPraśna\b/i, "Praśna"],
    [/\bVallī\b/i, "Vallī"],
    [/\bMuṇḍaka\b/i, "Muṇḍaka"],
    [/\bAdhyāya\b/i, "Adhyāya"],
    [/\bPariccheda\b/i, "Pariccheda"],
    [/\bPrakaraṇa(?:m)?\b/i, "Prakaraṇa"],
    [/\bPāda\b/i, "Pāda"],
    [/\bAvatāra\b/i, "Avatāra"],
    [/\bKāṇḍa\b/i, "Kāṇḍa"],
    [/\bTaranga\b/i, "Taraṅga"],
    [/\bTaraṅga\b/i, "Taraṅga"],
    [/\bStabaka\b/i, "Stabaka"],
    [/\bGadhada\b/i, "Gadhada"],
    [/\bVolume\b/i, "Volume"],
    [/\bBook\b/i, "Book"],
    [/\bChapter\b/i, "Chapter"],
    [/\bPart\b/i, "Part"],
    [/\bSection\b/i, "Section"],
  ];

  for (const [regex, label] of SECTION_KEYWORDS) {
    if (regex.test(head) || regex.test(titleWithOrd)) {
      // Try "{number} {label}" or "{label} {number}"
      const after = titleWithOrd.match(new RegExp(`${regex.source}\\s+(\\d+(?:\\.\\d+)?)`, "i"));
      if (after) {
        return { sectionLabel: label, sectionNumber: after[1] };
      }
      const before = titleWithOrd.match(new RegExp(`(\\d+(?:\\.\\d+)?)\\s+${regex.source}`, "i"));
      if (before) {
        return { sectionLabel: label, sectionNumber: before[1] };
      }
      return { sectionLabel: label, sectionNumber: String(chapterIndex + 1) };
    }
  }

  // Upodeśasāhasrī Chapter 0 (Upadeśapañcakam) vs Prakaraṇas
  if (/Prefatory Verses|Upodghāta|Śānti Pāṭha|Introduction|Maṅgala/i.test(head)) {
    return {
      sectionLabel: grantha.id === "isopanisad" ? "Śānti Pāṭha" : "Section",
      sectionNumber: grantha.chapters.length > 1 ? String(chapterIndex + 1) : "1",
    };
  }

  // Standalone roman chapter index like "I" in "Chapter I"
  const romanMatch = head.match(/\b(I|II|III|IV|V|VI|VII|VIII|IX|X)\b/);
  if (romanMatch) {
    const romanMap: Record<string, number> = {
      I: 1, II: 2, III: 3, IV: 4, V: 5, VI: 6, VII: 7, VIII: 8, IX: 9, X: 10,
    };
    return {
      sectionLabel: "Chapter",
      sectionNumber: String(romanMap[romanMatch[1]] || chapterIndex + 1),
    };
  }

  // Default Section label based on work genre
  return {
    sectionLabel: "Section",
    sectionNumber: String(chapterIndex + 1),
  };
}

/**
 * Determines the strict unit ("sūtra" | "verse" | "kārikā" | "mantra") — NEVER "sūtra/verse".
 */
export function getVerseUnit(
  grantha: TextEntry,
  chapter: GranthaChapter,
  verse: GranthaVerse
): StandardizedVerseUnit {
  const numStr = `${verse.number || ""} ${verse.title || ""}`.toLowerCase();
  const chStr = `${chapter.chapterTitle || ""}`.toLowerCase();

  if (/\bsūtra\b|सूत्र/.test(numStr)) return "sūtra";
  if (/\bkārikā\b|कारिका/.test(numStr)) return "kārikā";
  if (/\bmantra\b|मन्त्र/.test(numStr)) return "mantra";
  if (/śloka|श्लोक|\bverse\b|\bmaṅgala\b|मङ्गल/.test(numStr)) return "verse";

  if (
    grantha.id === "brahmasutra" ||
    grantha.id === "brahmasutra-saktabhasya" ||
    grantha.id === "anubhasya" ||
    grantha.id === "vedanta-parijata-saurabha" ||
    grantha.id === "swaminarayan-brahmasutra-bhashyam" ||
    (grantha.id === "sribhasya" && /sūtra|सूत्र/.test(chStr))
  ) {
    return "sūtra";
  }

  if (
    grantha.id === "naiskarmyasiddhi" ||
    grantha.id === "nyayamrta" ||
    grantha.id === "upadhikhandana" ||
    grantha.id === "swaminarayan-siddhanta-sudha" ||
    (grantha.id === "mandukyopanisad" && chapter.id !== "mandukya-mula") ||
    (grantha.id === "jivanmuktiviveka" && /kārikā/.test(chStr))
  ) {
    return "kārikā";
  }

  if (
    grantha.id === "isopanisad" ||
    grantha.id === "kenopanisad" ||
    grantha.id === "kathopanisad" ||
    grantha.id === "prasnopanisad" ||
    grantha.id === "mundakopanisad" ||
    grantha.id === "aitareyopanisad" ||
    grantha.id === "taittiriyopanisad" ||
    grantha.id === "chandogyopanisad" ||
    grantha.id === "brhadaranyakopanisad" ||
    grantha.id === "acamanopanisad" ||
    grantha.id === "swaminarayan-upanishad-bhashyam" ||
    (grantha.id === "mandukyopanisad" && chapter.id === "mandukya-mula")
  ) {
    return "mantra";
  }

  return "verse";
}

/**
 * Normalizes any raw verse.number string into clean Roman digits safe for /text/{id}/{sec}/{verse}.
 * Guarantees ASCII digits & dots/hyphens only (no spaces, Devanāgarī numerals, or URL-unsafe chars).
 */
function extractRawVerseNumber(
  _grantha: TextEntry,
  chapter: GranthaChapter,
  verse: GranthaVerse,
  verseIndex: number
): string {
  const ascii = toRomanDigits(String(verse.number || ""))
    .replace(/॥+/g, ".")
    .replace(/[।|]+/g, "")
    .trim();

  if (!ascii) {
    return String(verseIndex + 1);
  }

  // Prefer explicit parenthetical reference when label repeats e.g. "कारिका १.१ (1.1)" or "श्लोक १ (1)"
  // But NOT "(Sūtra 1)", "(1–4)", "(उपसंहारः)", etc.
  const parenRef = ascii.match(/\((\d+(?:\.\d+)*)\)\s*$/);
  if (parenRef) {
    return parenRef[1];
  }

  // Handle "1.1.1 (Sūtra 1)" -> "1.1.1"
  const leadMultiNum = ascii.match(/^(\d+(?:\.\d+)+)\b/);
  if (leadMultiNum) {
    return leadMultiNum[1];
  }

  // Handle "1॥0" or "6॥0–6॥1" already converted to dots: "4.1.0–4.1.5" or "6.0–6.1"
  const dottedWithRange = ascii.match(/^(\d+(?:\.\d+)*(?:[–-]\d+(?:\.\d+)*)+)/);
  if (dottedWithRange) {
    return dottedWithRange[1].replace(/[–—]/g, "-");
  }

  // Handle patterns like "Khaṇḍa 1, Mantra 1", "Praśna 1, Mantra 1", "Muṇḍaka 1.1, Mantra 1", "Pāda 1, Śloka 1"
  const compoundRef = ascii.match(
    /(?:Khaṇḍa|Praśna|Muṇḍaka|Pāda|Adhyāya|Chapter|Section|Pariccheda|Prakaraṇa)\s+(\d+(?:\.\d+)?)\s*[,·]\s*(?:Mantra|Śloka|Verse|Kārikā|Section|Sūtra)\s+(\d+(?:[–-]\d+)?)/i
  );
  if (compoundRef) {
    return `${compoundRef[1]}.${compoundRef[2].replace(/[–—]/g, "-")}`;
  }

  // Handle "Bhagavad Gītā 15.16-17" or "Taittirīya Up. 1.1" or "Īśāvāsy Up. 4" or "Verse 2.47" or "Kārikā 1.1"
  const trailingRef = ascii.match(/\b(\d+(?:\.\d+)*(?:[–-]\d+(?:\.\d+)*)?)\b/);
  if (trailingRef) {
    // Check if there is a Roman numeral section + verse like "Section II" or "Ch. I · Section V"
    return trailingRef[1].replace(/[–—]/g, "-");
  }

  // Handle Roman numerals like "Section I (pp. vi–viii)" when no Arabic digit present
  const romanSec = ascii.match(/\bSection\s+([IVXLC]+)\b/i);
  if (romanSec) {
    const map: Record<string, number> = { I: 1, II: 2, III: 3, IV: 4, V: 5, VI: 6, VII: 7, VIII: 8, IX: 9, X: 10 };
    if (map[romanSec[1].toUpperCase()]) {
      return String(map[romanSec[1].toUpperCase()]);
    }
  }

  // If intro / invocation / unnumbered prose section inside chapter: use deterministic index
  if (/śānti|upodghāta|intro|maṅgala/i.test(ascii) && chapter.verses.length === 1) {
    return "0";
  }

  return String(verseIndex + 1);
}

interface ComputedChapter {
  chapter: GranthaChapter;
  chapterIndex: number;
  sectionLabel: string;
  sectionNumber: string;
}

interface ComputedWorkIndex {
  grantha: TextEntry;
  shortWorkTitle: string;
  chaptersById: Map<string, ComputedChapter>;
  versesById: Map<string, ResolvedVerseMeta>;
  byPathKey: Map<string, { chapterId: string; verseId: string }>;
  bySectionNumber: Map<string, string>;
}

const workIndexCache = new Map<string, ComputedWorkIndex>();

function buildWorkIndex(grantha: TextEntry): ComputedWorkIndex {
  const shortWorkTitle = getShortWorkTitle(grantha);
  const chapters = grantha.chapters || [];

  // Step 1: Compute raw section numbers and disambiguate any duplicates within the same work
  const usedSections = new Set<string>();
  const chaptersById = new Map<string, ComputedChapter>();
  const bySectionNumber = new Map<string, string>();
  const versesById = new Map<string, ResolvedVerseMeta>();
  const byPathKey = new Map<string, { chapterId: string; verseId: string }>();

  chapters.forEach((chapter, chIdx) => {
    const rawSec = extractRawSectionInfo(grantha, chapter, chIdx);
    let sectionNumber = rawSec.sectionNumber.replace(/[^a-zA-Z0-9.-]/g, "") || String(chIdx + 1);

    if (usedSections.has(sectionNumber)) {
      let suffix = 2;
      while (usedSections.has(`${sectionNumber}.${suffix}`)) {
        suffix++;
      }
      sectionNumber = `${sectionNumber}.${suffix}`;
    }
    usedSections.add(sectionNumber);

    const compChap: ComputedChapter = {
      chapter,
      chapterIndex: chIdx,
      sectionLabel: rawSec.sectionLabel,
      sectionNumber,
    };
    chaptersById.set(chapter.id, compChap);
    bySectionNumber.set(sectionNumber.toLowerCase(), chapter.id);

    // Step 2: Compute clean Roman-digit verse numbers and guarantee uniqueness within chapter
    const usedVerseNums = new Set<string>();
    const verses = chapter.verses || [];
    verses.forEach((verse, vIdx) => {
      let verseNumber = extractRawVerseNumber(grantha, chapter, verse, vIdx)
        .replace(/[^a-zA-Z0-9.-]/g, "")
        .replace(/^-+|-+$/g, "");
      if (!verseNumber) verseNumber = String(vIdx + 1);

      if (usedVerseNums.has(verseNumber)) {
        let suffix = 2;
        while (usedVerseNums.has(`${verseNumber}.${suffix}`)) {
          suffix++;
        }
        verseNumber = `${verseNumber}.${suffix}`;
      }
      usedVerseNums.add(verseNumber);

      const unit = getVerseUnit(grantha, chapter, verse);
      const path = `/text/${encodeURIComponent(grantha.id)}/${encodeURIComponent(sectionNumber)}/${encodeURIComponent(verseNumber)}`;
      const canonicalUrl = `${CANONICAL_WWW_ORIGIN}${path}`;
      const citeText = `${shortWorkTitle}, ${rawSec.sectionLabel} ${sectionNumber}, ${unit} ${verseNumber}, ${canonicalUrl}`;

      const meta: ResolvedVerseMeta = {
        textId: grantha.id,
        shortWorkTitle,
        sectionLabel: rawSec.sectionLabel,
        sectionNumber,
        unit,
        verseNumber,
        path,
        canonicalUrl,
        citeText,
        chapterId: chapter.id,
        verseId: verse.id,
      };

      versesById.set(verse.id, meta);
      byPathKey.set(`${sectionNumber.toLowerCase()}/${verseNumber.toLowerCase()}`, {
        chapterId: chapter.id,
        verseId: verse.id,
      });
    });
  });

  return {
    grantha,
    shortWorkTitle,
    chaptersById,
    versesById,
    byPathKey,
    bySectionNumber,
  };
}

function getWorkIndex(textIdOrGrantha: string | TextEntry): ComputedWorkIndex | null {
  const id = typeof textIdOrGrantha === "string" ? textIdOrGrantha : textIdOrGrantha.id;
  if (!id) return null;

  const existing = workIndexCache.get(id);
  if (existing) return existing;

  const grantha =
    typeof textIdOrGrantha === "string"
      ? PRESEEDED_GRANTHAS.find((g) => g.id === textIdOrGrantha)
      : textIdOrGrantha;
  if (!grantha) return null;

  const idx = buildWorkIndex(grantha);
  workIndexCache.set(id, idx);
  return idx;
}

/**
 * Returns full standardized permalink + citation metadata for a verse.
 */
export function getVerseMetadata(
  textIdOrGrantha: string | TextEntry,
  chapterId?: string,
  verseId?: string
): ResolvedVerseMeta | null {
  const idx = getWorkIndex(textIdOrGrantha);
  if (!idx) return null;

  if (verseId && idx.versesById.has(verseId)) {
    return idx.versesById.get(verseId)!;
  }

  // Try resolving by chapterId first verse, or work's very first verse
  const targetChapter =
    (chapterId && idx.grantha.chapters.find((c) => c.id === chapterId)) ||
    idx.grantha.chapters[0];
  const firstVerse = targetChapter?.verses?.[0];
  if (firstVerse && idx.versesById.has(firstVerse.id)) {
    return idx.versesById.get(firstVerse.id)!;
  }

  // Fallback for hypothetical empty work
  const fallbackTitle = idx.shortWorkTitle;
  const secNum = "1";
  const vNum = "1";
  const path = `/text/${encodeURIComponent(idx.grantha.id)}/${secNum}/${vNum}`;
  const canonicalUrl = `${CANONICAL_WWW_ORIGIN}${path}`;
  return {
    textId: idx.grantha.id,
    shortWorkTitle: fallbackTitle,
    sectionLabel: "Section",
    sectionNumber: secNum,
    unit: "verse",
    verseNumber: vNum,
    path,
    canonicalUrl,
    citeText: `${fallbackTitle}, Section ${secNum}, verse ${vNum}, ${canonicalUrl}`,
    chapterId: targetChapter?.id || "1",
    verseId: verseId || "1",
  };
}

/**
 * Builds the canonical path for a text/chapter/verse (defaults to opening verse when omitted).
 */
export function buildTextPath(
  textId: string,
  chapterId?: string,
  verseId?: string
): string {
  const meta = getVerseMetadata(textId, chapterId, verseId);
  if (meta) return meta.path;
  return `/text/${encodeURIComponent(textId)}/1/1`;
}

export function buildCanonicalUrl(path: string): string {
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return `${CANONICAL_WWW_ORIGIN}${normalized}`;
}

export function getWorkMeta(textIdOrGrantha: string | TextEntry): ResolvedWorkPathMeta | null {
  const idx = getWorkIndex(textIdOrGrantha);
  if (!idx) return null;
  const firstVerseMeta = getVerseMetadata(idx.grantha);
  const path = firstVerseMeta?.path || `/text/${encodeURIComponent(idx.grantha.id)}/1/1`;
  return {
    textId: idx.grantha.id,
    shortWorkTitle: idx.shortWorkTitle,
    path,
    canonicalUrl: buildCanonicalUrl(path),
  };
}

/**
 * Parses `/text/{textId}/{sectionNumber?}/{verseNumber?}` back to internal IDs.
 */
export function resolveTextPathToState(pathname: string): {
  textId: string;
  chapterId?: string;
  verseId?: string;
  canonicalPath: string;
} | null {
  const clean = (pathname || "").replace(/\/+$/, "");
  const match = clean.match(/^\/text\/([^/]+)(?:\/([^/]+))?(?:\/([^/]+))?$/i);
  if (!match) return null;

  const rawTextId = decodeURIComponent(match[1]);
  const rawSection = match[2] ? toRomanDigits(decodeURIComponent(match[2])) : undefined;
  const rawVerse = match[3] ? toRomanDigits(decodeURIComponent(match[3])) : undefined;

  const idx = getWorkIndex(rawTextId);
  if (!idx) {
    return {
      textId: rawTextId,
      canonicalPath: clean,
    };
  }

  // Exact {sectionNumber}/{verseNumber}
  if (rawSection && rawVerse) {
    const exact = idx.byPathKey.get(`${rawSection.toLowerCase()}/${rawVerse.toLowerCase()}`);
    if (exact) {
      const meta = idx.versesById.get(exact.verseId)!;
      return {
        textId: idx.grantha.id,
        chapterId: exact.chapterId,
        verseId: exact.verseId,
        canonicalPath: meta.path,
      };
    }

    // Also try matching by internal verseId or raw number inside that chapter
    const chapId = idx.bySectionNumber.get(rawSection.toLowerCase());
    if (chapId) {
      const ch = idx.grantha.chapters.find((c) => c.id === chapId);
      const foundV = ch?.verses.find(
        (v) =>
          v.id.toLowerCase() === rawVerse.toLowerCase() ||
          toRomanDigits(v.number).toLowerCase() === rawVerse.toLowerCase()
      );
      if (foundV) {
        const meta = idx.versesById.get(foundV.id)!;
        return {
          textId: idx.grantha.id,
          chapterId: chapId,
          verseId: foundV.id,
          canonicalPath: meta.path,
        };
      }
    }
  }

  // Section only -> first verse of that section
  if (rawSection) {
    const chapId =
      idx.bySectionNumber.get(rawSection.toLowerCase()) ||
      idx.grantha.chapters.find((c) => c.id.toLowerCase() === rawSection.toLowerCase())?.id;
    if (chapId) {
      const meta = getVerseMetadata(idx.grantha, chapId);
      if (meta) {
        return {
          textId: idx.grantha.id,
          chapterId: meta.chapterId,
          verseId: meta.verseId,
          canonicalPath: meta.path,
        };
      }
    }
  }

  // Global fallback match inside work by verseNumber/verseId
  if (rawVerse) {
    for (const meta of idx.versesById.values()) {
      if (
        meta.verseNumber.toLowerCase() === rawVerse.toLowerCase() ||
        meta.verseId.toLowerCase() === rawVerse.toLowerCase()
      ) {
        return {
          textId: idx.grantha.id,
          chapterId: meta.chapterId,
          verseId: meta.verseId,
          canonicalPath: meta.path,
        };
      }
    }
  }

  // Default to first verse of the work
  const firstMeta = getVerseMetadata(idx.grantha);
  return {
    textId: idx.grantha.id,
    chapterId: firstMeta?.chapterId,
    verseId: firstMeta?.verseId,
    canonicalPath: firstMeta?.path || `/text/${encodeURIComponent(idx.grantha.id)}/1/1`,
  };
}

/**
 * Resolves any legacy query/hash identifiers (`text`, `ch`, `v`, `ref`) to internal IDs + real `/text/...` path.
 */
export function resolveLegacyReaderIdentifiers(params: {
  textId?: string;
  chapterId?: string;
  verseId?: string;
  verseRef?: string;
}): {
  textId?: string;
  chapterId?: string;
  verseId?: string;
  path?: string;
} {
  if (!params.textId) return {};
  const idx = getWorkIndex(params.textId);
  if (!idx) {
    return {
      textId: params.textId,
      chapterId: params.chapterId,
      verseId: params.verseId,
      path: `/text/${encodeURIComponent(params.textId)}/1/1`,
    };
  }

  let matchedChapterId =
    params.chapterId && idx.chaptersById.has(params.chapterId)
      ? params.chapterId
      : undefined;
  let matchedVerseId =
    params.verseId && idx.versesById.has(params.verseId) ? params.verseId : undefined;

  if (matchedVerseId && !matchedChapterId) {
    matchedChapterId = idx.versesById.get(matchedVerseId)?.chapterId;
  }

  if (!matchedVerseId && (params.verseId || params.verseRef)) {
    const target = toRomanDigits(params.verseId || params.verseRef || "").trim().toLowerCase();
    const scopeChapters = matchedChapterId
      ? idx.grantha.chapters.filter((c) => c.id === matchedChapterId)
      : idx.grantha.chapters;

    for (const ch of scopeChapters) {
      for (const v of ch.verses || []) {
        const meta = idx.versesById.get(v.id);
        if (
          v.id.toLowerCase() === target ||
          toRomanDigits(v.number || "").toLowerCase() === target ||
          (meta && meta.verseNumber.toLowerCase() === target)
        ) {
          matchedChapterId = ch.id;
          matchedVerseId = v.id;
          break;
        }
      }
      if (matchedVerseId) break;
    }
  }

  const resolvedMeta = getVerseMetadata(idx.grantha, matchedChapterId, matchedVerseId);
  return {
    textId: idx.grantha.id,
    chapterId: resolvedMeta?.chapterId || matchedChapterId,
    verseId: resolvedMeta?.verseId || matchedVerseId,
    path: resolvedMeta?.path || `/text/${encodeURIComponent(idx.grantha.id)}/1/1`,
  };
}
