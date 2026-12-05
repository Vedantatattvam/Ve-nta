#!/usr/bin/env node
/**
 * Deterministic Digital Library Corpus Builder & Boilerplate Cleaner
 *
 * Usage:
 *   npx tsx scripts/buildCorpus.mjs
 *   npx tsx scripts/buildCorpus.mjs --only pancadasi,bhagavadgita
 *   npx tsx scripts/buildCorpus.mjs --clean-raw <rawInputPath> <outputTxtPath>
 *
 * Responsibilities:
 *   1. Strip Wikisource/OCR/scraping boilerplate (export headers, nav arrows, TOC, footers).
 *   2. Normalize Devanāgarī punctuation & verify monotonic chapter/verse numbering.
 *   3. Write unified, clean UTF-8 .txt corpus files into /public/assets/corpus/<id>.txt.
 *   4. Auto-update src/data/corpusManifest.json with exact lineCount, sizeLabel, and
 *      sections[].lineHint so src/data/libraryCatalog.ts always reflects exact line positions.
 */

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const CORPUS_DIR = path.join(ROOT, "public", "assets", "corpus");
const MANIFEST_PATH = path.join(ROOT, "src", "data", "corpusManifest.json");

const DEVA_DIGITS = "०१२३४५६७८९";
const devaToAscii = (s) =>
  String(s).replace(/[०-९]/g, (d) => String(DEVA_DIGITS.indexOf(d)));

export function formatBytes(bytes) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

/**
 * Strips common Wikisource, Archive.org, and OCR scraping artifacts from raw text.
 */
export function stripRawBoilerplate(rawText) {
  const lines = rawText.split(/\r?\n/);
  const cleaned = [];
  let inFooter = false;

  for (let i = 0; i < lines.length; i++) {
    const t = lines[i].trim();
    if (/^About this digital edition/i.test(t) || /^Retrieved from\s+http/i.test(t)) {
      inFooter = true;
      break;
    }
    if (inFooter) continue;
    if (/^Exported from Wikisource/i.test(t)) continue;
    if (/^← .+ →?$/.test(t) || /^← .+ पञ्चदशी$/.test(t)) continue;
    if (/^बाह्य सम्पर्क/.test(t)) continue;
    if (/^\[\[.+?\]\]$/.test(t)) continue;
    if (/^<!--.*-->$/.test(t)) continue;
    // Strip zero-width junk while preserving Devanāgarī combining signs
    const normalized = lines[i]
      .replace(/[\u200B\uFEFF]/g, "")
      .replace(/\s+$/g, "");
    cleaned.push(normalized);
  }

  // Collapse 3+ consecutive blank lines down to 1
  return cleaned.join("\n").replace(/\n{3,}/g, "\n\n").trim() + "\n";
}

/**
 * Verify monotonic verse numbering inside a chapter's verse array.
 */
function checkMonotonicity(chapterLabel, verseNumbers) {
  const warnings = [];
  let prev = 0;
  for (const num of verseNumbers) {
    if (!Number.isFinite(num)) continue;
    if (num <= prev && prev > 0) {
      warnings.push(`${chapterLabel}: non-monotonic ${prev} -> ${num}`);
    } else if (prev > 0 && num > prev + 1) {
      warnings.push(`${chapterLabel}: skipped verse(s) ${prev} -> ${num}`);
    }
    prev = num;
  }
  return warnings;
}

/**
 * Serialize a structured TextEntry into a clean, canonical, deterministic .txt corpus
 * with explicit === CHAPTER === markers and computed line hints.
 */
function serializeGranthaToCorpus(grantha) {
  const out = [];
  const sections = [];
  const warnings = [];
  let totalPassages = 0;

  out.push(`# ${grantha.title}`);
  if (grantha.transliteratedTitle) out.push(`# Title: ${grantha.transliteratedTitle}`);
  if (grantha.author) out.push(`# Author: ${grantha.author}`);
  if (grantha.century) out.push(`# Date: ${grantha.century}`);
  if (grantha.school) out.push(`# Tradition: ${grantha.school}`);
  out.push(`# Edition: Vedāntatattvam Critical Digital Corpus (id:${grantha.id})`);
  out.push("");

  const chapters = grantha.chapters || [];
  chapters.forEach((ch, idx) => {
    const chNum = idx + 1;
    const marker = `=== CHAPTER ${chNum}: ${ch.chapterTitle} ===`;
    const lineHint = out.length + 1; // 1-indexed line number
    out.push(marker);
    if (ch.chapterTitleSanskrit) {
      out.push(`## ${ch.chapterTitleSanskrit}`);
    }
    out.push("");

    const seenNums = [];
    const verses = ch.verses || [];
    verses.forEach((v, vIdx) => {
      const numMatch = String(v.number || "").match(/(\d+(?:\.\d+)*)/);
      const ref = numMatch ? numMatch[1] : `${chNum}.${vIdx + 1}`;
      const lastSegment = parseInt(ref.split(".").pop() || "", 10);
      if (!Number.isNaN(lastSegment)) seenNums.push(lastSegment);

      out.push(`[${ref}] ${v.title || v.number || `Passage ${ref}`}`);
      if (v.mulaSanskrit) {
        out.push(v.mulaSanskrit.replace(/\r?\n/g, "\n").trim());
      }
      if (v.englishTranslation && !/^.+ of .+ — .+, (Śloka|Kārikā) /.test(v.englishTranslation)) {
        out.push(`@en: ${v.englishTranslation.replace(/\r?\n/g, " ").trim()}`);
      }
      if (v.commentaryNotes) {
        out.push(`[app.: ${v.commentaryNotes.replace(/\r?\n/g, " ").trim()}]`);
      }
      out.push("");
      totalPassages++;
    });

    warnings.push(...checkMonotonicity(`Ch. ${chNum}`, seenNums));
    out.push(`इति ${ch.chapterTitleSanskrit || ch.chapterTitle} समाप्तम् ॥ ${chNum} ॥`);
    out.push("");

    sections.push({
      label: ch.chapterTitle,
      sanskritLabel: ch.chapterTitleSanskrit || undefined,
      marker,
      lineHint,
      chapterId: ch.id,
      verseCount: verses.length,
    });
  });

  const text = out.join("\n").replace(/\n{3,}/g, "\n\n").trim() + "\n";
  // Recompute exact 1-indexed lineHint after blank-line collapse
  const finalLines = text.split("\n");
  for (const sec of sections) {
    const foundIdx = finalLines.findIndex((l) => l === sec.marker);
    if (foundIdx !== -1) sec.lineHint = foundIdx + 1;
  }

  return {
    text,
    lineCount: finalLines.length,
    sizeBytes: Buffer.byteLength(text, "utf8"),
    sizeLabel: formatBytes(Buffer.byteLength(text, "utf8")),
    chapterCount: chapters.length,
    verseCount: totalPassages,
    sections,
    warnings,
  };
}

async function main() {
  const args = process.argv.slice(2);

  // Mode 1: Direct raw file cleaner for newly attached .txt files
  if (args[0] === "--clean-raw" && args[1] && args[2]) {
    const raw = fs.readFileSync(path.resolve(ROOT, args[1]), "utf8");
    const cleaned = stripRawBoilerplate(raw);
    const outPath = path.resolve(ROOT, args[2]);
    fs.mkdirSync(path.dirname(outPath), { recursive: true });
    fs.writeFileSync(outPath, cleaned, "utf8");
    const lc = cleaned.split("\n").length;
    console.log(
      `Cleaned ${args[1]} -> ${args[2]} (${lc} lines, ${formatBytes(Buffer.byteLength(cleaned, "utf8"))})`
    );
    return;
  }

  const onlyArgIdx = args.indexOf("--only");
  const onlySet =
    onlyArgIdx !== -1 && args[onlyArgIdx + 1]
      ? new Set(args[onlyArgIdx + 1].split(",").map((s) => s.trim()))
      : null;

  fs.mkdirSync(CORPUS_DIR, { recursive: true });

  // Dynamically import the repository's structured granthas (works under tsx)
  const { PRESEEDED_GRANTHAS } = await import("../src/data.ts");

  const manifest = {};
  let builtCount = 0;

  for (const g of PRESEEDED_GRANTHAS) {
    if (!g.chapters || g.chapters.length === 0) continue;
    const totalVerses = g.chapters.reduce((acc, c) => acc + (c.verses?.length || 0), 0);
    if (totalVerses === 0) continue;
    if (onlySet && !onlySet.has(g.id)) continue;

    const result = serializeGranthaToCorpus(g);
    const filename = `${g.id}.txt`;
    const filePath = path.join(CORPUS_DIR, filename);
    fs.writeFileSync(filePath, result.text, "utf8");

    manifest[g.id] = {
      url: `/assets/corpus/${filename}`,
      editionTitle: `${g.title} — Unified Critical Digital Text`,
      languageLabel: g.language || "Sanskrit (Devanāgarī / IAST)",
      sizeBytes: result.sizeBytes,
      sizeLabel: result.sizeLabel,
      lineCount: result.lineCount,
      chapterCount: result.chapterCount,
      verseCount: result.verseCount,
      sections: result.sections,
      warnings: result.warnings.length > 0 ? result.warnings.slice(0, 12) : undefined,
    };
    builtCount++;
  }

  fs.mkdirSync(path.dirname(MANIFEST_PATH), { recursive: true });
  fs.writeFileSync(MANIFEST_PATH, JSON.stringify(manifest, null, 2) + "\n", "utf8");

  const totalBytes = Object.values(manifest).reduce((a, m) => a + m.sizeBytes, 0);
  console.log(
    `Built ${builtCount} cleaned .txt corpus files (${formatBytes(totalBytes)} total) -> public/assets/corpus/`
  );
  console.log(`Updated manifest -> src/data/corpusManifest.json`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
