import React, { useState, useMemo, useEffect, useRef } from "react";
import {
  GLOSSARY_DICTIONARY,
  GlossaryTerm,
  getAllGlossaryEntries,
  getGlossaryEntryByKey,
  normalizeGlossaryKey,
} from "../glossary";
import { getCrossReferencesForTerm } from "../utils/glossaryCrossRef";
import { TabType } from "../types";
import {
  BookOpen,
  Search,
  X,
  Sparkles,
  Filter,
  ArrowLeft,
  ArrowRight,
  ExternalLink,
  GitFork,
  Scroll,
  Users,
  Link2,
  Scale,
  BookMarked,
  History,
} from "lucide-react";
import { useBharatiyaLipi } from "../context/BharatiyaLipiContext";

interface GlossaryDrawerProps {
  isOpen?: boolean;
  onClose?: () => void;
  selectedTermKey?: string | null;
  onSelectTermKey?: (key: string | null) => void;
  onNavigate?: (tab: TabType, payload?: any) => void;
}

const PAGE_SIZE = 48;

export function GlossaryDrawer({
  isOpen: externalIsOpen,
  onClose: externalOnClose,
  selectedTermKey: externalSelectedKey,
  onSelectTermKey,
  onNavigate,
}: GlossaryDrawerProps = {}) {
  const { transliterate, activeLipi } = useBharatiyaLipi();
  const [internalIsOpen, setInternalIsOpen] = useState(false);
  const [internalSelectedKey, setInternalSelectedKey] = useState<string | null>(null);
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [selectedLetter, setSelectedLetter] = useState<string>("All");
  const [visibleLimit, setVisibleLimit] = useState<number>(PAGE_SIZE);
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const isControlled = externalIsOpen !== undefined || externalOnClose !== undefined;
  const isOpen = isControlled ? Boolean(externalIsOpen) : internalIsOpen;
  const focusedKey =
    externalSelectedKey !== undefined ? externalSelectedKey : internalSelectedKey;

  const setFocusedKey = (nextKey: string | null) => {
    if (onSelectTermKey) {
      onSelectTermKey(nextKey);
    } else {
      setInternalSelectedKey(nextKey);
    }
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollTop = 0;
    }
  };

  const handleClose = () => {
    setInternalIsOpen(false);
    if (externalOnClose) {
      externalOnClose();
    }
  };

  // Listen to global custom event if not controlled externally
  useEffect(() => {
    const handler = (ev: Event) => {
      const detail = (ev as CustomEvent<{ termKey?: string }>).detail;
      if (!isControlled) {
        setInternalIsOpen(true);
      }
      if (detail?.termKey) {
        if (onSelectTermKey) {
          onSelectTermKey(detail.termKey);
        } else {
          setInternalSelectedKey(detail.termKey);
        }
      }
    };
    window.addEventListener("vedanta:open-glossary", handler as EventListener);
    return () => window.removeEventListener("vedanta:open-glossary", handler as EventListener);
  }, [isControlled, onSelectTermKey]);

  // Allow Escape key to always close the glossary modal cleanly
  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        handleClose();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen]);

  // Reset pagination when filters change
  useEffect(() => {
    setVisibleLimit(PAGE_SIZE);
  }, [search, selectedCategory, selectedLetter]);

  const allTerms = useMemo(() => getAllGlossaryEntries(), []);

  const categories = useMemo(
    () => ["All", ...Array.from(new Set(allTerms.map((t) => t.category)))],
    [allTerms]
  );

  const availableLetters = useMemo(() => {
    const set = new Set<string>();
    allTerms.forEach((t) => {
      const letter = normalizeGlossaryKey(t.term).charAt(0).toUpperCase();
      if (letter >= "A" && letter <= "Z") set.add(letter);
    });
    return ["All", ...Array.from(set).sort()];
  }, [allTerms]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    const qNorm = normalizeGlossaryKey(search);

    return allTerms.filter((t) => {
      const firstLetter = normalizeGlossaryKey(t.term).charAt(0).toUpperCase();
      if (selectedLetter !== "All" && firstLetter !== selectedLetter) return false;
      if (selectedCategory !== "All" && t.category !== selectedCategory) return false;

      if (!q) return true;
      const matchesRaw =
        t.term.toLowerCase().includes(q) ||
        t.devanagari.includes(search.trim()) ||
        t.definition.toLowerCase().includes(q) ||
        t.explanation.toLowerCase().includes(q) ||
        (t.altSpellings && t.altSpellings.some((a) => a.toLowerCase().includes(q))) ||
        (t.sources && t.sources.some((s) => s.toLowerCase().includes(q)));

      const matchesNorm =
        qNorm.length >= 2 &&
        (normalizeGlossaryKey(t.term).includes(qNorm) ||
          (t.altSpellings && t.altSpellings.some((a) => normalizeGlossaryKey(a).includes(qNorm))));

      return Boolean(matchesRaw || matchesNorm);
    });
  }, [allTerms, search, selectedCategory, selectedLetter]);

  const focusedTerm: GlossaryTerm | null = useMemo(() => {
    if (!focusedKey) return null;
    return getGlossaryEntryByKey(focusedKey);
  }, [focusedKey]);

  const focusedCrossRefs = useMemo(() => {
    if (!focusedTerm) return null;
    return getCrossReferencesForTerm(focusedTerm.key || focusedTerm.term);
  }, [focusedTerm]);

  const navigateAndClose = (tab: TabType, payload?: any) => {
    handleClose();
    if (onNavigate) {
      window.requestAnimationFrame(() => {
        onNavigate(tab, payload);
      });
    }
  };

  return (
    <>
      {/* Floating Golden Trigger Button (Shown only if completely uncontrolled) */}
      {!isControlled && (
        <button
          onClick={() => setInternalIsOpen(true)}
          type="button"
          className="fixed bottom-6 right-6 z-40 flex items-center gap-2.5 px-4 py-2.5 rounded-full bg-gradient-to-r from-[#aa771c] via-[#bf953f] to-[#aa771c] text-[#fcf6ba] font-serif font-bold text-xs uppercase tracking-widest shadow-[0_8px_20px_rgba(170,119,28,0.4)] border border-[#fcf6ba]/40 hover:scale-105 active:scale-95 transition-all duration-200 cursor-pointer group"
          title="Open Vedānta Glossary & Cross-Reference Index"
        >
          <BookOpen className="w-4 h-4 text-[#fcf6ba] group-hover:rotate-12 transition-transform" />
          <span className="hidden sm:inline">Vedānta Glossary ({allTerms.length})</span>
        </button>
      )}

      {/* Modal / Drawer Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-[#2D2319]/45 backdrop-blur-xs animate-in fade-in duration-200"
          onClick={handleClose}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-gradient-to-b from-[#FFFDF8] via-[#FAF5ED] to-[#F7EFE1] text-[#2D2319] w-full max-w-3xl max-h-[88vh] rounded-2xl border-2 border-[#bf953f] shadow-[0_20px_50px_rgba(140,96,17,0.25),0_0_30px_rgba(212,175,55,0.2)] flex flex-col overflow-hidden relative"
          >
            {/* Top Metallic Gold Accent */}
            <div className="h-2 bg-gradient-to-r from-[#aa771c] via-[#fcf6ba] to-[#aa771c] shadow-[0_0_10px_#bf953f]" />

            {/* Header */}
            <div className="p-4 sm:p-5 border-b border-[#bf953f]/30 flex items-center justify-between bg-[#FFFDF8]">
              <div className="flex items-center gap-2.5">
                {focusedTerm ? (
                  <button
                    type="button"
                    onClick={() => setFocusedKey(null)}
                    className="p-2 rounded-lg bg-[#FAF1E2] hover:bg-[#F3E2C6] border border-[#bf953f]/40 text-[#8c6011] transition cursor-pointer flex items-center gap-1 text-xs font-mono font-bold"
                    title="Back to All Glossary Terms"
                  >
                    <ArrowLeft className="w-4 h-4" />
                    <span className="hidden sm:inline">All Terms</span>
                  </button>
                ) : (
                  <div className="p-2 rounded-lg bg-gradient-to-br from-[#d4af37] via-[#fcf6ba] to-[#c59b27] text-[#1c1815] shadow-md">
                    <BookOpen className="w-5 h-5" />
                  </div>
                )}
                <div>
                  <h3 className="font-serif font-bold text-base sm:text-lg tracking-wider gold-text-gradient flex items-center gap-2">
                    {focusedTerm ? (
                      <>
                        <span>{focusedTerm.term}</span>
                        <span className="text-sm font-normal text-[#8c6011]">
                          ({transliterate(focusedTerm.devanagari, activeLipi)})
                        </span>
                      </>
                    ) : (
                      <>
                        <span>VEDĀNTA GLOSSARY &amp; CROSS-REFERENCE</span>
                        <Sparkles className="w-4 h-4 text-[#8c6011]" />
                      </>
                    )}
                  </h3>
                  <p className="text-xs text-[#5c4731]">
                    {focusedTerm
                      ? `Cross-referenced entry • ${focusedTerm.category}${
                          focusedCrossRefs
                            ? ` • ${focusedCrossRefs.totalCount} site references`
                            : ""
                        }`
                      : `${allTerms.length} curated Vedāntic terms cross-referenced across scriptures, lineages & scholars`}
                  </p>
                </div>
              </div>
              <button
                onClick={handleClose}
                type="button"
                className="p-1.5 rounded-xl border border-[#bf953f]/40 hover:bg-[#FAF1E2] text-[#8c6011] transition cursor-pointer"
                aria-label="Close Glossary"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Search & Filter Bar (Shown in Index List View) */}
            {!focusedTerm && (
              <div className="p-3.5 sm:p-4 bg-[#FAF1E2]/60 border-b border-[#bf953f]/20 space-y-2.5">
                <div className="flex flex-col sm:flex-row gap-2.5">
                  <div className="relative flex-1">
                    <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-[#8c6011]" />
                    <input
                      type="text"
                      placeholder="Search Sanskrit, Devanāgarī, alternate spellings, definitions, or sources..."
                      value={search}
                      onChange={(e) => setSearch(e.target.value)}
                      className="w-full pl-9 pr-8 py-2 rounded-xl bg-[#FFFDF8] border border-[#bf953f]/40 text-xs text-[#2D2319] focus:outline-none focus:ring-1 focus:ring-[#bf953f] placeholder-[#8c6011]/55"
                    />
                    {search && (
                      <button
                        type="button"
                        onClick={() => setSearch("")}
                        className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#8c6011] hover:text-[#2D2319] cursor-pointer"
                        title="Clear search"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>
                </div>

                {/* Category Filter Pills */}
                <div className="flex items-center gap-1 overflow-x-auto pb-1">
                  <Filter className="w-3.5 h-3.5 text-[#8c6011] shrink-0 mr-1" />
                  {categories.map((cat) => (
                    <button
                      key={cat}
                      onClick={() => setSelectedCategory(cat)}
                      type="button"
                      className={`px-2.5 py-1 text-[11px] font-mono rounded-lg transition whitespace-nowrap cursor-pointer border ${
                        selectedCategory === cat
                          ? "bg-[#8c6011] text-[#fcf6ba] border-[#8c6011] font-bold"
                          : "bg-[#FFFDF8] text-[#5c4731] border-[#bf953f]/30 hover:bg-[#FAF1E2]"
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>

                {/* Alphabetical Jump Ribbon */}
                <div className="flex items-center gap-1 flex-wrap">
                  {availableLetters.map((ltr) => (
                    <button
                      key={ltr}
                      type="button"
                      onClick={() => setSelectedLetter(ltr)}
                      className={`px-2 py-0.5 text-[10px] font-mono rounded-md transition cursor-pointer border ${
                        selectedLetter === ltr
                          ? "bg-[#d4af37]/30 text-[#7A3E00] border-[#bf953f] font-bold"
                          : "bg-[#FFFDF8] text-[#6e5842] border-[#bf953f]/20 hover:bg-[#FAF1E2]"
                      }`}
                    >
                      {ltr}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Main Scroll Body */}
            <div ref={scrollContainerRef} className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-4">
              {focusedTerm && focusedCrossRefs ? (
                /* DETAILED ENTRY + SITE-WIDE CROSS-REFERENCE VIEW */
                <div className="space-y-4">
                  {/* Core Card */}
                  <div className="p-4 sm:p-5 rounded-2xl bg-[#FFFDF8] border border-[#bf953f]/40 shadow-xs space-y-3">
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <div>
                        <div className="flex flex-wrap items-baseline gap-2.5">
                          <h4 className="font-serif font-bold text-xl text-[#1c1815]">
                            {focusedTerm.term}
                          </h4>
                          <span
                            className="text-base font-semibold text-[#8c6011]"
                            style={{
                              fontFamily:
                                activeLipi === "bengali"
                                  ? "'Tiro Bangla', serif"
                                  : activeLipi === "devanagari"
                                  ? "'Tiro Devanagari Sanskrit', serif"
                                  : undefined,
                            }}
                          >
                            {transliterate(focusedTerm.devanagari, activeLipi)}
                          </span>
                        </div>

                        {focusedTerm.altSpellings && focusedTerm.altSpellings.length > 0 && (
                          <div className="text-[11px] font-mono text-[#735d45] mt-1">
                            Variants: {focusedTerm.altSpellings.join(", ")}
                          </div>
                        )}
                      </div>

                      <div className="flex items-center gap-2">
                        <span className="text-[10px] font-mono text-[#8c6011] uppercase tracking-wider bg-[#FAF1E2] px-2.5 py-1 rounded-lg border border-[#bf953f]/30 font-bold">
                          {focusedTerm.category}
                        </span>
                        {focusedTerm.sourceUrl && (
                          <a
                            href={focusedTerm.sourceUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-[10px] font-mono text-[#8c6011] hover:underline bg-[#FFF8E7] px-2 py-1 rounded-lg border border-[#bf953f]/30 flex items-center gap-1"
                          >
                            <span>Reference</span>
                            <ExternalLink className="w-3 h-3" />
                          </a>
                        )}
                      </div>
                    </div>

                    <div className="text-sm text-[#2D2319] font-semibold leading-relaxed bg-[#FAF5ED] p-3 rounded-xl border border-[#bf953f]/25">
                      {focusedTerm.definition}
                    </div>

                    <div className="text-xs sm:text-sm text-[#4a3928] font-serif leading-relaxed">
                      {focusedTerm.explanation}
                    </div>

                    {focusedTerm.sources && focusedTerm.sources.length > 0 && (
                      <div className="pt-2 border-t border-[#bf953f]/20 flex flex-wrap items-center gap-1.5 text-[10px] font-mono text-[#6e5842]">
                        <span className="font-bold text-[#8c6011] uppercase">Sources:</span>
                        {focusedTerm.sources.map((src, i) => (
                          <span
                            key={i}
                            className="bg-[#FAF1E2] px-2 py-0.5 rounded border border-[#bf953f]/25"
                          >
                            {src}
                          </span>
                        ))}
                      </div>
                    )}

                    {/* Quick Inquiry / Comparative Council Actions */}
                    {onNavigate && (
                      <div className="pt-2 flex flex-wrap items-center gap-2">
                        <button
                          type="button"
                          onClick={() =>
                            navigateAndClose("comparative", {
                              verseOrSutra: focusedTerm.term,
                            })
                          }
                          className="px-3 py-1.5 rounded-xl bg-[#FAF1E2] hover:bg-[#F3E3C8] border border-[#bf953f]/40 text-[11px] font-mono font-bold text-[#7A3E00] flex items-center gap-1.5 transition cursor-pointer"
                        >
                          <Scale className="w-3.5 h-3.5" />
                          <span>Compare Across Schools</span>
                        </button>
                      </div>
                    )}
                  </div>

                  {/* Related Sibling Glossary Terms */}
                  {focusedTerm.relatedTerms && focusedTerm.relatedTerms.length > 0 && (
                    <div className="p-4 rounded-2xl bg-[#FFFDF8] border border-[#bf953f]/30 space-y-2.5">
                      <div className="flex items-center gap-1.5 text-xs font-mono font-bold uppercase tracking-wider text-[#8c6011]">
                        <Link2 className="w-3.5 h-3.5" />
                        <span>Related Vedāntic Terms</span>
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {focusedTerm.relatedTerms.map((relKey) => {
                          const rel = GLOSSARY_DICTIONARY[relKey];
                          if (!rel) return null;
                          return (
                            <button
                              key={relKey}
                              type="button"
                              onClick={() => setFocusedKey(relKey)}
                              className="px-2.5 py-1 rounded-xl bg-[#FAF5ED] hover:bg-[#F3E2C6] border border-[#bf953f]/35 text-xs font-serif text-[#2D2319] hover:text-[#7A3E00] transition cursor-pointer flex items-center gap-1.5"
                            >
                              <span className="font-bold">{rel.term}</span>
                              <span className="text-[11px] text-[#8c6011]">
                                ({transliterate(rel.devanagari, activeLipi)})
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  )}

                  {/* Site-Wide Cross-References */}
                  <div className="p-4 rounded-2xl bg-[#FFFDF8] border border-[#bf953f]/30 space-y-4">
                    <div className="flex items-center justify-between border-b border-[#bf953f]/20 pb-2">
                      <div className="flex items-center gap-1.5 text-xs font-mono font-bold uppercase tracking-wider text-[#8c6011]">
                        <BookMarked className="w-4 h-4" />
                        <span>Cross-References Across vedāntatattvaṁ</span>
                      </div>
                      <span className="text-[11px] font-mono text-[#6e5842]">
                        {focusedCrossRefs.totalCount}{" "}
                        {focusedCrossRefs.totalCount === 1 ? "occurrence" : "occurrences"}
                      </span>
                    </div>

                    {focusedCrossRefs.totalCount === 0 ? (
                      <p className="text-xs text-[#6e5842] italic font-serif">
                        No direct passage occurrences indexed for “{focusedTerm.term}” yet. Explore related terms above or compare across schools.
                      </p>
                    ) : (
                      <div className="space-y-4">
                        {/* Granthas / Treatises */}
                        {focusedCrossRefs.granthas.length > 0 && (
                          <div className="space-y-1.5">
                            <h5 className="text-[11px] font-mono font-bold text-[#8c6011] uppercase flex items-center gap-1">
                              <Scroll className="w-3.5 h-3.5" />
                              <span>Canonical Texts &amp; Treatises ({focusedCrossRefs.granthas.length})</span>
                            </h5>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                              {focusedCrossRefs.granthas.map((g) => (
                                <button
                                  key={g.textId}
                                  type="button"
                                  onClick={() => navigateAndClose("mapping", { textId: g.textId })}
                                  className="text-left p-2.5 rounded-xl bg-[#FAF5ED] hover:bg-[#F4E6CE] border border-[#bf953f]/30 transition cursor-pointer flex items-center justify-between gap-2"
                                >
                                  <div className="min-w-0">
                                    <div className="font-serif font-bold text-xs text-[#2D2319] truncate">
                                      {transliterate(g.title, activeLipi)}
                                    </div>
                                    <div className="text-[10px] font-mono text-[#6e5842] truncate">
                                      {g.transliteratedTitle} • {g.author}
                                    </div>
                                  </div>
                                  <ArrowRight className="w-3.5 h-3.5 text-[#8c6011] shrink-0" />
                                </button>
                              ))}
                            </div>
                          </div>
                        )}

                        {/* Verses / Mantras / Sūtras */}
                        {focusedCrossRefs.verses.length > 0 && (
                          <div className="space-y-1.5">
                            <h5 className="text-[11px] font-mono font-bold text-[#8c6011] uppercase flex items-center gap-1">
                              <BookOpen className="w-3.5 h-3.5" />
                              <span>Sacred Verses, Mantras &amp; Commentaries ({focusedCrossRefs.verses.length})</span>
                            </h5>
                            <div className="space-y-1.5">
                              {focusedCrossRefs.verses.map((v) => (
                                <button
                                  key={`${v.textId}-${v.chapterId}-${v.verseId}`}
                                  type="button"
                                  onClick={() =>
                                    navigateAndClose("mapping", {
                                      textId: v.textId,
                                      chapterId: v.chapterId,
                                      verseId: v.verseId,
                                    })
                                  }
                                  className="w-full text-left p-2.5 rounded-xl bg-[#FAF5ED] hover:bg-[#F4E6CE] border border-[#bf953f]/30 transition cursor-pointer space-y-1"
                                >
                                  <div className="flex items-center justify-between gap-2">
                                    <div className="flex items-center gap-2 min-w-0">
                                      <span className="font-serif font-bold text-xs text-[#2D2319] truncate">
                                        {v.transliteratedTitle} — {v.verseNumber}
                                      </span>
                                      <span className="text-[9px] font-mono uppercase px-1.5 py-0.5 rounded bg-[#FFFDF8] border border-[#bf953f]/30 text-[#8c6011] shrink-0">
                                        {v.matchSource}
                                      </span>
                                    </div>
                                    <ArrowRight className="w-3.5 h-3.5 text-[#8c6011] shrink-0" />
                                  </div>
                                  <div className="text-[11px] font-serif text-[#5c4731] italic line-clamp-2">
                                    {v.excerpt}…
                                  </div>
                                </button>
                              ))}
                            </div>
                          </div>
                        )}

                        {/* Paramparā Lineages */}
                        {focusedCrossRefs.traditions.length > 0 && (
                          <div className="space-y-1.5">
                            <h5 className="text-[11px] font-mono font-bold text-[#8c6011] uppercase flex items-center gap-1">
                              <GitFork className="w-3.5 h-3.5" />
                              <span>Vedānta Paramparā Lineages ({focusedCrossRefs.traditions.length})</span>
                            </h5>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                              {focusedCrossRefs.traditions.map((tr) => (
                                <button
                                  key={tr.paramparaId}
                                  type="button"
                                  onClick={() =>
                                    navigateAndClose("tree", { paramparaId: tr.paramparaId })
                                  }
                                  className="text-left p-2.5 rounded-xl bg-[#FAF5ED] hover:bg-[#F4E6CE] border border-[#bf953f]/30 transition cursor-pointer space-y-1"
                                >
                                  <div className="flex items-center justify-between">
                                    <span className="font-serif font-bold text-xs text-[#2D2319]">
                                      {tr.name}
                                    </span>
                                    <ArrowRight className="w-3.5 h-3.5 text-[#8c6011]" />
                                  </div>
                                  <div className="text-[11px] text-[#5c4731] line-clamp-2 font-serif">
                                    {tr.matchedIn}
                                  </div>
                                </button>
                              ))}
                            </div>
                          </div>
                        )}

                        {/* Early & Bengal Vedānta Scholars */}
                        {focusedCrossRefs.scholars.length > 0 && (
                          <div className="space-y-1.5">
                            <h5 className="text-[11px] font-mono font-bold text-[#8c6011] uppercase flex items-center gap-1">
                              <Users className="w-3.5 h-3.5" />
                              <span>Masters &amp; Historical Scholars ({focusedCrossRefs.scholars.length})</span>
                            </h5>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                              {focusedCrossRefs.scholars.map((sc) => (
                                <button
                                  key={`${sc.kind}-${sc.id}`}
                                  type="button"
                                  onClick={() =>
                                    sc.kind === "early"
                                      ? navigateAndClose("early_vedanta", { thinkerId: sc.id })
                                      : navigateAndClose("bengal_vedanta", { scholarId: sc.id })
                                  }
                                  className="text-left p-2.5 rounded-xl bg-[#FAF5ED] hover:bg-[#F4E6CE] border border-[#bf953f]/30 transition cursor-pointer space-y-1"
                                >
                                  <div className="flex items-center justify-between gap-2">
                                    <span className="font-serif font-bold text-xs text-[#2D2319] truncate">
                                      {sc.name}
                                    </span>
                                    <ArrowRight className="w-3.5 h-3.5 text-[#8c6011] shrink-0" />
                                  </div>
                                  <div className="text-[10px] font-mono text-[#8c6011]">
                                    {sc.tradition}
                                  </div>
                                  <div className="text-[11px] text-[#5c4731] line-clamp-2 font-serif">
                                    {sc.matchedIn}
                                  </div>
                                </button>
                              ))}
                            </div>
                          </div>
                        )}

                        {/* Historical Timeline Milestones */}
                        {focusedCrossRefs.timeline.length > 0 && (
                          <div className="space-y-1.5">
                            <h5 className="text-[11px] font-mono font-bold text-[#8c6011] uppercase flex items-center gap-1">
                              <History className="w-3.5 h-3.5" />
                              <span>Historical Epochs &amp; Milestones ({focusedCrossRefs.timeline.length})</span>
                            </h5>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                              {focusedCrossRefs.timeline.map((tl) => (
                                <button
                                  key={tl.milestoneId}
                                  type="button"
                                  onClick={() =>
                                    navigateAndClose("tree", { paramparaId: tl.sampradayaId })
                                  }
                                  className="text-left p-2.5 rounded-xl bg-[#FAF5ED] hover:bg-[#F4E6CE] border border-[#bf953f]/30 transition cursor-pointer space-y-1"
                                >
                                  <div className="flex items-center justify-between gap-2">
                                    <span className="font-serif font-bold text-xs text-[#2D2319] truncate">
                                      {tl.title}
                                    </span>
                                    <ArrowRight className="w-3.5 h-3.5 text-[#8c6011] shrink-0" />
                                  </div>
                                  <div className="text-[10px] font-mono text-[#8c6011] truncate">
                                    {tl.yearOrCentury} • {tl.epochName}
                                  </div>
                                  <div className="text-[11px] text-[#5c4731] line-clamp-2 font-serif">
                                    {tl.matchedIn}
                                  </div>
                                </button>
                              ))}
                            </div>
                          </div>
                        )}
                        {/* Knowledge Tree & Canonical Works */}
                        {focusedCrossRefs.treeNodes.length > 0 && (
                          <div className="space-y-1.5">
                            <h5 className="text-[11px] font-mono font-bold text-[#8c6011] uppercase flex items-center gap-1">
                              <GitFork className="w-3.5 h-3.5" />
                              <span>Knowledge Tree Works &amp; Commentaries ({focusedCrossRefs.treeNodes.length})</span>
                            </h5>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                              {focusedCrossRefs.treeNodes.map((tn) => (
                                <button
                                  key={tn.nodeId}
                                  type="button"
                                  onClick={() =>
                                    tn.granthaId
                                      ? navigateAndClose("mapping", { textId: tn.granthaId })
                                      : navigateAndClose("tree", { paramparaId: tn.paramparaId })
                                  }
                                  className="text-left p-2.5 rounded-xl bg-[#FAF5ED] hover:bg-[#F4E6CE] border border-[#bf953f]/30 transition cursor-pointer flex items-center justify-between gap-2"
                                >
                                  <div className="min-w-0">
                                    <div className="font-serif font-bold text-xs text-[#2D2319] truncate">
                                      {transliterate(tn.sanskritTitle, activeLipi)}
                                    </div>
                                    <div className="text-[10px] font-mono text-[#6e5842] truncate">
                                      {tn.iastTitle}
                                      {tn.author ? ` • ${tn.author}` : ""}
                                    </div>
                                    <div className="text-[10px] font-mono text-[#8c6011] truncate">
                                      {tn.branchName}
                                    </div>
                                  </div>
                                  <ArrowRight className="w-3.5 h-3.5 text-[#8c6011] shrink-0" />
                                </button>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              ) : filtered.length === 0 ? (
                <div className="text-center py-10 text-sm text-[#735d45]">
                  No matching Vedāntic terms found{search ? ` for "${search}"` : ""}.
                </div>
              ) : (
                /* INDEX LIST VIEW */
                <div className="space-y-3">
                  {filtered.slice(0, visibleLimit).map((term: GlossaryTerm) => {
                    const termKey = term.key || normalizeGlossaryKey(term.term);
                    return (
                      <div
                        key={termKey}
                        onClick={() => setFocusedKey(termKey)}
                        className="p-4 rounded-xl bg-[#FFFDF8] border border-[#bf953f]/30 hover:border-[#bf953f] hover:shadow-md transition-all space-y-2 shadow-xs cursor-pointer group"
                      >
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <div className="flex flex-wrap items-baseline gap-2">
                              <span className="font-serif font-bold text-base text-[#1c1815] group-hover:text-[#7A3E00] transition-colors">
                                {term.term}
                              </span>
                              <span
                                className={`text-sm font-semibold text-[#8c6011] ${
                                  activeLipi === "bengali"
                                    ? "font-bengali"
                                    : activeLipi === "devanagari"
                                    ? "font-devanagari"
                                    : "font-serif"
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
                                ({transliterate(term.devanagari, activeLipi)})
                              </span>
                            </div>
                            <div className="flex flex-wrap items-center gap-1.5 mt-1">
                              <span className="text-[10px] font-mono text-[#8c6011] uppercase tracking-wider bg-[#FAF1E2] px-2 py-0.5 rounded border border-[#bf953f]/30">
                                {term.category}
                              </span>
                              {term.relatedTerms && term.relatedTerms.length > 0 && (
                                <span className="text-[10px] font-mono text-[#6e5842]">
                                  • {term.relatedTerms.length} related terms
                                </span>
                              )}
                            </div>
                          </div>

                          <span className="text-[11px] font-mono font-bold text-[#8c6011] flex items-center gap-1 shrink-0 group-hover:translate-x-0.5 transition-transform">
                            <span>Cross-refs</span>
                            <ArrowRight className="w-3.5 h-3.5" />
                          </span>
                        </div>

                        <div className="text-xs text-[#2D2319] font-medium leading-relaxed">
                          {term.definition}
                        </div>

                        <div className="text-xs text-[#5c4731] bg-[#FAF5ED] p-2.5 rounded-lg border border-[#bf953f]/20 font-serif leading-relaxed italic line-clamp-3">
                          {term.explanation}
                        </div>
                      </div>
                    );
                  })}

                  {visibleLimit < filtered.length && (
                    <div className="pt-2 text-center">
                      <button
                        type="button"
                        onClick={() => setVisibleLimit((prev) => prev + PAGE_SIZE)}
                        className="px-4 py-2 rounded-xl bg-[#FAF1E2] hover:bg-[#F3E2C6] border border-[#bf953f]/40 text-xs font-mono font-bold text-[#7A3E00] transition cursor-pointer"
                      >
                        Show More Terms ({filtered.length - visibleLimit} remaining)
                      </button>
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Footer Summary */}
            <div className="p-3 bg-[#FAF1E2] border-t border-[#bf953f]/30 flex justify-between items-center text-xs text-[#8c6011] font-mono">
              <span>Total Terms: {allTerms.length}</span>
              <span>
                {focusedTerm
                  ? `Inspecting: ${focusedTerm.term}`
                  : `Matching: ${filtered.length}`}
              </span>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
