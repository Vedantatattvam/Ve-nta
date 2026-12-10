import React, { useMemo, useState } from "react";
import { lookupTerm, openGlossaryDrawer } from "../glossary";
import { useBharatiyaLipi } from "../context/BharatiyaLipiContext";
import {
  extractTermsInText,
  getGlossaryAutoMatcher,
} from "../utils/glossaryCrossRef";
import { BookOpen, Sparkles, ArrowUpRight } from "lucide-react";

interface GlossaryHoverProps {
  termName?: string;
  children?: React.ReactNode;
}

export function GlossaryHover({ termName, children }: GlossaryHoverProps) {
  const { transliterate, activeLipi } = useBharatiyaLipi();
  const [isOpen, setIsOpen] = useState(false);
  const textContent = typeof children === "string" ? children : termName || "";
  const matchedTerm = lookupTerm(termName || textContent);

  if (!matchedTerm) {
    return <>{children || termName}</>;
  }

  const transliteratedScript = transliterate(matchedTerm.devanagari, activeLipi);
  const relatedCount = matchedTerm.relatedTerms?.length || 0;

  return (
    <span className="relative inline-block group">
      <span
        onMouseEnter={() => setIsOpen(true)}
        onMouseLeave={() => setIsOpen(false)}
        onClick={(e) => {
          e.stopPropagation();
          setIsOpen(false);
          openGlossaryDrawer(matchedTerm.key || matchedTerm.term);
        }}
        title={`View "${matchedTerm.term}" in Vedānta Glossary & Cross-References`}
        className="cursor-pointer font-medium text-[#9e741e] border-b-2 border-dotted border-[#d4af37] hover:text-[#7A3E00] hover:border-[#bf953f] transition-colors duration-150 px-0.5 rounded bg-[#fdf8e9]/70"
      >
        {children || matchedTerm.term}
      </span>

      {/* Rich Tooltip Popover on Hover */}
      {isOpen && (
        <span className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-72 sm:w-80 p-4 block bg-gradient-to-b from-[#2A2219] via-[#382D22] to-[#241C14] text-[#FFF9E6] border border-[#d4af37] rounded-xl shadow-[0_10px_30px_rgba(140,90,20,0.35),0_0_15px_rgba(212,175,55,0.3)] z-50 animate-in fade-in zoom-in-95 duration-150 pointer-events-none text-left font-normal">
          {/* Subtle top golden light bar */}
          <span className="block h-1 -mt-4 -mx-4 rounded-t-xl bg-gradient-to-r from-[#bf953f] via-[#fcf6ba] to-[#aa771c]" />

          <span className="flex items-start justify-between gap-2 mb-2 pt-1">
            <span className="block">
              <span className="flex items-center gap-1.5 flex-wrap">
                <span className="font-serif font-black text-base text-[#fcf6ba] tracking-wide">
                  {matchedTerm.term}
                </span>
                <span
                  className={`text-xs font-semibold px-2 py-0.5 rounded border border-[#d4af37]/40 ${
                    activeLipi === "bengali"
                      ? "font-bengali text-[#fcf6ba] bg-[#bf953f]/30"
                      : activeLipi === "devanagari"
                      ? "font-devanagari text-[#d4af37] bg-[#bf953f]/20"
                      : "font-mono text-[#d4af37] bg-[#bf953f]/20"
                  }`}
                  style={{
                    fontFamily:
                      activeLipi === "bengali"
                        ? "'Tiro Bangla', serif"
                        : activeLipi === "devanagari"
                        ? "'Tiro Devanagari Sanskrit', serif"
                        : undefined,
                  }}
                >
                  {transliteratedScript}
                </span>
              </span>
              <span className="inline-block mt-1 text-[10px] font-bold tracking-widest uppercase text-[#e6c875] bg-[#d4af37]/20 px-1.5 py-0.5 rounded">
                {matchedTerm.category}
              </span>
            </span>
            <Sparkles className="w-4 h-4 text-[#d4af37] shrink-0" />
          </span>

          <span className="block text-xs font-semibold text-[#f5e6be] mb-1.5 leading-snug">
            {matchedTerm.definition}
          </span>

          <span className="block text-[11px] text-[#e3d0b2] leading-relaxed border-t border-[#d4af37]/30 pt-2 font-serif italic line-clamp-4">
            {matchedTerm.explanation}
          </span>

          <span className="mt-2 pt-1.5 border-t border-[#d4af37]/20 flex items-center justify-between text-[10px] font-mono text-[#f1d58c]">
            <span>Click to inspect cross-references</span>
            {relatedCount > 0 && <span>{relatedCount} related</span>}
          </span>

          {/* Arrow */}
          <span className="absolute top-full left-1/2 -translate-x-1/2 -mt-[1px] border-8 border-transparent border-t-[#241C14] block" />
        </span>
      )}
    </span>
  );
}

/**
 * Automatically scans prose/commentary text for Vedāntic glossary terms (Unicode + diacritic + Devanāgarī)
 * and renders interactive GlossaryHover spans that preview on hover and open full cross-references on click.
 */
export function GlossaryAutoText({ text }: { text: string }) {
  const tokens = useMemo(() => {
    if (!text) return null;
    const { regex } = getGlossaryAutoMatcher();
    if (!regex) return [text];

    regex.lastIndex = 0;
    const segments: { text: string; isMatch: boolean }[] = [];
    let lastIndex = 0;
    let match: RegExpExecArray | null;
    let matchCount = 0;

    while ((match = regex.exec(text)) !== null) {
      if (match.index > lastIndex) {
        segments.push({ text: text.slice(lastIndex, match.index), isMatch: false });
      }
      segments.push({ text: match[0], isMatch: true });
      lastIndex = regex.lastIndex;
      matchCount++;
      if (matchCount >= 40) break; // guard against excessively dense huge blocks
    }

    if (lastIndex < text.length) {
      segments.push({ text: text.slice(lastIndex), isMatch: false });
    }

    return segments;
  }, [text]);

  if (!text || !tokens) return null;
  if (tokens.length === 1 && typeof tokens[0] === "string") {
    return <>{tokens[0]}</>;
  }

  return (
    <>
      {(tokens as { text: string; isMatch: boolean }[]).map((seg, idx) =>
        seg.isMatch ? (
          <GlossaryHover key={idx} termName={seg.text}>
            {seg.text}
          </GlossaryHover>
        ) : (
          <React.Fragment key={idx}>{seg.text}</React.Fragment>
        )
      )}
    </>
  );
}

/**
 * Compact clickable chip bar listing glossary concepts detected inside a passage/verse/doctrine,
 * letting readers jump straight into that term's Glossary entry & site-wide cross-references.
 */
export function VerseGlossaryStrip({
  text,
  label = "Glossary & Cross-References",
  maxTerms = 10,
  className = "",
}: {
  text: string;
  label?: string;
  maxTerms?: number;
  className?: string;
}) {
  const { transliterate, activeLipi } = useBharatiyaLipi();

  const terms = useMemo(() => extractTermsInText(text, maxTerms), [text, maxTerms]);

  if (terms.length === 0) return null;

  return (
    <div
      className={`flex flex-wrap items-center gap-1.5 pt-2 border-t border-[#bf953f]/20 ${className}`}
    >
      <span className="inline-flex items-center gap-1 text-[10px] font-mono font-bold uppercase tracking-wider text-[#8c6011] mr-1">
        <BookOpen className="w-3 h-3 text-[#8c6011]" />
        <span>{label}:</span>
      </span>
      {terms.map((gt) => (
        <button
          key={gt.key || gt.term}
          type="button"
          onClick={() => openGlossaryDrawer(gt.key || gt.term)}
          title={`${gt.definition} (Open cross-references)`}
          className="inline-flex items-center gap-1 px-2 py-0.5 rounded-lg bg-[#FAF1E2]/80 hover:bg-[#F3E3C8] border border-[#bf953f]/35 hover:border-[#bf953f] text-[11px] font-serif text-[#3D2C1D] hover:text-[#7A3E00] transition cursor-pointer"
        >
          <span className="font-semibold">{gt.term}</span>
          <span className="text-[10px] text-[#8c6011]">
            ({transliterate(gt.devanagari, activeLipi)})
          </span>
          <ArrowUpRight className="w-2.5 h-2.5 text-[#8c6011]/70" />
        </button>
      ))}
    </div>
  );
}
