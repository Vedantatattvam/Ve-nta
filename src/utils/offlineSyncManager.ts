import corpusManifest from "../data/corpusManifest.json";
import { syncPendingFirestoreWrites } from "../firebase";

const CORPUS_CACHE_NAME = "vedanta-corpus-cache";
const FONT_CACHE_NAME = "google-fonts-cache";
const SYNC_VERSION_KEY = "vedanta_offline_sync_meta_v1";

const STATIC_CORPUS_FILES = [
  "acamanopanisad.txt",
  "acyutastakam.txt",
  "advaitamakaranda.txt",
  "advaitanubhuti.txt",
  "advaitapancaratnam.txt",
  "advaitarasamanjari.txt",
  "advaitasiddhi.txt",
  "aitareyopanisad.txt",
  "anandalahari.txt",
  "anatmasrivigarhana.txt",
  "anirvan-buddhiyoga.txt",
  "anirvan-veda-mimamsa.txt",
  "anubhasya.txt",
  "aparokshanubhuti.txt",
  "atmabodha.txt",
  "aurobindo-life-divine.txt",
  "bhagavadgita.txt",
  "bhagavanmanasapuja.txt",
  "bhavanibhujangam.txt",
  "brahmasutra-saktabhasya.txt",
  "brahmasutra.txt",
  "brhadaranyakopanisad.txt",
  "caitanyacandramrtam.txt",
  "chandogyopanisad.txt",
  "chinmayananda-holy-geeta.txt",
  "daksinamurti-upasakanam.txt",
  "dasasloki.txt",
  "dasaslokistuti.txt",
  "devibhujangastotram.txt",
  "devicatussastyupacarapujastotram.txt",
  "dhanyastakam.txt",
  "drgdrsyaviveka.txt",
  "ganesabhujangam.txt",
  "ganesapancaratnam.txt",
  "gauridasakam.txt",
  "govindastakam.txt",
  "hanumatpancaratnam.txt",
  "haristuti.txt",
  "isopanisad.txt",
  "jivanmuktanandalahari.txt",
  "jivanmuktiviveka.txt",
  "kalyanavrstistava.txt",
  "kathopanisad.txt",
  "kaupinapancakam.txt",
  "kc-bhattacharya-subject-freedom.txt",
  "kenopanisad.txt",
  "krsnastakam.txt",
  "lakshminrsimhakarunarasastotram.txt",
  "lakshminrsimhapancaratnam.txt",
  "lalitavadanaravindam.txt",
  "mahavakyam.txt",
  "mandukyopanisad.txt",
  "mantramatrkapuspamalastava.txt",
  "mohamudgara.txt",
  "mundakopanisad.txt",
  "naiskarmyasiddhi.txt",
  "navaratnamalika.txt",
  "nigamananda-vedanta-viveka.txt",
  "nirgunamanasapuja.txt",
  "nirvanamanjari.txt",
  "nirvanasatkam.txt",
  "nyayamrta.txt",
  "pancadasi.txt",
  "pandurangastakam.txt",
  "prasnopanisad.txt",
  "radhakrishnan-idealist-view.txt",
  "ramabhujangaprayatastotram.txt",
  "ramana-ulladu-narpadu.txt",
  "saundaryalahari.txt",
  "siddhantaratna.txt",
  "sribhasya.txt",
  "subrahmanyabhujangam.txt",
  "swaminarayan-brahmasutra-bhashyam.txt",
  "swaminarayan-gita-bhashyam.txt",
  "swaminarayan-siddhanta-sudha.txt",
  "swaminarayan-upanishad-bhashyam.txt",
  "taittiriyopanisad.txt",
  "taptacakrankanavidhvamsanam.txt",
  "tattvabodha.txt",
  "tattvopadesa.txt",
  "tripurasundarimanasapujastotram.txt",
  "tripurasundarivedapadastotram.txt",
  "tripurasundaryastakam.txt",
  "upadesasahasri.txt",
  "upadhikhandana.txt",
  "vachanamrut.txt",
  "vedanta-parijata-saurabha.txt",
  "vedantaparibhasa.txt",
  "vedantasara.txt",
  "vijnana-vedanta-infinite-paths.txt",
  "visnubhujangaprayatastotram.txt",
  "visnupadadikesantastotram.txt",
  "visnutattvavinirnaya.txt",
  "vivekacudamani.txt",
  "vivekananda-practical-vedanta.txt",
  "yatindramatadipika.txt",
];

export interface OfflineSyncState {
  status: "idle" | "syncing" | "synced" | "offline";
  cachedCount: number;
  totalCount: number;
  lastSyncedAt: number | null;
  justReconnected: boolean;
}

const manifestUrls = Object.values(
  corpusManifest as Record<string, { url?: string }>
)
  .map((entry) => entry.url)
  .filter((u): u is string => Boolean(u));

const ALL_CORPUS_URLS = Array.from(
  new Set([
    ...STATIC_CORPUS_FILES.map((name) => `/assets/corpus/${name}`),
    ...manifestUrls,
  ])
);

let currentState: OfflineSyncState = {
  status:
    typeof navigator !== "undefined" && navigator.onLine === false
      ? "offline"
      : "idle",
  cachedCount: 0,
  totalCount: ALL_CORPUS_URLS.length,
  lastSyncedAt: null,
  justReconnected: false,
};

const listeners = new Set<(state: OfflineSyncState) => void>();
let syncInFlight: Promise<void> | null = null;
let initialized = false;
let wasOffline =
  typeof navigator !== "undefined" ? navigator.onLine === false : false;
let reconnectBannerTimer: number | null = null;

function notify() {
  for (const listener of listeners) {
    listener({ ...currentState });
  }
}

function setState(partial: Partial<OfflineSyncState>) {
  currentState = { ...currentState, ...partial };
  notify();
}

export function getOfflineSyncState(): OfflineSyncState {
  return { ...currentState };
}

export function subscribeOfflineSyncState(
  cb: (state: OfflineSyncState) => void
): () => void {
  listeners.add(cb);
  cb({ ...currentState });
  return () => {
    listeners.delete(cb);
  };
}

function readCachedSyncMeta(): { count: number; syncedAt: number } | null {
  try {
    const raw = localStorage.getItem(SYNC_VERSION_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (
      parsed &&
      typeof parsed.count === "number" &&
      typeof parsed.syncedAt === "number"
    ) {
      return parsed;
    }
  } catch {
    // ignore storage access issues
  }
  return null;
}

function writeCachedSyncMeta(count: number) {
  try {
    localStorage.setItem(
      SYNC_VERSION_KEY,
      JSON.stringify({ count, syncedAt: Date.now() })
    );
  } catch {
    // ignore storage quota errors
  }
}

async function warmFontStylesheets(): Promise<void> {
  if (typeof window === "undefined" || !("caches" in window)) return;
  try {
    const cache = await caches.open(FONT_CACHE_NAME);
    const links = Array.from(
      document.querySelectorAll<HTMLLinkElement>('link[rel="stylesheet"]')
    )
      .map((l) => l.href)
      .filter((href) => href.startsWith("https://fonts.googleapis.com/"));

    for (const href of links) {
      const existing = await cache.match(href);
      if (!existing) {
        try {
          const res = await fetch(href, { mode: "cors" });
          if (res.ok) {
            await cache.put(href, res);
          }
        } catch {
          // ignore offline or font fetch failure
        }
      }
    }
  } catch {
    // ignore cache storage errors
  }
}

export async function runOfflineSync(forceCheck = false): Promise<void> {
  if (typeof window === "undefined") return;
  if (navigator.onLine === false) {
    setState({ status: "offline", justReconnected: false });
    return;
  }
  if (syncInFlight) return syncInFlight;

  syncInFlight = (async () => {
    try {
      await syncPendingFirestoreWrites();
      window.dispatchEvent(new CustomEvent("vedanta:online-sync"));

      if (!("caches" in window)) {
        setState({
          status: "synced",
          lastSyncedAt: Date.now(),
        });
        return;
      }

      const cache = await caches.open(CORPUS_CACHE_NAME);
      const cachedRequests = await cache.keys();
      const cachedPathSet = new Set(
        cachedRequests.map((req) => {
          try {
            return new URL(req.url).pathname;
          } catch {
            return req.url;
          }
        })
      );

      const missingUrls = ALL_CORPUS_URLS.filter((u) => !cachedPathSet.has(u));
      let cachedCount = ALL_CORPUS_URLS.length - missingUrls.length;

      if (missingUrls.length === 0 && !forceCheck) {
        const meta = readCachedSyncMeta();
        setState({
          status: "synced",
          cachedCount: ALL_CORPUS_URLS.length,
          totalCount: ALL_CORPUS_URLS.length,
          lastSyncedAt: meta?.syncedAt || Date.now(),
        });
        void warmFontStylesheets();
        return;
      }

      setState({
        status: "syncing",
        cachedCount,
        totalCount: ALL_CORPUS_URLS.length,
      });

      const BATCH_SIZE = 4;
      for (let i = 0; i < missingUrls.length; i += BATCH_SIZE) {
        if (navigator.onLine === false) {
          setState({ status: "offline", cachedCount });
          return;
        }
        const batch = missingUrls.slice(i, i + BATCH_SIZE);
        await Promise.all(
          batch.map(async (url) => {
            try {
              const res = await fetch(url, { cache: "default" });
              if (res.ok) {
                await cache.put(url, res);
                cachedCount++;
              }
            } catch {
              // skip on transient network loss; next online cycle catches remaining
            }
          })
        );
        setState({ cachedCount });
      }

      await warmFontStylesheets();

      const now = Date.now();
      writeCachedSyncMeta(cachedCount);
      setState({
        status: "synced",
        cachedCount,
        totalCount: ALL_CORPUS_URLS.length,
        lastSyncedAt: now,
      });
    } finally {
      syncInFlight = null;
    }
  })();

  return syncInFlight;
}

export function initOfflineAutoSync(): void {
  if (typeof window === "undefined" || initialized) return;
  initialized = true;

  const scheduleWarmSync = (delayMs = 1200) => {
    const start = () => {
      void runOfflineSync();
    };
    const ric = (window as unknown as {
      requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => void;
    }).requestIdleCallback;
    if (typeof ric === "function") {
      setTimeout(() => ric(start, { timeout: 3000 }), delayMs);
    } else {
      setTimeout(start, delayMs);
    }
  };

  if (navigator.onLine === false) {
    wasOffline = true;
    setState({ status: "offline" });
  } else {
    scheduleWarmSync(1200);
  }

  window.addEventListener("offline", () => {
    wasOffline = true;
    if (reconnectBannerTimer !== null) {
      window.clearTimeout(reconnectBannerTimer);
      reconnectBannerTimer = null;
    }
    setState({ status: "offline", justReconnected: false });
  });

  window.addEventListener("online", () => {
    const cameFromOffline = wasOffline;
    wasOffline = false;
    setState({
      status: "syncing",
      justReconnected: cameFromOffline,
    });
    void runOfflineSync(true).then(() => {
      if (cameFromOffline) {
        setState({ justReconnected: true });
        if (reconnectBannerTimer !== null) {
          window.clearTimeout(reconnectBannerTimer);
        }
        reconnectBannerTimer = window.setTimeout(() => {
          setState({ justReconnected: false });
          reconnectBannerTimer = null;
        }, 3500);
      }
    });
  });

  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "visible" && navigator.onLine !== false) {
      void syncPendingFirestoreWrites();
      window.dispatchEvent(new CustomEvent("vedanta:online-sync"));
    }
  });
}
