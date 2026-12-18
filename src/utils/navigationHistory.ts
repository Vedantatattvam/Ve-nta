import { TabType } from "../types";
import {
  buildTextPath,
  resolveLegacyReaderIdentifiers,
  resolveTextPathToState,
} from "../lib/versePermalink";

export interface AppNavState {
  tab: TabType;
  subTab?: "comparative" | "qa";
  subView?: "catalog" | "reader" | "compare" | "commentary";
  textId?: string;
  chapterId?: string;
  verseId?: string;
  compareLeftId?: string;
  compareRightId?: string;
  commentaryId?: string;
  scholarId?: number;
  thinkerId?: string;
  paramparaId?: string;
  searchQuery?: string;
  isSideNavOpen?: boolean;
  isGlossaryOpen?: boolean;
  timestamp?: number;
}

const GRANTHA_NAMES: Record<string, string> = {
  isopanisad: "Īśāvāsyopaniṣad",
  kenopanisad: "Kenopaniṣad",
  kathopanisad: "Kaṭhopaniṣad",
  prasnopanisad: "Praśnopaniṣad",
  mundakopanisad: "Muṇḍakopaniṣad",
  mandukyopanisad: "Māṇḍūkyopaniṣad & Kārikā",
  aitareyopanisad: "Aitareyopaniṣad",
  taittiriyopanisad: "Taittirīyopaniṣad",
  chandogyopanisad: "Chāndogyopaniṣad",
  brhadaranyakopanisad: "Bṛhadāraṇyakopaniṣad",
  acamanopanisad: "Ācamanopaniṣad",
  brahmasutra: "Brahmasūtrāṇi",
  "brahmasutra-saktabhasya": "Śāktabhāṣyam",
  bhagavadgita: "Śrīmadbhagavadgītā",
  tattvabodha: "Tattvabodhaḥ",
  mahavakyam: "Mahāvākyam (Nivṛttibhāṣyam)",
  advaitamakaranda: "Advaita-Makarandaḥ",
  advaitarasamanjari: "Advaita-Rasamañjarī",
  advaitapancaratnam: "Advaita Pañcaratnam",
  ganesapancaratnam: "Śrī Gaṇeśa Pañcaratnam",
  kaupinapancakam: "Kaupīnapañcakam",
  jivanmuktanandalahari: "Jīvanmuktānandalaharī",
  dasaslokistuti: "Daśaślokīstutiḥ",
  dhanyastakam: "Dhanyāṣṭakam",
  nirgunamanasapuja: "Nirguṇamānasapūjā",
  nirvanamanjari: "Nirvāṇamañjarī",
  nirvanasatkam: "Nirvāṇaṣaṭkam",
  subrahmanyabhujangam: "Subrahmaṇyabhujaṅgam",
  ganesabhujangam: "Gaṇeśabhujaṅgam",
  bhavanibhujangam: "Bhavānībhujaṅgam",
  devibhujangastotram: "Devībhujaṅgastotram",
  devicatussastyupacarapujastotram: "Devīcatuḥṣaṣṭyupacārapūjāstotram",
  gauridasakam: "Gaurīdaśakam",
  kalyanavrstistava: "Kalyāṇavṛṣṭistavaḥ",
  lalitavadanaravindam: "Lalitāvadanāravindam",
  mantramatrkapuspamalastava: "Mantramātṛkāpuṣpamālāstavaḥ",
  navaratnamalika: "Navaratnamālikā",
  saundaryalahari: "Saundaryalaharī",
  tripurasundaryastakam: "Tripurasundaryaṣṭakam",
  tripurasundarimanasapujastotram: "Tripurasundarīmānasapūjāstotram",
  tripurasundarivedapadastotram: "Tripurasundarīvedapādastotram",
  anandalahari: "Ānandalaharī (20 vv.)",
  acyutastakam: "Acyutāṣṭakam",
  bhagavanmanasapuja: "Bhagavanmānasapūjā",
  govindastakam: "Govindāṣṭakam",
  hanumatpancaratnam: "Hanumatpañcaratnam",
  haristuti: "Haristutiḥ (Harimīḍe)",
  krsnastakam: "Kṛṣṇāṣṭakam",
  lakshminrsimhakarunarasastotram: "Lakṣmīnṛsiṁhakaruṇārasastotram",
  lakshminrsimhapancaratnam: "Lakṣmīnṛsiṁha Pañcaratnam",
  mohamudgara: "Mohamudgaraḥ (Bhaja Govindam)",
  pandurangastakam: "Pāṇḍuraṅgāṣṭakam",
  visnupadadikesantastotram: "Viṣṇupādādikeśāntastotram",
  ramabhujangaprayatastotram: "Śrī Rāmabhujaṅgaprayātastotram",
  visnubhujangaprayatastotram: "Śrī Viṣṇubhujaṅgaprayātastotram",
  "daksinamurti-upasakanam": "Śrī Dakṣiṇāmūrtistotram (Upāsakānām)",
  advaitanubhuti: "Advaitānubhūtiḥ",
  anatmasrivigarhana: "Anātmaśrīvigarhaṇaprakaraṇam",
  aparokshanubhuti: "Aparokṣānubhūtiḥ",
  atmabodha: "Ātmabodhaḥ",
  upadesasahasri: "Upadeśasāhasrī (Gadyaprabandhaḥ)",
  tattvopadesa: "Tattvopadeśaḥ",
  dasasloki: "Daśaślokī",
  naiskarmyasiddhi: "Naiṣkarmyasiddhiḥ",
  vedantasara: "Vedāntasāraḥ",
  jivanmuktiviveka: "Jīvanmuktivivekaḥ",
  pancadasi: "Pañcadaśī",
  drgdrsyaviveka: "Dṛgdṛśyavivekaḥ",
  vedantaparibhasa: "Vedānta-Paribhāṣā",
  advaitasiddhi: "Advaitasiddhiḥ",
  taptacakrankanavidhvamsanam: "Taptacakrāṅkanavidhvaṁsanam",
  vivekacudamani: "Vivekacūḍāmaṇiḥ",
  sribhasya: "Śrībhāṣyam",
  yatindramatadipika: "Yatīndramatadīpikā",
  upadhikhandana: "Upādhikhaṇḍanam",
  visnutattvavinirnaya: "Viṣṇutattvavinirṇayaḥ",
  nyayamrta: "Nyāyāmṛtam",
  anubhasya: "Aṇubhāṣyam",
  "vedanta-parijata-saurabha": "Vedānta-Pārijāta-Saurabham",
  caitanyacandramrtam: "Caitanyacandrāmṛtam",
  siddhantaratna: "Siddhāntaratnam",
  "vivekananda-practical-vedanta": "Practical Vedānta",
  "aurobindo-life-divine": "The Life Divine",
  "ramana-ulladu-narpadu": "Uḷḷadu Nāṟpadu",
  "chinmayananda-holy-geeta": "The Holy Geeta",
  "radhakrishnan-idealist-view": "An Idealist View of Life",
  "swaminarayan-brahmasutra-bhashyam": "Svāminārāyaṇa Brahmasūtra Bhāṣyam",
  "swaminarayan-upanishad-bhashyam": "Svāminārāyaṇa Upaniṣad Bhāṣyam",
  "swaminarayan-gita-bhashyam": "Svāminārāyaṇa Gītā Bhāṣyam",
  "swaminarayan-siddhanta-sudha": "Svāminārāyaṇa Siddhānta Sudhā",
  vachanamrut: "Vacanāmṛtam",
  "vijnana-vedanta-infinite-paths": "Infinite Paths to Infinite Reality",
  "anirvan-veda-mimamsa": "Veda Mīmāṁsā",
  "anirvan-buddhiyoga": "Buddhiyoga of the Gītā & Other Essays",
  "kc-bhattacharya-subject-freedom": "The Subject as Freedom",
  "nigamananda-vedanta-viveka": "Vedānta Viveka",
};

export function getFriendlyPageTitle(state: AppNavState): string {
  if (state.tab === "mapping") {
    if (state.subView === "reader" && state.textId) {
      const name = GRANTHA_NAMES[state.textId] || state.textId;
      return `Reader: ${name}`;
    }
    if (state.subView === "compare") {
      return "Comparative Grantha View";
    }
    if (state.subView === "commentary") {
      return `Commentary Exegesis: ${state.commentaryId === "shaktibhashya" ? "Śāktabhāṣyam" : (state.commentaryId || "Commentary")}`;
    }
    return "Granthasāraṇī (Canon)";
  }

  if (state.tab === "home") {
    return "vedāntatattvaṁ";
  }

  if (state.tab === "tree") {
    if (state.subView === "reader" && state.textId) {
      const name = GRANTHA_NAMES[state.textId] || state.textId;
      return `Reader: ${name}`;
    }
    return "Paramparā Knowledge Tree";
  }

  if (state.tab === "comparative_council" || state.tab === "comparative" || state.tab === "qa" || state.tab === "sastrartha") {
    if (state.subTab === "qa" || state.tab === "qa" || state.tab === "sastrartha") {
      return "Śāstrārtha Inquiry (Q&A)";
    }
    return "Comparative Council";
  }

  if (state.tab === "bengal_vedanta") {
    if (state.scholarId) {
      return `Bengal Scholar #${state.scholarId}`;
    }
    return "Bengal Vedānta Heritage";
  }

  if (state.tab === "early_vedanta") {
    if (state.thinkerId) {
      return `Early Vedānta: ${state.thinkerId}`;
    }
    return "Early Vedānta & Pre-Śaṅkara";
  }

  if (state.tab === "translation") {
    return "Precision Translation";
  }

  if (state.tab === "ocr") {
    return "Manuscript OCR Correction";
  }

  if (state.tab === "bharatiya_lipi") {
    return "Bharatiya Lipi & Typography";
  }

  if (state.tab === "proofread") {
    return "My History & Proofreading";
  }

  if (state.tab === "about_us") {
    return "About vedāntatattvaṁ";
  }

  if (state.tab === "admin") {
    return "Review Dashboard & Queue";
  }

  if (state.tab === "reviewer_guide") {
    return "Reviewer Guide";
  }

  if (state.tab === "reviewers") {
    return "Reviewers & Acknowledgements";
  }

  return "vedāntatattvaṁ";
}

/**
 * Converts an AppNavState to a standard URL hash string (for non-verse views)
 */
export function stateToHash(state: AppNavState): string {
  const parts: string[] = [];
  const tab = state.tab || "home";
  parts.push(tab);

  const params = new URLSearchParams();

  if (state.subTab && state.subTab !== "comparative") {
    params.set("subtab", state.subTab);
  }
  if (state.subView && state.subView !== "catalog") {
    params.set("view", state.subView);
  }
  if (state.textId) {
    params.set("text", state.textId);
  }
  if (state.chapterId) {
    params.set("ch", state.chapterId);
  }
  if (state.verseId) {
    params.set("v", state.verseId);
  }
  if (state.compareLeftId) {
    params.set("left", state.compareLeftId);
  }
  if (state.compareRightId) {
    params.set("right", state.compareRightId);
  }
  if (state.commentaryId) {
    params.set("comm", state.commentaryId);
  }
  if (state.scholarId) {
    params.set("scholar", String(state.scholarId));
  }
  if (state.thinkerId) {
    params.set("thinker", state.thinkerId);
  }
  if (state.paramparaId && state.paramparaId !== "all") {
    params.set("parampara", state.paramparaId);
  }
  if (state.searchQuery) {
    params.set("q", state.searchQuery);
  }

  const queryStr = params.toString();
  return `#/${parts.join("/")}${queryStr ? `?${queryStr}` : ""}`;
}

/**
 * Converts an AppNavState to the canonical browser URL:
 *   - Every verse/text reader state uses a real path: /text/{textId}/{sectionNumber}/{verseNumber}
 *   - Home uses / (or /#/home)
 *   - Other tools reset pathname to / before applying hash
 */
export function stateToUrl(state: AppNavState): string {
  if (
    (state.tab === "mapping" || state.tab === "tree") &&
    state.subView === "reader" &&
    state.textId
  ) {
    return buildTextPath(state.textId, state.chapterId, state.verseId);
  }
  if (state.tab === "admin") {
    return "/admin";
  }
  if (state.tab === "reviewer_guide") {
    return "/reviewer-guide";
  }
  if (state.tab === "reviewers") {
    return "/reviewers";
  }
  if (state.tab === "home") {
    return "/";
  }
  return `/${stateToHash(state)}`;
}

/**
 * Parses a URL hash string into an AppNavState
 */
export function parseHash(hashStr: string = window.location.hash): AppNavState {
  const clean = (hashStr || "").replace(/^#\/?/, "").trim();
  if (!clean) {
    return { tab: "home" };
  }

  const [pathPart, queryPart] = clean.split("?");
  const pathSegments = pathPart.split("/").filter(Boolean);

  let tab: TabType = "home";
  const validTabs: TabType[] = [
    "home",
    "tree",
    "mapping",
    "bengal_vedanta",
    "early_vedanta",
    "bharatiya_lipi",
    "comparative_council",
    "comparative",
    "translation",
    "qa",
    "ocr",
    "sastrartha",
    "proofread",
    "about_us",
    "admin",
    "reviewer_guide",
    "reviewers",
  ];

  if (pathSegments.length > 0 && validTabs.includes(pathSegments[0] as TabType)) {
    tab = pathSegments[0] as TabType;
  }

  // Normalize legacy tab aliases
  if (tab === "comparative" || tab === "qa" || tab === "sastrartha") {
    const subTab = (tab === "qa" || tab === "sastrartha") ? "qa" : "comparative";
    tab = "comparative_council";
    return {
      tab,
      subTab,
      subView: "catalog",
    };
  }

  const result: AppNavState = { tab, subView: "catalog" };

  if (queryPart) {
    const params = new URLSearchParams(queryPart);
    if (params.get("subtab") === "qa" || params.get("subtab") === "comparative") {
      result.subTab = params.get("subtab") as "comparative" | "qa";
    }
    const view = params.get("view");
    if (view === "reader" || view === "compare" || view === "commentary" || view === "catalog") {
      result.subView = view;
    }
    if (params.get("text")) result.textId = params.get("text")!;
    if (params.get("ch")) result.chapterId = params.get("ch")!;
    if (params.get("v")) result.verseId = params.get("v")!;
    if (params.get("left")) result.compareLeftId = params.get("left")!;
    if (params.get("right")) result.compareRightId = params.get("right")!;
    if (params.get("comm")) result.commentaryId = params.get("comm")!;
    if (params.get("scholar")) {
      const parsed = parseInt(params.get("scholar")!, 10);
      if (!isNaN(parsed)) result.scholarId = parsed;
    }
    if (params.get("thinker")) result.thinkerId = params.get("thinker")!;
    if (params.get("parampara")) result.paramparaId = params.get("parampara")!;
    if (params.get("q")) result.searchQuery = params.get("q")!;
  }

  // Handle shorthand path like #/mapping/reader/brahmasutra or #/mapping/reader/brahmasutra/1/1.1.1
  if (pathSegments.length > 1) {
    const second = pathSegments[1];
    if (second === "reader" || second === "compare" || second === "commentary") {
      result.subView = second;
    }
    if (pathSegments.length > 2) {
      result.textId = pathSegments[2];
    }
  }

  if (result.textId && result.subView === "catalog") {
    result.subView = "reader";
  }

  return result;
}

/**
 * Parses the full browser location (real /text/... pathname, legacy ?query=, or legacy #/... hash).
 * Always upgrades legacy reader URLs or incomplete /text/{id} paths to canonical /text/{textId}/{sectionNumber}/{verseNumber}.
 */
export function parseCurrentLocation(): AppNavState {
  if (typeof window === "undefined") {
    return { tab: "home" };
  }

  const pathname = window.location.pathname || "/";
  const search = window.location.search || "";
  const hash = window.location.hash || "";

  // 1a. Real moderation & public reviewer routes: /admin, /reviewer-guide, /reviewers
  const cleanPath = pathname.replace(/\/+$/, "") || "/";
  if (cleanPath === "/admin") {
    return { tab: "admin" };
  }
  if (cleanPath === "/reviewer-guide") {
    return { tab: "reviewer_guide" };
  }
  if (cleanPath === "/reviewers") {
    return { tab: "reviewers" };
  }

  // 1b. Real verse/text path: /text/{textId}/{sectionNumber?}/{verseNumber?}
  if (/^\/text\//i.test(pathname)) {
    const resolved = resolveTextPathToState(pathname);
    if (resolved) {
      return {
        tab: "mapping",
        subView: "reader",
        textId: resolved.textId,
        chapterId: resolved.chapterId,
        verseId: resolved.verseId,
      };
    }
  }

  // 2. Legacy query string form: /?view=reader&text=kenopanisad&ch=...&v=...
  if (search) {
    const params = new URLSearchParams(search);
    const textParam = params.get("text");
    const viewParam = params.get("view");
    if (textParam && (!viewParam || viewParam === "reader")) {
      const resolved = resolveLegacyReaderIdentifiers({
        textId: textParam,
        chapterId: params.get("ch") || undefined,
        verseId: params.get("v") || undefined,
        verseRef: params.get("ref") || undefined,
      });
      return {
        tab: "mapping",
        subView: "reader",
        textId: resolved.textId,
        chapterId: resolved.chapterId,
        verseId: resolved.verseId,
      };
    }
  }

  // 3. Legacy hash URL (including /#/mapping?view=reader&text=..., /#/mapping/reader/..., etc.)
  const hashState = parseHash(hash);
  if ((hashState.subView === "reader" || hashState.textId) && hashState.textId) {
    const refMatch = hash.match(/[?&]ref=([^&#]+)/);
    const resolved = resolveLegacyReaderIdentifiers({
      textId: hashState.textId,
      chapterId: hashState.chapterId,
      verseId: hashState.verseId,
      verseRef: refMatch ? decodeURIComponent(refMatch[1]) : undefined,
    });
    return {
      ...hashState,
      tab: "mapping",
      subView: "reader",
      textId: resolved.textId,
      chapterId: resolved.chapterId,
      verseId: resolved.verseId,
    };
  }

  return hashState;
}

/**
 * Pushes a new state to window.history and updates the URL (real path for verses)
 */
export function pushNavHistory(state: AppNavState): void {
  const newUrl = stateToUrl(state);
  const currentUrl =
    `${window.location.pathname || "/"}${window.location.search || ""}${window.location.hash || ""}`;

  if (newUrl === currentUrl) {
    window.history.replaceState({ ...state, timestamp: Date.now() }, "", newUrl);
    return;
  }

  window.history.pushState({ ...state, timestamp: Date.now() }, "", newUrl);
}

/**
 * Replaces the current state in window.history (used for redirects & live verse tracking)
 */
export function replaceNavHistory(state: AppNavState): void {
  const newUrl = stateToUrl(state);
  window.history.replaceState({ ...state, timestamp: Date.now() }, "", newUrl);
}

