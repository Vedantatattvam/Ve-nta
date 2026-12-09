/**
 * Scholarly Citation & Archival Metadata Exporter
 *
 * Generates accurate, copyable, and downloadable citations from any
 * LibraryCatalogRecord (and optionally a specific selected chapter/verse):
 *   - APA 7th Edition
 *   - MLA 9th Edition
 *   - Chicago 17th Notes & Bibliography
 *   - BibTeX (.bib)
 *   - RIS (.ris)
 *   - CSL-JSON (.json)
 *   - Dublin Core XML (.xml)
 *   - End Citation / Cite This Passage (compact inline/footnote reference)
 */

import { LibraryCatalogRecord } from "../data/libraryCatalog";
import { PRESEEDED_GRANTHAS } from "../data";
import {
  CANONICAL_WWW_ORIGIN,
  getVerseMetadata,
  getWorkMeta,
} from "./versePermalink";

export type CitationFormatId =
  | "apa"
  | "mla"
  | "chicago"
  | "bibtex"
  | "ris"
  | "csl-json"
  | "dublin-core";

export interface PassageCitationRef {
  chapterId?: string;
  chapterLabel?: string;
  chapterNumber?: number | string;
  verseId?: string;
  verseRef?: string;
  verseTitle?: string;
  lineNumber?: number;
  excerpt?: string;
  persistentUrl?: string;
}

export interface CitationFormatMeta {
  id: CitationFormatId;
  label: string;
  shortLabel: string;
  extension: string;
  mimeType: string;
}

export const CITATION_FORMATS: CitationFormatMeta[] = [
  { id: "apa", label: "APA 7th Edition", shortLabel: "APA 7", extension: "txt", mimeType: "text/plain;charset=utf-8" },
  { id: "mla", label: "MLA 9th Edition", shortLabel: "MLA 9", extension: "txt", mimeType: "text/plain;charset=utf-8" },
  { id: "chicago", label: "Chicago Notes & Bib.", shortLabel: "Chicago", extension: "txt", mimeType: "text/plain;charset=utf-8" },
  { id: "bibtex", label: "BibTeX (.bib)", shortLabel: "BibTeX", extension: "bib", mimeType: "application/x-bibtex;charset=utf-8" },
  { id: "ris", label: "RIS (.ris)", shortLabel: "RIS", extension: "ris", mimeType: "application/x-research-info-systems;charset=utf-8" },
  { id: "csl-json", label: "CSL-JSON (.json)", shortLabel: "CSL-JSON", extension: "json", mimeType: "application/vnd.citationstyles.csl+json;charset=utf-8" },
  { id: "dublin-core", label: "Dublin Core XML", shortLabel: "DC-XML", extension: "xml", mimeType: "application/xml;charset=utf-8" },
];

const SITE_BASE_URL = CANONICAL_WWW_ORIGIN;

function cleanYear(yearStr: string): string {
  const m = yearStr.match(/\b(1[6-9]\d\d|20\d\d)\b/);
  return m ? m[1] : "2026";
}

function getPersistentUrl(record: LibraryCatalogRecord, passage?: PassageCitationRef): string {
  if (passage?.persistentUrl) return passage.persistentUrl;
  const grantha = PRESEEDED_GRANTHAS.find((g) => g.id === record.id);
  if (grantha) {
    if (passage?.verseId || passage?.verseRef || passage?.chapterId) {
      const verseMeta = getVerseMetadata(
        grantha,
        passage?.chapterId,
        passage?.verseId || passage?.verseRef
      );
      if (verseMeta) return verseMeta.canonicalUrl;
    }
    const workMeta = getWorkMeta(grantha);
    if (workMeta) return workMeta.canonicalUrl;
  }
  return `${SITE_BASE_URL}/text/${encodeURIComponent(record.id)}/1/1.1`;
}

function getIdentifierTail(record: LibraryCatalogRecord): string {
  if (record.doi) return `https://doi.org/${record.doi}`;
  return record.ark;
}

function todayFormatted(): { iso: string; long: string; mla: string } {
  const d = new Date();
  const iso = d.toISOString().slice(0, 10);
  const long = d.toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
  const day = d.getDate();
  const mon = d.toLocaleDateString("en-US", { month: "short" });
  const mla = `${day} ${mon}. ${d.getFullYear()}`;
  return { iso, long, mla };
}

function escapeXml(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

function escapeBibtex(str: string): string {
  return str.replace(/([{}])/g, "\\$1");
}

function formatLocator(passage?: PassageCitationRef): string {
  if (!passage) return "";
  const bits: string[] = [];
  if (passage.chapterLabel) bits.push(passage.chapterLabel);
  if (passage.verseRef) bits.push(`v. ${passage.verseRef}`);
  if (passage.lineNumber) bits.push(`line ${passage.lineNumber}`);
  return bits.join(", ");
}

function makeBibKey(record: LibraryCatalogRecord, passage?: PassageCitationRef): string {
  const yr = cleanYear(record.criticalEdition.year);
  const slug = record.id.replace(/[^a-zA-Z0-9]/g, "");
  const v = passage?.verseRef ? `_${passage.verseRef.replace(/[^a-zA-Z0-9]/g, "_")}` : "";
  return `${slug}_${yr}${v}`;
}

export function formatApa7(record: LibraryCatalogRecord, passage?: PassageCitationRef): string {
  const ed = record.criticalEdition;
  const yr = cleanYear(ed.year);
  const url = getPersistentUrl(record, passage);
  const locator = passage?.verseRef
    ? ` (${passage.chapterLabel ? `${passage.chapterLabel}, ` : ""}v. ${passage.verseRef})`
    : "";
  const idStr = record.doi ? `https://doi.org/${record.doi}` : `${url} [${record.ark}]`;

  return `${record.author}. (${yr}). ${record.title} [${record.originalScriptTitle}]${locator} (${ed.editors}, Ed.). ${ed.publisher}. ${record.holdingInstitution}. ${idStr}`;
}

export function formatMla9(record: LibraryCatalogRecord, passage?: PassageCitationRef): string {
  const ed = record.criticalEdition;
  const yr = cleanYear(ed.year);
  const url = getPersistentUrl(record, passage);
  const { mla } = todayFormatted();
  const locator = passage?.verseRef
    ? ` ${passage.chapterLabel ? `${passage.chapterLabel}, ` : ""}verse ${passage.verseRef}.`
    : "";

  return `${record.author}. ${record.title} (${record.originalScriptTitle}). Edited by ${ed.editors}, ${ed.publisher}, ${yr}.${locator} Vedāntatattvam Digital Archive, ${url} (${record.ark}). Accessed ${mla}.`;
}

export function formatChicago(record: LibraryCatalogRecord, passage?: PassageCitationRef): string {
  const ed = record.criticalEdition;
  const yr = cleanYear(ed.year);
  const url = getPersistentUrl(record, passage);
  const { long } = todayFormatted();
  const locator = formatLocator(passage);

  const note = `Note:\n${record.author}, ${record.title} (${record.originalScriptTitle}), ed. ${ed.editors} (${ed.place}: ${ed.publisher}, ${yr})${locator ? `, ${locator}` : ""}, ${record.holdingInstitution}, accessed ${long}, ${url} (${getIdentifierTail(record)}).`;
  const bib = `Bibliography:\n${record.author}. ${record.title} [${record.originalScriptTitle}]. Edited by ${ed.editors}. ${ed.place}: ${ed.publisher}, ${yr}. ${record.holdingInstitution}. ${record.ark}. ${url}.`;

  return `${note}\n\n${bib}`;
}

export function formatBibTeX(record: LibraryCatalogRecord, passage?: PassageCitationRef): string {
  const ed = record.criticalEdition;
  const yr = cleanYear(ed.year);
  const url = getPersistentUrl(record, passage);
  const key = makeBibKey(record, passage);
  const fields: Array<[string, string | undefined]> = [
    ["author", record.author],
    ["title", `${record.title} (${record.originalScriptTitle})`],
    ["editor", ed.editors],
    ["publisher", ed.publisher],
    ["address", ed.place],
    ["year", yr],
    ["origdate", record.dateLabel],
    ["pages", passage?.verseRef ? `v. ${passage.verseRef}` : ed.pages],
    ["isbn", record.isbn],
    ["doi", record.doi],
    ["url", url],
    ["keywords", record.keywords.join(", ")],
    [
      "note",
      `Accession: ${record.accessionNumber}; ARK: ${record.ark}${record.wikidataQid ? `; Wikidata: ${record.wikidataQid}` : ""}${passage?.lineNumber ? `; Corpus line: ${passage.lineNumber}` : ""}`,
    ],
  ];

  const body = fields
    .filter(([, v]) => Boolean(v))
    .map(([k, v]) => `  ${k.padEnd(10)} = {${escapeBibtex(String(v))}},`)
    .join("\n");

  return `@book{${key},\n${body}\n}`;
}

export function formatRis(record: LibraryCatalogRecord, passage?: PassageCitationRef): string {
  const ed = record.criticalEdition;
  const yr = cleanYear(ed.year);
  const url = getPersistentUrl(record, passage);
  const { iso } = todayFormatted();
  const lines: string[] = [
    "TY  - BOOK",
    `ID  - ${record.accessionNumber}`,
    `TI  - ${record.title}`,
    `TT  - ${record.originalScriptTitle}`,
    `AU  - ${record.author}`,
    `ED  - ${ed.editors}`,
    `PY  - ${yr}`,
    `PB  - ${ed.publisher}`,
    `CY  - ${ed.place}`,
    `LA  - Sanskrit / English`,
    `AB  - ${record.abstract.replace(/\r?\n/g, " ")}`,
    `UR  - ${url}`,
    `Y2  - ${iso}`,
    `AN  - ${record.ark}`,
    `CN  - DDC ${record.ddc} | UDC ${record.udc}`,
    `DB  - ${record.holdingInstitution}`,
  ];
  if (record.isbn) lines.push(`SN  - ${record.isbn}`);
  if (record.doi) lines.push(`DO  - ${record.doi}`);
  if (passage?.verseRef) lines.push(`SP  - ${passage.verseRef}`);
  if (passage?.chapterLabel) lines.push(`T2  - ${passage.chapterLabel}`);
  for (const kw of record.keywords) lines.push(`KW  - ${kw}`);
  lines.push("ER  - ");
  return lines.join("\n");
}

export function formatCslJson(record: LibraryCatalogRecord, passage?: PassageCitationRef): string {
  const ed = record.criticalEdition;
  const yr = parseInt(cleanYear(ed.year), 10) || 2026;
  const url = getPersistentUrl(record, passage);
  const now = new Date();

  const payload = {
    id: record.id,
    type: "book",
    title: record.title,
    "title-short": record.originalScriptTitle,
    author: [{ literal: record.author }],
    editor: [{ literal: ed.editors }],
    issued: { "date-parts": [[yr]] },
    "original-date": { raw: record.dateLabel },
    publisher: ed.publisher,
    "publisher-place": ed.place,
    archive: record.holdingInstitution,
    "archive_location": record.accessionNumber,
    "call-number": `DDC ${record.ddc}; UDC ${record.udc}`,
    ...(record.isbn ? { ISBN: record.isbn } : {}),
    ...(record.doi ? { DOI: record.doi } : {}),
    ...(passage?.verseRef ? { locator: `v. ${passage.verseRef}` } : {}),
    ...(passage?.chapterLabel ? { "chapter-number": passage.chapterLabel } : {}),
    URL: url,
    accessed: {
      "date-parts": [[now.getFullYear(), now.getMonth() + 1, now.getDate()]],
    },
    language: "sa",
    abstract: record.abstract,
    keyword: record.keywords.join("; "),
    note: `ARK: ${record.ark}${record.wikidataQid ? ` | Wikidata: ${record.wikidataQid}` : ""}`,
  };

  return JSON.stringify(payload, null, 2);
}

export function formatDublinCoreXml(
  record: LibraryCatalogRecord,
  passage?: PassageCitationRef
): string {
  const ed = record.criticalEdition;
  const url = getPersistentUrl(record, passage);
  const subjects = [...record.lcshSubjects, ...record.keywords];

  const lines = [
    `<?xml version="1.0" encoding="UTF-8"?>`,
    `<metadata xmlns:dc="http://purl.org/dc/elements/1.1/" xmlns:dcterms="http://purl.org/dc/terms/">`,
    `  <dc:title xml:lang="sa-Latn">${escapeXml(record.title)}</dc:title>`,
    `  <dc:title xml:lang="sa-Deva">${escapeXml(record.originalScriptTitle)}</dc:title>`,
    `  <dc:creator>${escapeXml(record.author)}</dc:creator>`,
    `  <dc:contributor>${escapeXml(ed.editors)} (Editor)</dc:contributor>`,
    `  <dc:publisher>${escapeXml(ed.publisher)} (${escapeXml(ed.place)})</dc:publisher>`,
    `  <dc:date>${escapeXml(ed.year)}</dc:date>`,
    `  <dcterms:created>${escapeXml(record.dateLabel)}</dcterms:created>`,
    `  <dcterms:spatial>${escapeXml(record.region)}</dcterms:spatial>`,
    `  <dc:type>Text</dc:type>`,
    `  <dc:format>text/plain; charset=UTF-8</dc:format>`,
    `  <dc:language>sa</dc:language>`,
    `  <dc:identifier>${escapeXml(record.accessionNumber)}</dc:identifier>`,
    `  <dc:identifier>${escapeXml(record.ark)}</dc:identifier>`,
    `  <dc:identifier>${escapeXml(url)}</dc:identifier>`,
  ];
  if (record.doi) lines.push(`  <dc:identifier>doi:${escapeXml(record.doi)}</dc:identifier>`);
  if (record.isbn) lines.push(`  <dc:identifier>urn:isbn:${escapeXml(record.isbn)}</dc:identifier>`);
  if (record.wikidataQid) {
    lines.push(
      `  <dcterms:conformsTo>https://www.wikidata.org/entity/${escapeXml(record.wikidataQid)}</dcterms:conformsTo>`
    );
  }
  lines.push(`  <dc:description>${escapeXml(record.abstract)}</dc:description>`);
  lines.push(`  <dc:source>${escapeXml(record.holdingInstitution)}</dc:source>`);
  lines.push(`  <dc:rights>${escapeXml(record.license)}</dc:rights>`);
  lines.push(`  <dc:subject>DDC: ${escapeXml(record.ddc)}</dc:subject>`);
  lines.push(`  <dc:subject>UDC: ${escapeXml(record.udc)}</dc:subject>`);
  for (const s of subjects) {
    lines.push(`  <dc:subject>${escapeXml(s)}</dc:subject>`);
  }
  if (passage?.verseRef) {
    lines.push(
      `  <dcterms:bibliographicCitation>${escapeXml(formatEndCitation(record, passage))}</dcterms:bibliographicCitation>`
    );
  }
  lines.push(`</metadata>`);
  return lines.join("\n");
}

/**
 * Compact "End Citation / Cite This Passage" appending exact chapter/verse
 * reference and persistent URL/ARK/DOI identifier.
 */
export function formatEndCitation(
  record: LibraryCatalogRecord,
  passage?: PassageCitationRef
): string {
  const url = getPersistentUrl(record, passage);
  const { iso } = todayFormatted();
  const locator = formatLocator(passage);
  const excerptLine = passage?.excerpt
    ? `“${passage.excerpt.replace(/\s+/g, " ").trim().slice(0, 220)}${passage.excerpt.length > 220 ? "…" : ""}”\n— `
    : "";

  return `${excerptLine}${record.author}, ${record.title} (${record.originalScriptTitle})${locator ? `, ${locator}` : ""}. ${record.criticalEdition.publisher} (${record.criticalEdition.year}). Persistent ID: ${getIdentifierTail(record)} | URL: ${url} (Accessed ${iso}).`;
}

/**
 * Common Core one-line verse citation:
 * "{Short work title}, {Section label} {section number}, {unit} {verse number}, {verse link}"
 */
export function formatShortVerseCitation(params: {
  workTitle: string;
  sectionLabel?: string;
  verseNumber: string;
  textId: string;
  chapterId?: string;
  verseId?: string;
}): string {
  const grantha = PRESEEDED_GRANTHAS.find((g) => g.id === params.textId);
  if (grantha) {
    const meta = getVerseMetadata(grantha, params.chapterId, params.verseId || params.verseNumber);
    if (meta) return meta.citeText;
  }
  const cleanSection = params.sectionLabel?.trim() || "Section 1";
  const cleanVerse = params.verseNumber.replace(/[^0-9.]/g, "") || "1";
  const fullUrl = `${SITE_BASE_URL}/text/${encodeURIComponent(params.textId)}/1/${cleanVerse}`;
  return `${params.workTitle}, ${cleanSection}, verse ${cleanVerse}, ${fullUrl}`;
}

export function formatCitation(
  format: CitationFormatId,
  record: LibraryCatalogRecord,
  passage?: PassageCitationRef
): string {
  switch (format) {
    case "apa":
      return formatApa7(record, passage);
    case "mla":
      return formatMla9(record, passage);
    case "chicago":
      return formatChicago(record, passage);
    case "bibtex":
      return formatBibTeX(record, passage);
    case "ris":
      return formatRis(record, passage);
    case "csl-json":
      return formatCslJson(record, passage);
    case "dublin-core":
      return formatDublinCoreXml(record, passage);
  }
}

export function downloadCitationFile(
  content: string,
  filename: string,
  mimeType: string
): void {
  const blob = new Blob([content], { type: mimeType });
  const blobUrl = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = blobUrl;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  setTimeout(() => URL.revokeObjectURL(blobUrl), 1000);
}
