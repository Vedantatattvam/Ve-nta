import { useState, useEffect } from "react";
import { TRANSLATION_EXAMPLES } from "../data";
import { TranslationState } from "../types";
import Loader from "./Loader";
import ReactMarkdown from "react-markdown";
import {
  Sparkles,
  Languages,
  BookOpen,
  AlertCircle,
  Copy,
  Check,
  RotateCcw,
} from "lucide-react";
import { CitationButton } from "./CitationButton";
import { AiProvenanceBadge } from "./AiProvenanceBadge";
import { GlossaryHover } from "./GlossaryHover";
import { VerseWordByWordBlock } from "./VerseWordByWordBlock";
import { useBharatiyaLipi } from "../context/BharatiyaLipiContext";
import { saveSearchHistory } from "../utils/searchHistoryStorage";
import {
  DEFAULT_TRANSLATION_LANGUAGE,
  SCHEDULED_LANGUAGES,
  ScheduledLanguageCode,
  getLanguageSpec,
  resolveLanguageTypography,
} from "../config/scheduledLanguages";
import {
  MEANING_NOT_AVAILABLE_MESSAGE,
  sanitizeClientErrorMessage,
} from "../services/multilingualLibraryService";

interface TranslationUtilityProps {
  initialText?: string;
  initialContext?: string;
}

export default function TranslationUtility({
  initialText,
  initialContext,
}: TranslationUtilityProps) {
  const { transliterate, activeLipi } = useBharatiyaLipi();
  const [state, setState] = useState<TranslationState>({
    text: initialText || "",
    context: initialContext || "",
    isProcessing: false,
    result: null,
    error: null,
  });

  // ALWAYS defaults to English ("en") whenever a new text or fresh session opens
  const [targetLang, setTargetLang] = useState<ScheduledLanguageCode>(
    DEFAULT_TRANSLATION_LANGUAGE
  );
  const [scriptVariant, setScriptVariant] = useState<string>("latn");
  const [includeSanskritLayers, setIncludeSanskritLayers] = useState<boolean>(true);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (initialText || initialContext) {
      setState((prev) => ({
        ...prev,
        text: initialText ?? prev.text,
        context: initialContext ?? prev.context,
      }));
      // Reset translation language to English whenever a new passage is passed in
      setTargetLang(DEFAULT_TRANSLATION_LANGUAGE);
      setScriptVariant("latn");
    }
  }, [initialText, initialContext]);

  const activeSpec = getLanguageSpec(targetLang);
  const typo = resolveLanguageTypography(targetLang, scriptVariant);
  const scheduledList = SCHEDULED_LANGUAGES.filter((l) => l.isScheduledIndian);

  const handleTranslate = async () => {
    if (!state.text.trim()) return;

    saveSearchHistory({
      query: state.text,
      type: "translation",
      context: state.context,
    });

    setState((prev) => ({ ...prev, isProcessing: true, error: null, result: null }));
    try {
      const res = await fetch("/api/translate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          text: state.text,
          context: state.context,
          targetLanguageName: activeSpec.englishName,
          scriptName: typo.scriptName,
          includeSanskritLayers,
        }),
      });

      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(sanitizeClientErrorMessage(data?.error, true));
      }

      const data = await res.json();
      setState((prev) => ({ ...prev, isProcessing: false, result: data.result }));
    } catch (err: any) {
      setState((prev) => ({
        ...prev,
        isProcessing: false,
        error: sanitizeClientErrorMessage(err?.message, true),
      }));
    }
  };

  const loadExample = (text: string, context: string) => {
    setState((prev) => ({
      ...prev,
      text,
      context,
      result: null,
      error: null,
    }));
    // Reset to English default when loading a new text
    setTargetLang(DEFAULT_TRANSLATION_LANGUAGE);
    setScriptVariant("latn");
  };

  const handleClear = () => {
    setState({ text: "", context: "", isProcessing: false, result: null, error: null });
    setTargetLang(DEFAULT_TRANSLATION_LANGUAGE);
    setScriptVariant("latn");
  };

  const handleCopyResult = async () => {
    if (!state.result) return;
    try {
      await navigator.clipboard.writeText(state.result);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // ignore
    }
  };

  return (
    <div className="space-y-6">
      {/* Overview Block */}
      <div className="card-3d-gold p-5 relative overflow-hidden">
        <div className="flex items-center gap-2 mb-2">
          <Languages className="w-5 h-5 text-[#8c6011]" />
          <h3 className="font-serif font-bold gold-text-gradient text-base sm:text-lg">
            Precision Translation &amp; Sanskrit Grammatical Exegesis (23 Languages)
          </h3>
        </div>
        <div className="text-sm text-[#4a3928] leading-relaxed">
          Translate classical Indian and Vedāntic passages into <strong>English (default)</strong> or any of the <strong>22 Scheduled Languages of India</strong> with standardized typography, optional <strong>पदच्छेदः</strong> (Word Separation), <strong>अन्वयः</strong> (Prose Order), and <strong>सरलसंस्कृतम्</strong> (Simplified Sanskrit), preserving metaphysical precision for terms like <GlossaryHover termName="Ātman">Ātman</GlossaryHover> and <GlossaryHover termName="Brahman">Brahman</GlossaryHover>.
        </div>
      </div>

      {/* Preset Seeds Selection */}
      <div>
        <h4 className="text-xs font-bold text-[#8c6011] uppercase tracking-wider mb-2 font-mono flex items-center gap-1">
          <Sparkles className="w-3.5 h-3.5" /> Select High-Precision Sanskrit Seeds:
        </h4>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          {TRANSLATION_EXAMPLES.map((ex, index) => (
            <button
              key={index}
              onClick={() => loadExample(ex.text, ex.context)}
              type="button"
              className="text-left p-3.5 rounded-xl border border-[#bf953f]/30 bg-[#FFFDF8] hover:bg-[#FAF3E6] hover:border-[#bf953f] transition-all duration-200 group cursor-pointer shadow-sm"
            >
              <span className="block font-serif text-[#8c6011] text-xs font-bold group-hover:text-[#a67c1e] truncate">
                {transliterate(ex.title, activeLipi)}
              </span>
              <span className="block text-[11px] text-[#6e5842] mt-1 line-clamp-2 italic font-serif">
                {ex.context}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Main Translation form workspace */}
      <div className="card-3d-gold p-5 space-y-4">
        {/* Language & Script Selector Row */}
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#bf953f]/30 bg-[#FAF5EC] px-3.5 py-2.5">
          <div className="flex flex-wrap items-center gap-2">
            <label
              htmlFor="workbench-lang-select"
              className="text-xs font-serif font-bold text-[#7A3E00] flex items-center gap-1.5"
            >
              <Languages className="w-3.5 h-3.5 text-[#8c6011]" />
              <span>Translation Language:</span>
            </label>
            <select
              id="workbench-lang-select"
              value={targetLang}
              onChange={(e) => {
                const next = e.target.value as ScheduledLanguageCode;
                setTargetLang(next);
                setScriptVariant(getLanguageSpec(next).defaultScript);
              }}
              className="rounded-lg border border-[#bf953f]/50 bg-white px-2.5 py-1 text-xs font-serif font-bold text-[#2D2319] focus:outline-none focus:ring-2 focus:ring-[#bf953f]/50 cursor-pointer"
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

            {activeSpec.scriptVariants && activeSpec.scriptVariants.length > 1 && (
              <select
                aria-label={`${activeSpec.englishName} script`}
                value={scriptVariant}
                onChange={(e) => setScriptVariant(e.target.value)}
                className="rounded-lg border border-[#bf953f]/40 bg-white px-2 py-1 text-xs font-serif text-[#7A3E00] cursor-pointer"
              >
                {activeSpec.scriptVariants.map((sv) => (
                  <option key={sv.id} value={sv.id}>
                    Script: {sv.label} ({sv.nativeLabel})
                  </option>
                ))}
              </select>
            )}

            {targetLang !== DEFAULT_TRANSLATION_LANGUAGE && (
              <button
                type="button"
                onClick={() => {
                  setTargetLang(DEFAULT_TRANSLATION_LANGUAGE);
                  setScriptVariant("latn");
                }}
                className="inline-flex items-center gap-1 rounded-lg border border-[#bf953f]/35 bg-white px-2 py-1 text-[11px] font-serif text-[#8c6011] hover:bg-[#FAF1E2] cursor-pointer"
              >
                <RotateCcw className="w-3 h-3" /> English
              </button>
            )}
          </div>

          <label className="inline-flex items-center gap-2 text-xs font-serif text-[#4a3928] cursor-pointer select-none">
            <input
              type="checkbox"
              checked={includeSanskritLayers}
              onChange={(e) => setIncludeSanskritLayers(e.target.checked)}
              className="rounded border-[#bf953f] accent-[#8c6011]"
            />
            <span>Include पदच्छेदः, अन्वयः &amp; सरलसंस्कृतम्</span>
          </label>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label htmlFor="sanskrit-text-input" className="block text-sm font-bold text-[#735013] mb-1.5">
              Source Passage (Sanskrit, Bengali, Hindi, Tamil, Urdu, or IAST):
            </label>
            <textarea
              id="sanskrit-text-input"
              className="w-full h-32 p-3.5 border border-[#bf953f]/40 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#bf953f]/50 bg-[#FFFDF9] placeholder-[#9c8266] font-cardo text-base leading-relaxed text-[#2D2319] shadow-inner"
              placeholder="सदेव सोम्येदमग्र आसीदेकमेवाद्वितीयम्... Enter passage here"
              value={state.text}
              onChange={(e) => setState((prev) => ({ ...prev, text: e.target.value }))}
            />
          </div>

          <div>
            <label htmlFor="context-text-input" className="block text-sm font-bold text-[#735013] mb-1.5">
              Scholarly Context / Sampradāya Focus (Optional):
            </label>
            <textarea
              id="context-text-input"
              className="w-full h-32 p-3.5 border border-[#bf953f]/40 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#bf953f]/50 bg-[#FFFDF9] placeholder-[#9c8266] font-sans text-sm leading-relaxed text-[#2D2319] shadow-inner"
              placeholder="e.g. Chāndogya Upaniṣad Ch. 6, Advaita, Viśiṣṭādvaita, or Dvaita focus..."
              value={state.context}
              onChange={(e) => setState((prev) => ({ ...prev, context: e.target.value }))}
            />
          </div>
        </div>

        <div className="flex items-center justify-between pt-2 border-t border-[#bf953f]/20">
          <button
            onClick={handleClear}
            disabled={state.isProcessing || !state.text}
            className="btn-3d-dark flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-medium disabled:opacity-40 cursor-pointer"
          >
            Reset Form
          </button>

          <button
            onClick={handleTranslate}
            disabled={state.isProcessing || !state.text.trim()}
            className="btn-3d-gold flex items-center gap-2 px-6 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider disabled:opacity-40 cursor-pointer"
          >
            <Sparkles className="w-4 h-4 text-[#120e0b]" />
            Translate to {activeSpec.englishName}
          </button>
        </div>
      </div>

      {/* Output / Loader */}
      {state.isProcessing && (
        <Loader
          label={`Generating scholarly ${activeSpec.englishName} translation (${typo.scriptName})...`}
        />
      )}

      {state.error && (
        sanitizeClientErrorMessage(state.error, true) === MEANING_NOT_AVAILABLE_MESSAGE ? (
          <div className="rounded-xl border border-[#bf953f]/30 bg-[#FAF5EC] px-4 py-3 text-sm font-serif italic text-[#7a634a]">
            {MEANING_NOT_AVAILABLE_MESSAGE}
          </div>
        ) : (
          <div className="bg-red-50 border border-red-300 text-red-900 p-4 rounded-xl text-sm flex gap-2 items-start shadow-md">
            <AlertCircle className="w-5 h-5 text-red-600 shrink-0" />
            <div>
              <strong className="text-red-950">Translation Disruption:</strong>{" "}
              {sanitizeClientErrorMessage(state.error, true)}
            </div>
          </div>
        )
      )}

      {state.result && (
        <div className="card-3d-gold p-6 relative overflow-hidden space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#bf953f]/30 pb-3">
            <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-[#735013]">
              <BookOpen className="w-4 h-4 text-[#8c6011]" />
              <span className="font-bold uppercase tracking-wider text-[#8c6011]">
                {activeSpec.englishName} Translation &amp; Analysis
              </span>
              <AiProvenanceBadge status="ai_unreviewed" size="sm" />
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleCopyResult}
                className="flex items-center gap-1 px-2.5 py-1 rounded-lg border border-[#bf953f]/40 bg-[#FAF5ED] hover:bg-[#f3e5ce] text-xs font-mono text-[#7A3E00] cursor-pointer"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-emerald-700" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copied ? "Copied" : "Copy"}</span>
              </button>
              <CitationButton
                moduleName="Precision Translation"
                sourceText={state.text}
                analysisContent={state.result}
              />
            </div>
          </div>

          <div
            dir={typo.dir}
            lang={typo.lang}
            className="markdown-body ml-translated-text"
            style={{
              fontFamily: typo.fontFamily,
              lineHeight: typo.lineHeight,
            }}
          >
            <ReactMarkdown>{state.result}</ReactMarkdown>
          </div>

          {state.text.trim() && (
            <VerseWordByWordBlock
              textId="translation-workbench"
              verseId="custom-passage"
              mulaSanskrit={state.text}
              translationLang={targetLang}
              scriptVariant={scriptVariant}
              onChangeTranslationLang={setTargetLang}
              onChangeScriptVariant={setScriptVariant}
              contextTitle={state.context || "Precision Translation Workbench"}
              renderScript={(s) => transliterate(s, activeLipi)}
            />
          )}
        </div>
      )}
    </div>
  );
}
