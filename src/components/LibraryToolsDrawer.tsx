import React, { useEffect, useMemo, useRef, useState } from "react";
import {
  BookOpen,
  Check,
  ChevronRight,
  Copy,
  Database,
  Download,
  ExternalLink,
  FileText,
  Library,
  ListTree,
  Loader2,
  Quote,
  Search,
  X,
} from "lucide-react";
import { TextEntry } from "../types";
import {
  getCatalogRecordForGrantha,
  LibraryCatalogRecord,
} from "../data/libraryCatalog";
import {
  buildEditionFromTextEntry,
  fetchAndParseEdition,
  ParsedEdition,
  ScanMatch,
  scanEdition,
} from "../lib/editionParser";
import {
  CITATION_FORMATS,
  CitationFormatId,
  downloadCitationFile,
  formatCitation,
  formatEndCitation,
  PassageCitationRef,
} from "../lib/citationFormatter";

export type LibraryToolPanel = "chapters" | "scan" | "metadata" | "cite" | null;

const SESSION_KEY_PREFIX = "vt_library_tools_session_";

export function readSessionPanel(workId: string): LibraryToolPanel {
  try {
    const v = sessionStorage.getItem(`${SESSION_KEY_PREFIX}${workId}`);
    if (v === "chapters" || v === "scan" || v === "metadata" || v === "cite") {
      return v;
    }
  } catch {
    // ignore storage restriction
  }
  return null;
}

export function writeSessionPanel(workId: string, panel: LibraryToolPanel): void {
  try {
    if (panel) {
      sessionStorage.setItem(`${SESSION_KEY_PREFIX}${workId}`, panel);
    } else {
      sessionStorage.removeItem(`${SESSION_KEY_PREFIX}${workId}`);
    }
  } catch {
    // ignore storage restriction
  }
}

interface LibraryToolsTriggerProps {
  activePanel: LibraryToolPanel;
  onSelectPanel: (panel: Exclude<LibraryToolPanel, null>) => void;
  compact?: boolean;
}

/**
 * Unobtrusive, collapsed-by-default Library Tools trigger button.
 * Opens a compact menu with individual toggles for Chapters, Scan Text,
 * Metadata, and Cite & Export — all hidden until explicitly requested.
 */
export const LibraryToolsTrigger: React.FC<LibraryToolsTriggerProps> = ({
  activePanel,
  onSelectPanel,
  compact = false,
}) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!menuOpen) return;
    const onDocClick = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setMenuOpen(false);
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    document.addEventListener("mousedown", onDocClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDocClick);
      document.removeEventListener("keydown", onKey);
    };
  }, [menuOpen]);

  const items: Array<{
    id: Exclude<LibraryToolPanel, null>;
    label: string;
    hint: string;
    icon: React.ReactNode;
  }> = [
    {
      id: "chapters",
      label: "Chapters",
      hint: "Section index & line hints",
      icon: <ListTree className="w-3.5 h-3.5 text-[#8c6011]" />,
    },
    {
      id: "scan",
      label: "Scan Text",
      hint: "Full-text .txt corpus scanner",
      icon: <Search className="w-3.5 h-3.5 text-[#8c6011]" />,
    },
    {
      id: "metadata",
      label: "Metadata",
      hint: "Archival record & identifiers",
      icon: <Database className="w-3.5 h-3.5 text-[#8c6011]" />,
    },
    {
      id: "cite",
      label: "Cite & Export",
      hint: "APA, MLA, Chicago, BibTeX, RIS",
      icon: <Quote className="w-3.5 h-3.5 text-[#8c6011]" />,
    },
  ];

  return (
    <div ref={containerRef} className="relative inline-block">
      <button
        type="button"
        onClick={() => setMenuOpen((prev) => !prev)}
        aria-expanded={menuOpen}
        aria-haspopup="menu"
        className={`flex items-center gap-1.5 rounded-xl border transition cursor-pointer font-serif font-bold whitespace-nowrap shadow-xs ${
          compact ? "px-2.5 py-1 text-xs" : "px-3 py-1.5 text-xs"
        } ${
          activePanel || menuOpen
            ? "bg-[#f3e5ce] border-[#bf953f] text-[#5c3d08]"
            : "bg-[#FAF5ED] hover:bg-[#f3e5ce] border-[#bf953f]/40 text-[#8c6011]"
        }`}
        title="Open hidden-by-default Digital Library Tools (Chapters, Scan Text, Metadata, Cite & Export)"
      >
        <Library className="w-3.5 h-3.5 text-[#8c6011]" />
        <span>Library Tools</span>
      </button>

      {menuOpen && (
        <div
          role="menu"
          className="absolute right-0 mt-1.5 w-60 rounded-xl border border-[#bf953f]/40 bg-[#FFFDF9] shadow-xl py-1.5 z-50"
        >
          <div className="px-3 py-1 text-[10px] font-sans uppercase tracking-wider text-[#8c6011]/80 border-b border-[#bf953f]/15">
            Digital Library Tools
          </div>
          {items.map((item) => (
            <button
              key={item.id}
              type="button"
              role="menuitem"
              onClick={() => {
                setMenuOpen(false);
                onSelectPanel(item.id);
              }}
              className={`w-full flex items-center gap-2.5 px-3 py-2 text-left transition cursor-pointer ${
                activePanel === item.id
                  ? "bg-[#FAF1E2] text-[#2D2319]"
                  : "hover:bg-[#FAF5ED] text-[#2D2319]"
              }`}
            >
              <span className="p-1.5 rounded-lg bg-[#FAF5ED] border border-[#bf953f]/25 shrink-0">
                {item.icon}
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-xs font-serif font-bold leading-tight">
                  {item.label}
                </span>
                <span className="block text-[10px] text-[#6d5c48] truncate">
                  {item.hint}
                </span>
              </span>
              <ChevronRight className="w-3.5 h-3.5 text-[#bf953f] shrink-0" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

interface LibraryToolsDrawerProps {
  grantha: TextEntry;
  activePanel: LibraryToolPanel;
  onChangePanel: (panel: LibraryToolPanel) => void;
  currentChapterId?: string;
  selectedPassage?: PassageCitationRef | null;
  onClearSelectedPassage?: () => void;
  onJumpToChapter?: (chapterId: string, chapterIndex: number) => void;
  onJumpToPassage?: (chapterId: string, chapterIndex: number, verseRef: string) => void;
}

export const LibraryToolsDrawer: React.FC<LibraryToolsDrawerProps> = ({
  grantha,
  activePanel,
  onChangePanel,
  currentChapterId,
  selectedPassage,
  onClearSelectedPassage,
  onJumpToChapter,
  onJumpToPassage,
}) => {
  const isOpen = activePanel !== null;
  const drawerRef = useRef<HTMLDivElement>(null);
  const scanInputRef = useRef<HTMLInputElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  const catalog: LibraryCatalogRecord = useMemo(
    () => getCatalogRecordForGrantha(grantha),
    [grantha]
  );

  // On-demand parsed .txt corpus state
  const [edition, setEdition] = useState<ParsedEdition | null>(null);
  const [isLoadingCorpus, setIsLoadingCorpus] = useState(false);
  const [corpusError, setCorpusError] = useState<string | null>(null);

  // Scanner state
  const [scanQuery, setScanQuery] = useState("");
  const [scanField, setScanField] = useState<"all" | "script" | "iast" | "english">("all");
  const [scanChapterIdx, setScanChapterIdx] = useState<number>(-1);

  // Citation state
  const [citationFormat, setCitationFormat] = useState<CitationFormatId>("apa");
  const [citeScope, setCiteScope] = useState<"work" | "passage">(
    selectedPassage?.verseRef ? "passage" : "work"
  );
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  useEffect(() => {
    if (selectedPassage?.verseRef) {
      setCiteScope("passage");
    }
  }, [selectedPassage]);

  // Reset corpus state when work changes
  useEffect(() => {
    setEdition(null);
    setCorpusError(null);
    setScanQuery("");
    setScanChapterIdx(-1);
  }, [grantha.id]);

  // Fetch & cache cleaned .txt corpus lazily ONLY when user opens Scan or Chapters
  useEffect(() => {
    if (!isOpen) return;
    if (activePanel !== "scan" && activePanel !== "chapters") return;
    if (edition && edition.workId === grantha.id) return;

    let cancelled = false;
    setIsLoadingCorpus(true);
    setCorpusError(null);

    fetchAndParseEdition(catalog, grantha)
      .then((parsed) => {
        if (!cancelled) {
          setEdition(parsed);
          setIsLoadingCorpus(false);
        }
      })
      .catch((err) => {
        if (!cancelled) {
          setCorpusError(err instanceof Error ? err.message : "Failed to load corpus");
          setEdition(buildEditionFromTextEntry(grantha, catalog));
          setIsLoadingCorpus(false);
        }
      });

    return () => {
      cancelled = true;
    };
  }, [isOpen, activePanel, grantha, catalog, edition]);

  // Esc key & focus restoration
  useEffect(() => {
    if (!isOpen) return;
    previousFocusRef.current = document.activeElement as HTMLElement | null;

    const timer = setTimeout(() => {
      if (activePanel === "scan" && scanInputRef.current) {
        scanInputRef.current.focus();
      } else {
        drawerRef.current?.focus();
      }
    }, 50);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.stopPropagation();
        onChangePanel(null);
      }
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      clearTimeout(timer);
      window.removeEventListener("keydown", onKeyDown);
      previousFocusRef.current?.focus?.();
    };
  }, [isOpen, activePanel, onChangePanel]);

  const scanMatches: ScanMatch[] = useMemo(() => {
    if (!edition || !scanQuery.trim()) return [];
    return scanEdition(edition, scanQuery, {
      field: scanField,
      chapterIndex: scanChapterIdx,
      limit: 120,
    });
  }, [edition, scanQuery, scanField, scanChapterIdx]);

  const activePassageRef =
    citeScope === "passage" && selectedPassage ? selectedPassage : undefined;

  const formattedCitation = useMemo(
    () => formatCitation(citationFormat, catalog, activePassageRef),
    [citationFormat, catalog, activePassageRef]
  );

  const endCitationText = useMemo(
    () => formatEndCitation(catalog, activePassageRef),
    [catalog, activePassageRef]
  );

  const handleCopy = async (text: string, key: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      setTimeout(() => setCopiedKey(null), 1800);
    } catch {
      // ignore clipboard errors
    }
  };

  const handleDownloadCitation = () => {
    const meta = CITATION_FORMATS.find((f) => f.id === citationFormat) || CITATION_FORMATS[0];
    const suffix = activePassageRef?.verseRef
      ? `_${activePassageRef.verseRef.replace(/[^a-zA-Z0-9]/g, "-")}`
      : "";
    downloadCitationFile(
      formattedCitation,
      `${catalog.id}${suffix}_${meta.id}.${meta.extension}`,
      meta.mimeType
    );
  };

  if (!isOpen) return null;

  const tabs: Array<{
    id: Exclude<LibraryToolPanel, null>;
    label: string;
    icon: React.ReactNode;
  }> = [
    { id: "chapters", label: "Chapters", icon: <ListTree className="w-3.5 h-3.5" /> },
    { id: "scan", label: "Scan Text", icon: <Search className="w-3.5 h-3.5" /> },
    { id: "metadata", label: "Metadata", icon: <Database className="w-3.5 h-3.5" /> },
    { id: "cite", label: "Cite & Export", icon: <Quote className="w-3.5 h-3.5" /> },
  ];

  const sectionList = catalog.fullTextBook?.sections?.length
    ? catalog.fullTextBook.sections
    : (grantha.chapters || []).map((ch, idx) => ({
        label: ch.chapterTitle,
        sanskritLabel: ch.chapterTitleSanskrit,
        marker: `CHAPTER ${idx + 1}`,
        lineHint: 0,
        chapterId: ch.id,
        verseCount: ch.verses?.length || 0,
      }));

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-label={`Digital Library Tools — ${catalog.title}`}
    >
      {/* Subtle Backdrop */}
      <div
        className="fixed inset-0 bg-[#1a130b]/35 backdrop-blur-[1px] transition-opacity"
        onClick={() => onChangePanel(null)}
        aria-hidden="true"
      />

      {/* Slide-over Drawer */}
      <div
        ref={drawerRef}
        tabIndex={-1}
        className="relative z-10 w-full max-w-xl h-full bg-[#FFFDF9] border-l border-[#bf953f]/40 shadow-2xl flex flex-col outline-none text-[#2D2319]"
      >
        {/* Header */}
        <div className="px-5 py-4 border-b border-[#bf953f]/25 bg-[#FAF5ED] flex items-start justify-between gap-3">
          <div className="min-w-0">
            <div className="flex items-center gap-1.5 text-[10px] font-sans uppercase tracking-wider text-[#8c6011] font-semibold">
              <Library className="w-3.5 h-3.5" />
              <span>Digital Library Drawer</span>
              <span className="text-[#bf953f]">•</span>
              <span className="font-mono">{catalog.accessionNumber}</span>
            </div>
            <h2 className="text-base font-serif font-bold text-[#2D2319] truncate mt-0.5">
              {catalog.title}{" "}
              <span className="text-sm font-normal text-[#735013]">
                ({catalog.originalScriptTitle})
              </span>
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onChangePanel(null)}
            className="p-1.5 rounded-lg border border-[#bf953f]/30 bg-[#FFFDF9] hover:bg-[#f3e5ce] text-[#735013] transition cursor-pointer shrink-0"
            aria-label="Close Library Tools (Esc)"
            title="Close (Esc)"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Tab Strip */}
        <div className="px-4 py-2 border-b border-[#bf953f]/20 bg-[#FAF5ED]/60 flex items-center gap-1 overflow-x-auto">
          {tabs.map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => onChangePanel(t.id)}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-serif font-bold whitespace-nowrap transition cursor-pointer ${
                activePanel === t.id
                  ? "bg-[#FFFDF9] text-[#5c3d08] border border-[#bf953f]/60 shadow-2xs"
                  : "text-[#735013] hover:bg-[#f3e5ce]/60 border border-transparent"
              }`}
            >
              {t.icon}
              <span>{t.label}</span>
            </button>
          ))}
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-5 space-y-4">
          {/* ============================================================
              TAB 1: CHAPTER INDEX
             ============================================================ */}
          {activePanel === "chapters" && (
            <div className="space-y-3">
              <div className="flex items-center justify-between text-xs text-[#6d5c48]">
                <span>
                  <strong className="text-[#2D2319]">{sectionList.length}</strong> indexed
                  sections
                  {catalog.fullTextBook && (
                    <>
                      {" "}
                      •{" "}
                      <strong className="text-[#2D2319]">
                        {catalog.fullTextBook.verseCount?.toLocaleString() ?? "—"}
                      </strong>{" "}
                      passages
                    </>
                  )}
                </span>
                {catalog.fullTextBook && (
                  <span className="font-mono text-[11px] text-[#8c6011]">
                    {catalog.fullTextBook.lineCount.toLocaleString()} lines (
                    {catalog.fullTextBook.sizeLabel})
                  </span>
                )}
              </div>

              {sectionList.length === 0 ? (
                <p className="text-xs text-[#6d5c48] italic py-6 text-center">
                  No full-text chapters are indexed for this catalog entry yet.
                </p>
              ) : (
                <div className="divide-y divide-[#bf953f]/15 rounded-xl border border-[#bf953f]/25 bg-[#FFFDF9] overflow-hidden">
                  {sectionList.map((sec, idx) => {
                    const isCurrent =
                      sec.chapterId && currentChapterId && sec.chapterId === currentChapterId;
                    const parsedCh = edition?.chapters?.[idx];
                    return (
                      <button
                        key={`${sec.marker}-${idx}`}
                        type="button"
                        onClick={() => {
                          const targetId =
                            sec.chapterId || grantha.chapters?.[idx]?.id || "";
                          onJumpToChapter?.(targetId, idx);
                          onChangePanel(null);
                        }}
                        className={`w-full text-left px-3.5 py-2.5 flex items-start justify-between gap-3 transition cursor-pointer ${
                          isCurrent ? "bg-[#FAF1E2]" : "hover:bg-[#FAF5ED]"
                        }`}
                      >
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center gap-2">
                            <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-[#FAF5ED] border border-[#bf953f]/30 text-[#8c6011] shrink-0">
                              {String(idx + 1).padStart(2, "0")}
                            </span>
                            <span className="text-xs font-serif font-bold text-[#2D2319] truncate">
                              {sec.label}
                            </span>
                          </div>
                          {sec.sanskritLabel && (
                            <p className="text-[11px] text-[#735013] mt-0.5 pl-7 truncate">
                              {sec.sanskritLabel}
                            </p>
                          )}
                          {parsedCh?.colophon && (
                            <p className="text-[10px] text-[#6d5c48] italic mt-0.5 pl-7 truncate">
                              Colophon: {parsedCh.colophon}
                            </p>
                          )}
                        </div>
                        <div className="text-right shrink-0 text-[10px] font-mono text-[#6d5c48]">
                          {typeof sec.verseCount === "number" && (
                            <div>{sec.verseCount} vv.</div>
                          )}
                          {sec.lineHint > 0 && (
                            <div className="text-[#8c6011]">L.{sec.lineHint}</div>
                          )}
                        </div>
                      </button>
                    );
                  })}
                </div>
              )}

              {catalog.curatedExcerpts && catalog.curatedExcerpts.length > 0 && (
                <div className="pt-2 space-y-2">
                  <h3 className="text-[11px] font-sans uppercase tracking-wider font-semibold text-[#8c6011]">
                    Curated Landmark Passages
                  </h3>
                  <div className="space-y-1.5">
                    {catalog.curatedExcerpts.map((ex) => (
                      <button
                        key={ex.ref}
                        type="button"
                        onClick={() => {
                          const chNum = parseInt(ex.ref.split(".")[0], 10);
                          const chIdx = Number.isFinite(chNum) && chNum >= 1 && chNum <= (grantha.chapters?.length || 0)
                            ? chNum - 1
                            : 0;
                          const chId = grantha.chapters?.[chIdx]?.id || "";
                          onJumpToPassage?.(chId, chIdx, ex.ref);
                          onChangePanel(null);
                        }}
                        className="w-full text-left p-2.5 rounded-lg border border-[#bf953f]/25 bg-[#FAF5ED]/70 hover:bg-[#FAF1E2] transition cursor-pointer"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-xs font-serif font-bold text-[#2D2319]">
                            {ex.title || `Ref. ${ex.ref}`}
                          </span>
                          <span className="text-[10px] font-mono text-[#8c6011] px-1.5 py-0.5 rounded bg-[#FFFDF9] border border-[#bf953f]/25">
                            {ex.ref}
                          </span>
                        </div>
                        <p className="text-[11px] text-[#5e4d3b] mt-1 leading-relaxed">
                          {ex.note}
                        </p>
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* ============================================================
              TAB 2: FULL-TEXT SCANNER
             ============================================================ */}
          {activePanel === "scan" && (
            <div className="space-y-3">
              <div className="space-y-2">
                <div className="relative">
                  <Search className="w-4 h-4 text-[#8c6011] absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    ref={scanInputRef}
                    type="text"
                    value={scanQuery}
                    onChange={(e) => setScanQuery(e.target.value)}
                    placeholder="Search Devanāgarī, IAST, ASCII (e.g. atman), or English…"
                    className="w-full pl-9 pr-8 py-2 text-xs rounded-xl border border-[#bf953f]/40 bg-[#FFFDF9] focus:outline-none focus:ring-2 focus:ring-[#bf953f]/40 text-[#2D2319]"
                  />
                  {scanQuery && (
                    <button
                      type="button"
                      onClick={() => setScanQuery("")}
                      className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#8c6011] hover:text-[#2D2319] cursor-pointer"
                      aria-label="Clear search"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>

                <div className="flex flex-wrap items-center gap-2 text-[11px]">
                  <div className="flex items-center bg-[#FAF5ED] border border-[#bf953f]/30 rounded-lg p-0.5">
                    {(
                      [
                        ["all", "All"],
                        ["script", "Script"],
                        ["iast", "IAST / ASCII"],
                        ["english", "English"],
                      ] as const
                    ).map(([id, label]) => (
                      <button
                        key={id}
                        type="button"
                        onClick={() => setScanField(id)}
                        className={`px-2 py-0.5 rounded text-[11px] transition cursor-pointer ${
                          scanField === id
                            ? "bg-[#FFFDF9] text-[#5c3d08] font-bold shadow-2xs"
                            : "text-[#735013] hover:text-[#2D2319]"
                        }`}
                      >
                        {label}
                      </button>
                    ))}
                  </div>

                  {edition && edition.chapters.length > 1 && (
                    <select
                      value={scanChapterIdx}
                      onChange={(e) => setScanChapterIdx(Number(e.target.value))}
                      className="flex-1 min-w-[140px] text-[11px] px-2 py-1 rounded-lg border border-[#bf953f]/30 bg-[#FFFDF9] text-[#2D2319]"
                      aria-label="Filter by chapter"
                    >
                      <option value={-1}>All {edition.chapters.length} chapters</option>
                      {edition.chapters.map((ch) => (
                        <option key={ch.index} value={ch.index}>
                          {ch.index + 1}. {ch.label.slice(0, 42)}
                        </option>
                      ))}
                    </select>
                  )}
                </div>
              </div>

              {isLoadingCorpus && (
                <div className="flex items-center justify-center gap-2 py-8 text-xs text-[#735013]">
                  <Loader2 className="w-4 h-4 animate-spin text-[#8c6011]" />
                  <span>Loading & indexing static .txt corpus…</span>
                </div>
              )}

              {corpusError && (
                <p className="text-[11px] text-amber-800 bg-amber-50 border border-amber-200 rounded-lg px-3 py-2">
                  Used in-memory edition index ({corpusError}).
                </p>
              )}

              {!isLoadingCorpus && edition && !scanQuery.trim() && (
                <div className="rounded-xl border border-[#bf953f]/25 bg-[#FAF5ED]/60 p-4 text-xs text-[#5e4d3b] space-y-1.5">
                  <div className="font-serif font-bold text-[#2D2319] flex items-center gap-1.5">
                    <FileText className="w-3.5 h-3.5 text-[#8c6011]" />
                    <span>
                      Corpus Ready ({edition.totalPassages.toLocaleString()} passages,{" "}
                      {edition.lineCount.toLocaleString()} lines)
                    </span>
                  </div>
                  <p className="text-[11px] leading-relaxed">
                    Cached in memory from{" "}
                    <span className="font-mono text-[#735013]">
                      {edition.sourceUrl || "structured edition"}
                    </span>
                    . Diacritic-insensitive matching lets you type plain ASCII (e.g.{" "}
                    <span className="font-mono">dharma</span>,{" "}
                    <span className="font-mono">atman</span>,{" "}
                    <span className="font-mono">prajnanam</span>), Devanāgarī, or a verse
                    number like <span className="font-mono">1.1</span>.
                  </p>
                </div>
              )}

              {!isLoadingCorpus && edition && scanQuery.trim() && (
                <div className="space-y-2">
                  <div className="text-[11px] text-[#6d5c48] flex items-center justify-between">
                    <span>
                      <strong className="text-[#2D2319]">{scanMatches.length}</strong>{" "}
                      {scanMatches.length === 120 ? "matches (showing top 120)" : "matches"}
                    </span>
                    <span className="font-mono text-[10px] text-[#8c6011]">
                      {edition.sourceKind === "txt-corpus" ? "STATIC .TXT" : "MEMORY"}
                    </span>
                  </div>

                  {scanMatches.length === 0 ? (
                    <p className="text-xs text-[#6d5c48] italic py-8 text-center">
                      No matching passages found for “{scanQuery}”.
                    </p>
                  ) : (
                    <div className="space-y-2">
                      {scanMatches.map((m) => (
                        <div
                          key={`${m.passage.id}-${m.matchedField}`}
                          className="rounded-xl border border-[#bf953f]/25 bg-[#FFFDF9] hover:border-[#bf953f]/60 p-3 transition space-y-1.5"
                        >
                          <div className="flex items-center justify-between gap-2 text-[11px]">
                            <button
                              type="button"
                              onClick={() => {
                                const chId =
                                  m.passage.chapterId ||
                                  grantha.chapters?.[m.passage.chapterIndex]?.id ||
                                  "";
                                onJumpToPassage?.(
                                  chId,
                                  m.passage.chapterIndex,
                                  m.passage.ref
                                );
                                onChangePanel(null);
                              }}
                              className="font-serif font-bold text-[#7A3E00] hover:underline flex items-center gap-1 cursor-pointer text-left truncate"
                            >
                              <BookOpen className="w-3 h-3 shrink-0" />
                              <span className="truncate">
                                Ref. {m.passage.ref} — {m.passage.chapterLabel}
                              </span>
                            </button>
                            <span className="font-mono text-[10px] text-[#8c6011] shrink-0">
                              L.{m.passage.lineNumber} • {m.matchedField}
                            </span>
                          </div>
                          <p className="text-xs text-[#2D2319] leading-relaxed font-serif">
                            {m.snippetParts.map((part, i) =>
                              part.highlight ? (
                                <mark
                                  key={i}
                                  className="bg-amber-200/80 text-[#2D2319] px-0.5 rounded"
                                >
                                  {part.text}
                                </mark>
                              ) : (
                                <span key={i}>{part.text}</span>
                              )
                            )}
                          </p>
                          {m.passage.curatedExcerpt && (
                            <p className="text-[10px] text-[#735013] bg-[#FAF5ED] px-2 py-1 rounded border border-[#bf953f]/20">
                              <strong>Curated Note:</strong> {m.passage.curatedExcerpt.note}
                            </p>
                          )}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>
          )}

          {/* ============================================================
              TAB 3: ARCHIVAL METADATA
             ============================================================ */}
          {activePanel === "metadata" && (
            <div className="space-y-4 text-xs">
              <div className="rounded-xl border border-[#bf953f]/30 bg-[#FAF5ED]/70 p-3.5 space-y-2">
                <div className="text-[10px] font-sans uppercase tracking-wider font-semibold text-[#8c6011]">
                  Persistent Identifiers & Classification
                </div>
                <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-2 text-[11px]">
                  <div>
                    <dt className="text-[#6d5c48]">Accession Number</dt>
                    <dd className="font-mono font-semibold text-[#2D2319]">
                      {catalog.accessionNumber}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[#6d5c48]">ARK</dt>
                    <dd className="font-mono text-[#2D2319] break-all">{catalog.ark}</dd>
                  </div>
                  <div>
                    <dt className="text-[#6d5c48]">Dewey Decimal (DDC)</dt>
                    <dd className="font-mono text-[#2D2319]">{catalog.ddc}</dd>
                  </div>
                  <div>
                    <dt className="text-[#6d5c48]">UDC</dt>
                    <dd className="font-mono text-[#2D2319]">{catalog.udc}</dd>
                  </div>
                  {catalog.wikidataQid && (
                    <div>
                      <dt className="text-[#6d5c48]">Wikidata QID</dt>
                      <dd>
                        <a
                          href={`https://www.wikidata.org/entity/${catalog.wikidataQid}`}
                          target="_blank"
                          rel="noreferrer"
                          className="font-mono text-[#7A3E00] hover:underline inline-flex items-center gap-1"
                        >
                          {catalog.wikidataQid}
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      </dd>
                    </div>
                  )}
                  {catalog.isbn && (
                    <div>
                      <dt className="text-[#6d5c48]">ISBN</dt>
                      <dd className="font-mono text-[#2D2319]">{catalog.isbn}</dd>
                    </div>
                  )}
                  {catalog.doi && (
                    <div>
                      <dt className="text-[#6d5c48]">DOI</dt>
                      <dd className="font-mono text-[#2D2319]">{catalog.doi}</dd>
                    </div>
                  )}
                </dl>
              </div>

              <div className="rounded-xl border border-[#bf953f]/25 bg-[#FFFDF9] p-3.5 space-y-2">
                <div className="text-[10px] font-sans uppercase tracking-wider font-semibold text-[#8c6011]">
                  Bibliographic & Provenance Record
                </div>
                <dl className="space-y-1.5 text-[11px]">
                  <div className="grid grid-cols-3 gap-2">
                    <dt className="text-[#6d5c48]">Author</dt>
                    <dd className="col-span-2 text-[#2D2319] font-medium">{catalog.author}</dd>
                  </div>
                  <div className="grid grid-cols-3 gap-2">
                    <dt className="text-[#6d5c48]">Author Dates</dt>
                    <dd className="col-span-2 text-[#2D2319]">{catalog.authorDates}</dd>
                  </div>
                  <div className="grid grid-cols-3 gap-2">
                    <dt className="text-[#6d5c48]">Composition</dt>
                    <dd className="col-span-2 text-[#2D2319]">{catalog.dateLabel}</dd>
                  </div>
                  <div className="grid grid-cols-3 gap-2">
                    <dt className="text-[#6d5c48]">Era / Period</dt>
                    <dd className="col-span-2 text-[#2D2319]">{catalog.era}</dd>
                  </div>
                  <div className="grid grid-cols-3 gap-2">
                    <dt className="text-[#6d5c48]">Region</dt>
                    <dd className="col-span-2 text-[#2D2319]">{catalog.region}</dd>
                  </div>
                  <div className="grid grid-cols-3 gap-2">
                    <dt className="text-[#6d5c48]">Tradition</dt>
                    <dd className="col-span-2 text-[#2D2319]">{catalog.tradition}</dd>
                  </div>
                  <div className="grid grid-cols-3 gap-2">
                    <dt className="text-[#6d5c48]">Repository</dt>
                    <dd className="col-span-2 text-[#2D2319]">{catalog.holdingInstitution}</dd>
                  </div>
                  <div className="grid grid-cols-3 gap-2">
                    <dt className="text-[#6d5c48]">License</dt>
                    <dd className="col-span-2 text-[#2D2319]">{catalog.license}</dd>
                  </div>
                </dl>
              </div>

              <div className="rounded-xl border border-[#bf953f]/25 bg-[#FFFDF9] p-3.5 space-y-1.5">
                <div className="text-[10px] font-sans uppercase tracking-wider font-semibold text-[#8c6011]">
                  Reference Critical Edition
                </div>
                <p className="text-[11px] text-[#2D2319] leading-relaxed">
                  Edited by <strong>{catalog.criticalEdition.editors}</strong>.{" "}
                  {catalog.criticalEdition.place}: {catalog.criticalEdition.publisher},{" "}
                  {catalog.criticalEdition.year}
                  {catalog.criticalEdition.pages ? ` (${catalog.criticalEdition.pages})` : ""}.
                </p>
              </div>

              <div className="space-y-1.5">
                <div className="text-[10px] font-sans uppercase tracking-wider font-semibold text-[#8c6011]">
                  Abstract
                </div>
                <p className="text-[11px] text-[#4a3c2c] leading-relaxed font-serif">
                  {catalog.abstract}
                </p>
              </div>

              <div className="space-y-1.5">
                <div className="text-[10px] font-sans uppercase tracking-wider font-semibold text-[#8c6011]">
                  LCSH Subjects
                </div>
                <ul className="list-disc pl-4 space-y-0.5 text-[11px] text-[#4a3c2c]">
                  {catalog.lcshSubjects.map((s) => (
                    <li key={s}>{s}</li>
                  ))}
                </ul>
              </div>

              {catalog.keywords.length > 0 && (
                <div className="space-y-1.5">
                  <div className="text-[10px] font-sans uppercase tracking-wider font-semibold text-[#8c6011]">
                    Keywords
                  </div>
                  <p className="text-[11px] text-[#5e4d3b] leading-relaxed">
                    {catalog.keywords.join(" · ")}
                  </p>
                </div>
              )}

              {catalog.fullTextBook && (
                <div className="rounded-xl border border-[#bf953f]/30 bg-[#FAF5ED]/70 p-3.5 flex items-center justify-between gap-3">
                  <div className="min-w-0">
                    <div className="text-[10px] font-sans uppercase tracking-wider font-semibold text-[#8c6011]">
                      Static .txt Full-Text Corpus
                    </div>
                    <p className="text-[11px] font-mono text-[#2D2319] truncate mt-0.5">
                      {catalog.fullTextBook.url}
                    </p>
                    <p className="text-[10px] text-[#6d5c48]">
                      {catalog.fullTextBook.sizeLabel} •{" "}
                      {catalog.fullTextBook.lineCount.toLocaleString()} lines •{" "}
                      {catalog.fullTextBook.sections.length} sections
                    </p>
                  </div>
                  <a
                    href={catalog.fullTextBook.url}
                    download={`${catalog.id}.txt`}
                    className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-[#bf953f]/50 bg-[#FFFDF9] hover:bg-[#f3e5ce] text-[#7A3E00] text-[11px] font-semibold shrink-0"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>.txt</span>
                  </a>
                </div>
              )}
            </div>
          )}

          {/* ============================================================
              TAB 4: CITE & EXPORT
             ============================================================ */}
          {activePanel === "cite" && (
            <div className="space-y-4">
              {/* Scope toggle: Whole Work vs Selected Passage */}
              {selectedPassage?.verseRef && (
                <div className="rounded-xl border border-[#bf953f]/30 bg-[#FAF5ED] p-3 flex items-center justify-between gap-2 text-xs">
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setCiteScope("passage")}
                      className={`px-2.5 py-1 rounded-lg font-serif font-bold text-[11px] cursor-pointer transition ${
                        citeScope === "passage"
                          ? "bg-[#FFFDF9] text-[#5c3d08] border border-[#bf953f]/60 shadow-2xs"
                          : "text-[#735013]"
                      }`}
                    >
                      Passage {selectedPassage.verseRef}
                    </button>
                    <button
                      type="button"
                      onClick={() => setCiteScope("work")}
                      className={`px-2.5 py-1 rounded-lg font-serif font-bold text-[11px] cursor-pointer transition ${
                        citeScope === "work"
                          ? "bg-[#FFFDF9] text-[#5c3d08] border border-[#bf953f]/60 shadow-2xs"
                          : "text-[#735013]"
                      }`}
                    >
                      Whole Work
                    </button>
                  </div>
                  {onClearSelectedPassage && (
                    <button
                      type="button"
                      onClick={() => {
                        setCiteScope("work");
                        onClearSelectedPassage();
                      }}
                      className="text-[10px] text-[#735013] hover:underline cursor-pointer"
                    >
                      Clear ref
                    </button>
                  )}
                </div>
              )}

              {/* End Citation / Cite This Passage box */}
              <div className="rounded-xl border border-[#bf953f]/40 bg-[#FAF5ED]/80 p-3.5 space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[10px] font-sans uppercase tracking-wider font-semibold text-[#8c6011]">
                    End Citation / Cite This {activePassageRef ? "Passage" : "Work"}
                  </span>
                  <button
                    type="button"
                    onClick={() => handleCopy(endCitationText, "end")}
                    className="flex items-center gap-1 px-2 py-1 rounded-lg border border-[#bf953f]/40 bg-[#FFFDF9] hover:bg-[#f3e5ce] text-[#7A3E00] text-[11px] font-semibold cursor-pointer"
                  >
                    {copiedKey === "end" ? (
                      <>
                        <Check className="w-3 h-3 text-emerald-700" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3 h-3" />
                        <span>Copy End Citation</span>
                      </>
                    )}
                  </button>
                </div>
                <p className="text-[11px] font-serif text-[#2D2319] whitespace-pre-wrap leading-relaxed select-all">
                  {endCitationText}
                </p>
              </div>

              {/* Format selector */}
              <div className="flex flex-wrap gap-1.5">
                {CITATION_FORMATS.map((f) => (
                  <button
                    key={f.id}
                    type="button"
                    onClick={() => setCitationFormat(f.id)}
                    className={`px-2.5 py-1 rounded-lg text-[11px] font-medium border transition cursor-pointer ${
                      citationFormat === f.id
                        ? "bg-[#7A3E00] text-[#FFFDF9] border-[#7A3E00]"
                        : "bg-[#FFFDF9] text-[#5c3d08] border-[#bf953f]/35 hover:bg-[#FAF5ED]"
                    }`}
                  >
                    {f.shortLabel}
                  </button>
                ))}
              </div>

              {/* Citation Output */}
              <div className="rounded-xl border border-[#bf953f]/30 bg-[#FFFDF9] overflow-hidden">
                <div className="px-3.5 py-2 bg-[#FAF5ED]/70 border-b border-[#bf953f]/20 flex items-center justify-between gap-2">
                  <span className="text-[11px] font-serif font-bold text-[#5c3d08]">
                    {CITATION_FORMATS.find((f) => f.id === citationFormat)?.label}
                  </span>
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => handleCopy(formattedCitation, "fmt")}
                      className="flex items-center gap-1 px-2 py-1 rounded-lg border border-[#bf953f]/40 bg-[#FFFDF9] hover:bg-[#f3e5ce] text-[#7A3E00] text-[11px] font-semibold cursor-pointer"
                    >
                      {copiedKey === "fmt" ? (
                        <>
                          <Check className="w-3 h-3 text-emerald-700" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3 h-3" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                    <button
                      type="button"
                      onClick={handleDownloadCitation}
                      className="flex items-center gap-1 px-2 py-1 rounded-lg border border-[#bf953f]/40 bg-[#FFFDF9] hover:bg-[#f3e5ce] text-[#7A3E00] text-[11px] font-semibold cursor-pointer"
                    >
                      <Download className="w-3 h-3" />
                      <span>
                        .{CITATION_FORMATS.find((f) => f.id === citationFormat)?.extension}
                      </span>
                    </button>
                  </div>
                </div>
                <pre className="p-3.5 text-[11px] leading-relaxed text-[#2D2319] whitespace-pre-wrap break-words font-mono max-h-80 overflow-y-auto select-all">
                  {formattedCitation}
                </pre>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
