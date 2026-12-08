import React, { useState, useEffect } from "react";
import { createPortal } from "react-dom";
import {
  Copy,
  Check,
  QrCode,
  BookOpen,
  X,
} from "lucide-react";
import AcademicShareModal, { AcademicShareData } from "./AcademicShareModal";
import { CANONICAL_PORTAL_URL, generateQrDataUrl } from "../utils/shareUtils";
import { SISTER_REPOSITORIES } from "../utils/sisterRepositories";

interface FooterSocialShareProps {
  currentTabName?: string;
}

export default function FooterSocialShare({
  currentTabName = "Vedānta Scholarly Portal",
}: FooterSocialShareProps) {
  const [isCitationModalOpen, setIsCitationModalOpen] = useState(false);
  const [isQrModalOpen, setIsQrModalOpen] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);
  const [qrDataUrl, setQrDataUrl] = useState<string>("");

  const portalUrl = CANONICAL_PORTAL_URL;

  useEffect(() => {
    if (!isQrModalOpen || qrDataUrl) return;
    generateQrDataUrl(CANONICAL_PORTAL_URL, { width: 260, margin: 1 }).then((url) => {
      if (url) setQrDataUrl(url);
    });
  }, [isQrModalOpen, qrDataUrl]);

  const generalShareMessage = `Explore vedāntatattvaṁ: Scholarly repository for classical Sanskrit Vedānta granthas, multi-script transliteration, and commentary exegesis.\n\n${portalUrl}`;
  const encodedUrl = encodeURIComponent(portalUrl);
  const encodedGeneralText = encodeURIComponent(generalShareMessage);
  const encodedXText = encodeURIComponent(
    `vedāntatattvaṁ — Classical Sanskrit Vedānta Canon & Commentary Exegesis`
  );

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(portalUrl);
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2200);
    } catch {
      // ignore clipboard failures
    }
  };

  const academicData: AcademicShareData = {
    title: "vedāntatattvaṁ Scholarly Portal",
    subtitle: currentTabName,
    sanskritText: "तत्त्वमसि • वेदान्ततत्त्वम्",
    translation: "Non-sectarian digital repository for classical Vedānta literature across Advaita, Viśiṣṭādvaita, Dvaita, and allied traditions.",
    sourceText: "vedāntatattvaṁ Digital Indological Repository",
    authorOrSchool: "Classical Vedānta Canon",
    url: portalUrl,
    type: "general",
  };

  const iconLinkClass =
    "p-1.5 rounded-md border border-[#bf953f]/25 bg-[#FFFDF9]/80 hover:bg-[#FAF1E2] hover:border-[#bf953f]/60 text-[#6e5842] hover:text-[#8c6011] transition-colors inline-flex items-center justify-center";

  const utilityBtnClass =
    "px-2 py-1 rounded-md border border-[#bf953f]/25 bg-[#FFFDF9]/80 hover:bg-[#FAF1E2] hover:border-[#bf953f]/60 text-[#6e5842] hover:text-[#8c6011] transition-colors inline-flex items-center gap-1 text-[11px] font-serif cursor-pointer";

  return (
    <>
      {/* Subtle Academic Footnote Share & Connect Row */}
      <div
        id="footer-social-hub"
        className="mt-4 pt-3.5 border-t border-[#bf953f]/20 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 text-xs"
      >
        <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[11px] font-serif text-[#6e5842]">
          <span className="text-[#8c6011] font-semibold">Share &amp; Academic Reference</span>
          <span className="text-[#bf953f]/70">·</span>
          <span className="font-mono text-[10px] text-[#735d45]">vedantatattvam.com</span>
          <span className="text-[#bf953f]/70">·</span>
          <span className="inline-flex flex-wrap items-center gap-1.5 text-[10px] font-mono text-[#735d45]">
            <span className="font-serif italic text-[#6e5842]">Sister archives:</span>
            {SISTER_REPOSITORIES.map((repo, idx) => (
              <React.Fragment key={repo.id}>
                {idx > 0 && <span className="text-[#bf953f]/70">·</span>}
                <a
                  href={repo.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#8c6011] hover:text-[#2D2319] underline decoration-[#bf953f]/50 underline-offset-2 transition-colors"
                  title={`${repo.name} — ${repo.subtitle}`}
                >
                  {repo.domain}
                </a>
              </React.Fragment>
            ))}
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {/* WhatsApp */}
          <a
            href={`https://api.whatsapp.com/send?text=${encodedGeneralText}`}
            target="_blank"
            rel="noopener noreferrer"
            className={iconLinkClass}
            title="Share on WhatsApp"
            aria-label="Share on WhatsApp"
          >
            <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
              <path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.582 2.128 2.182-.573c.978.58 1.911.928 3.145.929 3.178 0 5.767-2.587 5.768-5.766.001-3.187-2.575-5.77-5.764-5.771zm3.392 8.244c-.144.405-.837.774-1.17.824-.299.045-.677.063-1.092-.069-.252-.08-.575-.187-.988-.365-1.739-.751-2.874-2.502-2.961-2.617-.087-.116-.708-.94-.708-1.793s.448-1.273.607-1.446c.159-.173.346-.217.462-.217l.332.006c.106.005.249-.04.39.298.144.347.491 1.2.534 1.287.043.087.072.188.014.304-.058.116-.087.188-.173.289l-.26.304c-.087.086-.177.18-.076.354.101.174.449.741.964 1.201.662.591 1.221.774 1.394.86s.274.072.376-.043c.101-.116.433-.506.549-.68.116-.173.231-.145.39-.087s1.011.477 1.184.564.289.13.332.202c.045.072.045.419-.099.824zm-3.423-14.416c-6.627 0-12 5.373-12 12 0 2.155.57 4.178 1.564 5.923l-1.662 6.077 6.22-1.632c1.704.928 3.659 1.464 5.74 1.464 6.627 0 12-5.373 12-12 0-6.627-5.373-12-12-12zm0 21.84c-1.899 0-3.666-.549-5.163-1.493l-.37-.234-3.679.965.982-3.585-.256-.407c-1.042-1.656-1.597-3.578-1.597-5.558 0-5.589 4.546-10.136 10.083-10.136 5.539 0 10.046 4.507 10.046 10.046 0 5.539-4.507 10.002-10.046 10.002z"/>
            </svg>
          </a>

          {/* Facebook */}
          <a
            href={`https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}&quote=${encodedGeneralText}`}
            target="_blank"
            rel="noopener noreferrer"
            className={iconLinkClass}
            title="Share on Facebook"
            aria-label="Share on Facebook"
          >
            <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
              <path d="M9 8H6v4h3v12h5V12h3.642L18 8h-4V6.333C14 5.374 14.5 5 15.688 5H18V0h-3.808C10.592 0 9 1.582 9 4.615V8z"/>
            </svg>
          </a>

          {/* X (Twitter) */}
          <a
            href={`https://twitter.com/intent/tweet?text=${encodedXText}&url=${encodedUrl}&hashtags=Vedanta,Sanskrit,Indology`}
            target="_blank"
            rel="noopener noreferrer"
            className={iconLinkClass}
            title="Share on X"
            aria-label="Share on X"
          >
            <svg className="w-3 h-3 fill-current" viewBox="0 0 24 24">
              <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
            </svg>
          </a>

          {/* Telegram */}
          <a
            href={`https://t.me/share/url?url=${encodedUrl}&text=${encodedGeneralText}`}
            target="_blank"
            rel="noopener noreferrer"
            className={iconLinkClass}
            title="Share on Telegram"
            aria-label="Share on Telegram"
          >
            <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
              <path d="M12 0c-6.627 0-12 5.373-12 12s5.373 12 12 12 12-5.373 12-12-5.373-12-12-12zm5.894 8.221l-1.97 9.28c-.145.658-.537.818-1.084.508l-3-2.21-1.446 1.394c-.14.18-.357.295-.6.295-.002 0-.003 0-.005 0l.213-3.054 5.56-5.022c.24-.213-.054-.334-.373-.121l-6.869 4.326-2.96-.924c-.643-.204-.657-.643.136-.953l11.57-4.461c.537-.197 1.006.128.828.942z"/>
            </svg>
          </a>

          {/* LinkedIn */}
          <a
            href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`}
            target="_blank"
            rel="noopener noreferrer"
            className={iconLinkClass}
            title="Share on LinkedIn"
            aria-label="Share on LinkedIn"
          >
            <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
              <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
            </svg>
          </a>

          <span className="h-3.5 w-px bg-[#bf953f]/25 mx-0.5" aria-hidden="true" />

          {/* Copy Link */}
          <button
            type="button"
            onClick={handleCopyLink}
            className={`${utilityBtnClass} ${
              copiedLink ? "!border-emerald-400 !bg-emerald-50 !text-emerald-800" : ""
            }`}
            title="Copy canonical portal link"
          >
            {copiedLink ? <Check className="w-3 h-3 text-emerald-700" /> : <Copy className="w-3 h-3" />}
            <span>{copiedLink ? "Copied" : "Copy URL"}</span>
          </button>

          {/* QR Code */}
          <button
            type="button"
            onClick={() => setIsQrModalOpen(true)}
            className={utilityBtnClass}
            title="View QR Code for vedantatattvam.com"
          >
            <QrCode className="w-3 h-3" />
            <span>QR</span>
          </button>

          {/* Cite */}
          <button
            type="button"
            onClick={() => setIsCitationModalOpen(true)}
            className={utilityBtnClass}
            title="Academic Citation & Reference"
          >
            <BookOpen className="w-3 h-3" />
            <span>Cite</span>
          </button>
        </div>
      </div>

      {/* QR Code Modal */}
      {isQrModalOpen &&
        typeof document !== "undefined" &&
        createPortal(
          <div
            id="footer-citation-qr-modal"
            style={{ zIndex: 999999 }}
            className="fixed inset-0 z-50 z-[999999] flex items-center justify-center p-3 bg-[#2D2319]/45 backdrop-blur-xs animate-in fade-in duration-150"
            onClick={() => setIsQrModalOpen(false)}
          >
            <div
              id="footer-citation-qr-content"
              onClick={(e) => e.stopPropagation()}
              className="bg-[#FFFDF8] border-2 border-[#d4af37] rounded-2xl max-w-sm w-full p-4 shadow-xl relative text-center space-y-3"
            >
              <div className="flex items-center justify-between pb-2 border-b border-[#bf953f]/30">
                <div className="flex items-center gap-1.5 font-serif font-bold text-[#8c6011] text-xs">
                  <QrCode className="w-4 h-4" />
                  <span>Mobile Scan QR Code</span>
                </div>
                <button
                  type="button"
                  onClick={() => setIsQrModalOpen(false)}
                  className="p-1 rounded text-[#8c6011] hover:bg-[#FAF1E2] transition cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="p-3 bg-white rounded-xl border border-[#bf953f]/30 inline-block shadow-inner mx-auto">
                {qrDataUrl ? (
                  <img
                    src={qrDataUrl}
                    alt="QR Code for vedantatattvam.com"
                    className="w-48 h-48 mx-auto"
                  />
                ) : (
                  <div className="w-48 h-48 flex items-center justify-center text-xs text-[#8c6011]">
                    Generating QR Code...
                  </div>
                )}
              </div>

              <div className="space-y-1">
                <div className="font-mono text-xs font-bold text-[#8c6011] bg-[#FAF5ED] py-1 px-2 rounded-lg border border-[#bf953f]/30">
                  {CANONICAL_PORTAL_URL}
                </div>
                <p className="text-[11px] text-[#5c4731] font-serif">
                  Scan with any smartphone camera to open vedāntatattvaṁ directly.
                </p>
              </div>

              <div className="pt-1 flex justify-center gap-2">
                <button
                  type="button"
                  onClick={handleCopyLink}
                  className="px-3 py-1.5 rounded-lg bg-[#FAF5ED] hover:bg-[#ebd9bd] border border-[#bf953f]/40 text-[#8c6011] text-xs font-mono font-bold transition flex items-center gap-1 cursor-pointer"
                >
                  {copiedLink ? <Check className="w-3.5 h-3.5 text-emerald-700" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copiedLink ? "Copied" : "Copy URL"}</span>
                </button>
                <button
                  type="button"
                  onClick={() => setIsQrModalOpen(false)}
                  className="px-3 py-1.5 rounded-lg bg-[#8c6011] text-[#FFFDF8] text-xs font-serif font-bold transition cursor-pointer"
                >
                  Done
                </button>
              </div>
            </div>
          </div>,
          document.body
        )}

      {/* Academic Citation Modal */}
      <AcademicShareModal
        isOpen={isCitationModalOpen}
        onClose={() => setIsCitationModalOpen(false)}
        shareData={academicData}
      />
    </>
  );
}
