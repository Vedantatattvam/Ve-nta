import React from "react";
import {
  Languages,
  Columns2,
  Rows2,
  BookOpen,
  FileText,
  RotateCcw,
} from "lucide-react";
import {
  DEFAULT_TRANSLATION_LANGUAGE,
  ReaderDisplayMode,
  SCHEDULED_LANGUAGES,
  SanskritLayerVisibility,
  ScheduledLanguageCode,
  getLanguageSpec,
  resolveLanguageTypography,
} from "../config/scheduledLanguages";

interface MultilingualReaderToolbarProps {
  /** Active translation language (ALWAYS initializes to 'en' for every newly opened text) */
  translationLang: ScheduledLanguageCode;
  onChangeTranslationLang: (lang: ScheduledLanguageCode) => void;
  /** Optional alternate script ID for multi-script Scheduled Languages */
  scriptVariant?: string;
  onChangeScriptVariant?: (variantId: string) => void;
  /** 4 scholarly display modes */
  displayMode: ReaderDisplayMode;
  onChangeDisplayMode: (mode: ReaderDisplayMode) => void;
  /** Whether the currently opened document is Sanskrit (controls संस्कृत-पाठ-सहायकाः visibility) */
  isSanskritText: boolean;
  /** Source language display label */
  sourceLanguageLabel?: string;
  /** Independent Sanskrit layer toggles */
  sanskritLayers: SanskritLayerVisibility;
  onToggleSanskritLayer: (layer: keyof SanskritLayerVisibility) => void;
  /** Compact variant for Simple Reader */
  compact?: boolean;
}

const DISPLAY_MODES: {
  id: ReaderDisplayMode;
  label: string;
  shortLabel: string;
  Icon: React.FC<{ className?: string }>;
}[] = [
  { id: "below", label: "Translation Below Original", shortLabel: "Below", Icon: Rows2 },
  { id: "side-by-side", label: "Side-by-Side Parallel View", shortLabel: "Side-by-Side", Icon: Columns2 },
  { id: "original-only", label: "Original Text Only", shortLabel: "Original", Icon: BookOpen },
  { id: "translation-only", label: "Translation Only", shortLabel: "Translation", Icon: FileText },
];

const SANSKRIT_TOOLS: {
  key: keyof SanskritLayerVisibility;
  sanskrit: string;
  hint: string;
}[] = [
  { key: "mula", sanskrit: "मूलपाठः", hint: "Original Sanskrit text (unchanged)" },
  { key: "padaccheda", sanskrit: "पदच्छेदः", hint: "Sanskrit word separation (sandhi resolved)" },
  { key: "wordByWord", sanskrit: "प्रतिपदार्थः", hint: "Word-by-word interlinear translation (vernacular above, Sanskrit word below)" },
  { key: "anvaya", sanskrit: "अन्वयः", hint: "Sanskrit prose order" },
  { key: "sarala", sanskrit: "सरलसंस्कृतम्", hint: "Simplified, grammatically correct Sanskrit" },
  { key: "anuvada", sanskrit: "अनुवादः", hint: "Translation in selected language" },
];

export const MultilingualReaderToolbar: React.FC<MultilingualReaderToolbarProps> = ({
  translationLang,
  onChangeTranslationLang,
  scriptVariant,
  onChangeScriptVariant,
  displayMode,
  onChangeDisplayMode,
  isSanskritText,
  sourceLanguageLabel,
  sanskritLayers,
  onToggleSanskritLayer,
  compact = false,
}) => {
  const activeSpec = getLanguageSpec(translationLang);
  const typo = resolveLanguageTypography(translationLang, scriptVariant);
  const scheduledList = SCHEDULED_LANGUAGES.filter((l) => l.isScheduledIndian);

  return (
    <div
      className={`rounded-2xl border border-[#bf953f]/40 bg-gradient-to-r from-[#FFFDF8] via-[#FAF5EC] to-[#FFFDF8] shadow-xs ${
        compact ? "px-3 py-2.5 space-y-2" : "px-4 py-3 space-y-2.5"
      }`}
      aria-label="Multilingual Translation and Sanskrit Reading Controls"
    >
      {/* Row 1: Translation Language Selector (23 options: English default + 22 Scheduled Languages) & Display Mode */}
      <div className="flex flex-wrap items-center justify-between gap-2.5">
        <div className="flex flex-wrap items-center gap-2">
          <label
            htmlFor={compact ? "simple-ml-lang-select" : "scholarly-ml-lang-select"}
            className="flex items-center gap-1.5 text-xs font-serif font-bold text-[#7A3E00]"
          >
            <Languages className="w-3.5 h-3.5 text-[#8c6011] shrink-0" />
            <span>Translation Language:</span>
          </label>

          <select
            id={compact ? "simple-ml-lang-select" : "scholarly-ml-lang-select"}
            value={translationLang}
            onChange={(e) => {
              const next = e.target.value as ScheduledLanguageCode;
              onChangeTranslationLang(next);
              const nextSpec = getLanguageSpec(next);
              if (onChangeScriptVariant) {
                onChangeScriptVariant(nextSpec.defaultScript);
              }
            }}
            className="rounded-lg border border-[#bf953f]/50 bg-[#FFFFFF] px-2.5 py-1 text-xs font-serif font-bold text-[#2D2319] shadow-xs focus:outline-none focus:ring-2 focus:ring-[#bf953f]/50 cursor-pointer"
          >
            <option value="en">English (Default)</option>
            <optgroup label="22 Scheduled Languages of India">
              {scheduledList.map((lang) => (
                <option key={lang.code} value={lang.code}>
                  {lang.englishName} — {lang.nativeName}
                </option>
              ))}
            </optgroup>
          </select>

          {/* Multi-Script Selector when applicable (Kashmiri, Sindhi, Manipuri, Santali, Konkani) */}
          {activeSpec.scriptVariants &&
            activeSpec.scriptVariants.length > 1 &&
            onChangeScriptVariant && (
              <select
                aria-label={`${activeSpec.englishName} script variant`}
                value={scriptVariant || activeSpec.defaultScript}
                onChange={(e) => onChangeScriptVariant(e.target.value)}
                className="rounded-lg border border-[#bf953f]/40 bg-[#FAF1E2] px-2 py-1 text-[11px] font-serif font-semibold text-[#7A3E00] focus:outline-none focus:ring-2 focus:ring-[#bf953f]/40 cursor-pointer"
              >
                {activeSpec.scriptVariants.map((sv) => (
                  <option key={sv.id} value={sv.id}>
                    Script: {sv.label} ({sv.nativeLabel})
                  </option>
                ))}
              </select>
            )}

          {translationLang !== DEFAULT_TRANSLATION_LANGUAGE && (
            <button
              type="button"
              onClick={() => {
                onChangeTranslationLang(DEFAULT_TRANSLATION_LANGUAGE);
                onChangeScriptVariant?.("latn");
              }}
              className="flex items-center gap-1 rounded-lg border border-[#bf953f]/35 bg-[#FFFDF8] hover:bg-[#FAF1E2] px-2 py-1 text-[11px] font-serif text-[#8c6011] transition cursor-pointer"
              title="Reset translation language to default English"
            >
              <RotateCcw className="w-3 h-3" />
              <span>English</span>
            </button>
          )}

          {/* Subtle Typography / Direction metadata */}
          <span className="hidden xl:inline-flex items-center gap-1 text-[10px] font-mono text-[#7a634a] pl-1">
            {sourceLanguageLabel ? `${sourceLanguageLabel} → ` : ""}
            {activeSpec.englishName}
            {typo.dir === "rtl" ? " · RTL" : ""}
            {" · "}
            {activeSpec.fontLabel.split("/")[0].trim()}
          </span>
        </div>

        {/* 4 General Reading Display Modes */}
        <div
          className="flex items-center rounded-lg border border-[#bf953f]/40 bg-[#FAF1E2] p-0.5"
          role="group"
          aria-label="Original and Translation Display Mode"
        >
          {DISPLAY_MODES.map(({ id, label, shortLabel, Icon }) => {
            const active = displayMode === id;
            return (
              <button
                key={id}
                type="button"
                onClick={() => onChangeDisplayMode(id)}
                title={label}
                aria-pressed={active}
                className={`flex items-center gap-1 px-2 py-1 rounded-md text-[11px] font-serif font-bold transition cursor-pointer ${
                  active
                    ? "bg-[#FFFFFF] text-[#7A3E00] border border-[#C59B27]/70 shadow-xs"
                    : "text-[#7a5b28] hover:text-[#2D2319]"
                }`}
              >
                <Icon className="w-3 h-3 shrink-0" />
                <span className={compact ? "hidden md:inline" : "hidden sm:inline"}>
                  {shortLabel}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Row 2: Dedicated Sanskrit Reading & Learning Tools (Hidden for non-Sanskrit texts) */}
      {isSanskritText && (
        <div className="flex flex-wrap items-center gap-1.5 pt-1.5 border-t border-[#bf953f]/20">
          <span
            className="text-[11px] font-bold text-[#8c6011] mr-1"
            style={{ fontFamily: "'Tiro Devanagari Sanskrit', serif" }}
          >
            संस्कृत-पाठ-सहायकाः:
          </span>
          {SANSKRIT_TOOLS.map(({ key, sanskrit, hint }) => {
            const enabled = sanskritLayers[key];
            return (
              <button
                key={key}
                type="button"
                onClick={() => onToggleSanskritLayer(key)}
                title={hint}
                aria-pressed={enabled}
                style={{ fontFamily: "'Tiro Devanagari Sanskrit', serif" }}
                className={`px-2.5 py-0.5 rounded-md text-xs font-semibold border transition cursor-pointer ${
                  enabled
                    ? "bg-[#8c6011] text-[#FFFDF8] border-[#735013] shadow-xs"
                    : "bg-[#FFFDF8] text-[#6e5842] border-[#bf953f]/35 hover:bg-[#FAF1E2] hover:text-[#2D2319]"
                }`}
              >
                {sanskrit}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
};
