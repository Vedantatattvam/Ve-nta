import React, { useEffect, useState } from "react";
import { CheckCircle2, RefreshCw, WifiOff } from "lucide-react";
import { useOnlineStatus } from "../hooks/usePWAInstall";
import {
  OfflineSyncState,
  getOfflineSyncState,
  subscribeOfflineSyncState,
} from "../utils/offlineSyncManager";

export const OfflineIndicator: React.FC = () => {
  const isOnline = useOnlineStatus();
  const [syncState, setSyncState] = useState<OfflineSyncState>(() =>
    getOfflineSyncState()
  );

  useEffect(() => {
    return subscribeOfflineSyncState(setSyncState);
  }, []);

  if (!isOnline || syncState.status === "offline") {
    return (
      <div
        role="status"
        aria-live="polite"
        className="fixed bottom-4 left-4 z-[90] flex items-center gap-2 rounded-xl bg-[#7A3E00] border border-[#d4af37]/60 px-3.5 py-2 text-xs font-serif font-semibold text-[#FFFDF8] shadow-lg"
      >
        <WifiOff className="w-3.5 h-3.5 text-[#f3d999] shrink-0" />
        <span>
          Offline Mode — Reading from cached scriptures &amp; local database.
        </span>
      </div>
    );
  }

  if (syncState.justReconnected) {
    const isSyncing = syncState.status === "syncing";
    return (
      <div
        role="status"
        aria-live="polite"
        className="fixed bottom-4 left-4 z-[90] flex items-center gap-2 rounded-xl bg-[#1f5132] border border-[#88c999]/60 px-3.5 py-2 text-xs font-serif font-semibold text-[#FFFDF8] shadow-lg"
      >
        {isSyncing ? (
          <RefreshCw className="w-3.5 h-3.5 text-[#c7f0d2] shrink-0 animate-spin" />
        ) : (
          <CheckCircle2 className="w-3.5 h-3.5 text-[#c7f0d2] shrink-0" />
        )}
        <span>
          {isSyncing
            ? "Back Online — Synchronizing changes & texts…"
            : "Synchronized — Ready for offline reading."}
        </span>
      </div>
    );
  }

  return null;
};
