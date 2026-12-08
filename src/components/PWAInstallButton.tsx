import React, { useState } from "react";
import { Download, Share, PlusSquare, X } from "lucide-react";
import { usePWAInstall } from "../hooks/usePWAInstall";

interface PWAInstallButtonProps {
  compact?: boolean;
}

export const PWAInstallButton: React.FC<PWAInstallButtonProps> = ({
  compact = false,
}) => {
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [showIOSGuide, setShowIOSGuide] = useState(false);

  if (isInstalled) {
    return null;
  }

  if (isInstallable) {
    return (
      <button
        type="button"
        onClick={install}
        className={`flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-[#8c6011] to-[#a8761a] hover:brightness-110 text-[#FFFDF8] border border-[#bf953f]/60 font-serif font-bold transition shadow-xs cursor-pointer ${
          compact ? "px-2 sm:px-2.5 py-1 text-xs" : "px-3 py-1.5 text-xs"
        }`}
        title="Install vedāntatattvaṁ as an offline-ready app"
        aria-label="Install App"
      >
        <Download className="w-3.5 h-3.5 shrink-0" />
        <span className="hidden md:inline">Install App</span>
      </button>
    );
  }

  if (isIOS) {
    return (
      <>
        <button
          type="button"
          onClick={() => setShowIOSGuide(true)}
          className={`flex items-center gap-1.5 rounded-xl border border-[#bf953f]/50 bg-[#FFFDF8] hover:bg-[#FAF1E2] text-[#7A3E00] font-serif font-bold transition shadow-xs cursor-pointer ${
            compact ? "px-2 sm:px-2.5 py-1 text-xs" : "px-3 py-1.5 text-xs"
          }`}
          title="Install vedāntatattvaṁ on iPhone or iPad"
          aria-label="Install on iOS"
        >
          <Download className="w-3.5 h-3.5 text-[#8c6011] shrink-0" />
          <span className="hidden sm:inline">Install</span>
        </button>

        {showIOSGuide && (
          <div
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 backdrop-blur-xs p-4"
            onClick={() => setShowIOSGuide(false)}
          >
            <div
              className="w-full max-w-sm rounded-2xl bg-[#FFFDF8] border border-[#bf953f]/50 p-6 shadow-2xl text-[#2D2319]"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <img
                    src="/apple-touch-icon.png"
                    alt="vedāntatattvaṁ"
                    className="w-10 h-10 rounded-xl border border-[#bf953f]/40"
                  />
                  <div>
                    <h3 className="text-base font-serif font-bold text-[#7A3E00]">
                      Install vedāntatattvaṁ
                    </h3>
                    <p className="text-[11px] text-[#6e5842]">
                      iPhone &amp; iPad (Safari)
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setShowIOSGuide(false)}
                  className="p-1 rounded-lg text-[#8c6011] hover:bg-[#FAF1E2] cursor-pointer"
                  aria-label="Close install instructions"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <ol className="mt-4 space-y-2.5 text-sm text-[#4a3928]">
                <li className="flex items-center gap-2.5">
                  <span className="w-5 h-5 rounded-full bg-[#FAF1E2] border border-[#bf953f]/40 text-[#8c6011] text-xs font-bold flex items-center justify-center shrink-0">
                    1
                  </span>
                  <span className="flex items-center gap-1 flex-wrap">
                    Tap the <strong>Share</strong>
                    <Share className="w-3.5 h-3.5 text-[#8c6011] inline" />
                    button in Safari.
                  </span>
                </li>
                <li className="flex items-center gap-2.5">
                  <span className="w-5 h-5 rounded-full bg-[#FAF1E2] border border-[#bf953f]/40 text-[#8c6011] text-xs font-bold flex items-center justify-center shrink-0">
                    2
                  </span>
                  <span className="flex items-center gap-1 flex-wrap">
                    Scroll down and tap <strong>Add to Home Screen</strong>
                    <PlusSquare className="w-3.5 h-3.5 text-[#8c6011] inline" />.
                  </span>
                </li>
                <li className="flex items-center gap-2.5">
                  <span className="w-5 h-5 rounded-full bg-[#FAF1E2] border border-[#bf953f]/40 text-[#8c6011] text-xs font-bold flex items-center justify-center shrink-0">
                    3
                  </span>
                  <span>
                    Tap <strong>Add</strong> to launch full-screen anytime.
                  </span>
                </li>
              </ol>

              <button
                type="button"
                onClick={() => setShowIOSGuide(false)}
                className="mt-5 w-full rounded-xl bg-[#FAF1E2] hover:bg-[#f3e5ce] border border-[#bf953f]/40 py-2 text-sm font-serif font-bold text-[#7A3E00] transition cursor-pointer"
              >
                Got it
              </button>
            </div>
          </div>
        )}
      </>
    );
  }

  return null;
};
