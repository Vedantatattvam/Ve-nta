/**
 * Centralized Configuration for English (Permanent Default) &
 * All 22 Scheduled Languages of India (Eighth Schedule, Constitution of India).
 *
 * Typography reference standard: retains the existing Tiro Bangla scholarly
 * serif implementation for Bengali and pairs every other language with its
 * verified Tiro-series or academically appropriate Unicode font, complete with
 * script-direction (LTR / RTL) and multi-script variant support.
 */

export type ScheduledLanguageCode =
  | "en" // English (PERMANENT DEFAULT across every text on the website)
  | "as" // 1. Assamese
  | "bn" // 2. Bengali
  | "brx" // 3. Bodo
  | "doi" // 4. Dogri
  | "gu" // 5. Gujarati
  | "hi" // 6. Hindi
  | "kn" // 7. Kannada
  | "ks" // 8. Kashmiri
  | "kok" // 9. Konkani
  | "mai" // 10. Maithili
  | "ml" // 11. Malayalam
  | "mni" // 12. Manipuri (Meitei)
  | "mr" // 13. Marathi
  | "ne" // 14. Nepali
  | "or" // 15. Odia
  | "pa" // 16. Punjabi
  | "sa" // 17. Sanskrit
  | "sat" // 18. Santali
  | "sd" // 19. Sindhi
  | "ta" // 20. Tamil
  | "te" // 21. Telugu
  | "ur"; // 22. Urdu

/**
 * NON-NEGOTIABLE GLOBAL DEFAULT:
 * English MUST ALWAYS be the initial translation language whenever a user
 * opens any text, regardless of source language, browser locale, or UI language.
 */
export const DEFAULT_TRANSLATION_LANGUAGE: ScheduledLanguageCode = "en";

export interface ScriptVariantOption {
  id: string;
  label: string;
  nativeLabel: string;
  scriptName: string;
  bcp47: string;
  dir: "ltr" | "rtl";
  fontFamily: string;
  lineHeight: number;
  fontSizeScale?: number;
}

export interface ScheduledLanguageSpec {
  code: ScheduledLanguageCode;
  englishName: string;
  nativeName: string;
  isDefault?: boolean;
  isScheduledIndian: boolean;
  defaultScript: string;
  scriptName: string;
  bcp47: string;
  dir: "ltr" | "rtl";
  fontFamily: string;
  /** Human-readable description of the active scholarly font */
  fontLabel: string;
  lineHeight: number;
  fontSizeScale: number;
  /** Optional alternate scripts for multi-script Scheduled Languages */
  scriptVariants?: ScriptVariantOption[];
}

export const SCHEDULED_LANGUAGES: ScheduledLanguageSpec[] = [
  {
    code: "en",
    englishName: "English",
    nativeName: "English (Default)",
    isDefault: true,
    isScheduledIndian: false,
    defaultScript: "latn",
    scriptName: "Latin (Academic Diacritics / IAST)",
    bcp47: "en",
    dir: "ltr",
    fontFamily: "'Gentium Book Plus', 'EB Garamond', 'Cardo', Georgia, serif",
    fontLabel: "Gentium Book Plus / EB Garamond",
    lineHeight: 1.75,
    fontSizeScale: 1,
  },
  {
    code: "as",
    englishName: "Assamese",
    nativeName: "অসমীয়া",
    isScheduledIndian: true,
    defaultScript: "beng",
    scriptName: "Assamese (Eastern Nāgarī)",
    bcp47: "as",
    dir: "ltr",
    fontFamily: "'Tiro Bangla', 'Noto Serif Bengali', 'Noto Sans Bengali', serif",
    fontLabel: "Tiro Bangla / Noto Serif Bengali",
    lineHeight: 1.85,
    fontSizeScale: 1.04,
  },
  {
    code: "bn",
    englishName: "Bengali",
    nativeName: "বাংলা",
    isScheduledIndian: true,
    defaultScript: "beng",
    scriptName: "Bengali",
    bcp47: "bn",
    dir: "ltr",
    // Retains existing Bengali Tiro typography standard without alteration
    fontFamily: "'Tiro Bangla', 'Noto Serif Bengali', serif",
    fontLabel: "Tiro Bangla (Reference Standard)",
    lineHeight: 1.85,
    fontSizeScale: 1.04,
  },
  {
    code: "brx",
    englishName: "Bodo",
    nativeName: "बड़ो / बर'",
    isScheduledIndian: true,
    defaultScript: "deva",
    scriptName: "Devanāgarī",
    bcp47: "brx",
    dir: "ltr",
    fontFamily: "'Tiro Devanagari Hindi', 'Tiro Devanagari Sanskrit', 'Noto Serif Devanagari', serif",
    fontLabel: "Tiro Devanagari / Noto Serif Devanagari",
    lineHeight: 1.85,
    fontSizeScale: 1.04,
  },
  {
    code: "doi",
    englishName: "Dogri",
    nativeName: "डोगरी",
    isScheduledIndian: true,
    defaultScript: "deva",
    scriptName: "Devanāgarī",
    bcp47: "doi",
    dir: "ltr",
    fontFamily: "'Tiro Devanagari Hindi', 'Tiro Devanagari Sanskrit', 'Noto Serif Devanagari', serif",
    fontLabel: "Tiro Devanagari / Noto Serif Devanagari",
    lineHeight: 1.85,
    fontSizeScale: 1.04,
  },
  {
    code: "gu",
    englishName: "Gujarati",
    nativeName: "ગુજરાતી",
    isScheduledIndian: true,
    defaultScript: "gujr",
    scriptName: "Gujarati",
    bcp47: "gu",
    dir: "ltr",
    fontFamily: "'Noto Serif Gujarati', 'Rasa', 'Noto Sans Gujarati', serif",
    fontLabel: "Noto Serif Gujarati / Rasa",
    lineHeight: 1.85,
    fontSizeScale: 1.04,
  },
  {
    code: "hi",
    englishName: "Hindi",
    nativeName: "हिन्दी",
    isScheduledIndian: true,
    defaultScript: "deva",
    scriptName: "Devanāgarī",
    bcp47: "hi",
    dir: "ltr",
    fontFamily: "'Tiro Devanagari Hindi', 'Noto Serif Devanagari', serif",
    fontLabel: "Tiro Devanagari Hindi",
    lineHeight: 1.85,
    fontSizeScale: 1.05,
  },
  {
    code: "kn",
    englishName: "Kannada",
    nativeName: "ಕನ್ನಡ",
    isScheduledIndian: true,
    defaultScript: "knda",
    scriptName: "Kannada",
    bcp47: "kn",
    dir: "ltr",
    fontFamily: "'Tiro Kannada', 'Noto Serif Kannada', 'Noto Sans Kannada', serif",
    fontLabel: "Tiro Kannada / Noto Serif Kannada",
    lineHeight: 1.9,
    fontSizeScale: 1.02,
  },
  {
    code: "ks",
    englishName: "Kashmiri",
    nativeName: "کٲشُر / कॉशुर",
    isScheduledIndian: true,
    defaultScript: "arab",
    scriptName: "Perso-Arabic / Devanāgarī",
    bcp47: "ks-Arab",
    dir: "rtl",
    fontFamily: "'Noto Naskh Arabic', 'Noto Nastaliq Urdu', serif",
    fontLabel: "Noto Naskh Arabic (RTL) / Tiro Devanagari",
    lineHeight: 2.1,
    fontSizeScale: 1.08,
    scriptVariants: [
      {
        id: "arab",
        label: "Perso-Arabic (RTL)",
        nativeLabel: "کٲشُر",
        scriptName: "Perso-Arabic",
        bcp47: "ks-Arab",
        dir: "rtl",
        fontFamily: "'Noto Naskh Arabic', 'Noto Nastaliq Urdu', serif",
        lineHeight: 2.1,
        fontSizeScale: 1.08,
      },
      {
        id: "deva",
        label: "Devanāgarī",
        nativeLabel: "कॉशुर",
        scriptName: "Devanāgarī",
        bcp47: "ks-Deva",
        dir: "ltr",
        fontFamily: "'Tiro Devanagari Sanskrit', 'Noto Serif Devanagari', serif",
        lineHeight: 1.85,
        fontSizeScale: 1.05,
      },
    ],
  },
  {
    code: "kok",
    englishName: "Konkani",
    nativeName: "कोंकणी",
    isScheduledIndian: true,
    defaultScript: "deva",
    scriptName: "Devanāgarī / Roman / Kannada",
    bcp47: "kok-Deva",
    dir: "ltr",
    fontFamily: "'Tiro Devanagari Marathi', 'Noto Serif Devanagari', serif",
    fontLabel: "Tiro Devanagari Marathi",
    lineHeight: 1.85,
    fontSizeScale: 1.05,
    scriptVariants: [
      {
        id: "deva",
        label: "Devanāgarī",
        nativeLabel: "कोंकणी",
        scriptName: "Devanāgarī",
        bcp47: "kok-Deva",
        dir: "ltr",
        fontFamily: "'Tiro Devanagari Marathi', 'Noto Serif Devanagari', serif",
        lineHeight: 1.85,
        fontSizeScale: 1.05,
      },
      {
        id: "latn",
        label: "Romi (Roman)",
        nativeLabel: "Konknni",
        scriptName: "Latin",
        bcp47: "kok-Latn",
        dir: "ltr",
        fontFamily: "'Gentium Book Plus', 'EB Garamond', Georgia, serif",
        lineHeight: 1.75,
        fontSizeScale: 1,
      },
      {
        id: "knda",
        label: "Kannada",
        nativeLabel: "ಕೊಂಕಣಿ",
        scriptName: "Kannada",
        bcp47: "kok-Knda",
        dir: "ltr",
        fontFamily: "'Tiro Kannada', 'Noto Serif Kannada', serif",
        lineHeight: 1.9,
        fontSizeScale: 1.02,
      },
    ],
  },
  {
    code: "mai",
    englishName: "Maithili",
    nativeName: "मैथिली",
    isScheduledIndian: true,
    defaultScript: "deva",
    scriptName: "Devanāgarī",
    bcp47: "mai",
    dir: "ltr",
    fontFamily: "'Tiro Devanagari Hindi', 'Tiro Devanagari Sanskrit', 'Noto Serif Devanagari', serif",
    fontLabel: "Tiro Devanagari / Noto Serif Devanagari",
    lineHeight: 1.85,
    fontSizeScale: 1.05,
  },
  {
    code: "ml",
    englishName: "Malayalam",
    nativeName: "മലയാളം",
    isScheduledIndian: true,
    defaultScript: "mlym",
    scriptName: "Malayalam",
    bcp47: "ml",
    dir: "ltr",
    fontFamily: "'Noto Serif Malayalam', 'Manjari', 'Noto Sans Malayalam', serif",
    fontLabel: "Noto Serif Malayalam",
    lineHeight: 1.9,
    fontSizeScale: 1.02,
  },
  {
    code: "mni",
    englishName: "Manipuri (Meitei)",
    nativeName: "ꯃꯩꯇꯩꯂꯣꯟ",
    isScheduledIndian: true,
    defaultScript: "mtei",
    scriptName: "Meitei Mayek / Bengali",
    bcp47: "mni-Mtei",
    dir: "ltr",
    fontFamily: "'Noto Sans Meetei Mayek', 'Noto Sans Bengali', sans-serif",
    fontLabel: "Noto Sans Meetei Mayek",
    lineHeight: 1.9,
    fontSizeScale: 1.02,
    scriptVariants: [
      {
        id: "mtei",
        label: "Meitei Mayek",
        nativeLabel: "ꯃꯩꯇꯩꯂꯣꯟ",
        scriptName: "Meitei Mayek",
        bcp47: "mni-Mtei",
        dir: "ltr",
        fontFamily: "'Noto Sans Meetei Mayek', sans-serif",
        lineHeight: 1.9,
        fontSizeScale: 1.02,
      },
      {
        id: "beng",
        label: "Bengali-Assamese Script",
        nativeLabel: "মৈতৈলোন্",
        scriptName: "Bengali",
        bcp47: "mni-Beng",
        dir: "ltr",
        fontFamily: "'Tiro Bangla', 'Noto Serif Bengali', serif",
        lineHeight: 1.85,
        fontSizeScale: 1.04,
      },
    ],
  },
  {
    code: "mr",
    englishName: "Marathi",
    nativeName: "मराठी",
    isScheduledIndian: true,
    defaultScript: "deva",
    scriptName: "Devanāgarī",
    bcp47: "mr",
    dir: "ltr",
    fontFamily: "'Tiro Devanagari Marathi', 'Noto Serif Devanagari', serif",
    fontLabel: "Tiro Devanagari Marathi",
    lineHeight: 1.85,
    fontSizeScale: 1.05,
  },
  {
    code: "ne",
    englishName: "Nepali",
    nativeName: "नेपाली",
    isScheduledIndian: true,
    defaultScript: "deva",
    scriptName: "Devanāgarī",
    bcp47: "ne",
    dir: "ltr",
    fontFamily: "'Tiro Devanagari Sanskrit', 'Tiro Devanagari Hindi', 'Noto Serif Devanagari', serif",
    fontLabel: "Tiro Devanagari / Noto Serif Devanagari",
    lineHeight: 1.85,
    fontSizeScale: 1.05,
  },
  {
    code: "or",
    englishName: "Odia",
    nativeName: "ଓଡ଼ିଆ",
    isScheduledIndian: true,
    defaultScript: "orya",
    scriptName: "Odia",
    bcp47: "or",
    dir: "ltr",
    fontFamily: "'Noto Serif Odia', 'Noto Sans Odia', serif",
    fontLabel: "Noto Serif Odia",
    lineHeight: 1.9,
    fontSizeScale: 1.04,
  },
  {
    code: "pa",
    englishName: "Punjabi",
    nativeName: "ਪੰਜਾਬੀ",
    isScheduledIndian: true,
    defaultScript: "guru",
    scriptName: "Gurmukhī",
    bcp47: "pa",
    dir: "ltr",
    fontFamily: "'Tiro Gurmukhi', 'Noto Serif Gurmukhi', 'Noto Sans Gurmukhi', serif",
    fontLabel: "Tiro Gurmukhi / Noto Serif Gurmukhi",
    lineHeight: 1.85,
    fontSizeScale: 1.04,
  },
  {
    code: "sa",
    englishName: "Sanskrit",
    nativeName: "संस्कृतम्",
    isScheduledIndian: true,
    defaultScript: "deva",
    scriptName: "Devanāgarī",
    bcp47: "sa",
    dir: "ltr",
    fontFamily: "'Tiro Devanagari Sanskrit', 'Noto Serif Devanagari', serif",
    fontLabel: "Tiro Devanagari Sanskrit",
    lineHeight: 1.85,
    fontSizeScale: 1.06,
  },
  {
    code: "sat",
    englishName: "Santali",
    nativeName: "ᱥᱟᱱᱛᱟᱲᱤ",
    isScheduledIndian: true,
    defaultScript: "olck",
    scriptName: "Ol Chiki / Devanāgarī",
    bcp47: "sat-Olck",
    dir: "ltr",
    fontFamily: "'Noto Sans Ol Chiki', sans-serif",
    fontLabel: "Noto Sans Ol Chiki",
    lineHeight: 1.85,
    fontSizeScale: 1.02,
    scriptVariants: [
      {
        id: "olck",
        label: "Ol Chiki",
        nativeLabel: "ᱥᱟᱱᱛᱟᱲᱤ",
        scriptName: "Ol Chiki",
        bcp47: "sat-Olck",
        dir: "ltr",
        fontFamily: "'Noto Sans Ol Chiki', sans-serif",
        lineHeight: 1.85,
        fontSizeScale: 1.02,
      },
      {
        id: "deva",
        label: "Devanāgarī",
        nativeLabel: "संताली",
        scriptName: "Devanāgarī",
        bcp47: "sat-Deva",
        dir: "ltr",
        fontFamily: "'Tiro Devanagari Hindi', 'Noto Serif Devanagari', serif",
        lineHeight: 1.85,
        fontSizeScale: 1.04,
      },
    ],
  },
  {
    code: "sd",
    englishName: "Sindhi",
    nativeName: "سنڌي / सिन्धी",
    isScheduledIndian: true,
    defaultScript: "arab",
    scriptName: "Perso-Arabic / Devanāgarī",
    bcp47: "sd-Arab",
    dir: "rtl",
    fontFamily: "'Noto Naskh Arabic', 'Noto Nastaliq Urdu', serif",
    fontLabel: "Noto Naskh Arabic (RTL) / Tiro Devanagari",
    lineHeight: 2.1,
    fontSizeScale: 1.08,
    scriptVariants: [
      {
        id: "arab",
        label: "Perso-Arabic (RTL)",
        nativeLabel: "سنڌي",
        scriptName: "Perso-Arabic",
        bcp47: "sd-Arab",
        dir: "rtl",
        fontFamily: "'Noto Naskh Arabic', 'Noto Nastaliq Urdu', serif",
        lineHeight: 2.1,
        fontSizeScale: 1.08,
      },
      {
        id: "deva",
        label: "Devanāgarī",
        nativeLabel: "सिन्धी",
        scriptName: "Devanāgarī",
        bcp47: "sd-Deva",
        dir: "ltr",
        fontFamily: "'Tiro Devanagari Hindi', 'Noto Serif Devanagari', serif",
        lineHeight: 1.85,
        fontSizeScale: 1.05,
      },
    ],
  },
  {
    code: "ta",
    englishName: "Tamil",
    nativeName: "தமிழ்",
    isScheduledIndian: true,
    defaultScript: "taml",
    scriptName: "Tamil",
    bcp47: "ta",
    dir: "ltr",
    fontFamily: "'Tiro Tamil', 'Noto Serif Tamil', 'Noto Sans Tamil', serif",
    fontLabel: "Tiro Tamil / Noto Serif Tamil",
    lineHeight: 1.9,
    fontSizeScale: 1.0,
  },
  {
    code: "te",
    englishName: "Telugu",
    nativeName: "తెలుగు",
    isScheduledIndian: true,
    defaultScript: "telu",
    scriptName: "Telugu",
    bcp47: "te",
    dir: "ltr",
    fontFamily: "'Tiro Telugu', 'Noto Serif Telugu', 'Noto Sans Telugu', serif",
    fontLabel: "Tiro Telugu / Noto Serif Telugu",
    lineHeight: 1.9,
    fontSizeScale: 1.04,
  },
  {
    code: "ur",
    englishName: "Urdu",
    nativeName: "اردو",
    isScheduledIndian: true,
    defaultScript: "arab",
    scriptName: "Perso-Arabic (Nastaʿlīq)",
    bcp47: "ur",
    dir: "rtl",
    fontFamily: "'Noto Nastaliq Urdu', 'Noto Naskh Arabic', serif",
    fontLabel: "Noto Nastaliq Urdu (RTL)",
    lineHeight: 2.35,
    fontSizeScale: 1.06,
  },
];

export const SCHEDULED_LANGUAGE_MAP: Record<
  ScheduledLanguageCode,
  ScheduledLanguageSpec
> = SCHEDULED_LANGUAGES.reduce((acc, item) => {
  acc[item.code] = item;
  return acc;
}, {} as Record<ScheduledLanguageCode, ScheduledLanguageSpec>);

export function getLanguageSpec(
  code: ScheduledLanguageCode | string
): ScheduledLanguageSpec {
  return (
    SCHEDULED_LANGUAGE_MAP[code as ScheduledLanguageCode] ||
    SCHEDULED_LANGUAGE_MAP.en
  );
}

/**
 * Resolve active typography attributes (fontFamily, dir, bcp47, lineHeight, fontSizeScale)
 * for any language code + optional multi-script variant.
 */
export function resolveLanguageTypography(
  code: ScheduledLanguageCode,
  scriptVariant?: string
): {
  fontFamily: string;
  dir: "ltr" | "rtl";
  lang: string;
  lineHeight: number;
  fontSizeScale: number;
  scriptName: string;
} {
  const spec = getLanguageSpec(code);
  if (scriptVariant && spec.scriptVariants) {
    const found = spec.scriptVariants.find((sv) => sv.id === scriptVariant);
    if (found) {
      return {
        fontFamily: found.fontFamily,
        dir: found.dir,
        lang: found.bcp47,
        lineHeight: found.lineHeight,
        fontSizeScale: found.fontSizeScale ?? spec.fontSizeScale,
        scriptName: found.scriptName,
      };
    }
  }
  return {
    fontFamily: spec.fontFamily,
    dir: spec.dir,
    lang: spec.bcp47,
    lineHeight: spec.lineHeight,
    fontSizeScale: spec.fontSizeScale,
    scriptName: spec.scriptName,
  };
}

/**
 * Lightweight Unicode-range detector to identify the primary source language
 * of a text entry (used purely for transparency metadata and to decide whether
 * Sanskrit-specific learning tools are applicable — NEVER to override English default!).
 */
export function detectSourceLanguage(
  declaredLanguage?: string,
  sampleText?: string
): { code: ScheduledLanguageCode; label: string; isSanskrit: boolean } {
  const decl = (declaredLanguage || "").toLowerCase();
  if (decl.includes("sanskrit") || decl.includes("vedic") || decl.includes("saṁskṛta")) {
    return { code: "sa", label: "Sanskrit", isSanskrit: true };
  }
  if (decl.includes("bengali") || decl.includes("bangla")) {
    return { code: "bn", label: "Bengali", isSanskrit: false };
  }
  if (decl.includes("assamese")) {
    return { code: "as", label: "Assamese", isSanskrit: false };
  }
  if (decl.includes("hindi") || decl.includes("braj") || decl.includes("awadhi")) {
    return { code: "hi", label: "Hindi", isSanskrit: false };
  }
  if (decl.includes("gujarati")) {
    return { code: "gu", label: "Gujarati", isSanskrit: false };
  }
  if (decl.includes("marathi")) {
    return { code: "mr", label: "Marathi", isSanskrit: false };
  }
  if (decl.includes("tamil")) {
    return { code: "ta", label: "Tamil", isSanskrit: false };
  }
  if (decl.includes("telugu")) {
    return { code: "te", label: "Telugu", isSanskrit: false };
  }
  if (decl.includes("kannada")) {
    return { code: "kn", label: "Kannada", isSanskrit: false };
  }
  if (decl.includes("malayalam")) {
    return { code: "ml", label: "Malayalam", isSanskrit: false };
  }
  if (decl.includes("odia") || decl.includes("oriya")) {
    return { code: "or", label: "Odia", isSanskrit: false };
  }
  if (decl.includes("punjabi")) {
    return { code: "pa", label: "Punjabi", isSanskrit: false };
  }
  if (decl.includes("urdu")) {
    return { code: "ur", label: "Urdu", isSanskrit: false };
  }
  if (decl.includes("english") && !sampleText?.match(/[\u0900-\u0D7F]/)) {
    return { code: "en", label: "English", isSanskrit: false };
  }

  const s = sampleText || "";
  if (/[\u0900-\u097F]/.test(s)) return { code: "sa", label: "Sanskrit", isSanskrit: true };
  if (/[\u09F0\u09F1]/.test(s)) return { code: "as", label: "Assamese", isSanskrit: false };
  if (/[\u0980-\u09FF]/.test(s)) return { code: "bn", label: "Bengali", isSanskrit: false };
  if (/[\u0B80-\u0BFF]/.test(s)) return { code: "ta", label: "Tamil", isSanskrit: false };
  if (/[\u0C00-\u0C7F]/.test(s)) return { code: "te", label: "Telugu", isSanskrit: false };
  if (/[\u0C80-\u0CFF]/.test(s)) return { code: "kn", label: "Kannada", isSanskrit: false };
  if (/[\u0D00-\u0D7F]/.test(s)) return { code: "ml", label: "Malayalam", isSanskrit: false };
  if (/[\u0A80-\u0AFF]/.test(s)) return { code: "gu", label: "Gujarati", isSanskrit: false };
  if (/[\u0B00-\u0B7F]/.test(s)) return { code: "or", label: "Odia", isSanskrit: false };
  if (/[\u0A00-\u0A7F]/.test(s)) return { code: "pa", label: "Punjabi", isSanskrit: false };
  if (/[\u0600-\u06FF]/.test(s)) return { code: "ur", label: "Urdu", isSanskrit: false };
  if (/[\uABC0-\uABFF]/.test(s)) return { code: "mni", label: "Manipuri (Meitei)", isSanskrit: false };
  if (/[\u1C50-\u1C7F]/.test(s)) return { code: "sat", label: "Santali", isSanskrit: false };

  return { code: "en", label: "English", isSanskrit: false };
}

export type ReaderDisplayMode =
  | "below" // Translation Below Original (classic scholarly default)
  | "side-by-side" // Original and Translation in parallel columns
  | "original-only" // Original Text Only
  | "translation-only"; // Translation Only

export interface SanskritLayerVisibility {
  mula: boolean; // मूलपाठः
  padaccheda: boolean; // पदच्छेदः
  wordByWord: boolean; // प्रतिपदार्थः (Word-by-Word interlinear gloss)
  anvaya: boolean; // अन्वयः
  sarala: boolean; // सरलसंस्कृतम्
  anuvada: boolean; // अनुवादः (translation)
}
