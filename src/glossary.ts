import { GENERATED_GLOSSARY_ENTRIES } from "./glossaryEntriesGenerated";

export type GlossaryCategory =
  | "Scripture"
  | "Ontology"
  | "Epistemology"
  | "Grammar"
  | "School"
  | "Hermeneutics"
  | "Preceptor"
  | "Sādhanā & Ethics";

export interface GlossaryTerm {
  key?: string; // Normalized dictionary ID e.g. "prasthanatrayi", "advaita"
  term: string; // Transliterated IAST term e.g. "Prasthānatrayī"
  altSpellings?: string[]; // e.g. ["prasthanatrayi", "Prasthanatrayi"]
  devanagari: string; // e.g. "प्रस्थानत्रयी"
  category: GlossaryCategory;
  definition: string;
  explanation: string;
  sources?: string[];
  sourceUrl?: string;
  relatedTerms?: string[];
}

const CURATED_GLOSSARY_ENTRIES: Record<string, GlossaryTerm> = {
  prasthanatrayi: {
    key: "prasthanatrayi",
    term: "Prasthānatrayī",
    altSpellings: ["Prasthanatrayi", "prasthana-trayi"],
    devanagari: "प्रस्थानत्रयी",
    category: "Scripture",
    definition: "The triple canon of Vedānta Philosophy.",
    explanation:
      "Comprises the Upaniṣads (Śruti prasthāna - revealed scripture), the Bhagavad Gītā (Smṛti prasthāna - remembered tradition), and the Brahma Sūtras (Nyāya prasthāna - logical foundation).",
    sources: ["Vedāntatattvaṁ Curated Kośa"],
    relatedTerms: [
      "brahman",
      "atman",
      "bhasya",
      "sampradaya",
      "advaita-vedanta",
      "bhagavad-gita",
      "brihadaranyakopanishad",
      "brahmasutrabhashya",
      "chandogyopanishad",
      "prakarana",
      "shankara",
      "shastra",
      "shruti",
      "sutagita",
      "taittiriya",
      "upanishad",
      "yadarthagita",
      "yadavagita",
      "yama",
      "yamagita",
      "yugalagita",
      "yuktimallika",
    ],
  },
  avidya: {
    key: "avidya",
    term: "Avidyā",
    altSpellings: ["Avidya"],
    devanagari: "अविद्या",
    category: "Ontology",
    definition: "Primordial ignorance or cosmic nescience.",
    explanation:
      "In Advaita Vedānta, Avidyā is the root cause of cosmic illusion (Māyā) that veils the non-dual identity of Ātman and Brahman, leading to the perception of multiplicity.",
    relatedTerms: ["maya", "brahman", "atman", "adhyaropa", "ajnana", "advaita", "drishtisrishtivada", "jnana", "karanasharira", "klesha", "lokasamvriti", "manodrishya", "manaspandita", "mrisha", "nididhyasana", "nihsamkalpa", "nirashraya", "niravarana", "nishcayavahni", "samsara", "svapna", "sushupti", "vidya", "vivarta", "vivartavada"],
  },
  maya: {
    key: "maya",
    term: "Māyā",
    altSpellings: ["Maya"],
    devanagari: "माया",
    category: "Ontology",
    definition: "The mysterious power of illusion and projection.",
    explanation:
      "The inherent power (Śakti) of Brahman or Ishvara that projects the material universe. In Advaita, it is anirvacanīya (indescribable as either strictly real or unreal).",
    sources: ["Vedāntatattvaṁ Curated Kośa"],
    relatedTerms: ["avidya", "brahman", "anirvacya", "jagat", "advaita", "lokasamvriti", "mayamatra", "mala", "manodrishya", "manaspandita", "moha", "namamatra", "nirashraya", "nishprapanca", "nrisimhashrama", "srishti", "svapna", "svapnavat", "vikalpana", "vikshepa", "vivarta", "vivartakarana", "vivartavada"],
  },
  brahman: {
    key: "brahman",
    term: "Brahman",
    devanagari: "ब्रह्मन्",
    category: "Ontology",
    definition: "The Supreme Ultimate Uncaused Reality.",
    explanation:
      "The ground of all existence, pure unconditioned consciousness (Sat-Cit-Ānanda). In Advaita it is Nirguṇa (attributeless), while in Viśiṣṭādvaita and Dvaita it is Saguṇa (endowed with supreme divine attributes).",
    sources: ["Vedāntatattvaṁ Curated Kośa"],
    relatedTerms: [
      "atman",
      "ananda",
      "advaita",
      "nirguna",
      "saguna",
      "moksa",
      "brahma",
      "brahmasutrabhashya",
      "bhedabheda",
      "cit",
      "caitanya",
      "gnosis",
      "guna",
      "hamsa",
      "hridayakasha",
      "ishvara",
      "jyotis",
      "kaivalya",
      "kramamukti",
      "kutastha",
      "laya",
      "light",
      "loka",
      "mahavakya",
      "mahiman",
      "manifest",
      "mukti",
      "neti-neti",
      "nididhyasana",
      "nirakara",
      "niranjana",
      "nirantara",
      "nirapeksha",
      "nirguna-brahman",
      "nirvikara",
      "nirvishesha",
      "nitya",
      "omniscience",
      "parabrahman",
      "parabrahmasvarupa",
      "paramadvaita",
      "paramananda",
      "paramartha",
      "paramatman",
      "parameshvara",
      "parashiva",
      "parinamavada",
      "pralaya",
      "prota",
      "purusha",
      "raga",
      "rupaka",
      "satya",
      "shabalabrahma",
      "shankara",
      "shuddhacaitanya",
      "svaprakasha",
      "svarupa",
      "svatantrya",
      "taraka",
      "tattvabodha",
      "tattvavada",
      "tejas",
      "turiya",
      "unborn",
      "upanishad",
      "uttarayana",
      "vastu",
      "vibhu",
      "vidhi",
      "vivarta",
      "vivartakarana",
      "vivartavada",
      "vyahriti",
      "yuktimallika",
      "yunjana",
    ],
  },
  atman: {
    key: "atman",
    term: "Ātman",
    altSpellings: ["Atman", "Ātmā", "Atma"],
    devanagari: "आत्मन्",
    category: "Ontology",
    definition: "The true, immortal inner Self.",
    explanation:
      "The pure subjective consciousness within living beings. Distinct from the physical body, subtle body, mind, and ego.",
    relatedTerms: [
      "brahman",
      "anatman",
      "jiva",
      "advaita",
      "antahkarana",
      "moksa",
      "buddhi",
      "bodha",
      "cidatman",
      "caitanya",
      "drashtri",
      "deha",
      "gargya",
      "gnosis",
      "hridayakasha",
      "hridayagranthi",
      "indriya",
      "kevala",
      "kosha",
      "kshetra",
      "kutastha",
      "mahavakya",
      "mahodadhi",
      "manas",
      "mrityu",
      "muktapraya",
      "muktatman",
      "nihsanga",
      "nijarupa",
      "nirahankara",
      "nirakara",
      "niramaya",
      "nirbhara",
      "nirindriya",
      "nishkriya",
      "nitya",
      "sharira",
      "soul",
      "sthulasharira",
      "sukshmasharira",
      "sushupti",
      "svaprakasha",
      "svarupa",
      "vastu",
      "vibhu",
      "vishuddhabodha",
      "vishvasakshin",
      "vyapta",
      "vyoman",
    ],
  },
  jiva: {
    key: "jiva",
    term: "Jīva",
    altSpellings: ["Jiva", "Jīvas"],
    devanagari: "जीव",
    category: "Ontology",
    definition: "The individual embodied soul or living entity.",
    explanation:
      "The conscious agent experiencing samsāra. Advaita views the Jīva as non-different from Brahman, Viśiṣṭādvaita views it as a qualitative mode/body of Brahman, and Dvaita views it as eternally distinct.",
    sources: ["Vedāntatattvaṁ Curated Kośa"],
    relatedTerms: ["atman", "brahman", "upadhi", "bheda", "abheda", "moksa", "cetana", "citta", "deha", "duhkha", "jivanmukta", "jivanmukti", "karanasharira", "karma", "kartri", "klesha", "kosha", "mala", "manas", "manodrishya", "manomayakosha", "mukta", "mumukshu", "nara", "nirmama", "nirupadhi", "nistarsha", "nityasuri", "samsara", "sharira", "soul", "sthulasharira", "sukshmasharira", "sushupti", "svapna", "taijasa", "tattvavada", "turiya", "vijnanamayakosha", "vyashti", "waking-mind"],
  },
  jagat: {
    key: "jagat",
    term: "Jagat",
    devanagari: "जगत्",
    category: "Ontology",
    definition: "The manifest changing universe.",
    explanation:
      "The physical and subtle material world. Deemed an impermanent appearance (mithyā) in Advaita, but a real transformation/creation in Viśiṣṭādvaita and Dvaita.",
    sources: ["Vedāntatattvaṁ Curated Kośa"],
    relatedTerms: ["maya", "brahman", "jiva", "arambha-vada", "advaita", "drishya", "dravya", "indrajala", "indrajalopama", "kalpana", "kalpita", "karya", "loka", "laukika", "lokasamvriti", "mahambhodhi", "mahodadhi", "manodrishya", "mayamatra", "mrisha", "namamatra", "nanashcarya", "nishprapanca", "nrisimhashrama", "samsara", "sarga", "srishti", "sthula", "svapna"],
  },
  moksa: {
    key: "moksa",
    term: "Mokṣa",
    altSpellings: ["Moksha"],
    devanagari: "मोक्ष",
    category: "Ontology",
    definition: "Supreme spiritual liberation.",
    explanation:
      "Release from the cycle of birth and death (samsāra), realized through direct knowledge (Jñāna), loving devotion (Bhakti), or divine grace (Anugraha).",
    sources: ["Vedāntatattvaṁ Curated Kośa"],
    relatedTerms: [
      "atman",
      "brahman",
      "abaddha",
      "advaita",
      "amrita",
      "baddha",
      "bandha",
      "bandhamoksha",
      "bhakti-yoga",
      "hridayagranthi",
      "hina",
      "jivanmukta",
      "jivanmukti",
      "jnana",
      "kaivalya",
      "kramamukti",
      "karmakrit",
      "karmanaishkarmya",
      "kritakritya",
      "kritartha",
      "laya",
      "lolupa",
      "madhusudana",
      "manasa",
      "mokshakama",
      "mokshavihina",
      "mukta",
      "muktabandhana",
      "muktatman",
      "muktata",
      "mukti",
      "mumukshu",
      "nairashya",
      "naishkarmya",
      "niralamba",
      "nirasa",
      "nirmukta",
      "nirvriti",
      "nishkama",
      "nishkamakarma",
      "nityanitya",
      "nivritti",
      "sadhana",
      "samadhi",
      "samsara",
      "sannyasin",
      "siddhi",
      "svarajya",
      "swami-vivekananda",
      "tattvabodha",
      "tattvavijnana",
      "trishna",
      "turiya",
      "tyaga",
      "upadesha",
      "upashama",
      "vairagya",
      "vasanakshaya",
      "videha",
      "videhakaivalya",
      "vimoka",
      "viveka",
      "yathasthiti",
      "yathasukha",
      "yoga",
      "yogabhyasa",
      "yogadrishti",
      "yunjana",
    ],
  },
  bhasya: {
    key: "bhasya",
    term: "Bhāṣya",
    altSpellings: ["Bhashya", "Bhāṣyas", "Bhashyas"],
    devanagari: "भाष्य",
    category: "Hermeneutics",
    definition: "An authoritative scholarly commentary.",
    explanation:
      "Exposition that explains sūtras verse-by-verse, anticipates objections (Pūrvapakṣa), provides grammatical derivation, and establishes formal philosophical conclusions (Siddhānta).",
    sources: ["Vedāntatattvaṁ Curated Kośa"],
    relatedTerms: [
      "purvapaksa",
      "siddhanta",
      "prasthanatrayi",
      "sampradaya",
      "brahmasutrabhashya",
      "bhamati",
      "citsukha",
      "karika",
      "lakshana",
      "madhusudana",
      "mandukyakarika",
      "ninda",
      "nrisimhashrama",
      "shankara",
      "shastra",
      "shruti",
      "sutagita",
      "vacaspati-mishra",
      "vachaspatimishra",
      "vidyaranya",
      "vivaksha",
    ],
  },
  purvapaksa: {
    key: "purvapaksa",
    term: "Pūrvapakṣa",
    altSpellings: ["Purvapaksa", "Purvapaksha"],
    devanagari: "पूर्वपक्ष",
    category: "Hermeneutics",
    definition: "The prima facie view or opponent's argument.",
    explanation:
      "In Vedantic dialectics, an opponent's thesis is presented thoroughly and fairly before being systematically dismantled.",
    sources: ["Vedāntatattvaṁ Curated Kośa"],
    relatedTerms: ["siddhanta", "bhasya", "anumanaprayoga", "prasanga", "prativadin", "vada", "vadin", "vimata", "vipratipatti", "vivadapada"],
  },
  siddhanta: {
    key: "siddhanta",
    term: "Siddhānta",
    altSpellings: ["Siddhanta"],
    devanagari: "सिद्धान्त",
    category: "Hermeneutics",
    definition: "The demonstrated philosophical conclusion.",
    explanation:
      "The final, logically validated thesis established by an Ācārya after refuting all counter-arguments.",
    sources: ["Vedāntatattvaṁ Curated Kośa"],
    relatedTerms: ["purvapaksa", "bhasya", "advaita-vedanta", "prativadin"],
  },
  sampradaya: {
    key: "sampradaya",
    term: "Sampradāya",
    altSpellings: ["Sampradaya", "Paramparā", "Parampara"],
    devanagari: "सम्प्रदाय",
    category: "School",
    definition: "A traditional lineage of spiritual wisdom.",
    explanation:
      "A continuous master-disciple lineage (guru-paramparā) preserving specific commentary traditions and hermeneutical methods.",
    sources: ["Vedāntatattvaṁ Curated Kośa"],
    relatedTerms: ["prasthanatrayi", "advaita-vedanta", "acintya", "bhamati", "bhakti-yoga", "guru", "govindapada", "gaudapadakarika", "jnanaghana", "jnanottama", "madhusudana", "maharshi", "mukapancashati", "narada", "naradagita", "nityabodhaghana", "nrisimhashrama", "pancapadika", "parampara", "prakashananda-sarasvati", "prakashatman", "sadashivendra-sarasvati", "sarvajnatman", "shaivism", "shamkarananda", "shankara", "shishya", "shukacarya", "swami-vivekananda", "tattvavada", "totakacharya", "vacaspati-mishra", "vachaspatimishra", "vadiraja", "vaishnavism", "vidyaranya", "vidyashamkaratirtha", "vyasaputra", "yuktimallika"],
  },
  sandhi: {
    key: "sandhi",
    term: "Sandhi",
    altSpellings: ["Sandhis"],
    devanagari: "सन्धि",
    category: "Grammar",
    definition: "Euphonic phonetic combination in Sanskrit.",
    explanation:
      "Grammatical transformation rules defined by Pāṇini where word boundaries or adjacent sounds blend together in recitation and manuscript transcription.",
    sources: ["Vedāntatattvaṁ Curated Kośa"],
    relatedTerms: ["vyakarana", "anusvara", "visarga", "avyaya"],
  },
  upadhi: {
    key: "upadhi",
    term: "Upādhi",
    altSpellings: ["Upadhi", "Upādhis"],
    devanagari: "उपाधि",
    category: "Ontology",
    definition: "Limiting adjunct or conditioning factor.",
    explanation:
      "Superimposed conditions (like a red flower reflecting in a clear crystal) that make an undivided entity appear divided or conditioned.",
    sources: ["Vedāntatattvaṁ Curated Kośa"],
    relatedTerms: ["avacchedaka", "adhyaropa", "jiva", "brahman", "kalpita", "karanasharira", "kosha", "lepa", "nirupadhi", "nirvishesha", "sharira", "sthulasharira", "sukshmasharira"],
  },
  vyakarana: {
    key: "vyakarana",
    term: "Vyākaraṇa",
    altSpellings: ["Vyakarana"],
    devanagari: "व्याकरण",
    category: "Grammar",
    definition: "Sanskrit grammatical science.",
    explanation:
      "One of the six Vedāṅgas (auxiliary sciences), codified classically by Pāṇini in the Aṣṭādhyāyī.",
    sources: ["Vedāntatattvaṁ Curated Kośa"],
    relatedTerms: ["sandhi", "avyaya", "anusvara", "visarga"],
  },
  saguna: {
    key: "saguna",
    term: "Saguṇa",
    altSpellings: ["Saguna"],
    devanagari: "सगुण",
    category: "Ontology",
    definition: "Endowed with divine qualities and attributes.",
    explanation:
      "Refers to Ishvara or Brahman manifesting with auspicious attributes (kalyāṇa-guṇa), form, and personality.",
    sources: ["Vedāntatattvaṁ Curated Kośa"],
    relatedTerms: ["nirguna", "brahman", "acintya", "form", "guna", "ishvara", "kramamukti", "nirguna-brahman", "nirvishesha", "nityasuri", "omniscience", "sarvajna", "savishesha", "shabalabrahma", "shiva", "yuktimallika"],
  },
  nirguna: {
    key: "nirguna",
    term: "Nirguṇa",
    altSpellings: ["Nirguna"],
    devanagari: "निर्गुण",
    category: "Ontology",
    definition: "Transcending all empirical attributes and material qualities.",
    explanation:
      "Brahman beyond all human concepts, categories, and triple modes of material nature (guṇas).",
    sources: ["Vedāntatattvaṁ Curated Kośa"],
    relatedTerms: ["saguna", "brahman", "advaita", "anirvacya", "fearless", "formless", "arupaka", "guna", "gnosis", "kevala", "kutastha", "manifest", "neti-neti", "nirakara", "niranjana", "nirapeksha", "nirbhaya", "nirguna-brahman", "nirvikara", "nirvikalpa", "nirvishesha", "nishkriya", "omniscience", "savishesha", "shuddha", "shuddhacaitanya", "shuddhacit", "svaprakasha", "yuktimallika"],
  },
  abheda: {
    key: "abheda",
    term: "Abheda",
    devanagari: "अभेद",
    category: "Hermeneutics",
    definition: "Non-difference; non-duality.",
    explanation:
      "The philosophical position that ultimate reality is single, without internal or external divisions.",
    sources: ["Vedāntatattvaṁ Curated Kośa"],
    relatedTerms: ["bheda", "advaita", "advaya", "brahman", "bhedabheda", "bhedabhedavada", "dvaita", "eka", "ekarupa", "paramadvaita", "phena"],
  },
  bheda: {
    key: "bheda",
    term: "Bheda",
    devanagari: "भेद",
    category: "Hermeneutics",
    definition: "Real, foundational difference.",
    explanation:
      "The doctrine (prominent in Dvaita) that differences between God, souls, and matter are absolute and eternal.",
    sources: ["Vedāntatattvaṁ Curated Kośa"],
    relatedTerms: ["abheda", "acintya", "jiva", "brahman", "bhedabheda", "bhedabhedavada", "bhartriprapanca", "dvaita", "nrisimhashrama", "yuktimallika"],
  },
  anusvara: {
    key: "anusvara",
    term: "Anusvāra",
    altSpellings: ["Anusvara", "Anusvāras"],
    devanagari: "अनुस्वार",
    category: "Grammar",
    definition: "Nasalized vowel sound mark (ṁ).",
    explanation:
      "Represented by a dot above Devanagari characters, signifying pure nasal resonance.",
    sources: ["Vedāntatattvaṁ Curated Kośa"],
    relatedTerms: ["visarga", "sandhi", "vyakarana"],
  },
  visarga: {
    key: "visarga",
    term: "Visarga",
    altSpellings: ["Visargas"],
    devanagari: "विसर्ग",
    category: "Grammar",
    definition: "Unvoiced post-vocalic aspiration mark (ḥ).",
    explanation:
      "Represented by two vertical dots in Devanagari, producing an aspirated echo of the preceding vowel.",
    sources: ["Vedāntatattvaṁ Curated Kośa"],
    relatedTerms: ["anusvara", "sandhi", "vyakarana"],
  },
  acintya: {
    key: "acintya",
    term: "Acintya",
    devanagari: "अचिन्त्य",
    category: "Ontology",
    definition: "Inconceivable beyond human logic.",
    explanation:
      "Key concept in Caitanya's school (Acintya Bhedābheda) holding that the relation between God and creation is simultaneously different and non-different beyond finite logic.",
    relatedTerms: ["bheda", "abheda", "brahman", "acinta", "sampradaya"],
  },
  pramana: {
    key: "pramana",
    term: "Pramāṇa",
    altSpellings: ["Pramana", "Pramāṇas"],
    devanagari: "प्रमाण",
    category: "Epistemology",
    definition: "Valid means of knowledge.",
    explanation:
      "Epistemological sources of valid knowledge accepted in Vedānta, primarily Pratyakṣa (perception), Anumāna (inference), and Śabda (verbal/scriptural testimony).",
    sources: ["Vedāntatattvaṁ Curated Kośa"],
    relatedTerms: ["anumanaprayoga", "apramaniki", "agamashastra", "darshana", "drishti", "gnosis", "hetu", "hetvabhasa", "jnana", "jnata", "jneya", "kalpanagaurava", "kalpanalaghava", "karana", "karya", "kshanika", "lakshana", "madhyastha", "manasagocara", "mutual-object", "nirakarana", "niyamaka", "pratyaksha", "shruti", "tarka", "vada", "vaidharmya", "vedamula", "vyaghata", "vyapti", "vyatireka", "yathartha"],
  },
  mahavakya: {
    key: "mahavakya",
    term: "Mahāvākya",
    altSpellings: ["Mahavakya", "Mahāvākyas"],
    devanagari: "महावाक्य",
    category: "Scripture",
    definition: "Great Upanishadic statement of identity.",
    explanation:
      "Profound aphorisms such as 'Tat Tvam Asi' (That Thou Art) or 'Aham Brahmāsmi' (I am Brahman) declaring supreme spiritual truth.",
    sources: ["Vedāntatattvaṁ Curated Kośa"],
    relatedTerms: ["brahman", "atman", "advaita", "prasthanatrayi", "chandogyopanishad", "brihadaranyakopanishad", "cit", "mandukya", "nididhyasana", "shankara", "shruti", "upanishad"],
  },
};

function mergeGlossaryDictionaries(): Record<string, GlossaryTerm> {
  const merged: Record<string, GlossaryTerm> = {};

  // Start with all 1,611 generated entries
  for (const [key, gen] of Object.entries(GENERATED_GLOSSARY_ENTRIES)) {
    merged[key] = { ...gen, key };
  }

  // Merge curated terms cleanly, preserving curated primary definitions and augmenting overlapping entries
  for (const [key, cur] of Object.entries(CURATED_GLOSSARY_ENTRIES)) {
    const existing = merged[key];
    if (existing) {
      const combinedAlt = Array.from(
        new Set([
          ...(cur.altSpellings || []),
          ...(existing.altSpellings || []),
          existing.term,
        ].filter((s) => s && s.toLowerCase() !== cur.term.toLowerCase()))
      );
      const combinedSources = Array.from(
        new Set([...(cur.sources || ["Vedāntatattvaṁ Curated Kośa"]), ...(existing.sources || [])])
      );
      const combinedRelated = Array.from(
        new Set([...(cur.relatedTerms || []), ...(existing.relatedTerms || [])])
      ).filter((rk) => rk !== key);

      merged[key] = {
        ...existing,
        ...cur,
        key,
        altSpellings: combinedAlt.length > 0 ? combinedAlt : undefined,
        explanation: `${cur.explanation} • ${existing.explanation}`,
        sources: combinedSources,
        sourceUrl: existing.sourceUrl || cur.sourceUrl,
        relatedTerms: combinedRelated,
      };
    } else {
      merged[key] = { ...cur, key };
    }
  }

  return merged;
}

export const GLOSSARY_DICTIONARY: Record<string, GlossaryTerm> = mergeGlossaryDictionaries();

export function normalizeGlossaryKey(rawWord: string): string {
  if (!rawWord) return "";
  return rawWord
    .trim()
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]/g, "");
}

// Precompute fast reverse-lookup table for O(1) resolution across IAST, ASCII, altSpellings, and Devanāgarī
// Pass 1: Primary keys and headwords always take precedence over another entry's altSpellings or shared Devanāgarī.
const FAST_TERM_LOOKUP: Map<string, GlossaryTerm> = (() => {
  const map = new Map<string, GlossaryTerm>();
  const entries = Object.entries(GLOSSARY_DICTIONARY);

  for (const [key, entry] of entries) {
    map.set(key.toLowerCase(), entry);
    const normKey = normalizeGlossaryKey(key);
    if (normKey && !map.has(normKey)) {
      map.set(normKey, entry);
    }
    const termLower = entry.term.toLowerCase();
    if (!map.has(termLower)) {
      map.set(termLower, entry);
    }
    const normTerm = normalizeGlossaryKey(entry.term);
    if (normTerm && !map.has(normTerm)) {
      map.set(normTerm, entry);
    }
  }

  // Pass 2: Register Devanāgarī and altSpellings without overwriting primary entries
  for (const [, entry] of entries) {
    if (entry.devanagari) {
      const deva = entry.devanagari.trim();
      if (deva && !map.has(deva)) {
        map.set(deva, entry);
      }
    }
    if (entry.altSpellings) {
      for (const alt of entry.altSpellings) {
        const altLower = alt.toLowerCase();
        if (altLower && !map.has(altLower)) {
          map.set(altLower, entry);
        }
        const normAlt = normalizeGlossaryKey(alt);
        if (normAlt && !map.has(normAlt)) {
          map.set(normAlt, entry);
        }
      }
    }
  }
  return map;
})();

/**
 * Finds a glossary term by exact, diacritic-insensitive ASCII, alt-spelling, or Devanāgarī matching.
 */
export function lookupTerm(rawWord: string): GlossaryTerm | null {
  if (!rawWord) return null;
  const trimmed = rawWord.trim();
  const lower = trimmed.toLowerCase();

  const direct =
    FAST_TERM_LOOKUP.get(lower) ||
    FAST_TERM_LOOKUP.get(trimmed) ||
    FAST_TERM_LOOKUP.get(normalizeGlossaryKey(trimmed));

  if (direct) return direct;

  // Fallback for Sanskrit Devanāgarī words carrying trailing visarga (ः) or anusvāra (ं)
  if (/[\u0900-\u097F]/.test(trimmed) && trimmed.length >= 3 && /[ःं]$/.test(trimmed)) {
    const stem = trimmed.slice(0, -1);
    const stemHit = FAST_TERM_LOOKUP.get(stem);
    if (stemHit) return stemHit;
  }

  return null;
}

export function getGlossaryEntryByKey(key: string): GlossaryTerm | null {
  return GLOSSARY_DICTIONARY[key] || lookupTerm(key);
}

export function getAllGlossaryEntries(): GlossaryTerm[] {
  return Object.values(GLOSSARY_DICTIONARY).sort((a, b) =>
    a.term.localeCompare(b.term, "en", { sensitivity: "base" })
  );
}

/**
 * Opens the global Vedānta Glossary Drawer focused on a specific term key (if provided)
 * from anywhere in Scholarly or Simple reading modes.
 */
export function openGlossaryDrawer(termKey?: string): void {
  if (typeof window === "undefined") return;
  const resolved = termKey ? lookupTerm(termKey)?.key || termKey : undefined;
  window.dispatchEvent(
    new CustomEvent("vedanta:open-glossary", {
      detail: { termKey: resolved },
    })
  );
}
