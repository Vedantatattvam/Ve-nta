import React from "react";
import { BookOpenCheck, ShieldCheck, CheckCircle2, FileText, ArrowRight, Languages } from "lucide-react";

interface ReviewerGuidePageProps {
  onNavigate?: (path: "/admin" | "/reviewers" | "/home") => void;
  isStaff?: boolean;
}

export const ReviewerGuidePage: React.FC<ReviewerGuidePageProps> = ({
  onNavigate,
  isStaff = false,
}) => {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8 sm:py-12 space-y-8 text-[#2D2319]">
      {/* Editorial Header */}
      <header className="border-b border-[#bf953f]/30 pb-6 space-y-3">
        <p className="text-[11px] font-mono uppercase tracking-[0.22em] text-[#8c6011]">
          Editorial Standards · vedāntatattvaṁ
        </p>
        <h1 className="text-3xl sm:text-4xl font-serif font-bold text-[#2D2319] tracking-tight">
          Volunteer Reviewer Guide
        </h1>
        <p className="text-base sm:text-lg font-serif text-[#5c4731] leading-relaxed max-w-2xl">
          Scholarly stewardship for Vedānta translations, Pāṇinian study layers, and reader
          proofreading suggestions across English and the 22 Scheduled Languages of India.
        </p>
      </header>

      {/* Non-Negotiable Source Integrity Callout */}
      <section className="rounded-xl border border-[#bf953f]/40 bg-[#FAF5EC] p-5 sm:p-6 space-y-2">
        <div className="flex items-center gap-2 text-[#7A3E00]">
          <ShieldCheck className="w-5 h-5 shrink-0" />
          <h2 className="text-lg font-serif font-bold">
            Original Source Texts Are Never Altered
          </h2>
        </div>
        <p className="text-sm sm:text-base font-serif text-[#4a3928] leading-relaxed">
          Every mūla mantra, śloka, kārikā, sūtra, and classical ācārya bhāṣya stored in the
          canonical repository remains strictly read-only. Approved translations, word-by-word
          pratipadārtha glosses, padaccheda splits, anvaya constructions, and reader corrections are
          published into a separate, auditable review layer marked{" "}
          <strong className="text-emerald-800">Human-Reviewed</strong>.
        </p>
      </section>

      {/* 4 Core Pillars to Check */}
      <section className="space-y-4">
        <h2 className="text-xl font-serif font-bold text-[#2D2319]">
          What to Check Before Approving an Item
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <article className="rounded-xl border border-[#bf953f]/25 bg-[#FFFDF8] p-5 space-y-2">
            <div className="flex items-center gap-2 text-[#8c6011]">
              <BookOpenCheck className="w-4 h-4 shrink-0" />
              <h3 className="font-serif font-bold text-base text-[#2D2319]">
                1. Meaning &amp; Philosophical Accuracy
              </h3>
            </div>
            <p className="text-sm font-serif text-[#5c4731] leading-relaxed">
              Verify that the rendering preserves the Vedāntic terminology of the specific tradition
              (Advaita, Viśiṣṭādvaita, Dvaita, Śuddhādvaita, Acintya, or Śākta) without
              flattening technical terms like <em>ātman</em>, <em>brahman</em>, <em>māyā</em>,{" "}
              <em>upādhi</em>, or <em>pramāṇa</em> into misleading modern idioms.
            </p>
          </article>

          <article className="rounded-xl border border-[#bf953f]/25 bg-[#FFFDF8] p-5 space-y-2">
            <div className="flex items-center gap-2 text-[#8c6011]">
              <FileText className="w-4 h-4 shrink-0" />
              <h3 className="font-serif font-bold text-base text-[#2D2319]">
                2. Grammar &amp; Syntax (Vyākaraṇa)
              </h3>
            </div>
            <p className="text-sm font-serif text-[#5c4731] leading-relaxed">
              Check case endings (vibhakti), verb agreement (lakāra/vacana), sandhi splits in{" "}
              <em>padaccheda</em>, and supplied elliptical words in brackets{" "}
              <code className="text-xs bg-[#FAF1E2] px-1 py-0.5 rounded">[iti]</code> inside{" "}
              <em>anvaya</em>. In <em>pratipadārtha</em>, verify each word’s English gloss and
              regional language gloss match its exact grammatical stem.
            </p>
          </article>

          <article className="rounded-xl border border-[#bf953f]/25 bg-[#FFFDF8] p-5 space-y-2">
            <div className="flex items-center gap-2 text-[#8c6011]">
              <Languages className="w-4 h-4 shrink-0" />
              <h3 className="font-serif font-bold text-base text-[#2D2319]">
                3. Script, Orthography &amp; Diacritics
              </h3>
            </div>
            <p className="text-sm font-serif text-[#5c4731] leading-relaxed">
              Ensure Unicode Devanāgarī, regional scripts (Bengali, Tamil, Telugu, Kannada,
              Malayalam, Gurmukhī, Odia, etc.), Perso-Arabic RTL spelling, and standard Roman IAST
              diacritics (ā, ī, ū, ṛ, ś, ṣ, ṅ, ñ, ṇ, ṁ, ḥ) have no missing anusvāras, visargas, or
              broken conjuncts.
            </p>
          </article>

          <article className="rounded-xl border border-[#bf953f]/25 bg-[#FFFDF8] p-5 space-y-2">
            <div className="flex items-center gap-2 text-[#8c6011]">
              <CheckCircle2 className="w-4 h-4 shrink-0" />
              <h3 className="font-serif font-bold text-base text-[#2D2319]">
                4. Faithfulness to the Source Verse
              </h3>
            </div>
            <p className="text-sm font-serif text-[#5c4731] leading-relaxed">
              Compare every proposed edit directly against the Original Source Text column in the
              review dashboard. Reject ungrounded interpolations, paraphrase drift, or commentary
              smuggled into root verse translation. Always write a clear, scholarly reason when
              rejecting.
            </p>
          </article>
        </div>
      </section>

      {/* Moderation Workflow */}
      <section className="rounded-xl border border-[#bf953f]/25 bg-[#FFFDF8] p-5 sm:p-6 space-y-3">
        <h2 className="text-lg font-serif font-bold text-[#2D2319]">
          How the Review Queue &amp; Two-Person Check Work
        </h2>
        <ul className="space-y-2 text-sm font-serif text-[#4a3928] list-disc pl-5 leading-relaxed">
          <li>
            <strong>Scoped access:</strong> As a volunteer reviewer, your queue displays only items
            belonging to the languages and granthas assigned to you.
          </li>
          <li>
            <strong>Approve vs. Edit &amp; Approve:</strong> If an AI draft or reader suggestion is
            completely accurate, click <em>Approve</em>. If it needs minor refinement, edit the
            proposed text inline and click <em>Edit &amp; Approve</em> — the audit log records both
            versions transparently.
          </li>
          <li>
            <strong>Reject:</strong> Provide a concise explanation citing grammar, lexical sense,
            or textual witness so the audit trail preserves editorial rationale.
          </li>
          <li>
            <strong>Two-person check:</strong> When enabled by an administrator, the first approval
            records your sign-off while keeping the item pending until a second distinct scholar
            confirms it.
          </li>
        </ul>
      </section>

      {/* Footer Actions */}
      <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-[#bf953f]/20">
        <button
          type="button"
          onClick={() => onNavigate?.("/reviewers")}
          className="inline-flex items-center gap-1.5 text-sm font-serif font-semibold text-[#7A3E00] hover:underline cursor-pointer"
        >
          <span>View Reviewers &amp; Acknowledgements</span>
          <ArrowRight className="w-4 h-4" />
        </button>

        {isStaff && (
          <button
            type="button"
            onClick={() => onNavigate?.("/admin")}
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#8c6011] hover:bg-[#734d0c] text-white px-4 py-2 text-sm font-serif font-semibold transition cursor-pointer"
          >
            <span>Open My Review Queue</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        )}
      </div>
    </div>
  );
};
