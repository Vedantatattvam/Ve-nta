import { TextEntry } from "../types";
import rawManifest from "./corpusManifest.json";

export interface CatalogCriticalEdition {
  editors: string;
  publisher: string;
  place: string;
  year: string;
  pages?: string;
}

export interface CatalogSectionPointer {
  label: string;
  sanskritLabel?: string;
  marker: string;
  lineHint: number;
  chapterId?: string;
  verseCount?: number;
}

export interface FullTextBookPointer {
  url: string;
  editionTitle: string;
  languageLabel: string;
  sizeLabel: string;
  lineCount: number;
  chapterCount?: number;
  verseCount?: number;
  sections: CatalogSectionPointer[];
  warnings?: string[];
}

export interface CuratedExcerpt {
  /** Normalized reference key, e.g. "1.1", "Chapter 1.1", "2.47", "1" */
  ref: string;
  title?: string;
  mulaSanskrit?: string;
  mulaIast?: string;
  translation?: string;
  note: string;
}

export interface LibraryCatalogRecord {
  // Identifiers
  id: string;
  accessionNumber: string;
  isbn?: string;
  issn?: string;
  doi?: string;
  ark: string;
  wikidataQid?: string;
  ddc: string;
  udc: string;
  lcshSubjects: string[];
  keywords: string[];

  // Bibliographic & Provenance fields
  title: string;
  originalScriptTitle: string;
  transliteratedTitle: string;
  author: string;
  authorDates: string;
  dateLabel: string;
  era: string;
  region: string;
  tradition: string;
  holdingInstitution: string;
  license: string;
  abstract: string;
  criticalEdition: CatalogCriticalEdition;

  // Full-text static corpus pointer (auto-populated from corpusManifest.json)
  fullTextBook?: FullTextBookPointer;

  // Optional curated excerpts keyed by ref for automatic passage enrichment
  curatedExcerpts?: CuratedExcerpt[];
}

interface ManifestEntry {
  url: string;
  editionTitle: string;
  languageLabel: string;
  sizeBytes: number;
  sizeLabel: string;
  lineCount: number;
  chapterCount: number;
  verseCount: number;
  sections: CatalogSectionPointer[];
  warnings?: string[];
}

const CORPUS_MANIFEST = rawManifest as Record<string, ManifestEntry>;

type CuratedOverride = Partial<Omit<LibraryCatalogRecord, "id" | "fullTextBook">>;

/**
 * Curated Indological & archival metadata overrides for canonical works.
 * Includes verified Wikidata QIDs, Dewey/UDC class numbers, LCSH headings,
 * standard critical editions, and curated scholarly excerpt annotations.
 */
export const CURATED_CATALOG_OVERRIDES: Record<string, CuratedOverride> = {
  bhagavadgita: {
    accessionNumber: "VT-SMR-0001",
    isbn: "978-81-208-0377-0",
    ark: "ark:/82340/vt.smr.bhagavadgita",
    wikidataQid: "Q8268",
    ddc: "294.5924",
    udc: "233-252",
    lcshSubjects: [
      "Bhagavadgītā -- Criticism, interpretation, etc.",
      "Hindu philosophy",
      "Vedanta",
      "Yoga",
    ],
    keywords: ["Prasthānatrayī", "Smṛti-prasthāna", "Niṣkāma Karma", "Bhakti", "Jñāna", "Mahābhārata"],
    originalScriptTitle: "श्रीमद्भगवद्गीता",
    author: "Kṛṣṇa Dvaipāyana Vyāsa (Mahābhārata Bhīṣmaparvan)",
    authorDates: "Classical Antiquity (trad. c. 3100 BCE; critical c. 400 BCE–200 CE)",
    dateLabel: "c. 400 BCE – 200 CE (Critical Stratigraphy)",
    era: "Epic / Classical Antiquity",
    region: "Kurukṣetra / Āryāvarta (Northern India)",
    tradition: "Pan-Vedāntic Smṛti-Prasthāna (Advaita, Viśiṣṭādvaita, Dvaita, Acintya, Śuddhādvaita)",
    holdingInstitution: "Vedāntatattvam Digital Archive (Critical text collated with BORI Poona edition)",
    license: "Public Domain Sanskrit Text (CC0 1.0) / Editorial Apparatus CC BY-SA 4.0",
    criticalEdition: {
      editors: "Shripad Krishna Belvalkar (BORI Critical Edition)",
      publisher: "Bhandarkar Oriental Research Institute",
      place: "Poona (Pune)",
      year: "1945",
      pages: "xxxii, 108 + critical apparatus",
    },
    curatedExcerpts: [
      {
        ref: "1.1",
        title: "Dharmakṣetre Kurukṣetre",
        note: "Opening inquiry of Dhṛtarāṣṭra framing the battlefield simultaneously as the historical plain of the Kurus and the ethical field of dharma.",
      },
      {
        ref: "2.47",
        title: "Karmaṇy evādhikāras te",
        note: "Locus classicus of Niṣkāma Karma-yoga: agency pertains exclusively to righteous action, never to proprietary claim over fruits.",
      },
      {
        ref: "18.66",
        title: "Carama-śloka (Sarvadharmān parityajya)",
        note: "Final climactic verse variously interpreted by Śaṅkara (renunciation of all karmas in favor of non-dual jñāna), Rāmānuja (prapatti / unconditional surrender), and Madhva (devotion grounded in knowledge of Viṣṇu's supremacy).",
      },
    ],
  },
  brahmasutrani: {
    accessionNumber: "VT-NYA-0001",
    ark: "ark:/82340/vt.nya.brahmasutra",
    wikidataQid: "Q897262",
    ddc: "181.48",
    udc: "141.332(540)",
    lcshSubjects: [
      "Bādarāyaṇa. Brahmasūtra",
      "Vedanta -- Early works to 1800",
      "Brahman",
    ],
    keywords: ["Prasthānatrayī", "Nyāya-prasthāna", "Śārīrakamīmāṁsā", "Uttaramīmāṁsā", "555 Sūtras"],
    originalScriptTitle: "ब्रह्मसूत्राणि (वेदान्तदर्शनम्)",
    author: "Maharṣi Bādarāyaṇa",
    authorDates: "c. 200 BCE – 200 CE",
    dateLabel: "c. 200 BCE – 200 CE",
    era: "Sūtra Period",
    region: "India (Āryāvarta)",
    tradition: "Pan-Vedāntic Nyāya-Prasthāna",
    holdingInstitution: "Vedāntatattvam Digital Archive",
    license: "Public Domain Sanskrit Text (CC0 1.0) / Editorial Apparatus CC BY-SA 4.0",
    criticalEdition: {
      editors: "Narayana Ram Acharya (with Śāṅkarabhāṣya, Bhāmatī, Kalpataru, Parimala)",
      publisher: "Nirṇaya Sāgara Press",
      place: "Bombay (Mumbai)",
      year: "1948",
      pages: "1032",
    },
    curatedExcerpts: [
      {
        ref: "1.1.1",
        title: "Athāto brahmajijñāsā",
        note: "Inaugural sūtra (Catuḥsūtrī). Śaṅkara reads 'atha' as following sādhana-catuṣṭaya; Rāmānuja reads it as following Pūrva-mīmāṁsā inquiry.",
      },
      {
        ref: "1.1.2",
        title: "Janmādy asya yataḥ",
        note: "Taṭastha-lakṣaṇa (indicative definition) of Brahman grounded in Taittirīya Upaniṣad 3.1.1 as source of origin, sustenance, and dissolution.",
      },
    ],
  },
  isopanisad: {
    accessionNumber: "VT-SRU-0001",
    ark: "ark:/82340/vt.sru.isopanisad",
    wikidataQid: "Q851162",
    ddc: "294.59218",
    udc: "233-242.5",
    lcshSubjects: ["Upanishads. Īśopaniṣad", "Vedic literature", "Vedanta"],
    keywords: ["Mukhya Upaniṣad", "Śukla Yajurveda", "Vājasaneyi Saṁhitā 40", "Vidyā and Avidyā"],
    originalScriptTitle: "ईशावास्योपनिषत्",
    author: "Vedic Ṛṣi Dadhyaṅ Ātharvaṇa (Śukla Yajurveda, Kāṇva Śākhā)",
    authorDates: "Mid-1st Millennium BCE",
    dateLabel: "c. 6th – 4th Century BCE",
    era: "Vedic / Upaniṣadic Period",
    region: "Northern India (Videha / Kuru-Pañcāla)",
    tradition: "Śruti-Prasthāna (Śukla Yajurveda)",
    holdingInstitution: "Vedāntatattvam Digital Archive",
    license: "Public Domain (CC0 1.0) / Editorial Apparatus CC BY-SA 4.0",
    criticalEdition: {
      editors: "V. P. Limaye & R. D. Vadekar (Eighteen Principal Upaniṣads)",
      publisher: "Vaidika Saṁśodhana Maṇḍala",
      place: "Poona (Pune)",
      year: "1958",
      pages: "1–3 (Vol. 1)",
    },
    curatedExcerpts: [
      {
        ref: "1",
        title: "Īśā vāsyam idaṁ sarvam",
        note: "Unique among Mukhya Upaniṣads in standing directly within a Vedic Saṁhitā (VS 40); commands vision of the Lord pervading all mutable phenomena.",
      },
      {
        ref: "11",
        title: "Vidyāṁ cāvidyāṁ ca",
        note: "Celebrated reconciliation of karma/upāsanā ('avidyā') and liberating knowledge ('vidyā').",
      },
    ],
  },
  kenopanisad: {
    accessionNumber: "VT-SRU-0002",
    ark: "ark:/82340/vt.sru.kenopanisad",
    wikidataQid: "Q1138632",
    ddc: "294.59218",
    udc: "233-242.5",
    lcshSubjects: ["Upanishads. Kenopaniṣad", "Vedanta"],
    keywords: ["Sāmaveda", "Talavakāra Brāhmaṇa", "Umā Haimavatī", "Pratibodha-viditam"],
    originalScriptTitle: "केनोपनिषत्",
    author: "Talavakāra (Jaiminīya) Śākhā of Sāmaveda",
    authorDates: "Mid-1st Millennium BCE",
    dateLabel: "c. 6th – 4th Century BCE",
    era: "Vedic / Upaniṣadic Period",
    region: "Northern India",
    tradition: "Śruti-Prasthāna (Sāmaveda)",
    holdingInstitution: "Vedāntatattvam Digital Archive",
    license: "Public Domain (CC0 1.0)",
    criticalEdition: {
      editors: "V. P. Limaye & R. D. Vadekar",
      publisher: "Vaidika Saṁśodhana Maṇḍala",
      place: "Poona (Pune)",
      year: "1958",
      pages: "4–10 (Vol. 1)",
    },
  },
  kathopanisad: {
    accessionNumber: "VT-SRU-0003",
    ark: "ark:/82340/vt.sru.kathopanisad",
    wikidataQid: "Q720636",
    ddc: "294.59218",
    udc: "233-242.5",
    lcshSubjects: ["Upanishads. Kaṭhopaniṣad", "Death -- Religious aspects -- Hinduism"],
    keywords: ["Kṛṣṇa Yajurveda", "Naciketas", "Yama", "Śreyas and Preyas", "Ratha-kalpanā"],
    originalScriptTitle: "कठोपनिषत्",
    author: "Kaṭha Śākhā of Kṛṣṇa Yajurveda",
    authorDates: "Mid-1st Millennium BCE",
    dateLabel: "c. 5th – 3rd Century BCE",
    era: "Vedic / Upaniṣadic Period",
    region: "Northwestern / Northern India",
    tradition: "Śruti-Prasthāna (Kṛṣṇa Yajurveda)",
    holdingInstitution: "Vedāntatattvam Digital Archive",
    license: "Public Domain (CC0 1.0)",
    criticalEdition: {
      editors: "V. P. Limaye & R. D. Vadekar",
      publisher: "Vaidika Saṁśodhana Maṇḍala",
      place: "Poona (Pune)",
      year: "1958",
      pages: "11–27 (Vol. 1)",
    },
  },
  prasnopanisad: {
    accessionNumber: "VT-SRU-0004",
    ark: "ark:/82340/vt.sru.prasnopanisad",
    wikidataQid: "Q1321902",
    ddc: "294.59218",
    udc: "233-242.5",
    lcshSubjects: ["Upanishads. Praśnopaniṣad", "Prāṇa"],
    keywords: ["Atharvaveda", "Pippalāda", "Ṣaṭpraśna", "Prāṇa", "Ṣoḍaśakala Puruṣa"],
    originalScriptTitle: "प्रश्नोपनिषत्",
    author: "Pippalāda Śākhā of Atharvaveda",
    authorDates: "Mid-1st Millennium BCE",
    dateLabel: "c. 5th – 3rd Century BCE",
    era: "Vedic / Upaniṣadic Period",
    region: "Northern India",
    tradition: "Śruti-Prasthāna (Atharvaveda)",
    holdingInstitution: "Vedāntatattvam Digital Archive",
    license: "Public Domain (CC0 1.0)",
    criticalEdition: {
      editors: "V. P. Limaye & R. D. Vadekar",
      publisher: "Vaidika Saṁśodhana Maṇḍala",
      place: "Poona (Pune)",
      year: "1958",
      pages: "28–39 (Vol. 1)",
    },
  },
  mundakopanisad: {
    accessionNumber: "VT-SRU-0005",
    ark: "ark:/82340/vt.sru.mundakopanisad",
    wikidataQid: "Q1145676",
    ddc: "294.59218",
    udc: "233-242.5",
    lcshSubjects: ["Upanishads. Muṇḍakopaniṣad", "Vedanta"],
    keywords: ["Atharvaveda", "Parā and Aparā Vidyā", "Satyameva Jayate", "Dvā Suparṇā"],
    originalScriptTitle: "मुण्डकोपनिषत्",
    author: "Śaunaka Śākhā of Atharvaveda",
    authorDates: "Mid-1st Millennium BCE",
    dateLabel: "c. 5th – 3rd Century BCE",
    era: "Vedic / Upaniṣadic Period",
    region: "Northern India",
    tradition: "Śruti-Prasthāna (Atharvaveda)",
    holdingInstitution: "Vedāntatattvam Digital Archive",
    license: "Public Domain (CC0 1.0)",
    criticalEdition: {
      editors: "V. P. Limaye & R. D. Vadekar",
      publisher: "Vaidika Saṁśodhana Maṇḍala",
      place: "Poona (Pune)",
      year: "1958",
      pages: "40–48 (Vol. 1)",
    },
  },
  mandukyopanisad: {
    accessionNumber: "VT-SRU-0006",
    ark: "ark:/82340/vt.sru.mandukyopanisad",
    wikidataQid: "Q1138672",
    ddc: "294.59218",
    udc: "233-242.5",
    lcshSubjects: ["Upanishads. Māṇḍūkyopaniṣad", "Gauḍapāda Ācārya. Gauḍapādakārikā", "Advaita"],
    keywords: ["Atharvaveda", "Oṁkāra", "Turīya", "Ajātivāda", "Gauḍapāda Kārikā", "Ayam Ātmā Brahma"],
    originalScriptTitle: "माण्डूक्योपनिषत् (सकारिका)",
    author: "Atharvaveda Śruti & Ācārya Gauḍapāda (Kārikās)",
    authorDates: "Upaniṣad c. 2nd c. BCE; Gauḍapāda c. 6th c. CE",
    dateLabel: "c. 2nd c. BCE (Mūla) / c. 6th c. CE (Kārikā)",
    era: "Upaniṣadic & Early Classical Advaita",
    region: "India",
    tradition: "Śruti-Prasthāna & Early Advaita",
    holdingInstitution: "Vedāntatattvam Digital Archive",
    license: "Public Domain (CC0 1.0)",
    criticalEdition: {
      editors: "Vidhushekhara Bhattacharya (The Āgamaśāstra of Gauḍapāda)",
      publisher: "University of Calcutta / Motilal Banarsidass",
      place: "Calcutta / Delhi",
      year: "1943 (repr. 1989)",
      pages: "cxlvi, 308",
    },
  },
  aitareyopanisad: {
    accessionNumber: "VT-SRU-0007",
    ark: "ark:/82340/vt.sru.aitareyopanisad",
    wikidataQid: "Q410105",
    ddc: "294.59218",
    udc: "233-242.5",
    lcshSubjects: ["Upanishads. Aitareyopaniṣad", "Vedanta"],
    keywords: ["Ṛgveda", "Aitareya Āraṇyaka", "Prajñānaṁ Brahma", "Mahāvākya"],
    originalScriptTitle: "ऐतरेयोपनिषत्",
    author: "Mahīdāsa Aitareya (Ṛgveda, Śākala Śākhā)",
    authorDates: "Early–Mid 1st Millennium BCE",
    dateLabel: "c. 6th – 5th Century BCE",
    era: "Vedic / Early Upaniṣadic Period",
    region: "Northern India",
    tradition: "Śruti-Prasthāna (Ṛgveda)",
    holdingInstitution: "Vedāntatattvam Digital Archive",
    license: "Public Domain (CC0 1.0)",
    criticalEdition: {
      editors: "V. P. Limaye & R. D. Vadekar",
      publisher: "Vaidika Saṁśodhana Maṇḍala",
      place: "Poona (Pune)",
      year: "1958",
      pages: "62–67 (Vol. 1)",
    },
  },
  taittiriyopanisad: {
    accessionNumber: "VT-SRU-0008",
    ark: "ark:/82340/vt.sru.taittiriyopanisad",
    wikidataQid: "Q926787",
    ddc: "294.59218",
    udc: "233-242.5",
    lcshSubjects: ["Upanishads. Taittirīyopaniṣad", "Vedanta"],
    keywords: ["Kṛṣṇa Yajurveda", "Pañcakośa", "Satyam Jñānam Anantam", "Śikṣāvallī", "Ānandavallī", "Bhṛguvallī"],
    originalScriptTitle: "तैत्तिरीयोपनिषत्",
    author: "Taittirīya Śākhā of Kṛṣṇa Yajurveda",
    authorDates: "Early–Mid 1st Millennium BCE",
    dateLabel: "c. 6th – 5th Century BCE",
    era: "Vedic / Early Upaniṣadic Period",
    region: "India (Kuru-Pañcāla / Dakṣiṇāpatha transmission)",
    tradition: "Śruti-Prasthāna (Kṛṣṇa Yajurveda)",
    holdingInstitution: "Vedāntatattvam Digital Archive",
    license: "Public Domain (CC0 1.0)",
    criticalEdition: {
      editors: "V. P. Limaye & R. D. Vadekar",
      publisher: "Vaidika Saṁśodhana Maṇḍala",
      place: "Poona (Pune)",
      year: "1958",
      pages: "50–61 (Vol. 1)",
    },
  },
  chandogyopanisad: {
    accessionNumber: "VT-SRU-0009",
    ark: "ark:/82340/vt.sru.chandogyopanisad",
    wikidataQid: "Q851153",
    ddc: "294.59218",
    udc: "233-242.5",
    lcshSubjects: ["Upanishads. Chāndogyopaniṣad", "Vedanta"],
    keywords: ["Sāmaveda", "Tat Tvam Asi", "Uddālaka Āruṇi", "Śvetaketu", "Bhūma-vidyā", "Dahara-vidyā"],
    originalScriptTitle: "छान्दोग्योपनिषत्",
    author: "Kauthuma / Rāṇāyanīya Śākhā of Sāmaveda",
    authorDates: "Early 1st Millennium BCE",
    dateLabel: "c. 8th – 6th Century BCE",
    era: "Early Prose Upaniṣadic Period",
    region: "Northern India (Kuru-Pañcāla)",
    tradition: "Śruti-Prasthāna (Sāmaveda)",
    holdingInstitution: "Vedāntatattvam Digital Archive",
    license: "Public Domain (CC0 1.0)",
    criticalEdition: {
      editors: "V. P. Limaye & R. D. Vadekar",
      publisher: "Vaidika Saṁśodhana Maṇḍala",
      place: "Poona (Pune)",
      year: "1958",
      pages: "68–173 (Vol. 1)",
    },
  },
  brhadaranyakopanisad: {
    accessionNumber: "VT-SRU-0010",
    ark: "ark:/82340/vt.sru.brhadaranyakopanisad",
    wikidataQid: "Q720632",
    ddc: "294.59218",
    udc: "233-242.5",
    lcshSubjects: ["Upanishads. Bṛhadāraṇyakopaniṣad", "Vedanta"],
    keywords: ["Śukla Yajurveda", "Yājñavalkya", "Maitreyī", "Gārgī", "Ahaṁ Brahmāsmi", "Neti Neti"],
    originalScriptTitle: "बृहदारण्यकोपनिषत्",
    author: "Śukla Yajurveda (Kāṇva Śākhā, Śatapatha Brāhmaṇa)",
    authorDates: "Early 1st Millennium BCE",
    dateLabel: "c. 8th – 6th Century BCE",
    era: "Early Prose Upaniṣadic Period",
    region: "Videha (Mithilā) / Northern India",
    tradition: "Śruti-Prasthāna (Śukla Yajurveda)",
    holdingInstitution: "Vedāntatattvam Digital Archive",
    license: "Public Domain (CC0 1.0)",
    criticalEdition: {
      editors: "V. P. Limaye & R. D. Vadekar",
      publisher: "Vaidika Saṁśodhana Maṇḍala",
      place: "Poona (Pune)",
      year: "1958",
      pages: "174–282 (Vol. 1)",
    },
  },
  pancadasi: {
    accessionNumber: "VT-ADV-0014",
    ark: "ark:/82340/vt.adv.pancadasi",
    wikidataQid: "Q2724727",
    ddc: "181.482",
    udc: "141.332(540)",
    lcshSubjects: [
      "Mādhava, -1386. Pañcadaśī",
      "Advaita -- Early works to 1800",
      "Vedanta -- Early works to 1800",
    ],
    keywords: [
      "Vivekapañcaka",
      "Dīpapañcaka",
      "Ānandapañcaka",
      "Citradīpa",
      "Kūṭastha",
      "Cidābhāsa",
      "Jīvanmukti",
      "Śṛṅgerī",
    ],
    originalScriptTitle: "पञ्चदशी",
    author: "Śrī Vidyāraṇya Svāmī (with Śrī Bhāratī Tīrtha)",
    authorDates: "c. 1296–1386 CE",
    dateLabel: "14th Century CE (c. 1350–1380 CE)",
    era: "Medieval Vijayanagara Period",
    region: "Śṛṅgerī / Vijayanagara (Karṇāṭaka, South India)",
    tradition: "Advaita Vedānta (Śaṅkara Paramparā — Vivaraṇa Synthesis)",
    holdingInstitution: "Vedāntatattvam Digital Archive (Cleaned from Sanskrit Wikisource critical text)",
    license: "Public Domain Sanskrit Text (CC0 1.0) / Editorial Apparatus CC BY-SA 4.0",
    criticalEdition: {
      editors: "Narayana Ram Acharya (with Rāmakṛṣṇa's Tātparyabodhinī commentary)",
      publisher: "Nirṇaya Sāgara Press",
      place: "Bombay (Mumbai)",
      year: "1949",
      pages: "560",
    },
    curatedExcerpts: [
      {
        ref: "1.1",
        title: "Maṅgalācaraṇa to Guru Śaṅkarānanda",
        note: "Invokes Śaṅkarānanda's lotus feet, traditionally regarded as the preceptor of both Bhāratī Tīrtha and Vidyāraṇya.",
      },
      {
        ref: "6.1",
        title: "Citradīpa — The Fourfold Painted Canvas",
        note: "Introduces the celebrated analogy comparing clean cloth, starched cloth, outline sketch, and painted figures to Brahman, Antaryāmī (Īśvara), Sūtrātman, and Virāṭ.",
      },
      {
        ref: "8.76",
        title: "Colophon verse of Kūṭasthadīpa",
        note: "Verse 8.75 is absent in the digitized source edition; numbering jumps cleanly from 8.74 to 8.76.",
      },
      {
        ref: "10.1",
        title: "Nāṭakadīpa — The Lamp of the Stage",
        note: "Compares the immutable witness Self (Sākṣī) to the theater lamp illuminating patron, dancer, and audience impartially.",
      },
    ],
  },
  naiskarmyasiddhi: {
    accessionNumber: "VT-ADV-0012",
    ark: "ark:/82340/vt.adv.naiskarmyasiddhi",
    wikidataQid: "Q6959786",
    ddc: "181.482",
    udc: "141.332(540)",
    lcshSubjects: [
      "Sureśvarācārya. Naiṣkarmyasiddhi",
      "Advaita -- Early works to 1800",
      "Karma",
    ],
    keywords: ["Vārttikakāra", "Sambandhokti", "Jñāna-karma-samuccaya", "Anvaya-vyatireka", "Siddhi Grantha"],
    originalScriptTitle: "नैष्कर्म्यसिद्धिः",
    author: "Śrī Sureśvarācārya",
    authorDates: "c. 750–820 CE",
    dateLabel: "8th – 9th Century CE",
    era: "Early Classical Advaita",
    region: "India (Śṛṅgerī Paramparā)",
    tradition: "Advaita Vedānta (Direct Disciple of Ādi Śaṅkarācārya)",
    holdingInstitution: "Vedāntatattvam Digital Archive",
    license: "Public Domain Sanskrit Text (CC0 1.0)",
    criticalEdition: {
      editors: "M. Hiriyanna (with Jñānottama's Candrikā)",
      publisher: "Bhandarkar Oriental Research Institute (Bombay Sanskrit & Prakrit Series 38)",
      place: "Poona (Pune)",
      year: "1925 (rev. 1980)",
      pages: "xxxvi, 301",
    },
    curatedExcerpts: [
      {
        ref: "1.1",
        title: "Opening Kārikā & Sambandhokti",
        note: "Establishes non-apprehension of the Self (ātmānavabodha) as the sole root of suffering and promises an independent compendium of the entire Vedānta.",
      },
    ],
  },
  nirvanasatkam: {
    accessionNumber: "VT-ADV-0011",
    ark: "ark:/82340/vt.adv.nirvanasatkam",
    wikidataQid: "Q12994030",
    ddc: "181.482",
    udc: "233-534",
    lcshSubjects: ["Śaṅkarācārya. Ātmaṣaṭka", "Advaita", "Hindu hymns, Sanskrit"],
    keywords: ["Ātmaṣaṭkam", "Cidānandarūpaḥ Śivo'ham", "Neti Neti", "Bhujaṅgaprayāta"],
    originalScriptTitle: "निर्वाणषट्कम् (आत्मषट्कम्)",
    author: "Śrīmad Ādi Śaṅkarācārya",
    authorDates: "c. 788–820 CE (trad. 509–477 BCE)",
    dateLabel: "8th Century CE",
    era: "Classical Advaita",
    region: "Kālaḍī (Kerala) / Pan-Indian",
    tradition: "Advaita Vedānta (Kevalādvaita)",
    holdingInstitution: "Vedāntatattvam Digital Archive",
    license: "Public Domain (CC0 1.0)",
    criticalEdition: {
      editors: "Śrī Vāṇī Vilās Press Editorial Board (Works of Śrī Śaṅkarācārya, Vol. 17)",
      publisher: "Vāṇī Vilās Press",
      place: "Srirangam",
      year: "1910",
      pages: "Stotra section",
    },
  },
  jivanmuktiviveka: {
    accessionNumber: "VT-ADV-0013",
    ark: "ark:/82340/vt.adv.jivanmuktiviveka",
    wikidataQid: "Q17062472",
    ddc: "181.482",
    udc: "141.332(540)",
    lcshSubjects: ["Mādhava, -1386. Jīvanmuktiviveka", "Jīvanmukti", "Advaita", "Sannyāsa"],
    keywords: ["Jīvanmukti", "Vāsanākṣaya", "Manonāśa", "Tattvajñāna", "Vidvat-sannyāsa"],
    originalScriptTitle: "जीवन्मुक्तिविवेकः",
    author: "Śrī Vidyāraṇya Svāmī",
    authorDates: "c. 1296–1386 CE",
    dateLabel: "14th Century CE (c. 1380 CE)",
    era: "Medieval Vijayanagara Period",
    region: "Śṛṅgerī / Vijayanagara (Karṇāṭaka)",
    tradition: "Advaita Vedānta (Yoga-Advaita Synthesis)",
    holdingInstitution: "Vedāntatattvam Digital Archive",
    license: "Public Domain (CC0 1.0)",
    criticalEdition: {
      editors: "Pandit S. Subrahmanya Sastri & T. R. Srinivasa Ayyangar",
      publisher: "Adyar Library and Research Centre",
      place: "Madras (Chennai)",
      year: "1978",
      pages: "xxiv, 497",
    },
  },
  sribhashya: {
    accessionNumber: "VT-VIS-0001",
    ark: "ark:/82340/vt.vis.sribhashya",
    wikidataQid: "Q3495294",
    ddc: "181.483",
    udc: "141.332(540)",
    lcshSubjects: ["Rāmānuja, 1017-1137. Śrībhāṣya", "Viśiṣṭādvaita", "Bādarāyaṇa. Brahmasūtra"],
    keywords: ["Viśiṣṭādvaita", "Śarīra-śarīri-bhāva", "Aprthaksiddhi", "Mahāpūrvapakṣa", "Mahāsiddhānta"],
    originalScriptTitle: "श्रीभाष्यम्",
    author: "Bhagavad Rāmānujācārya",
    authorDates: "1017–1137 CE",
    dateLabel: "11th – 12th Century CE",
    era: "Medieval Śrīvaiṣṇava Period",
    region: "Śrīraṅgam / Kāñcīpuram (Tamil Nadu)",
    tradition: "Viśiṣṭādvaita Vedānta (Śrī Sampradāya)",
    holdingInstitution: "Vedāntatattvam Digital Archive",
    license: "Public Domain Sanskrit Text (CC0 1.0)",
    criticalEdition: {
      editors: "Vasudev Shastri Abhyankar (with Śrutaprakāśikā extracts)",
      publisher: "Bombay Sanskrit and Prakrit Series (68 & 72)",
      place: "Bombay",
      year: "1914–1916",
      pages: "2 vols.",
    },
  },
  visnutattvavinirnaya: {
    accessionNumber: "VT-DVA-0001",
    ark: "ark:/82340/vt.dva.visnutattvavinirnaya",
    wikidataQid: "Q7936172",
    ddc: "181.4841",
    udc: "141.332(540)",
    lcshSubjects: ["Madhva, 13th cent. Viṣṇutattvavinirṇaya", "Dvaita (Vedanta)"],
    keywords: ["Daśaprakaraṇa", "Pañcabheda", "Svatantra-asvatantra", "Apauruṣeyatva", "Sākṣī"],
    originalScriptTitle: "विष्णुतत्त्वविनिर्णयः",
    author: "Śrī Madhvācārya (Ānandatīrtha)",
    authorDates: "1238–1317 CE",
    dateLabel: "13th Century CE",
    era: "Medieval Dvaita Period",
    region: "Uḍupi (Karṇāṭaka)",
    tradition: "Dvaita Vedānta (Tattvavāda — Brahma Sampradāya)",
    holdingInstitution: "Vedāntatattvam Digital Archive",
    license: "Public Domain Sanskrit Text (CC0 1.0)",
    criticalEdition: {
      editors: "Bannanje Govindacharya (Sarvamūla Granthāḥ)",
      publisher: "Akhila Bhārata Mādhva Mahāmaṇḍala",
      place: "Udupi",
      year: "1969",
      pages: "Vol. 5 (Daśaprakaraṇāni)",
    },
  },
  caitanyacandramrtam: {
    accessionNumber: "VT-ACI-0001",
    ark: "ark:/82340/vt.aci.caitanyacandramrtam",
    wikidataQid: "Q16250608",
    ddc: "294.5512",
    udc: "233-534",
    lcshSubjects: ["Chaitanya, 1486-1534 -- Poetry", "Vaishnavism -- Bengal", "Gauḍīya Vaiṣṇavism"],
    keywords: ["Acintya Bhedābheda", "Gauḍīya Vaiṣṇavism", "Prabodhānanda Sarasvatī", "Navadvīpa", "Prema-bhakti"],
    originalScriptTitle: "चैतन्यचन्द्रामृतम्",
    author: "Śrīla Prabodhānanda Sarasvatī",
    authorDates: "16th Century CE (fl. c. 1510–1550 CE)",
    dateLabel: "16th Century CE",
    era: "Early Modern Gauḍīya Renaissance",
    region: "Vṛndāvana / Navadvīpa / Śrīraṅgam",
    tradition: "Acintya Bhedābheda (Gauḍīya Vaiṣṇava Sampradāya)",
    holdingInstitution: "Vedāntatattvam Digital Archive",
    license: "Public Domain Sanskrit Text (CC0 1.0)",
    criticalEdition: {
      editors: "Haridāsa Dāsa (with Ānandī Ṭīkā of Ānandī)",
      publisher: "Haribola Kuṭīra",
      place: "Navadvīpa",
      year: "1949",
      pages: "144 ślokas",
    },
  },
  vedantasara: {
    accessionNumber: "VT-ADV-0015",
    ark: "ark:/82340/vt.adv.vedantasara",
    wikidataQid: "Q7917908",
    ddc: "181.482",
    udc: "141.332(540)",
    lcshSubjects: ["Sadānanda Yogīndra. Vedāntasāra", "Advaita"],
    keywords: ["Anubandha-catuṣṭaya", "Adhyāropa-apavāda", "Pañcīkaraṇa", "Samādhi", "Jīvanmukti"],
    originalScriptTitle: "वेदान्तसारः",
    author: "Sadānanda Yogīndra",
    authorDates: "c. 15th – 16th Century CE",
    dateLabel: "c. 1500 CE",
    era: "Late Medieval Advaita",
    region: "India (Vārāṇasī)",
    tradition: "Advaita Vedānta",
    holdingInstitution: "Vedāntatattvam Digital Archive",
    license: "Public Domain (CC0 1.0)",
    criticalEdition: {
      editors: "M. Hiriyanna",
      publisher: "Oriental Book Agency",
      place: "Poona (Pune)",
      year: "1929",
      pages: "viii, 62",
    },
  },
  drgdrsyaviveka: {
    accessionNumber: "VT-ADV-0016",
    ark: "ark:/82340/vt.adv.drgdrsyaviveka",
    wikidataQid: "Q5307094",
    ddc: "181.482",
    udc: "141.332(540)",
    lcshSubjects: ["Dṛgdṛśyaviveka", "Advaita", "Consciousness"],
    keywords: ["Vākyasudhā", "Seer and Seen", "Sākṣī", "Savikalpa and Nirvikalpa Samādhi"],
    originalScriptTitle: "दृग्दृश्यविवेकः",
    author: "Śrī Bhāratī Tīrtha / Śrī Vidyāraṇya Svāmī",
    authorDates: "14th Century CE",
    dateLabel: "14th Century CE",
    era: "Medieval Vijayanagara Period",
    region: "Śṛṅgerī (Karṇāṭaka)",
    tradition: "Advaita Vedānta",
    holdingInstitution: "Vedāntatattvam Digital Archive",
    license: "Public Domain (CC0 1.0)",
    criticalEdition: {
      editors: "Swami Nikhilananda (with text & notes)",
      publisher: "Sri Ramakrishna Ashrama",
      place: "Mysore",
      year: "1931",
      pages: "xviii, 61",
    },
  },
  advaitasiddhi: {
    accessionNumber: "VT-ADV-0018",
    ark: "ark:/82340/vt.adv.advaitasiddhi",
    wikidataQid: "Q4686058",
    ddc: "181.482",
    udc: "141.332(540)",
    lcshSubjects: ["Madhusūdana Sarasvatī. Advaitasiddhi", "Advaita", "Navya-Nyāya"],
    keywords: ["Mithyātva", "Nyāyāmṛta refutation", "Navya-Nyāya dialectics", "Siddhi Grantha"],
    originalScriptTitle: "अद्वैतसिद्धिः",
    author: "Madhusūdana Sarasvatī",
    authorDates: "c. 1540–1640 CE",
    dateLabel: "Late 16th Century CE",
    era: "Early Modern Navya-Advaita",
    region: "Koṭālipāḍā (Bengal) / Vārāṇasī",
    tradition: "Advaita Vedānta (Dialectical Tradition)",
    holdingInstitution: "Vedāntatattvam Digital Archive",
    license: "Public Domain (CC0 1.0)",
    criticalEdition: {
      editors: "Mahamahopadhyaya Anantakrishna Sastri (with Laghucandrikā)",
      publisher: "Nirṇaya Sāgara Press",
      place: "Bombay",
      year: "1917",
      pages: "900+",
    },
  },
  vedantaparibhasa: {
    accessionNumber: "VT-ADV-0017",
    ark: "ark:/82340/vt.adv.vedantaparibhasa",
    wikidataQid: "Q7917906",
    ddc: "181.482",
    udc: "165(540)",
    lcshSubjects: ["Dharmarājādhvarīndra. Vedāntaparibhāṣā", "Advaita", "Knowledge, Theory of (Hinduism)"],
    keywords: ["Six Pramāṇas", "Pratyakṣa", "Anumāna", "Upamāna", "Āgama", "Arthāpatti", "Anupalabdhi"],
    originalScriptTitle: "वेदान्तपरिभाषा",
    author: "Dharmarājādhvarīndra",
    authorDates: "17th Century CE",
    dateLabel: "17th Century CE",
    era: "Early Modern Advaita Epistemology",
    region: "Kaṇḍaramāṇikkam (Tanjore, Tamil Nadu)",
    tradition: "Advaita Vedānta (Vivaraṇa Epistemology)",
    holdingInstitution: "Vedāntatattvam Digital Archive",
    license: "Public Domain (CC0 1.0)",
    criticalEdition: {
      editors: "S. S. Suryanarayana Sastri",
      publisher: "Adyar Library and Research Centre",
      place: "Madras (Chennai)",
      year: "1942",
      pages: "xl, 218",
    },
  },
  upadesasahasri: {
    accessionNumber: "VT-ADV-0008",
    ark: "ark:/82340/vt.adv.upadesasahasri",
    wikidataQid: "Q7898216",
    ddc: "181.482",
    udc: "141.332(540)",
    lcshSubjects: ["Śaṅkarācārya. Upadeśasāhasrī", "Advaita -- Early works to 1800"],
    keywords: ["Gadyabandha", "Padyabandha", "Parisamkhyāna", "Tat Tvam Asi"],
    originalScriptTitle: "उपदेशसाहस्री",
    author: "Śrīmad Ādi Śaṅkarācārya",
    authorDates: "c. 788–820 CE",
    dateLabel: "8th Century CE",
    era: "Classical Advaita",
    region: "India",
    tradition: "Advaita Vedānta (Undisputed Independent Work of Śaṅkara)",
    holdingInstitution: "Vedāntatattvam Digital Archive",
    license: "Public Domain (CC0 1.0)",
    criticalEdition: {
      editors: "Sengaku Mayeda",
      publisher: "Hokuseido Press",
      place: "Tokyo",
      year: "1973",
      pages: "xiv, 370",
    },
  },
};

function extractDevanagariFromTitle(transliteratedTitle: string, fallback: string): string {
  const m = transliteratedTitle.match(/([\u0900-\u097F][\u0900-\u097F\s—–\-।॥]+)/);
  if (m) return m[1].replace(/[—–\-].*$/, "").trim();
  return fallback;
}

function defaultClassByParampara(paramparaId?: string): {
  prefix: string;
  ddc: string;
  udc: string;
  lcsh: string[];
} {
  switch (paramparaId) {
    case "vedic_root":
      return {
        prefix: "SRU",
        ddc: "294.59218",
        udc: "233-242.5",
        lcsh: ["Upanishads", "Vedic literature", "Vedanta"],
      };
    case "advaita":
      return {
        prefix: "ADV",
        ddc: "181.482",
        udc: "141.332(540)",
        lcsh: ["Advaita -- Early works to 1800", "Vedanta", "Hindu philosophy"],
      };
    case "visistadvaita":
      return {
        prefix: "VIS",
        ddc: "181.483",
        udc: "141.332(540)",
        lcsh: ["Viśiṣṭādvaita", "Vaishnavism", "Vedanta"],
      };
    case "dvaita":
      return {
        prefix: "DVA",
        ddc: "181.4841",
        udc: "141.332(540)",
        lcsh: ["Dvaita (Vedanta)", "Vaishnavism", "Hindu philosophy"],
      };
    case "suddhadvaita":
      return {
        prefix: "SUD",
        ddc: "181.4844",
        udc: "141.332(540)",
        lcsh: ["Śuddhādvaita", "Vallabhachars", "Vedanta"],
      };
    case "dvaitadvaita":
      return {
        prefix: "DVA2",
        ddc: "181.4842",
        udc: "141.332(540)",
        lcsh: ["Dvaitādvaita", "Nimbārka (Sect)", "Vedanta"],
      };
    case "acintya":
    case "acintyabhedabheda":
      return {
        prefix: "ACI",
        ddc: "294.5512",
        udc: "233-1(540.31)",
        lcsh: ["Acintyabhedābheda", "Vaishnavism -- Bengal", "Vedanta"],
      };
    case "saktavisistadvaita":
      return {
        prefix: "SAK",
        ddc: "294.5513",
        udc: "233.5",
        lcsh: ["Lingayats -- Doctrines", "Śaivism", "Vedanta"],
      };
    default:
      return {
        prefix: "VED",
        ddc: "181.48",
        udc: "141.332(540)",
        lcsh: ["Vedanta", "Hindu philosophy", "Sanskrit literature"],
      };
  }
}

function stableHash4(str: string): string {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return String((h >>> 0) % 9000 + 1000);
}

/**
 * Resolve the complete Digital Library Catalog Record for any TextEntry,
 * merging curated archival metadata with live corpusManifest.json pointers.
 */
export function getCatalogRecordForGrantha(grantha: TextEntry): LibraryCatalogRecord {
  const override = CURATED_CATALOG_OVERRIDES[grantha.id] || {};
  const cls = defaultClassByParampara(grantha.paramparaId);
  const manifestEntry = CORPUS_MANIFEST[grantha.id];

  const fullTextBook: FullTextBookPointer | undefined = manifestEntry
    ? {
        url: manifestEntry.url,
        editionTitle: manifestEntry.editionTitle,
        languageLabel: manifestEntry.languageLabel,
        sizeLabel: manifestEntry.sizeLabel,
        lineCount: manifestEntry.lineCount,
        chapterCount: manifestEntry.chapterCount,
        verseCount: manifestEntry.verseCount,
        sections: manifestEntry.sections,
        warnings: manifestEntry.warnings,
      }
    : undefined;

  const autoKeywords = [
    grantha.schoolTag,
    grantha.paramparaId?.replace(/_/g, " "),
    ...(grantha.totalVersesOrSutras ? [grantha.totalVersesOrSutras.split("(")[0].trim()] : []),
    "Sanskrit",
    "Vedānta",
  ].filter((x): x is string => Boolean(x && x.length < 48));

  return {
    id: grantha.id,
    accessionNumber:
      override.accessionNumber || `VT-${cls.prefix}-${stableHash4(grantha.id)}`,
    isbn: override.isbn,
    issn: override.issn,
    doi: override.doi,
    ark: override.ark || `ark:/82340/vt.${cls.prefix.toLowerCase()}.${grantha.id}`,
    wikidataQid: override.wikidataQid,
    ddc: override.ddc || cls.ddc,
    udc: override.udc || cls.udc,
    lcshSubjects: override.lcshSubjects || cls.lcsh,
    keywords: override.keywords || Array.from(new Set(autoKeywords)),

    title: override.title || grantha.title,
    originalScriptTitle:
      override.originalScriptTitle ||
      extractDevanagariFromTitle(grantha.transliteratedTitle, grantha.title),
    transliteratedTitle: override.transliteratedTitle || grantha.transliteratedTitle,
    author: override.author || grantha.author,
    authorDates: override.authorDates || grantha.century,
    dateLabel: override.dateLabel || grantha.century,
    era: override.era || grantha.century,
    region: override.region || "India (South Asia)",
    tradition: override.tradition || grantha.school,
    holdingInstitution:
      override.holdingInstitution || "Vedāntatattvam Digital Archive",
    license:
      override.license ||
      "Public Domain Classical Text (CC0 1.0) / Editorial Apparatus CC BY-SA 4.0",
    abstract: override.abstract || grantha.description,
    criticalEdition: override.criticalEdition || {
      editors: "Dr. Saibal Acharya & Vedāntatattvam Editorial Board",
      publisher: "Vedāntatattvam Digital Research Library",
      place: "India",
      year: "2026",
      pages: grantha.totalVersesOrSutras || undefined,
    },
    fullTextBook,
    curatedExcerpts: override.curatedExcerpts,
  };
}

export function getCorpusManifestEntry(granthaId: string): ManifestEntry | undefined {
  return CORPUS_MANIFEST[granthaId];
}

export function getCorpusManifestStats(): {
  worksWithCorpus: number;
  totalLines: number;
  totalBytes: number;
  totalPassages: number;
} {
  const entries = Object.values(CORPUS_MANIFEST);
  return {
    worksWithCorpus: entries.length,
    totalLines: entries.reduce((a, e) => a + e.lineCount, 0),
    totalBytes: entries.reduce((a, e) => a + e.sizeBytes, 0),
    totalPassages: entries.reduce((a, e) => a + e.verseCount, 0),
  };
}
