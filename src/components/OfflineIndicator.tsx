import React from "react";
import { WifiOff } from "lucide-react";
import { useOnlineStatus } from "../hooks/usePWAInstall";

export const OfflineIndicator: React.FC = () => {
  const isOnline = useOnlineStatus();

  if (isOnline) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-4 left-4 z-[90] flex items-center gap-2 rounded-xl bg-[#7A3E00] border border-[#d4af37]/60 px-3.5 py-2 text-xs font-serif font-semibold text-[#FFFDF8] shadow-lg"
    >
      <WifiOff className="w-3.5 h-3.5 text-[#f3d999] shrink-0" />
      <span>Offline Mode — Reading from cached scriptures.</span>
    </div>
  );
};
