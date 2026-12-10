import React, { useMemo } from "react";
import { Award, BookOpen, Globe2, ArrowRight } from "lucide-react";
import { useAuthProofread } from "../context/AuthProofreadContext";
import { getLanguageSpec } from "../config/scheduledLanguages";
import { PRESEEDED_GRANTHAS } from "../data";

interface ReviewersAcknowledgementsPageProps {
  onNavigate?: (path: "/reviewer-guide" | "/admin" | "/home") => void;
}

export const ReviewersAcknowledgementsPage: React.FC<
  ReviewersAcknowledgementsPageProps
> = ({ onNavigate }) => {
  const { publicReviewers, isStaff } = useAuthProofread();

  const textTitleMap = useMemo(() => {
    const m = new Map<string, string>();
    PRESEEDED_GRANTHAS.forEach((g) => m.set(g.id, g.title));
    return m;
  }, []);

  // Only active credits; strictly display names (defense-in-depth strip '@' if ever malformed)
  const visibleReviewers = useMemo(() => {
    const activeOnly = publicReviewers.filter((r) => r.active);
    // Deduplicate if both placeholder and UID exist with identical normalized name
    const byName = new Map<string, typeof activeOnly[number]>();
    for (const r of activeOnly) {
      const cleanName = (r.displayName || "").replace(/@.*/, "").trim() || "Scholar";
      const key = cleanName.toLowerCase();
      const existing = byName.get(key);
      if (!existing) {
        byName.set(key, { ...r, displayName: cleanName });
      } else {
        const existingScore =
          (existing.approvedCount || 0) + (existing.editedCount || 0) + (existing.rejectedCount || 0);
        const currScore =
          (r.approvedCount || 0) + (r.editedCount || 0) + (r.rejectedCount || 0);
        if (currScore > existingScore || (!existing.id.startsWith("role_") && r.id.startsWith("role_"))) {
          byName.set(key, {
            ...existing,
            approvedCount: Math.max(existing.approvedCount || 0, r.approvedCount || 0),
            editedCount: Math.max(existing.editedCount || 0, r.editedCount || 0),
            rejectedCount: Math.max(existing.rejectedCount || 0, r.rejectedCount || 0),
          });
        } else {
          byName.set(key, { ...r, displayName: cleanName });
        }
      }
    }

    return Array.from(byName.values()).sort((a, b) => {
      const aTotal = (a.approvedCount || 0) + (a.editedCount || 0);
      const bTotal = (b.approvedCount || 0) + (b.editedCount || 0);
      if (bTotal !== aTotal) return bTotal - aTotal;
      return a.displayName.localeCompare(b.displayName);
    });
  }, [publicReviewers]);

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8 sm:py-12 space-y-8 text-[#2D2319]">
      <header className="border-b border-[#bf953f]/30 pb-6 space-y-3">
        <p className="text-[11px] font-mono uppercase tracking-[0.22em] text-[#8c6011]">
          Acknowledgements · Svādhyāya Community
        </p>
        <h1 className="text-3xl sm:text-4xl font-serif font-bold text-[#2D2319] tracking-tight">
          Reviewers &amp; Editorial Contributors
        </h1>
        <p className="text-base sm:text-lg font-serif text-[#5c4731] leading-relaxed max-w-2xl">
          vedāntatattvaṁ gratefully acknowledges the volunteer scholars and editors helping verify
          translations, Sanskrit grammatical layers, and textual readings across Indian languages.
        </p>
      </header>

      {visibleReviewers.length === 0 ? (
        <div className="rounded-xl border border-[#bf953f]/30 bg-[#FAF5EC] p-6 text-center space-y-2">
          <Award className="w-7 h-7 text-[#8c6011] mx-auto" />
          <p className="font-serif font-semibold text-[#2D2319]">
            Volunteer reviewer credits will appear here as scholars join the review council.
          </p>
          <p className="text-xs font-serif text-[#6e5842]">
            All reviews follow our editorial guide while preserving every canonical source text intact.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {visibleReviewers.map((rev) => {
            const totalReviewed = (rev.approvedCount || 0) + (rev.editedCount || 0);
            const langLabels = rev.languages.includes("all")
              ? "All 23 languages"
              : rev.languages.map((c) => getLanguageSpec(c).englishName).join(", ");
            const textLabels = rev.texts.includes("all")
              ? "All Vedānta texts"
              : rev.texts.map((t) => textTitleMap.get(t) || t).slice(0, 3).join(", ") +
                (rev.texts.length > 3 ? ` +${rev.texts.length - 3} more` : "");

            return (
              <article
                key={rev.id}
                className="rounded-xl border border-[#bf953f]/30 bg-[#FFFDF8] p-5 flex flex-col justify-between gap-3"
              >
                <div className="space-y-1.5">
                  <div className="flex items-start justify-between gap-2">
                    <h2 className="text-lg font-serif font-bold text-[#2D2319]">
                      {rev.displayName}
                    </h2>
                    <span className="text-[10px] font-mono uppercase tracking-wider text-[#8c6011] border border-[#bf953f]/30 bg-[#FAF5EC] px-2 py-0.5 rounded">
                      {rev.role === "owner"
                        ? "Chief Curator"
                        : rev.role === "admin"
                        ? "Editorial Admin"
                        : "Scholar Reviewer"}
                    </span>
                  </div>
                  <p className="text-xs font-serif text-[#5c4731] flex items-center gap-1.5">
                    <Globe2 className="w-3.5 h-3.5 text-[#8c6011] shrink-0" />
                    <span>{langLabels}</span>
                  </p>
                  <p className="text-xs font-serif text-[#6e5842] flex items-center gap-1.5">
                    <BookOpen className="w-3.5 h-3.5 text-[#8c6011] shrink-0" />
                    <span>{textLabels}</span>
                  </p>
                </div>

                {totalReviewed > 0 && (
                  <div className="pt-2.5 border-t border-[#bf953f]/15 flex items-center justify-between text-xs font-mono text-[#7A3E00]">
                    <span>Verified reviews</span>
                    <span className="font-bold tabular-nums">{totalReviewed}</span>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      )}

      <div className="rounded-xl border border-[#bf953f]/25 bg-[#FAF5EC] p-5 flex flex-wrap items-center justify-between gap-4">
        <div className="space-y-1">
          <h3 className="font-serif font-bold text-base text-[#2D2319]">
            Interested in reviewing translations or Sanskrit layers?
          </h3>
          <p className="text-xs sm:text-sm font-serif text-[#5c4731]">
            Read our editorial criteria or sign in and express volunteering interest in your profile.
          </p>
        </div>
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => onNavigate?.("/reviewer-guide")}
            className="inline-flex items-center gap-1.5 rounded-lg border border-[#bf953f]/40 bg-white hover:bg-[#FAF1E2] px-3.5 py-2 text-xs font-serif font-semibold text-[#7A3E00] cursor-pointer"
          >
            <span>Read Reviewer Guide</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
          {isStaff && (
            <button
              type="button"
              onClick={() => onNavigate?.("/admin")}
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#8c6011] hover:bg-[#734d0c] text-white px-3.5 py-2 text-xs font-serif font-semibold cursor-pointer"
            >
              <span>Review Dashboard</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
