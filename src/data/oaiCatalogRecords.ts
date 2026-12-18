/**
 * Lightweight OAI-PMH 2.0 Catalog Metadata Index
 * Generated from PRESEEDED_GRANTHAS + getCatalogRecordForGrantha() so server bundles
 * remain compact (~50 KB) without pulling full verse corpora into serverless functions.
 */

export interface OaiCatalogSet {
  setSpec: string;
  setName: string;
}

export interface OaiCatalogRecord {
  id: string;
  oaiIdentifier: string;
  datestamp: string;
  setSpecs: string[];
  title: string;
  originalScriptTitle: string;
  creator: string;
  contributor: string;
  publisher: string;
  date: string;
  created: string;
  description: string;
  subjects: string[];
  source: string;
  languages: string[];
  rights: string;
  coverage: string;
  identifiers: string[];
  formats: string[];
  type: string;
}

export const OAI_EARLIEST_DATESTAMP = "2026-12-08T00:00:00Z";
export const OAI_REPOSITORY_DOMAIN = "vedantatattvam.com";
export const OAI_ADMIN_EMAIL = "vedantatattvam@gmail.com";

export const OAI_SETS: OaiCatalogSet[] = [
  {
    "setSpec": "acintya",
    "setName": "Acintya Bhedābheda (Gauḍīya Vaiṣṇava Sampradāya)"
  },
  {
    "setSpec": "advaita",
    "setName": "Advaita Vedānta (Kevalādvaita)"
  },
  {
    "setSpec": "dvaita",
    "setName": "Dvaita Vedānta (Tattvavāda)"
  },
  {
    "setSpec": "dvaitadvaita",
    "setName": "Dvaitādvaita Vedānta (Svābhāvika Bhedābheda)"
  },
  {
    "setSpec": "neo_vedanta",
    "setName": "Navyānubhava Vedānta (Modern & Integral Traditions)"
  },
  {
    "setSpec": "saktavisistadvaita",
    "setName": "Śāktaviśiṣṭādvaita & Śākta Vedānta"
  },
  {
    "setSpec": "suddhadvaita",
    "setName": "Śuddhādvaita Vedānta (Puṣṭimārga)"
  },
  {
    "setSpec": "swaminarayan",
    "setName": "Akṣara-Puruṣottama Darśana (Svāminārāyaṇa Vedānta)"
  },
  {
    "setSpec": "vedic_root",
    "setName": "Vedic Root & Prasthānatrayī (Śruti / Upaniṣads / Gītā / Brahmasūtra)"
  },
  {
    "setSpec": "visistadvaita",
    "setName": "Viśiṣṭādvaita Vedānta"
  }
];

export const OAI_RECORDS: OaiCatalogRecord[] = [
  {
    "id": "isopanisad",
    "oaiIdentifier": "oai:vedantatattvam.com:isopanisad",
    "datestamp": "2026-12-08T00:00:00Z",
    "setSpecs": [
      "vedic_root"
    ],
    "title": "Īśāvāsyopaniṣad",
    "originalScriptTitle": "ईशावास्योपनिषत्",
    "creator": "Vedic Ṛṣi Dadhyaṅ Ātharvaṇa (Śukla Yajurveda, Kāṇva Śākhā)",
    "contributor": "V. P. Limaye & R. D. Vadekar (Eighteen Principal Upaniṣads) (Editor)",
    "publisher": "Vedāntatattvam Digital Archive; Vaidika Saṁśodhana Maṇḍala (Poona (Pune))",
    "date": "1958",
    "created": "c. 6th – 4th Century BCE",
    "description": "The Īśāvāsyopaniṣad (popularly Īśopaniṣad) stands as the crown jewel and inaugural text among the Daśa (Ten) Principal Upaniṣads. Distinctive in being an integral part of the Saṁhitā itself (the 40th chapter of the Vājasaneyi Saṁhitā), this edition presents the Śānti Pāṭha, the complete verbatim Śāṅkarabhāṣya Upodghāta (Introduction), all eighteen canonical mantras, and the complete verbatim Śāṅkarabhāṣya (शा.भा.१–१८) concluding with the classical colophon. [2 chapters, 19 digitized units.]",
    "subjects": [
      "Vedic Śruti Root (All-Vedānta Fountainhead)",
      "Upanishads. Īśopaniṣad",
      "Vedic literature",
      "Vedanta",
      "Mukhya Upaniṣad",
      "Śukla Yajurveda",
      "Vājasaneyi Saṁhitā 40",
      "Vidyā and Avidyā",
      "DDC 294.59218",
      "UDC 233-242.5"
    ],
    "source": "Vedāntatattvam Digital Archive",
    "languages": [
      "sa"
    ],
    "rights": "Public Domain (CC0 1.0) / Editorial Apparatus CC BY-SA 4.0",
    "coverage": "Northern India (Videha / Kuru-Pañcāla)",
    "identifiers": [
      "https://www.vedantatattvam.com/text/isopanisad/1/0",
      "VT-SRU-0001",
      "ark:/82340/vt.sru.isopanisad",
      "https://www.wikidata.org/entity/Q851162"
    ],
    "formats": [
      "text/html",
      "text/plain; charset=UTF-8"
    ],
    "type": "Text"
  },
  {
    "id": "kenopanisad",
    "oaiIdentifier": "oai:vedantatattvam.com:kenopanisad",
    "datestamp": "2026-12-08T00:00:00Z",
    "setSpecs": [
      "vedic_root"
    ],
    "title": "Kenopaniṣad",
    "originalScriptTitle": "केनोपनिषत्",
    "creator": "Talavakāra (Jaiminīya) Śākhā of Sāmaveda",
    "contributor": "V. P. Limaye & R. D. Vadekar (Editor)",
    "publisher": "Vedāntatattvam Digital Archive; Vaidika Saṁśodhana Maṇḍala (Poona (Pune))",
    "date": "1958",
    "created": "c. 6th – 4th Century BCE",
    "description": "The Kenopaniṣad (Talavakāra Upaniṣad) of the Sāmaveda investigates the ultimate animating impulse behind human consciousness, questioning by whose impulse (Kena) the mind thinks, the life-breath stirs, and the senses perceive. Spanning four profound Khaṇḍas, it demonstrates that Brahman is the unobjectifiable Ear of the ear, Eye of the eye, and Mind of the mind ('Nedam yadidam upāsate'); reveals the epistemological paradox that Brahman is known when realized as beyond mental knowing; dramatizes the famous Yakṣopākhyāna wherein the fire-god Agni and wind-god Vāyu cannot burn or move a mere blade of grass before the mysterious Yakṣa, before Umā Haimavatī reveals It to Indra as Brahman; and concludes with the sublime meditation on Brahman as the Flash of Lightning (Vidyut) and Supreme Beloved (Tadvanam). [4 chapters, 35 digitized units.]",
    "subjects": [
      "Vedic Śruti Root (All-Vedānta Fountainhead)",
      "Upanishads. Kenopaniṣad",
      "Vedanta",
      "Sāmaveda",
      "Talavakāra Brāhmaṇa",
      "Umā Haimavatī",
      "Pratibodha-viditam",
      "DDC 294.59218",
      "UDC 233-242.5"
    ],
    "source": "Vedāntatattvam Digital Archive",
    "languages": [
      "sa"
    ],
    "rights": "Public Domain (CC0 1.0)",
    "coverage": "Northern India",
    "identifiers": [
      "https://www.vedantatattvam.com/text/kenopanisad/1/1.1",
      "VT-SRU-0002",
      "ark:/82340/vt.sru.kenopanisad",
      "https://www.wikidata.org/entity/Q1138632"
    ],
    "formats": [
      "text/html",
      "text/plain; charset=UTF-8"
    ],
    "type": "Text"
  },
  {
    "id": "kathopanisad",
    "oaiIdentifier": "oai:vedantatattvam.com:kathopanisad",
    "datestamp": "2026-12-08T00:00:00Z",
    "setSpecs": [
      "vedic_root"
    ],
    "title": "Kaṭhopaniṣad",
    "originalScriptTitle": "कठोपनिषत्",
    "creator": "Kaṭha Śākhā of Kṛṣṇa Yajurveda",
    "contributor": "V. P. Limaye & R. D. Vadekar (Editor)",
    "publisher": "Vedāntatattvam Digital Archive; Vaidika Saṁśodhana Maṇḍala (Poona (Pune))",
    "date": "1958",
    "created": "c. 5th – 3rd Century BCE",
    "description": "The Kaṭhopaniṣad of the Kṛṣṇa Yajurveda is among the most revered and poetic of the Mukhya Upaniṣads, framing the perennial riddle of existence through the dramatic confrontation between the young, pure-hearted seeker Naciketas and Yama, the King of Death. Granted three boons, Naciketas transcends worldly boons of longevity, wealth, and celestial maidens to demand the ultimate third boon: the truth of what survives physical demise ('Yeyaṁ prete vicikitsā manuṣye'). Through six profound Vallīs, Yama expounds the crucial distinction between the good (Śreyas) and the pleasant (Preyas), reveals the sacred syllable OM, unveils the unslain eternal Self ('Na jāyate mriyate vā'), charts the famous Chariot Metaphor (Ratha-Kalpanā) leading to Viṣṇu's supreme abode ('Tad viṣṇoḥ paramaṁ padam'), demonstrates non-duality ('Nehana nānāsti kiñcana'), and details the yoga of stilling the mind to unloose all knots of the heart ('Hṛdayasya granthayaḥ') into immortal realization. [6 chapters, 119 digitized units.]",
    "subjects": [
      "Vedic Śruti Root (All-Vedānta Fountainhead)",
      "Upanishads. Kaṭhopaniṣad",
      "Death -- Religious aspects -- Hinduism",
      "Kṛṣṇa Yajurveda",
      "Naciketas",
      "Yama",
      "Śreyas and Preyas",
      "Ratha-kalpanā",
      "DDC 294.59218",
      "UDC 233-242.5"
    ],
    "source": "Vedāntatattvam Digital Archive",
    "languages": [
      "sa"
    ],
    "rights": "Public Domain (CC0 1.0)",
    "coverage": "Northwestern / Northern India",
    "identifiers": [
      "https://www.vedantatattvam.com/text/kathopanisad/1.1/1.1.1",
      "VT-SRU-0003",
      "ark:/82340/vt.sru.kathopanisad",
      "https://www.wikidata.org/entity/Q720636"
    ],
    "formats": [
      "text/html",
      "text/plain; charset=UTF-8"
    ],
    "type": "Text"
  },
  {
    "id": "prasnopanisad",
    "oaiIdentifier": "oai:vedantatattvam.com:prasnopanisad",
    "datestamp": "2026-12-08T00:00:00Z",
    "setSpecs": [
      "vedic_root"
    ],
    "title": "Praśnopaniṣad",
    "originalScriptTitle": "प्रश्नोपनिषत्",
    "creator": "Pippalāda Śākhā of Atharvaveda",
    "contributor": "V. P. Limaye & R. D. Vadekar (Editor)",
    "publisher": "Vedāntatattvam Digital Archive; Vaidika Saṁśodhana Maṇḍala (Poona (Pune))",
    "date": "1958",
    "created": "c. 5th – 3rd Century BCE",
    "description": "The Praśnopaniṣad of the Atharvaveda is structured as an intimate, step-by-step masterclass in Brahmavidyā through six profound philosophical questions (Praśnas) asked by six dedicated seekers (Kabandhī, Bhārgava, Kausalya, Gārgya, Satyakāma, and Sukeśā) to the venerable sage Pippalāda after a year of austerity (tapas), self-restraint (brahmacarya), and faith (śraddhā). Spanning 67 mantras, the text systematically journeys from the cosmic genesis of living beings through the primordial polarity of Rayi (matter/form/moon) and Prāṇa (energy/life/sun); demonstrates the undisputed biological and cosmic supremacy of Prāṇa over the sensory deities through the Queen Bee allegory; maps the subtle anatomy of the fivefold prāṇas and the 72,000 branch nāḍīs centered in the heart; unlocks the phenomenology of waking, dream, and dreamless sleep (Suṣupti) resolving into the shadowless Imperishable Self (Akṣara); expounds the contemplative science of the sacred syllable OM across its three moras (A-U-M); and culminates in the revelation of the Person of Sixteen Parts (Ṣoḍaśakala Puruṣa) residing within the heart, whose parts dissolve into immortal non-duality like rivers merging into the ocean. [6 chapters, 67 digitized units.]",
    "subjects": [
      "Vedic Śruti Root (All-Vedānta Fountainhead)",
      "Upanishads. Praśnopaniṣad",
      "Prāṇa",
      "Atharvaveda",
      "Pippalāda",
      "Ṣaṭpraśna",
      "Ṣoḍaśakala Puruṣa",
      "DDC 294.59218",
      "UDC 233-242.5"
    ],
    "source": "Vedāntatattvam Digital Archive",
    "languages": [
      "sa"
    ],
    "rights": "Public Domain (CC0 1.0)",
    "coverage": "Northern India",
    "identifiers": [
      "https://www.vedantatattvam.com/text/prasnopanisad/1/1.1",
      "VT-SRU-0004",
      "ark:/82340/vt.sru.prasnopanisad",
      "https://www.wikidata.org/entity/Q1321902"
    ],
    "formats": [
      "text/html",
      "text/plain; charset=UTF-8"
    ],
    "type": "Text"
  },
  {
    "id": "mundakopanisad",
    "oaiIdentifier": "oai:vedantatattvam.com:mundakopanisad",
    "datestamp": "2026-12-08T00:00:00Z",
    "setSpecs": [
      "vedic_root"
    ],
    "title": "Muṇḍakopaniṣad",
    "originalScriptTitle": "मुण्डकोपनिषत्",
    "creator": "Śaunaka Śākhā of Atharvaveda",
    "contributor": "V. P. Limaye & R. D. Vadekar (Editor)",
    "publisher": "Vedāntatattvam Digital Archive; Vaidika Saṁśodhana Maṇḍala (Poona (Pune))",
    "date": "1958",
    "created": "c. 5th – 3rd Century BCE",
    "description": "The Muṇḍakopaniṣad of the Atharvaveda is universally celebrated as one of the most sublime, poetic, and uncompromising jewels of the Vedic Upaniṣadic canon. Spanning three Muṇḍakas divided into six Khaṇḍas (65 mantras), it opens with the lineage of Brahmavidyā transmitted from Brahmā to Atharvan, Aṅgir, Satyavaha, and Aṅgiras, answering Śaunaka's monumental query: 'What being known, does all this become known?' It clearly segregates Lower Knowledge (Aparā Vidyā: ritual injunctions, four Vedas, and six Vedāṅgas) from Higher Knowledge (Parā Vidyā: direct realization of the Imperishable Akṣara). The text unmasks the fragility of sacrificial works, famously denouncing ritual sacrifices as 'frail rafts' (plavā hyete adṛḍhā yajñarūpāḥ), and urges the sincere seeker to renounce works, cultivate dispassion (nirveda), and approach a Guru who is both śrotriya and brahmaniṣṭha. It articulates the cosmic emanation of all elements, beings, and virtues from the Akṣara Puruṣa; teaches the sacred archery of meditation with OM as the bow, the soul as the arrow, and Brahman as the target; portrays the immortal allegory of the Two Birds (Dvā Suparṇā); proclaims the eternal motto 'Satyameva Jayate Nānṛtam'; and roars the supreme non-dual truth that knowing Brahman, one becomes Brahman Itself (Brahmavid brahmaiva bhavati). [6 chapters, 65 digitized units.]",
    "subjects": [
      "Vedic Śruti Root (All-Vedānta Fountainhead)",
      "Upanishads. Muṇḍakopaniṣad",
      "Vedanta",
      "Atharvaveda",
      "Parā and Aparā Vidyā",
      "Satyameva Jayate",
      "Dvā Suparṇā",
      "DDC 294.59218",
      "UDC 233-242.5"
    ],
    "source": "Vedāntatattvam Digital Archive",
    "languages": [
      "sa"
    ],
    "rights": "Public Domain (CC0 1.0)",
    "coverage": "Northern India",
    "identifiers": [
      "https://www.vedantatattvam.com/text/mundakopanisad/1.1/1.1.1",
      "VT-SRU-0005",
      "ark:/82340/vt.sru.mundakopanisad",
      "https://www.wikidata.org/entity/Q1145676"
    ],
    "formats": [
      "text/html",
      "text/plain; charset=UTF-8"
    ],
    "type": "Text"
  },
  {
    "id": "mandukyopanisad",
    "oaiIdentifier": "oai:vedantatattvam.com:mandukyopanisad",
    "datestamp": "2026-12-08T00:00:00Z",
    "setSpecs": [
      "advaita"
    ],
    "title": "Māṇḍūkyopaniṣad & Kārikā",
    "originalScriptTitle": "माण्डूक्योपनिषत् (सकारिका)",
    "creator": "Atharvaveda Śruti & Ācārya Gauḍapāda (Kārikās)",
    "contributor": "Vidhushekhara Bhattacharya (The Āgamaśāstra of Gauḍapāda) (Editor)",
    "publisher": "Vedāntatattvam Digital Archive; University of Calcutta / Motilal Banarsidass (Calcutta / Delhi)",
    "date": "1943 (repr. 1989)",
    "created": "c. 2nd c. BCE (Mūla) / c. 6th c. CE (Kārikā)",
    "description": "The Māṇḍūkyopaniṣad of the Atharvaveda, accompanied by the celebrated Gauḍapāda Kārikā (Māṇḍūkya Kārikā), is universally acknowledged by traditional Vedāntins as the crest-jewel and supreme metaphysical essence of the entire Upaniṣadic corpus. According to the Muktikopaniṣad, 'The Māṇḍūkya alone is sufficient for an aspirant seeking liberation' (māṇḍūkyam ekam eva alaṁ mumukṣūṇāṁ vimuktaye). In its concise 12 Śruti mantras, it analyzes the entirety of existence through the holy syllable OM (Praṇava) and the four quarters (catuspād) of the Self: Viśva (waking gross experience), Taijasa (dream subtle experience), Prājña (deep sleep unitive seed consciousness), and Turiya (the transcendent, non-dual, partless Witness: Śānta, Śiva, Advaita). Complementing the Vedic revelation, Bhagavān Gauḍapādācārya—the paramaguru of Ādi Śaṅkarācārya—composed his monumental 215 Kārikās divided into four Prakaraṇas: (1) Āgama Prakaraṇa (harmonizing scriptural testimony and sound meditation), (2) Vaitathya Prakaraṇa (dialectically demonstrating the unreality of waking and dream duality via the axiom 'what exists neither before nor after is unreal even in the present'), (3) Advaita Prakaraṇa (establishing absolute non-duality via the Ghaṭākāśa pot-space analogy, Amanībhāva mind-transcendence, and Asparśa Yoga), and (4) Alātaśānti Prakaraṇa (annihilating all causal dogmas through the metaphor of the whirling firebrand and proclaiming radical Ajātivāda). [5 chapters, 227 digitized units.]",
    "subjects": [
      "Vedic Śruti & Advaita Vedānta Fountainhead",
      "Upanishads. Māṇḍūkyopaniṣad",
      "Gauḍapāda Ācārya. Gauḍapādakārikā",
      "Advaita",
      "Atharvaveda",
      "Oṁkāra",
      "Turīya",
      "Ajātivāda",
      "Gauḍapāda Kārikā",
      "Ayam Ātmā Brahma",
      "DDC 294.59218",
      "UDC 233-242.5"
    ],
    "source": "Vedāntatattvam Digital Archive",
    "languages": [
      "sa"
    ],
    "rights": "Public Domain (CC0 1.0)",
    "coverage": "India",
    "identifiers": [
      "https://www.vedantatattvam.com/text/mandukyopanisad/1/1",
      "VT-SRU-0006",
      "ark:/82340/vt.sru.mandukyopanisad",
      "https://www.wikidata.org/entity/Q1138672"
    ],
    "formats": [
      "text/html",
      "text/plain; charset=UTF-8"
    ],
    "type": "Text"
  },
  {
    "id": "aitareyopanisad",
    "oaiIdentifier": "oai:vedantatattvam.com:aitareyopanisad",
    "datestamp": "2026-12-08T00:00:00Z",
    "setSpecs": [
      "vedic_root"
    ],
    "title": "Aitareyopaniṣad",
    "originalScriptTitle": "ऐतरेयोपनिषत्",
    "creator": "Mahīdāsa Aitareya (Ṛgveda, Śākala Śākhā)",
    "contributor": "V. P. Limaye & R. D. Vadekar (Editor)",
    "publisher": "Vedāntatattvam Digital Archive; Vaidika Saṁśodhana Maṇḍala (Poona (Pune))",
    "date": "1958",
    "created": "c. 6th – 5th Century BCE",
    "description": "The Aitareyopaniṣad, belonging to the Ṛgveda and traditionally attributed to Sage Mahīdāsa Aitareya, is one of the most foundational and philosophically luminous of the Mukhya (Principal) Upaniṣads. Comprising 33 mantras distributed across three Adhyāyas and five Khaṇḍas, it delivers an incomparable cosmological, psychological, and metaphysical roadmap of existence. Adhyāya 1 opens with the sublime axiom that in the beginning the Self (Ātman) alone existed without a second, and recounts the creation of the four cosmic realms (Ambhas, Marīci, Mara, and Āpaḥ), the hatching of the Cosmic Person (Hiraṇyagarbha/Virāṭ) through divine brooding (Tapas), the descent of the cosmic deities into the human organism—celebrated as a divine masterpiece (sukṛtaṁ bata)—the creation of food and its assimilation through the downward breath (Apāna), the entrance of the Supreme Self through the sagittal suture of the skull (Vidṛti/Brahmarandhra), and the lightning epiphany of 'Idandra' ('I have seen This!'). Adhyāya 2 exposes the biological and transmigratory entrapment of the Jīva through the doctrine of the Three Births (conception, physical delivery, and reincarnation at death), contrasted with the legendary enlightenment of Sage Vāmadeva who, while yet lying in the womb, severed the hundred iron fortresses of karma like a soaring hawk. Adhyāya 3 culminates in an acute epistemological dissection of the heart and mind, showing all sixteen cognitive faculties to be mere designations of pure Consciousness, and proclaims the immortal Mahāvākya of the Ṛgveda: 'Prajñānaṁ Brahma'—Consciousness is Brahman. [5 chapters, 33 digitized units.]",
    "subjects": [
      "Vedic Śruti Root (All-Vedānta Fountainhead)",
      "Upanishads. Aitareyopaniṣad",
      "Vedanta",
      "Ṛgveda",
      "Aitareya Āraṇyaka",
      "Prajñānaṁ Brahma",
      "Mahāvākya",
      "DDC 294.59218",
      "UDC 233-242.5"
    ],
    "source": "Vedāntatattvam Digital Archive",
    "languages": [
      "sa"
    ],
    "rights": "Public Domain (CC0 1.0)",
    "coverage": "Northern India",
    "identifiers": [
      "https://www.vedantatattvam.com/text/aitareyopanisad/1.1/1.1.1",
      "VT-SRU-0007",
      "ark:/82340/vt.sru.aitareyopanisad",
      "https://www.wikidata.org/entity/Q410105"
    ],
    "formats": [
      "text/html",
      "text/plain; charset=UTF-8"
    ],
    "type": "Text"
  },
  {
    "id": "taittiriyopanisad",
    "oaiIdentifier": "oai:vedantatattvam.com:taittiriyopanisad",
    "datestamp": "2026-12-08T00:00:00Z",
    "setSpecs": [
      "vedic_root"
    ],
    "title": "Taittirīyopaniṣad",
    "originalScriptTitle": "तैत्तिरीयोपनिषत्",
    "creator": "Taittirīya Śākhā of Kṛṣṇa Yajurveda",
    "contributor": "V. P. Limaye & R. D. Vadekar (Editor)",
    "publisher": "Vedāntatattvam Digital Archive; Vaidika Saṁśodhana Maṇḍala (Poona (Pune))",
    "date": "1958",
    "created": "c. 6th – 5th Century BCE",
    "description": "The Taittirīyopaniṣad is one of the ten primary (Mukhya) Upaniṣads belonging to the Taittirīya recension of the Kṛṣṇa Yajurveda. Celebrated for its sublime poetic dignity, profound psychological analysis, and uncompromising metaphysics, it is divided into three immortal Vallīs: 1) Śīkṣāvallī (12 Anuvākas), expounding sacred phonetics (Varṇa, Svara, Mātrā), cosmic unifications (Saṁhitā-upāsanā), the mystical Vyahṛtis (Bhūḥ, Bhuvaḥ, Suvaḥ, Mahaḥ), meditation upon the golden Puruṣa in the heart, and the celebrated graduation convocation address ('Satyaṁ vada, dharmaṁ cara'); 2) Brahmānandavallī (9 Anuvākas), which establishes the fundamental definition of the Absolute as 'Satyaṁ Jñānam Anantaṁ Brahma', unfolds the revolutionary Pañcakośa doctrine (the Five Sheaths of personality: Annamaya, Prāṇamaya, Manomaya, Vijñānamaya, and Ānandamaya), unveils Brahman as pure aesthetic nectar and delight ('Raso vai saḥ'), establishes the fear of the cosmic order ('Bhīṣāsmād vātaḥ pavate'), and calculates the mathematical ladder of Supreme Bliss (Ānanda-mīmāṁsā); 3) Bhṛguvallī (10 Anuvākas), wherein Sage Bhṛgu undergoes successive stages of introspective contemplation (Tapas) under the guidance of his father Varuṇa to realize the non-difference of the Self from cosmic Bliss, culminating in sacred agricultural and hospitable vows ('Annaṁ bahu kurvīta', 'Na kañcana vasatau pratyācakṣīta') and the roaring mystical song of universal non-dual oneness ('Hā3vu! Aham annam, aham annādaḥ!'). [4 chapters, 51 digitized units.]",
    "subjects": [
      "Vedic Śruti Root (All-Vedānta Fountainhead)",
      "Upanishads. Taittirīyopaniṣad",
      "Vedanta",
      "Kṛṣṇa Yajurveda",
      "Pañcakośa",
      "Satyam Jñānam Anantam",
      "Śikṣāvallī",
      "Ānandavallī",
      "Bhṛguvallī",
      "DDC 294.59218",
      "UDC 233-242.5"
    ],
    "source": "Vedāntatattvam Digital Archive",
    "languages": [
      "sa"
    ],
    "rights": "Public Domain (CC0 1.0)",
    "coverage": "India (Kuru-Pañcāla / Dakṣiṇāpatha transmission)",
    "identifiers": [
      "https://www.vedantatattvam.com/text/taittiriyopanisad/1.1/1.1",
      "VT-SRU-0008",
      "ark:/82340/vt.sru.taittiriyopanisad",
      "https://www.wikidata.org/entity/Q926787"
    ],
    "formats": [
      "text/html",
      "text/plain; charset=UTF-8"
    ],
    "type": "Text"
  },
  {
    "id": "chandogyopanisad",
    "oaiIdentifier": "oai:vedantatattvam.com:chandogyopanisad",
    "datestamp": "2026-12-08T00:00:00Z",
    "setSpecs": [
      "vedic_root"
    ],
    "title": "Chāndogyopaniṣad",
    "originalScriptTitle": "छान्दोग्योपनिषत्",
    "creator": "Kauthuma / Rāṇāyanīya Śākhā of Sāmaveda",
    "contributor": "V. P. Limaye & R. D. Vadekar (Editor)",
    "publisher": "Vedāntatattvam Digital Archive; Vaidika Saṁśodhana Maṇḍala (Poona (Pune))",
    "date": "1958",
    "created": "c. 8th – 6th Century BCE",
    "description": "The Chāndogyopaniṣad, belonging to the Kauthuma śākhā of the Sāmaveda, is alongside the Bṛhadāraṇyaka one of the two oldest, longest, and most authoritative Upaniṣads in the entire Vedic canon. Comprising eight vast Adhyāyas, it spans the entire arc of spiritual evolution—from the musical and liturgical mysticism of the Udgītha (OM) and Sāman chants to the highest non-dual revelation of Vedānta. It houses the most renowned spiritual dialogues in human history: the Sadvidyā of Uddālaka Āruṇi revealing the supreme Mahāvākya 'TAT TVAM ASI' to Śvetaketu; the Bhūmā Vidyā of Sanatkumāra showing sorrow-stricken Nārada that the Infinite alone is Joy; the Dahara Vidyā revealing the infinite cosmos within the heart lotus; the fourfold dialectic of Prajāpati to Indra across 101 years of celibate tapas; the Madhu Vidyā revealing the Sun of Eternal Day; the Śāṇḍilya Vidyā proclaiming 'Sarvaṁ khalvidaṁ brahma'; the Pañcāgni Vidyā of the five cosmic fires and post-mortem paths; the Vaiśvānara Vidyā of the cosmic Person; the Saṁvarga Vidyā of Raikva the cart-driver; and the spotless truthfulness of Satyakāma Jābāla. [8 chapters, 554 digitized units.]",
    "subjects": [
      "Vedic Śruti Root (All-Vedānta Fountainhead)",
      "Upanishads. Chāndogyopaniṣad",
      "Vedanta",
      "Sāmaveda",
      "Tat Tvam Asi",
      "Uddālaka Āruṇi",
      "Śvetaketu",
      "Bhūma-vidyā",
      "Dahara-vidyā",
      "DDC 294.59218",
      "UDC 233-242.5"
    ],
    "source": "Vedāntatattvam Digital Archive",
    "languages": [
      "sa"
    ],
    "rights": "Public Domain (CC0 1.0)",
    "coverage": "Northern India (Kuru-Pañcāla)",
    "identifiers": [
      "https://www.vedantatattvam.com/text/chandogyopanisad/1/1.1.1",
      "VT-SRU-0009",
      "ark:/82340/vt.sru.chandogyopanisad",
      "https://www.wikidata.org/entity/Q851153"
    ],
    "formats": [
      "text/html",
      "text/plain; charset=UTF-8"
    ],
    "type": "Text"
  },
  {
    "id": "brhadaranyakopanisad",
    "oaiIdentifier": "oai:vedantatattvam.com:brhadaranyakopanisad",
    "datestamp": "2026-12-08T00:00:00Z",
    "setSpecs": [
      "vedic_root"
    ],
    "title": "Bṛhadāraṇyakopaniṣad",
    "originalScriptTitle": "बृहदारण्यकोपनिषत्",
    "creator": "Śukla Yajurveda (Kāṇva Śākhā, Śatapatha Brāhmaṇa)",
    "contributor": "V. P. Limaye & R. D. Vadekar (Editor)",
    "publisher": "Vedāntatattvam Digital Archive; Vaidika Saṁśodhana Maṇḍala (Poona (Pune))",
    "date": "1958",
    "created": "c. 8th – 6th Century BCE",
    "description": "The Bṛhadāraṇyakopaniṣad ('Great Forest Upaniṣad'), constituting the fourteenth and final book of the Śatapatha Brāhmaṇa of the Śukla Yajurveda, is universally regarded alongside the Chāndogya as the supreme colossus of the Upaniṣadic canon. Spanning six monumental Adhyāyas (47 Brāhmaṇas, 441 Mantras) structured into three overarching Kāṇḍas—the Madhu-Kāṇḍa (Upadeśa: Adhyāyas 1 and 2 presented in full across all 12 Brāhmaṇas, 146 mantras, and Ādi Śaṅkarācārya's complete verbatim Upodghāta and Bhāṣyam), the Muni-Kāṇḍa or Yājñavalkya-Kāṇḍa (Upapatti: Adhyāyas 3 and 4 presented in full across all 15 Brāhmaṇas, 190 mantras, and complete verbatim Śāṅkarabhāṣya), and the Khila-Kāṇḍa (Upāsanā: Adhyāyas 5 and 6 presented in full across all 20 Brāhmaṇas, 105 mantras, and complete verbatim Śāṅkarabhāṣya)—it represents the ultimate summit of Vedic non-dualism. It contains the supreme Yajurvedic Mahāvākya 'AHAM BRAHMĀSMI' ('I am Brahman'), the world-renowned invocation 'Asato mā sad gamaya, tamaso mā jyotir gamaya, mṛtyor māmṛtaṁ gamaya', the incomparable dialectical tournament at King Janaka's multi-thousand-cow sacrifice where Sage Yājñavalkya defeats eight challengers including Gārgī Vācaknavī and Uddālaka Āruṇi, the two sublime dialogues with his contemplative wife Maitreyī ('Ātmani khalv are dṛṣṭe śrute mate vijñāte idaṁ sarvaṁ viditam... Vijñātāram are kena vijānīyāt'), the doctrine of the Inner Controller ('Antaryāmin'), the Imperishable Matrix ('Akṣara'), the apophatic absolute method ('Neti Neti'), the self-luminous nature of the soul ('Svayañjyotiḥ Puruṣa'), the calculus of infinite Bliss (Ānanda-Mīmāṁsā), Prajāpati's thunder-teaching of 'DA-DA-DA' (Dāmyata, Datta, Dayadhvam), the Four-Footed Gāyatrī ('Parorajas'), 'Hiraṇmayena pātreṇa... Yo'sāv asau puruṣaḥ so'ham asmi', the Pañcāgni-Vidyā with Devayāna and Pitṛyāna, and the maternal lineage of transmission. [6 chapters, 441 digitized units.]",
    "subjects": [
      "Vedic Śruti Root (All-Vedānta Fountainhead)",
      "Upanishads. Bṛhadāraṇyakopaniṣad",
      "Vedanta",
      "Śukla Yajurveda",
      "Yājñavalkya",
      "Maitreyī",
      "Gārgī",
      "Ahaṁ Brahmāsmi",
      "Neti Neti",
      "DDC 294.59218",
      "UDC 233-242.5"
    ],
    "source": "Vedāntatattvam Digital Archive",
    "languages": [
      "sa"
    ],
    "rights": "Public Domain (CC0 1.0)",
    "coverage": "Videha (Mithilā) / Northern India",
    "identifiers": [
      "https://www.vedantatattvam.com/text/brhadaranyakopanisad/1/1.1.1",
      "VT-SRU-0010",
      "ark:/82340/vt.sru.brhadaranyakopanisad",
      "https://www.wikidata.org/entity/Q720632"
    ],
    "formats": [
      "text/html",
      "text/plain; charset=UTF-8"
    ],
    "type": "Text"
  },
  {
    "id": "acamanopanisad",
    "oaiIdentifier": "oai:vedantatattvam.com:acamanopanisad",
    "datestamp": "2026-12-08T00:00:00Z",
    "setSpecs": [
      "vedic_root"
    ],
    "title": "Ācamanopaniṣat",
    "originalScriptTitle": "आचमनोपनिषत्",
    "creator": "Vedic Śruti / Itaropaniṣad Canon",
    "contributor": "Dr. Saibal Acharya & Vedāntatattvam Editorial Board (Editor)",
    "publisher": "Vedāntatattvam Digital Archive; Vedāntatattvam Digital Research Library (India)",
    "date": "2026",
    "created": "Vedic Antiquity (Śruti Fountainhead)",
    "description": "The Ācamanopaniṣat (आचमनोपनिषत्) is an esoteric Vedic Upaniṣad that reveals the profound cosmological, bodily, and spiritual reality behind the universal daily rite of Ācamana (purificatory water sipping and sprinkling). Far from a mere external washing, the Upaniṣad exposes the human body as a living altar of cosmic deities. It identifies the five sacred Tīrthas residing upon the right hand (Deva, Ārṣa, Pitṛ, Brahma, and Agni-tīrthas), sets forth the disciplined posture, and prescribes the cow-ear (Gokarṇa) hand gesture with bean-submerging water quantity. Through three sips, the seeker internally propitiates the Ṛgveda, Yajurveda, and Sāmaveda, while touching the lips honors the Atharvaveda. Sequential sprinkling (Prokṣaṇa) then consecrates the senses to Agni, Sun and Moon, Earth, Viṣṇu, Rudra, and Kubera, sanctifying the entire microcosm. [1 chapter, 3 digitized units.]",
    "subjects": [
      "Vedic Śruti Root (Itaropaniṣadaḥ)",
      "Upanishads",
      "Vedic literature",
      "Vedanta",
      "इतरोपनिषद् (Itaropaniṣad)",
      "vedic root",
      "3 Sacred Mantras with Complete Exegesis",
      "Sanskrit",
      "Vedānta",
      "DDC 294.59218",
      "UDC 233-242.5"
    ],
    "source": "Vedāntatattvam Digital Archive",
    "languages": [
      "sa"
    ],
    "rights": "Public Domain Classical Text (CC0 1.0) / Editorial Apparatus CC BY-SA 4.0",
    "coverage": "India (South Asia)",
    "identifiers": [
      "https://www.vedantatattvam.com/text/acamanopanisad/1/1",
      "VT-SRU-5665",
      "ark:/82340/vt.sru.acamanopanisad"
    ],
    "formats": [
      "text/html",
      "text/plain; charset=UTF-8"
    ],
    "type": "Text"
  },
  {
    "id": "brahmasutra",
    "oaiIdentifier": "oai:vedantatattvam.com:brahmasutra",
    "datestamp": "2026-12-08T00:00:00Z",
    "setSpecs": [
      "vedic_root"
    ],
    "title": "Brahma Sūtras",
    "originalScriptTitle": "श्री ब्रह्मसूत्राणि",
    "creator": "Maharṣi Bādarāyaṇa Kṛṣṇa Dvaipāyana Veda-Vyāsa (महर्षि बादरायण वेदव्यासः)",
    "contributor": "Dr. Saibal Acharya & Vedāntatattvam Editorial Board (Editor)",
    "publisher": "Vedāntatattvam Digital Archive; Vedāntatattvam Digital Research Library (India)",
    "date": "2026",
    "created": "Classical Antiquity (Nyāya / Sūtra Prasthāna Fountainhead)",
    "description": "The Brahma Sūtras (also termed Śārīraka-Sūtras, Vedānta-Sūtras, or Uttara-Mīmāṁsā) composed by Sage Bādarāyaṇa constitutes the supreme logical and dialectical pillar (Nyāya-Prasthāna) of the Prasthānatrayī. In 555 terse, penetrating aphorisms structured across four Adhyāyas, it harmonizes the seemingly divergent utterances of the Upaniṣadic corpus into an impregnable metaphysical unity. Adhyāya 1 (Samanvaya) resolves all ambiguous Vedic texts onto non-dual Brahman, crowned by the immortal Catussūtrī ('Athāto Brahmajijñāsā', 'Janmādyasya yataḥ', 'Śāstrayonitvāt', 'Tat tu samanvayāt') and the Prakṛtyadhikaraṇa proving Brahman as both efficient and material cause. Adhyāya 2 (Avirodha) defends the Vedāntic vision against all objections, establishing the non-difference of effect and cause ('Tadananyatvam ārambhaṇaśabdādibhyaḥ'), showing creation as spontaneous divine sport ('Lokavat tu līlākaivalyam'), and launching a devastating critique (the celebrated Tarka-Pāda) that dismantles Sāṅkhya Pradhāna, Vaiśeṣika atomism, Buddhist Sarvāstivāda and Vijñānavāda ('Nābhāva upalabdheḥ'), Jaina Syādvāda, and Pāśupata theism. Adhyāya 3 (Sādhana) delineates the spiritual path: awakening dispassion through the analysis of transmigration, revealing dreams as mental appearance ('Māyāmātraṁ tu'), expounding Brahman's formless majesty ('Arūpavad eva hi') and the true meaning of 'Neti Neti' ('Prakṛtaitāvattvaṁ hi pratiṣedhati tato bravīti ca bhūyaḥ'), synthesizing meditation vidyās, and establishing that direct Self-realization alone confers liberation ('Puruṣārtho'taḥ śabdāt'). Adhyāya 4 (Phala) unveils the fruit of realization: the destruction of accumulated karmas, the state of Jīvanmukti, the departure of the subtle body via the solar path, undivided union with the Absolute ('Avibhāgena dṛṣṭatvāt'), and the ultimate eternal assurance: 'Anāvṛttiḥ śabdād anāvṛttiḥ śabdāt' (From which there is no return, on account of scriptural testimony). [4 chapters, 37 digitized units.]",
    "subjects": [
      "Nyāya-Prasthāna (The Foundational Logical Canon of all Vedānta)",
      "Upanishads",
      "Vedic literature",
      "Vedanta",
      "Nyāya-Prasthāna",
      "vedic root",
      "4 Adhyāyas",
      "Sanskrit",
      "Vedānta",
      "DDC 294.59218",
      "UDC 233-242.5"
    ],
    "source": "Vedāntatattvam Digital Archive",
    "languages": [
      "sa"
    ],
    "rights": "Public Domain Classical Text (CC0 1.0) / Editorial Apparatus CC BY-SA 4.0",
    "coverage": "India (South Asia)",
    "identifiers": [
      "https://www.vedantatattvam.com/text/brahmasutra/1/1.1.1",
      "VT-SRU-3127",
      "ark:/82340/vt.sru.brahmasutra"
    ],
    "formats": [
      "text/html",
      "text/plain; charset=UTF-8"
    ],
    "type": "Text"
  },
  {
    "id": "brahmasutra-saktabhasya",
    "oaiIdentifier": "oai:vedantatattvam.com:brahmasutra-saktabhasya",
    "datestamp": "2026-12-08T00:00:00Z",
    "setSpecs": [
      "saktavisistadvaita"
    ],
    "title": "Brahmasūtra-Śāktabhāṣyam (शाक्तभाष्यम्)",
    "originalScriptTitle": "शाक्तभाष्यम्",
    "creator": "Mahāmahopādhyāya Pañcānana Bhaṭṭācārya Tarkaratna (महामहोपाध्याय पञ्चानन तर्करत्नः)",
    "contributor": "Dr. Saibal Acharya & Vedāntatattvam Editorial Board (Editor)",
    "publisher": "Vedāntatattvam Digital Archive; Vedāntatattvam Digital Research Library (India)",
    "date": "2026",
    "created": "20th Century CE (1938 CE / 1344 B.S.)",
    "description": "The crowning monumental exegesis on Maharṣi Bādarāyaṇa's Brahma Sūtras from the authoritative perspective of Śākta-Vedānta, authored by the venerated Bengali polymath Mahāmahopādhyāya Pañcānana Bhaṭṭācārya Tarkaratna of Bhatpara. Setting forth the system of 'Svarūpādvaita' (स्वरूपाद्वैतवादः), this masterpiece demonstrates that Parā-Śakti (चिन्मयी आद्या शक्तिः) is not an illusory, indescribable (Anirvacanīya) superimposition as asserted by Kevalādvaita, but the very intrinsic nature (Svarūpa) of Supreme Brahman (Paramaśiva / Parabrahman). Creation is the authentic conscious play (Līlā-Vilāsa) and self-manifestation (Pariṇāma) of Cit-Śakti. Preserved from the classical 1938 edition published in Bhatpara. [1 chapter, 5 digitized units.]",
    "subjects": [
      "Śākta-Vedānta (स्वरूपाद्वैतवादः / शाक्तभाष्य-प्रस्थानम्)",
      "Lingayats -- Doctrines",
      "Śaivism",
      "Vedanta",
      "Bhatpara Śākta-Vedānta Tradition",
      "saktavisistadvaita",
      "555 Sūtras across 4 Adhyāyas",
      "Sanskrit",
      "Vedānta",
      "DDC 294.5513",
      "UDC 233.5"
    ],
    "source": "Vedāntatattvam Digital Archive",
    "languages": [
      "sa",
      "bn"
    ],
    "rights": "Public Domain Classical Text (CC0 1.0) / Editorial Apparatus CC BY-SA 4.0",
    "coverage": "India (South Asia)",
    "identifiers": [
      "https://www.vedantatattvam.com/text/brahmasutra-saktabhasya/1.1/1.1.1",
      "VT-SAK-6616",
      "ark:/82340/vt.sak.brahmasutra-saktabhasya"
    ],
    "formats": [
      "text/html",
      "text/plain; charset=UTF-8"
    ],
    "type": "Text"
  },
  {
    "id": "bhagavadgita",
    "oaiIdentifier": "oai:vedantatattvam.com:bhagavadgita",
    "datestamp": "2026-12-08T00:00:00Z",
    "setSpecs": [
      "vedic_root"
    ],
    "title": "Śrīmad Bhagavad Gītā",
    "originalScriptTitle": "श्रीमद्भगवद्गीता",
    "creator": "Kṛṣṇa Dvaipāyana Vyāsa (Mahābhārata Bhīṣmaparvan)",
    "contributor": "Shripad Krishna Belvalkar (BORI Critical Edition) (Editor)",
    "publisher": "Vedāntatattvam Digital Archive; Bhandarkar Oriental Research Institute (Poona (Pune))",
    "date": "1945",
    "created": "c. 400 BCE – 200 CE (Critical Stratigraphy)",
    "description": "The Śrīmad Bhagavad Gītā ('The Song of the Divine Lord') constitutes the foundational Smṛti-Prasthāna of the Vedāntic Prasthānatrayī. Embedded within the Bhīṣma Parva of the Mahābhārata, it delivers the immortal dialogue between Lord Śrī Kṛṣṇa and the warrior-prince Arjuna on the cusp of the colossal Kurukṣetra war. Structured across 18 Adhyāyas grouped into three sacred hexads (Ṣaṭkas)—Karma-Ṣaṭka (Chapters 1–6: discipline of selfless action), Bhakti-Ṣaṭka (Chapters 7–12: contemplation of the Divine Lord), and Jñāna-Ṣaṭka (Chapters 13–18: discriminative metaphysics and ultimate liberation)—the Gītā reconciles social duty, selfless service, intense emotional devotion, and uncompromising transcendental wisdom into an integrated, living spiritual science. [18 chapters, 163 digitized units.]",
    "subjects": [
      "Smṛti-Prasthāna (The Universal Song of the Divine)",
      "Bhagavadgītā -- Criticism, interpretation, etc.",
      "Hindu philosophy",
      "Vedanta",
      "Yoga",
      "Prasthānatrayī",
      "Smṛti-prasthāna",
      "Niṣkāma Karma",
      "Bhakti",
      "Jñāna",
      "Mahābhārata",
      "DDC 294.5924",
      "UDC 233-252"
    ],
    "source": "Vedāntatattvam Digital Archive (Critical text collated with BORI Poona edition)",
    "languages": [
      "sa"
    ],
    "rights": "Public Domain Sanskrit Text (CC0 1.0) / Editorial Apparatus CC BY-SA 4.0",
    "coverage": "Kurukṣetra / Āryāvarta (Northern India)",
    "identifiers": [
      "https://www.vedantatattvam.com/text/bhagavadgita/1/1.1",
      "VT-SMR-0001",
      "ark:/82340/vt.smr.bhagavadgita",
      "urn:isbn:978-81-208-0377-0",
      "https://www.wikidata.org/entity/Q8268"
    ],
    "formats": [
      "text/html",
      "text/plain; charset=UTF-8"
    ],
    "type": "Text"
  },
  {
    "id": "tattvabodha",
    "oaiIdentifier": "oai:vedantatattvam.com:tattvabodha",
    "datestamp": "2026-12-08T00:00:00Z",
    "setSpecs": [
      "advaita"
    ],
    "title": "Tattvabodha",
    "originalScriptTitle": "तत्त्वबोधः",
    "creator": "Ādi Śaṅkarācārya / Vāsudevendra Yogīndra Paramparā (श्रीमच्छङ्कराचार्यविरचितः)",
    "contributor": "Dr. Saibal Acharya & Vedāntatattvam Editorial Board (Editor)",
    "publisher": "Vedāntatattvam Digital Archive; Vedāntatattvam Digital Research Library (India)",
    "date": "2026",
    "created": "8th–14th Century CE (Classical Advaita Manual)",
    "description": "The Tattvabodhaḥ ('The Awakening to Truth') is the universally revered foundational primer of Kevalādvaita Vedānta. Opening with homage to Guru Vāsudevendra Yogīndra, it systematically unfolds the entire architecture of non-dual Self-inquiry in thirteen crisp question-and-answer sections: Sādhana-Catuṣṭaya (fourfold spiritual qualification), Tattva-Viveka (Ātman as Satya and everything else as Mithyā), Śarīra-Traya (gross, subtle, and causal bodies), the five Jñānendriyas and five Karmendriyas with their cosmic deities and objects, Avasthā-Traya (Viśva, Taijasa, Prājña), Pañca-Kośas (from Annamaya to Ānandamaya), Ātman as Saccidānanda distinct from everything known as 'mine', Caturviṁśati-Tattvotpatti and Pañcīkaraṇa (unity of microcosm and macrocosm), Jīva and Īśvara as reflections conditioned by Avidyā and Māyā, the Mahāvākya 'Tat Tvam Asi' via Vācyārtha and Lakṣyārtha, the unshakeable conviction of Jīvanmukti, and the threefold law of Karma (Āgāmi, Sañcita, Prārabdha). [13 chapters, 50 digitized units.]",
    "subjects": [
      "Advaita Vedānta (Kevalādvaita — Śaṅkara Paramparā)",
      "Advaita -- Early works to 1800",
      "Vedanta",
      "Hindu philosophy",
      "Prakaraṇa Grantha",
      "advaita",
      "13 Thematic Sections",
      "Sanskrit",
      "Vedānta",
      "DDC 181.482",
      "UDC 141.332(540)"
    ],
    "source": "Vedāntatattvam Digital Archive",
    "languages": [
      "sa"
    ],
    "rights": "Public Domain Classical Text (CC0 1.0) / Editorial Apparatus CC BY-SA 4.0",
    "coverage": "India (South Asia)",
    "identifiers": [
      "https://www.vedantatattvam.com/text/tattvabodha/1/1",
      "VT-ADV-6019",
      "ark:/82340/vt.adv.tattvabodha"
    ],
    "formats": [
      "text/html",
      "text/plain; charset=UTF-8"
    ],
    "type": "Text"
  },
  {
    "id": "mahavakyam",
    "oaiIdentifier": "oai:vedantatattvam.com:mahavakyam",
    "datestamp": "2026-12-08T00:00:00Z",
    "setSpecs": [
      "advaita"
    ],
    "title": "Mahāvākyam (Nivṛttibhāṣyam)",
    "originalScriptTitle": "महावाक्यम्",
    "creator": "Śrīman Nigrahācārya (श्रीमन्निग्रहाचार्यकृतम्)",
    "contributor": "Dr. Saibal Acharya & Vedāntatattvam Editorial Board (Editor)",
    "publisher": "Vedāntatattvam Digital Archive; Vedāntatattvam Digital Research Library (India)",
    "date": "2026",
    "created": "Contemporary / Classical Nigraha Lineage",
    "description": "The Mahāvākyam (Nivṛttibhāṣyam), composed by Śrīman Nigrahācārya at the age of twenty-five after receiving the revelation 'Asāv Ādityo Brahma' from Bhagavān Bhāskara (Sūrya) in a dream, is a unique Vedāntic-Āgamic synthesis expounding twenty-five Mahāvākyas. Beginning with seven invocatory verses honoring Ādi Śaṅkara, Rāmānuja, Rāmānanda, Madhva, Nimbārka, Vallabha, and the preceding Nigrahācāryas, it prescribes fourfold Nyāsa rituals (Vaiṣṇava, Śaiva, Śākta, and universal Mahāvākya Nyāsa), four meditative visualizations in the Heart, Throat, Brow, and Brahmarandhra, and a lucid commentary (Nivṛttibhāṣyam) with Hindi exposition on all 25 Mahāvākyas. [6 chapters, 35 digitized units.]",
    "subjects": [
      "Advaita Vedānta & Nigama-Āgama Samanvaya (निवृत्तिभाष्यम्)",
      "Advaita -- Early works to 1800",
      "Vedanta",
      "Hindu philosophy",
      "Nivṛttibhāṣya / Prakaraṇa",
      "advaita",
      "Sanskrit",
      "Vedānta",
      "DDC 181.482",
      "UDC 141.332(540)"
    ],
    "source": "Vedāntatattvam Digital Archive",
    "languages": [
      "sa",
      "hi"
    ],
    "rights": "Public Domain Classical Text (CC0 1.0) / Editorial Apparatus CC BY-SA 4.0",
    "coverage": "India (South Asia)",
    "identifiers": [
      "https://www.vedantatattvam.com/text/mahavakyam/1/01",
      "VT-ADV-7987",
      "ark:/82340/vt.adv.mahavakyam"
    ],
    "formats": [
      "text/html",
      "text/plain; charset=UTF-8"
    ],
    "type": "Text"
  },
  {
    "id": "advaitamakaranda",
    "oaiIdentifier": "oai:vedantatattvam.com:advaitamakaranda",
    "datestamp": "2026-12-08T00:00:00Z",
    "setSpecs": [
      "advaita"
    ],
    "title": "Advaitamakaranda",
    "originalScriptTitle": "अद्वैतमकरन्दः",
    "creator": "Śrī Lakṣmīdhara Kavi (श्रीलक्ष्मीधरकविविरचितः)",
    "contributor": "Dr. Saibal Acharya & Vedāntatattvam Editorial Board (Editor)",
    "publisher": "Vedāntatattvam Digital Archive; Vedāntatattvam Digital Research Library (India)",
    "date": "2026",
    "created": "15th / 17th Century CE",
    "description": "The Advaitamakarandaḥ ('The Nectar of Non-Duality'), composed by the luminous poet-philosopher Śrī Lakṣmīdhara Kavi with the renowned commentary 'Rasābhivyañjikā' by Śrī Svayamprakāśa Yati, is one of the most celebrated and concentrated jewels of Kevalādvaita Vedānta. In twenty-eight pristine Anuṣṭubh verses, it delivers an infallible series of dialectical proofs establishing direct Self-realization (Aparokṣānubhūti). Starting with the immediate intuition that the Self is ever-existent, ever-shining, and unconditionally dear (Sat-Cit-Ānanda), it systematically proves that the witness of change must be changeless, that memory and synthesis require an unmutating observer, that no entity can perceive its own non-existence, that darkness can never extinguish the light that reveals it, and that the world is an illusory projection in Consciousness like a painted mural on a flat wall or foam on the ocean of nectar, culminating in the sublime Mahāvākya synthesis of 'Tat Tvam Asi'. [2 chapters, 28 digitized units.]",
    "subjects": [
      "Advaita Vedānta (Kevalādvaita — Śaṅkara Paramparā)",
      "Advaita -- Early works to 1800",
      "Vedanta",
      "Hindu philosophy",
      "Prakaraṇa Grantha",
      "advaita",
      "28 Classical Metrical Kārikās",
      "Sanskrit",
      "Vedānta",
      "DDC 181.482",
      "UDC 141.332(540)"
    ],
    "source": "Vedāntatattvam Digital Archive",
    "languages": [
      "sa"
    ],
    "rights": "Public Domain Classical Text (CC0 1.0) / Editorial Apparatus CC BY-SA 4.0",
    "coverage": "India (South Asia)",
    "identifiers": [
      "https://www.vedantatattvam.com/text/advaitamakaranda/1/1",
      "VT-ADV-9073",
      "ark:/82340/vt.adv.advaitamakaranda"
    ],
    "formats": [
      "text/html",
      "text/plain; charset=UTF-8"
    ],
    "type": "Text"
  },
  {
    "id": "advaitarasamanjari",
    "oaiIdentifier": "oai:vedantatattvam.com:advaitarasamanjari",
    "datestamp": "2026-12-08T00:00:00Z",
    "setSpecs": [
      "advaita"
    ],
    "title": "Advaitarasamañjarī",
    "originalScriptTitle": "अद्वैतरसमञ्जरी",
    "creator": "Śrī Sadāśiva Brahmendra Sarasvatī (श्रीसदाशिवब्रह्मेन्द्रसरस्वतीविरचिता)",
    "contributor": "Dr. Saibal Acharya & Vedāntatattvam Editorial Board (Editor)",
    "publisher": "Vedāntatattvam Digital Archive; Vedāntatattvam Digital Research Library (India)",
    "date": "2026",
    "created": "18th Century CE",
    "description": "The Advaitarasamañjarī ('The Blossom of the Nectar of Non-Duality'), composed by the exalted Avadhūta sage and jīvanmukta Śrī Sadāśiva Brahmendra Sarasvatī (disciple of Śrī Paramaśivendra Sarasvatī), is an immortal poetic and dialectical gem of Kevalādvaita Vedānta. Through forty-four Vasantatilakā verses (preceded by seven invocatory ślokas) and vivid classical analogies—the hall of mirrors, the prince raised among hunters, the serpent-rope, mother-of-pearl silver, the double moon, the whirling firebrand, the lotus leaf untouched by water droplets, the serpent's cast-off sloughs, clouds drifting across the moon, the sleepy child fed by its mother, the king playing chess to pass time, barren alkaline earth untouched by rain or heat, and the actor dressed as a woman—Śrī Sadāśiva Brahmendra unveils the unreality of cosmic appearance and the effortless bliss of Jīvanmukti. [2 chapters, 51 digitized units.]",
    "subjects": [
      "Advaita Vedānta (Kevalādvaita — Śaṅkara Paramparā)",
      "Advaita -- Early works to 1800",
      "Vedanta",
      "Hindu philosophy",
      "Prakaraṇa Grantha",
      "advaita",
      "51 Verses",
      "Sanskrit",
      "Vedānta",
      "DDC 181.482",
      "UDC 141.332(540)"
    ],
    "source": "Vedāntatattvam Digital Archive",
    "languages": [
      "sa"
    ],
    "rights": "Public Domain Classical Text (CC0 1.0) / Editorial Apparatus CC BY-SA 4.0",
    "coverage": "India (South Asia)",
    "identifiers": [
      "https://www.vedantatattvam.com/text/advaitarasamanjari/1/1",
      "VT-ADV-8126",
      "ark:/82340/vt.adv.advaitarasamanjari"
    ],
    "formats": [
      "text/html",
      "text/plain; charset=UTF-8"
    ],
    "type": "Text"
  },
  {
    "id": "advaitapancaratnam",
    "oaiIdentifier": "oai:vedantatattvam.com:advaitapancaratnam",
    "datestamp": "2026-12-08T00:00:00Z",
    "setSpecs": [
      "advaita"
    ],
    "title": "Advaita Pañcaratnam",
    "originalScriptTitle": "अद्वैतपञ्चरत्नम्",
    "creator": "Śrīmad Ādi Śaṅkarācārya (श्रीमच्छङ्करभगवत्पूज्यपादः)",
    "contributor": "Dr. Saibal Acharya & Vedāntatattvam Editorial Board (Editor)",
    "publisher": "Vedāntatattvam Digital Archive; Vedāntatattvam Digital Research Library (India)",
    "date": "2026",
    "created": "8th Century CE",
    "description": "The Advaita-Pañcaratnam ('Five Jewels of Non-Duality', also revered as Ātma-Pañcakam) is a luminous five-verse masterpiece composed by Bhagavān Ādi Śaṅkarācārya, disciple of Śrī Govinda Bhagavatpāda. In five stately verses in the Śālinī metre culminating in the refrain 'Śivo'ham' ('I am auspicious non-dual Consciousness'), it distills the entire essence of Advaita Vedānta: negating identification with body, senses, mind, ego, vital breaths, and domestic attachments; shattering the illusion of individual jīva-hood through the Guru's word (like recognizing the rope in place of the imagined snake); exposing the waking world as dreamlike superimposition upon Sat-Cit-Ānanda; transferring birth, growth, decay, and agency solely to the body and ego; and revealing all external phenomena as mirror-like appearances within the sole non-dual Self. [1 chapter, 5 digitized units.]",
    "subjects": [
      "Advaita Vedānta (Kevalādvaita — Śaṅkara Paramparā)",
      "Advaita -- Early works to 1800",
      "Vedanta",
      "Hindu philosophy",
      "Prakaraṇa Stotra",
      "advaita",
      "5 Classical Metrical Ślokas",
      "Sanskrit",
      "Vedānta",
      "DDC 181.482",
      "UDC 141.332(540)"
    ],
    "source": "Vedāntatattvam Digital Archive",
    "languages": [
      "sa"
    ],
    "rights": "Public Domain Classical Text (CC0 1.0) / Editorial Apparatus CC BY-SA 4.0",
    "coverage": "India (South Asia)",
    "identifiers": [
      "https://www.vedantatattvam.com/text/advaitapancaratnam/1/1",
      "VT-ADV-8855",
      "ark:/82340/vt.adv.advaitapancaratnam"
    ],
    "formats": [
      "text/html",
      "text/plain; charset=UTF-8"
    ],
    "type": "Text"
  },
  {
    "id": "ganesapancaratnam",
    "oaiIdentifier": "oai:vedantatattvam.com:ganesapancaratnam",
    "datestamp": "2026-12-16T00:00:00Z",
    "setSpecs": [
      "advaita"
    ],
    "title": "Śrī Gaṇeśa Pañcaratnam",
    "originalScriptTitle": "श्रीगणेशपञ्चरत्नम्",
    "creator": "Śrīmad Ādi Śaṅkarācārya (श्रीमच्छङ्करभगवत्पूज्यपादः)",
    "contributor": "Dr. Saibal Acharya & Vedāntatattvam Editorial Board (Editor)",
    "publisher": "Vedāntatattvam Digital Archive; Vedāntatattvam Digital Research Library (India)",
    "date": "2026",
    "created": "8th Century CE",
    "description": "Śrī Gaṇeśa Pañcaratnam ('Five Jewels on Śrī Gaṇeśa', also named Mahāgaṇeśapañcaratnam in its phalaśruti) is a celebrated six-stanza hymn by Śrīmad Ādi Śaṅkarācārya composed in the brisk, rhythmic Pañcacāmara metre. Across five jewel-stanzas and a concluding phalaśruti, it reveres Vināyaka as the bestower of liberation (vimukti-sādhaka), identifies Him as Parātpara Maheśvara and the imperishable Reality (akṣara) celebrated in eternal Vedic revelation (cirantanokti-bhājana), and culminates in inward contemplation of Ekadanta shining ceaselessly within the heart of yogīs. [1 chapter, 6 digitized units.]",
    "subjects": [
      "Advaita Vedānta (Kevalādvaita — Śaṅkara Paramparā)",
      "Gaṇeśa (Hindu deity)",
      "Vedanta",
      "Hindu hymns, Sanskrit",
      "Stotra / Pañcaratnam",
      "advaita",
      "6 Classical Metrical Ślokas",
      "Sanskrit",
      "Pañcacāmara",
      "DDC 181.482",
      "UDC 233-534"
    ],
    "source": "Vedāntatattvam Digital Archive",
    "languages": [
      "sa"
    ],
    "rights": "Public Domain Classical Text (CC0 1.0) / Editorial Apparatus CC BY-SA 4.0",
    "coverage": "India (South Asia)",
    "identifiers": [
      "https://www.vedantatattvam.com/text/ganesapancaratnam/1/1",
      "VT-ADV-8856",
      "ark:/82340/vt.adv.ganesapancaratnam"
    ],
    "formats": [
      "text/html",
      "text/plain; charset=UTF-8"
    ],
    "type": "Text"
  },
  {
    "id": "ganesabhujangam",
    "oaiIdentifier": "oai:vedantatattvam.com:ganesabhujangam",
    "datestamp": "2026-12-16T00:00:00Z",
    "setSpecs": [
      "advaita"
    ],
    "title": "Gaṇeśabhujaṅgam",
    "originalScriptTitle": "गणेशभुजङ्गम्",
    "creator": "Śrīmad Ādi Śaṅkarācārya (श्रीमच्छङ्करभगवत्पूज्यपादः)",
    "contributor": "Dr. Saibal Acharya & Vedāntatattvam Editorial Board (Editor)",
    "publisher": "Vedāntatattvam Digital Archive; Vedāntatattvam Digital Research Library (India)",
    "date": "2026",
    "created": "8th Century CE",
    "description": "Śrī Gaṇeśabhujaṅgam is a classic nine-verse hymn in sweeping Bhujaṅgaprayāta metre attributed to Śrīmad Ādi Śaṅkarācārya. Beginning with vibrant contemplative portraits of Gaṇādhīśa dancing to waist-bell chimes, delighting in vīṇā harmony, shining in dawn-crimson splendor, and crowned with the crescent moon (vv. 1–5), it progresses into yogic realization of Kalā and Bindu (v. 6), culminates in direct Nirguṇa Advaita recognition of Ekākṣara, Nirvikalpa, form-free Oṁkāra Brahman (vv. 7–8), and closes with a dawn phalaśruti promising perfection of speech and all noble aims (v. 9). [1 chapter, 9 digitized units.]",
    "subjects": [
      "Advaita Vedānta (Kevalādvaita — Śaṅkara Paramparā)",
      "Gaṇeśa (Hindu deity)",
      "Vedanta",
      "Hindu hymns, Sanskrit",
      "Stotra / Bhujaṅgaprayāta",
      "advaita",
      "9 Classical Metrical Ślokas",
      "Sanskrit",
      "Bhujaṅgaprayāta",
      "DDC 181.482",
      "UDC 233-534"
    ],
    "source": "Vedāntatattvam Digital Archive",
    "languages": [
      "sa"
    ],
    "rights": "Public Domain Classical Text (CC0 1.0) / Editorial Apparatus CC BY-SA 4.0",
    "coverage": "India (South Asia)",
    "identifiers": [
      "https://www.vedantatattvam.com/text/ganesabhujangam/1/1",
      "VT-ADV-8857",
      "ark:/82340/vt.adv.ganesabhujangam"
    ],
    "formats": [
      "text/html",
      "text/plain; charset=UTF-8"
    ],
    "type": "Text"
  },
  {
    "id": "bhavanibhujangam",
    "oaiIdentifier": "oai:vedantatattvam.com:bhavanibhujangam",
    "datestamp": "2026-12-17T00:00:00Z",
    "setSpecs": [
      "advaita"
    ],
    "title": "Bhavānībhujaṅgam",
    "originalScriptTitle": "भवानीभुजङ्गम्",
    "creator": "Śrīmad Ādi Śaṅkarācārya (श्रीमच्छङ्करभगवत्पूज्यपादः)",
    "contributor": "Dr. Saibal Acharya & Vedāntatattvam Editorial Board (Editor)",
    "publisher": "Vedāntatattvam Digital Archive; Vedāntatattvam Digital Research Library (India)",
    "date": "2026",
    "created": "8th Century CE",
    "description": "Śrī Bhavānībhujaṅgam is a luminous seventeen-stanza hymn in Bhujaṅgaprayāta metre attributed to Śrīmad Ādi Śaṅkarācārya. Opening with Kuṇḍalinī-Śrīvidyā contemplation within the suṣumnā and six cakras (vv. 1–2), unfolding a tender foot-to-crown (pādādi-keśānta) meditation upon the Mother's form (vv. 3–9), rising to Her subtle vāṅmaya radiance in the heart and Śrīcakra adoration on Śiva's lap (vv. 10–11), it proclaims pure Advaita Vivartavāda ('tvad-anyo na kaścit prapañco 'sti') and total surrender (vv. 12–15), and concludes with dual phalaśruti stanzas promising Her eternal Vedic state and fearlessness through joyful chanting of 'Bhavānī' (vv. 16–17). [1 chapter, 17 digitized units.]",
    "subjects": [
      "Advaita Vedānta (Kevalādvaita — Śaṅkara Paramparā)",
      "Bhavānī / Tripurasundarī (Hindu Devī)",
      "Śrīvidyā & Advaita Samanvaya",
      "Vedanta",
      "Hindu hymns, Sanskrit",
      "Stotra / Bhujaṅgaprayāta",
      "advaita",
      "17 Classical Metrical Ślokas",
      "Sanskrit",
      "Bhujaṅgaprayāta",
      "DDC 181.482",
      "UDC 233-534"
    ],
    "source": "Vedāntatattvam Digital Archive",
    "languages": [
      "sa"
    ],
    "rights": "Public Domain Classical Text (CC0 1.0) / Editorial Apparatus CC BY-SA 4.0",
    "coverage": "India (South Asia)",
    "identifiers": [
      "https://www.vedantatattvam.com/text/bhavanibhujangam/1/1",
      "VT-ADV-8858",
      "ark:/82340/vt.adv.bhavanibhujangam"
    ],
    "formats": [
      "text/html",
      "text/plain; charset=UTF-8"
    ],
    "type": "Text"
  },
  {
    "id": "devibhujangastotram",
    "oaiIdentifier": "oai:vedantatattvam.com:devibhujangastotram",
    "datestamp": "2026-12-18T00:00:00Z",
    "setSpecs": [
      "advaita"
    ],
    "title": "Devībhujaṅgastotram",
    "originalScriptTitle": "देवीभुजङ्गस्तोत्रम्",
    "creator": "Śrīmad Ādi Śaṅkarācārya (श्रीमच्छङ्करभगवत्पूज्यपादः)",
    "contributor": "Dr. Saibal Acharya & Vedāntatattvam Editorial Board (Editor)",
    "publisher": "Vedāntatattvam Digital Archive; Vedāntatattvam Digital Research Library (India)",
    "date": "2026",
    "created": "8th Century CE",
    "description": "Śrī Devībhujaṅgastotram is a twenty-eight-stanza hymn in Bhujaṅgaprayāta metre attributed to Śrīmad Ādi Śaṅkarācārya celebrating Tripurasundarī-Śaṅkarādvaita as pure non-dual Consciousness transcending the five kośas and the tripuṭī of knower, knowing, and known. [1 chapter, 28 digitized units.]",
    "subjects": [
      "Advaita Vedānta (Kevalādvaita — Śaṅkara Paramparā)",
      "Devī / Tripurasundarī (Hindu Devī)",
      "Śrīvidyā & Advaita Samanvaya",
      "Vedanta",
      "Hindu hymns, Sanskrit",
      "Stotra / Bhujaṅgaprayāta",
      "advaita",
      "28 Classical Metrical Ślokas",
      "Sanskrit",
      "Bhujaṅgaprayāta",
      "DDC 181.482",
      "UDC 233-534"
    ],
    "source": "Vedāntatattvam Digital Archive",
    "languages": [
      "sa"
    ],
    "rights": "Public Domain Classical Text (CC0 1.0) / Editorial Apparatus CC BY-SA 4.0",
    "coverage": "India (South Asia)",
    "identifiers": [
      "https://www.vedantatattvam.com/text/devibhujangastotram/1/1",
      "VT-ADV-8859",
      "ark:/82340/vt.adv.devibhujangastotram"
    ],
    "formats": [
      "text/html",
      "text/plain; charset=UTF-8"
    ],
    "type": "Text"
  },
  {
    "id": "devicatussastyupacarapujastotram",
    "oaiIdentifier": "oai:vedantatattvam.com:devicatussastyupacarapujastotram",
    "datestamp": "2026-12-18T00:00:00Z",
    "setSpecs": [
      "advaita"
    ],
    "title": "Devīcatuḥṣaṣṭyupacārapūjāstotram",
    "originalScriptTitle": "देवीचतुःषष्ट्युपचारपूजास्तोत्रम्",
    "creator": "Śrīmad Ādi Śaṅkarācārya (श्रीमच्छङ्करभगवत्पूज्यपादः)",
    "contributor": "Dr. Saibal Acharya & Vedāntatattvam Editorial Board (Editor)",
    "publisher": "Vedāntatattvam Digital Archive; Vedāntatattvam Digital Research Library (India)",
    "date": "2026",
    "created": "8th Century CE",
    "description": "Śrī Devīcatuḥṣaṣṭyupacārapūjāstotram is the renowned seventy-two-stanza mental liturgy (mānasa-pūjā) offering sixty-four loving services to the Divine Mother from dawn awakening through nocturnal repose, serene dhyāna, forgiveness prayer, and phalaśruti. [1 chapter, 72 digitized units.]",
    "subjects": [
      "Advaita Vedānta (Kevalādvaita — Śaṅkara Paramparā)",
      "Mānasa-Pūjā / Devī Worship",
      "Śrīvidyā & Advaita Samanvaya",
      "Vedanta",
      "Hindu hymns, Sanskrit",
      "Stotra / Mānasa-Pūjā",
      "advaita",
      "72 Classical Metrical Ślokas",
      "Sanskrit",
      "DDC 181.482",
      "UDC 233-534"
    ],
    "source": "Vedāntatattvam Digital Archive",
    "languages": [
      "sa"
    ],
    "rights": "Public Domain Classical Text (CC0 1.0) / Editorial Apparatus CC BY-SA 4.0",
    "coverage": "India (South Asia)",
    "identifiers": [
      "https://www.vedantatattvam.com/text/devicatussastyupacarapujastotram/1/1",
      "VT-ADV-8860",
      "ark:/82340/vt.adv.devicatussastyupacarapujastotram"
    ],
    "formats": [
      "text/html",
      "text/plain; charset=UTF-8"
    ],
    "type": "Text"
  },
  {
    "id": "gauridasakam",
    "oaiIdentifier": "oai:vedantatattvam.com:gauridasakam",
    "datestamp": "2026-12-18T00:00:00Z",
    "setSpecs": [
      "advaita"
    ],
    "title": "Gaurīdaśakam",
    "originalScriptTitle": "गौरीदशकम्",
    "creator": "Śrīmad Ādi Śaṅkarācārya (श्रीमच्छङ्करभगवत्पूज्यपादः)",
    "contributor": "Dr. Saibal Acharya & Vedāntatattvam Editorial Board (Editor)",
    "publisher": "Vedāntatattvam Digital Archive; Vedāntatattvam Digital Research Library (India)",
    "date": "2026",
    "created": "8th Century CE",
    "description": "Śrī Gaurīdaśakam is an eleven-verse hymn (ten stanzas plus phalaśruti) attributed to Śrīmad Ādi Śaṅkarācārya praising Mother Gaurī as Satya-Jñānānandamayī, Śabdabrahman, and the radiant inner guide ascending from Mūlādhāra to Brahmarandhra. [1 chapter, 11 digitized units.]",
    "subjects": [
      "Advaita Vedānta (Kevalādvaita — Śaṅkara Paramparā)",
      "Gaurī / Pārvatī (Hindu Devī)",
      "Śrīvidyā & Advaita Samanvaya",
      "Vedanta",
      "Hindu hymns, Sanskrit",
      "Stotra / Daśakam",
      "advaita",
      "11 Classical Metrical Ślokas",
      "Sanskrit",
      "DDC 181.482",
      "UDC 233-534"
    ],
    "source": "Vedāntatattvam Digital Archive",
    "languages": [
      "sa"
    ],
    "rights": "Public Domain Classical Text (CC0 1.0) / Editorial Apparatus CC BY-SA 4.0",
    "coverage": "India (South Asia)",
    "identifiers": [
      "https://www.vedantatattvam.com/text/gauridasakam/1/1",
      "VT-ADV-8861",
      "ark:/82340/vt.adv.gauridasakam"
    ],
    "formats": [
      "text/html",
      "text/plain; charset=UTF-8"
    ],
    "type": "Text"
  },
  {
    "id": "kalyanavrstistava",
    "oaiIdentifier": "oai:vedantatattvam.com:kalyanavrstistava",
    "datestamp": "2026-12-18T00:00:00Z",
    "setSpecs": [
      "advaita"
    ],
    "title": "Kalyāṇavṛṣṭistavaḥ",
    "originalScriptTitle": "कल्याणवृष्टिस्तवः",
    "creator": "Śrīmad Ādi Śaṅkarācārya (श्रीमच्छङ्करभगवत्पूज्यपादः)",
    "contributor": "Dr. Saibal Acharya & Vedāntatattvam Editorial Board (Editor)",
    "publisher": "Vedāntatattvam Digital Archive; Vedāntatattvam Digital Research Library (India)",
    "date": "2026",
    "created": "8th Century CE",
    "description": "Śrī Kalyāṇavṛṣṭistavaḥ is a sixteen-stanza hymn attributed to Śrīmad Ādi Śaṅkarācārya invoking showers of auspicious grace from Mother Lalitā-Tripurasundarī, celebrating Her compassionate glances and union of Śrīvidyā with Advaitic realization. [1 chapter, 16 digitized units.]",
    "subjects": [
      "Advaita Vedānta (Kevalādvaita — Śaṅkara Paramparā)",
      "Tripurasundarī / Lalitā (Hindu Devī)",
      "Śrīvidyā & Advaita Samanvaya",
      "Vedanta",
      "Hindu hymns, Sanskrit",
      "Stotra / Stava",
      "advaita",
      "16 Classical Metrical Ślokas",
      "Sanskrit",
      "DDC 181.482",
      "UDC 233-534"
    ],
    "source": "Vedāntatattvam Digital Archive",
    "languages": [
      "sa"
    ],
    "rights": "Public Domain Classical Text (CC0 1.0) / Editorial Apparatus CC BY-SA 4.0",
    "coverage": "India (South Asia)",
    "identifiers": [
      "https://www.vedantatattvam.com/text/kalyanavrstistava/1/1",
      "VT-ADV-8862",
      "ark:/82340/vt.adv.kalyanavrstistava"
    ],
    "formats": [
      "text/html",
      "text/plain; charset=UTF-8"
    ],
    "type": "Text"
  },
  {
    "id": "lalitavadanaravindam",
    "oaiIdentifier": "oai:vedantatattvam.com:lalitavadanaravindam",
    "datestamp": "2026-12-18T00:00:00Z",
    "setSpecs": [
      "advaita"
    ],
    "title": "Lalitāvadanāravindam",
    "originalScriptTitle": "ललितावदनारविन्दम्",
    "creator": "Śrīmad Ādi Śaṅkarācārya (श्रीमच्छङ्करभगवत्पूज्यपादः)",
    "contributor": "Dr. Saibal Acharya & Vedāntatattvam Editorial Board (Editor)",
    "publisher": "Vedāntatattvam Digital Archive; Vedāntatattvam Digital Research Library (India)",
    "date": "2026",
    "created": "8th Century CE",
    "description": "Śrī Lalitāvadanāravindam is a serene six-verse hymn attributed to Śrīmad Ādi Śaṅkarācārya meditating tenderly upon the luminous lotus face of Mother Lalitā Tripurasundarī. [1 chapter, 6 digitized units.]",
    "subjects": [
      "Advaita Vedānta (Kevalādvaita — Śaṅkara Paramparā)",
      "Lalitā Tripurasundarī (Hindu Devī)",
      "Śrīvidyā & Advaita Samanvaya",
      "Vedanta",
      "Hindu hymns, Sanskrit",
      "Stotra",
      "advaita",
      "6 Classical Metrical Ślokas",
      "Sanskrit",
      "DDC 181.482",
      "UDC 233-534"
    ],
    "source": "Vedāntatattvam Digital Archive",
    "languages": [
      "sa"
    ],
    "rights": "Public Domain Classical Text (CC0 1.0) / Editorial Apparatus CC BY-SA 4.0",
    "coverage": "India (South Asia)",
    "identifiers": [
      "https://www.vedantatattvam.com/text/lalitavadanaravindam/1/1",
      "VT-ADV-8863",
      "ark:/82340/vt.adv.lalitavadanaravindam"
    ],
    "formats": [
      "text/html",
      "text/plain; charset=UTF-8"
    ],
    "type": "Text"
  },
  {
    "id": "mantramatrkapuspamalastava",
    "oaiIdentifier": "oai:vedantatattvam.com:mantramatrkapuspamalastava",
    "datestamp": "2026-12-18T00:00:00Z",
    "setSpecs": [
      "advaita"
    ],
    "title": "Mantramātṛkāpuṣpamālāstavaḥ",
    "originalScriptTitle": "मन्त्रमातृकापुष्पमालास्तवः",
    "creator": "Śrīmad Ādi Śaṅkarācārya (श्रीमच्छङ्करभगवत्पूज्यपादः)",
    "contributor": "Dr. Saibal Acharya & Vedāntatattvam Editorial Board (Editor)",
    "publisher": "Vedāntatattvam Digital Archive; Vedāntatattvam Digital Research Library (India)",
    "date": "2026",
    "created": "8th Century CE",
    "description": "Śrī Mantramātṛkāpuṣpamālāstavaḥ is a seventeen-stanza floral garland of praise attributed to Śrīmad Ādi Śaṅkarācārya weaving the sacred Mātṛkā letters and Śrīvidyā mantra contemplation into devotional Advaita verse. [1 chapter, 17 digitized units.]",
    "subjects": [
      "Advaita Vedānta (Kevalādvaita — Śaṅkara Paramparā)",
      "Mātṛkā / Śrīvidyā (Hindu Devī)",
      "Śrīvidyā & Advaita Samanvaya",
      "Vedanta",
      "Hindu hymns, Sanskrit",
      "Stotra / Stava",
      "advaita",
      "17 Classical Metrical Ślokas",
      "Sanskrit",
      "DDC 181.482",
      "UDC 233-534"
    ],
    "source": "Vedāntatattvam Digital Archive",
    "languages": [
      "sa"
    ],
    "rights": "Public Domain Classical Text (CC0 1.0) / Editorial Apparatus CC BY-SA 4.0",
    "coverage": "India (South Asia)",
    "identifiers": [
      "https://www.vedantatattvam.com/text/mantramatrkapuspamalastava/1/1",
      "VT-ADV-8864",
      "ark:/82340/vt.adv.mantramatrkapuspamalastava"
    ],
    "formats": [
      "text/html",
      "text/plain; charset=UTF-8"
    ],
    "type": "Text"
  },
  {
    "id": "navaratnamalika",
    "oaiIdentifier": "oai:vedantatattvam.com:navaratnamalika",
    "datestamp": "2026-12-18T00:00:00Z",
    "setSpecs": [
      "advaita"
    ],
    "title": "Navaratnamālikā",
    "originalScriptTitle": "नवरत्नमालिका",
    "creator": "Śrīmad Ādi Śaṅkarācārya (श्रीमच्छङ्करभगवत्पूज्यपादः)",
    "contributor": "Dr. Saibal Acharya & Vedāntatattvam Editorial Board (Editor)",
    "publisher": "Vedāntatattvam Digital Archive; Vedāntatattvam Digital Research Library (India)",
    "date": "2026",
    "created": "8th Century CE",
    "description": "Śrī Navaratnamālikā is a luminous nine-gem garland of meditative stanzas (with closing Rathoddhatā phalaśruti explicitly signed 'śaṅkareṇa racitām') uniting Śākta, Śaiva, and Vaiṣṇava iconography in contemplation of Paradevatā as Praṇava-rūpiṇī and synthesis of Veda and Āgama. [1 chapter, 10 digitized units.]",
    "subjects": [
      "Advaita Vedānta (Kevalādvaita — Śaṅkara Paramparā)",
      "Paradevatā / Tripurasundarī / Kālikā (Hindu Devī)",
      "Śrīvidyā & Advaita Samanvaya",
      "Vedanta",
      "Hindu hymns, Sanskrit",
      "Stotra / Navaratnamālikā",
      "advaita",
      "10 Classical Metrical Ślokas",
      "Sanskrit",
      "DDC 181.482",
      "UDC 233-534"
    ],
    "source": "Vedāntatattvam Digital Archive",
    "languages": [
      "sa"
    ],
    "rights": "Public Domain Classical Text (CC0 1.0) / Editorial Apparatus CC BY-SA 4.0",
    "coverage": "India (South Asia)",
    "identifiers": [
      "https://www.vedantatattvam.com/text/navaratnamalika/1/1",
      "VT-ADV-8865",
      "ark:/82340/vt.adv.navaratnamalika"
    ],
    "formats": [
      "text/html",
      "text/plain; charset=UTF-8"
    ],
    "type": "Text"
  },
  {
    "id": "saundaryalahari",
    "oaiIdentifier": "oai:vedantatattvam.com:saundaryalahari",
    "datestamp": "2026-12-18T00:00:00Z",
    "setSpecs": [
      "advaita"
    ],
    "title": "Saundaryalaharī",
    "originalScriptTitle": "सौन्दर्यलहरी",
    "creator": "Śrīmad Ādi Śaṅkarācārya (श्रीमच्छङ्करभगवत्पूज्यपादः)",
    "contributor": "Dr. Saibal Acharya & Vedāntatattvam Editorial Board (Editor)",
    "publisher": "Vedāntatattvam Digital Archive; Vedāntatattvam Digital Research Library (India)",
    "date": "2026",
    "created": "8th Century CE",
    "description": "Śrī Saundaryalaharī ('Wave of Beauty', comprising Ānandalaharī vv. 1–41 and Saundaryalaharī vv. 42–100) is the crown jewel of Śākta-Advaita devotional poetry in Śikhariṇī metre attributed to Śrīmad Ādi Śaṅkarācārya. Part I unveils Śiva-Śakti non-duality (v. 1), Maṇidvīpa (v. 8), Kuṇḍalinī ascent (vv. 9–10), Śrīcakra geometry (v. 11), Pañcadaśī mantra (v. 32), universal self-surrender (v. 27), and the six cakra meditations (vv. 36–41). Part II unfolds a radiant crown-to-foot (keśādi-pādānta) meditation culminating in Turīyā Parabrahman (v. 97), Jīvanmukti bliss (v. 99), and the closing offering of Her own words (v. 100). [2 chapters, 100 digitized units.]",
    "subjects": [
      "Advaita Vedānta (Kevalādvaita — Śaṅkara Paramparā)",
      "Tripurasundarī / Lalitā (Hindu Devī)",
      "Śrīvidyā & Advaita Samanvaya",
      "Vedanta",
      "Hindu hymns, Sanskrit",
      "Stotra / Laharī",
      "advaita",
      "100 Classical Śikhariṇī Ślokas",
      "Sanskrit",
      "Śikhariṇī",
      "DDC 181.482",
      "UDC 233-534"
    ],
    "source": "Vedāntatattvam Digital Archive",
    "languages": [
      "sa"
    ],
    "rights": "Public Domain Classical Text (CC0 1.0) / Editorial Apparatus CC BY-SA 4.0",
    "coverage": "India (South Asia)",
    "identifiers": [
      "https://www.vedantatattvam.com/text/saundaryalahari/1/1",
      "VT-ADV-8866",
      "ark:/82340/vt.adv.saundaryalahari"
    ],
    "formats": [
      "text/html",
      "text/plain; charset=UTF-8"
    ],
    "type": "Text"
  },
  {
    "id": "tripurasundaryastakam",
    "oaiIdentifier": "oai:vedantatattvam.com:tripurasundaryastakam",
    "datestamp": "2026-12-18T00:00:00Z",
    "setSpecs": [
      "advaita"
    ],
    "title": "Tripurasundaryaṣṭakam",
    "originalScriptTitle": "त्रिपुरसुन्दर्यष्टकम्",
    "creator": "Śrīmad Ādi Śaṅkarācārya (श्रीमच्छङ्करभगवत्पूज्यपादः)",
    "contributor": "Dr. Saibal Acharya & Vedāntatattvam Editorial Board (Editor)",
    "publisher": "Vedāntatattvam Digital Archive; Vedāntatattvam Digital Research Library (India)",
    "date": "2026",
    "created": "8th Century CE",
    "description": "Śrī Tripurasundaryaṣṭakam is a jewel-like eight-verse hymn in Pṛthvī metre attributed to Śrīmad Ādi Śaṅkarācārya, praising Mother Tripurasundarī in Her musical Śyāmalā/Mātaṅgī and crimson Lalitā aspects—from the kadamba grove and golden vīṇā (vv. 1–3) through the six lotus-cakras and Śrīcakra (v. 4), the beloved Lalitā japa-dhyāna (v. 7), and Her royal service by Śacī, Sarasvatī, and Lakṣmī (v. 8). [1 chapter, 8 digitized units.]",
    "subjects": [
      "Advaita Vedānta (Kevalādvaita — Śaṅkara Paramparā)",
      "Tripurasundarī / Śyāmalā / Mātaṅgī (Hindu Devī)",
      "Śrīvidyā & Advaita Samanvaya",
      "Vedanta",
      "Hindu hymns, Sanskrit",
      "Stotra / Aṣṭakam",
      "advaita",
      "8 Classical Pṛthvī Ślokas",
      "Sanskrit",
      "Pṛthvī",
      "DDC 181.482",
      "UDC 233-534"
    ],
    "source": "Vedāntatattvam Digital Archive",
    "languages": [
      "sa"
    ],
    "rights": "Public Domain Classical Text (CC0 1.0) / Editorial Apparatus CC BY-SA 4.0",
    "coverage": "India (South Asia)",
    "identifiers": [
      "https://www.vedantatattvam.com/text/tripurasundaryastakam/1/1",
      "VT-ADV-8867",
      "ark:/82340/vt.adv.tripurasundaryastakam"
    ],
    "formats": [
      "text/html",
      "text/plain; charset=UTF-8"
    ],
    "type": "Text"
  },
  {
    "id": "tripurasundarimanasapujastotram",
    "oaiIdentifier": "oai:vedantatattvam.com:tripurasundarimanasapujastotram",
    "datestamp": "2026-12-18T00:00:00Z",
    "setSpecs": [
      "advaita"
    ],
    "title": "Tripurasundarīmānasapūjāstotram",
    "originalScriptTitle": "त्रिपुरसुन्दरीमानसपूजास्तोत्रम्",
    "creator": "Śrīmad Ādi Śaṅkarācārya (श्रीमच्छङ्करभगवत्पूज्यपादः)",
    "contributor": "Dr. Saibal Acharya & Vedāntatattvam Editorial Board (Editor)",
    "publisher": "Vedāntatattvam Digital Archive; Vedāntatattvam Digital Research Library (India)",
    "date": "2026",
    "created": "8th Century CE",
    "description": "Śrī Tripurasundarīmānasapūjāstotram (127 verses) is an extraordinary masterwork of contemplative Advaita-Śrīvidyā worship attributed to Śrīmad Ādi Śaṅkarācārya. Guided across four chapters, the seeker crosses the Ocean of Nectar into Maṇidvīpa (vv. 1–27), offers bath, silk garments, and crown-to-toe royal adornments (vv. 28–62), processes to the Sabhāmaṇḍapa to honor the Oghatraya, Bindu Lion-Throne, and all nine Śrīcakra āvaraṇas (vv. 63–98), and culminates in floral offerings, Kāmakalā meditation, the grand sattvic banquet, Annapūrṇā, unstruck nāda and unmanī stillness, aṣṭāṅga surrender, and reliance on Her grace (vv. 99–127). [4 chapters, 127 digitized units.]",
    "subjects": [
      "Advaita Vedānta (Kevalādvaita — Śaṅkara Paramparā)",
      "Tripurasundarī / Śrīvidyā Mānasapūjā (Hindu Devī)",
      "Śrīcakra Navāvaraṇa & Advaita Samanvaya",
      "Vedanta",
      "Hindu hymns, Sanskrit",
      "Stotra / Mānasapūjā",
      "advaita",
      "127 Classical Ślokas",
      "Sanskrit",
      "Mālinī, Śārdūlavikrīḍita, Śikhariṇī, Pṛthvī, Rathoddhatā, Anuṣṭubh",
      "DDC 181.482",
      "UDC 233-534"
    ],
    "source": "Vedāntatattvam Digital Archive",
    "languages": [
      "sa"
    ],
    "rights": "Public Domain Classical Text (CC0 1.0) / Editorial Apparatus CC BY-SA 4.0",
    "coverage": "India (South Asia)",
    "identifiers": [
      "https://www.vedantatattvam.com/text/tripurasundarimanasapujastotram/1/1",
      "VT-ADV-8868",
      "ark:/82340/vt.adv.tripurasundarimanasapujastotram"
    ],
    "formats": [
      "text/html",
      "text/plain; charset=UTF-8"
    ],
    "type": "Text"
  },
  {
    "id": "tripurasundarivedapadastotram",
    "oaiIdentifier": "oai:vedantatattvam.com:tripurasundarivedapadastotram",
    "datestamp": "2026-12-18T00:00:00Z",
    "setSpecs": [
      "advaita"
    ],
    "title": "Tripurasundarīvedapādastotram",
    "originalScriptTitle": "त्रिपुरसुन्दरीवेदपादस्तोत्रम्",
    "creator": "Śrīmad Ādi Śaṅkarācārya (श्रीमच्छङ्करभगवत्पूज्यपादः)",
    "contributor": "Dr. Saibal Acharya & Vedāntatattvam Editorial Board (Editor)",
    "publisher": "Vedāntatattvam Digital Archive; Vedāntatattvam Digital Research Library (India)",
    "date": "2026",
    "created": "8th Century CE",
    "description": "Śrī Tripurasundarīvedapādastotram (110 verses) is a celebrated Śruti-woven devotional-philosophical hymn traditionally attributed to Śrīmad Ādi Śaṅkarācārya (v. 109). Nearly every stanza culminates in a verbatim pāda from the Ṛgveda, Yajurveda (Śrī Rudram, Durgāsūkta, Śrīsūkta), or Principal Upaniṣads (Īśa, Kena, Kaṭha, Muṇḍaka, Taittirīya, Śvetāśvatara, Kaivalya). Across three chapters, it invokes Gaṇapati, Ṣaṇmukha, and Sarasvatī, envisions Maṇidvīpa, Kāmeśvara, and Mahātripurasundarī (vv. 1–37), unfolds Śrīcakra worship, Kuṇḍalinī ascent, and Oṁ/Kādi contemplation (vv. 38–74), and culminates in Advaita realization ('neha nānāsti kiñcana', v. 79), HRĪṀ and Pañcadaśī glory, phalaśruti, and 'yatraiva yatraiva mano madīyam' (v. 110). [3 chapters, 110 digitized units.]",
    "subjects": [
      "Advaita Vedānta (Kevalādvaita — Śaṅkara Paramparā)",
      "Tripurasundarī / Veda-Śrīvidyā Samanvaya",
      "Vedapāda Stotra (Śruti Quotations)",
      "Vedanta",
      "Hindu hymns, Sanskrit",
      "Stotra / Vedapāda",
      "advaita",
      "110 Classical Ślokas",
      "Sanskrit",
      "Anuṣṭubh, Upajāti, Āryā with Vedic Fourth Pādas",
      "DDC 181.482",
      "UDC 233-534"
    ],
    "source": "Vedāntatattvam Digital Archive",
    "languages": [
      "sa"
    ],
    "rights": "Public Domain Classical Text (CC0 1.0) / Editorial Apparatus CC BY-SA 4.0",
    "coverage": "India (South Asia)",
    "identifiers": [
      "https://www.vedantatattvam.com/text/tripurasundarivedapadastotram/1/1",
      "VT-ADV-8869",
      "ark:/82340/vt.adv.tripurasundarivedapadastotram"
    ],
    "formats": [
      "text/html",
      "text/plain; charset=UTF-8"
    ],
    "type": "Text"
  },
  {
    "id": "anandalahari",
    "oaiIdentifier": "oai:vedantatattvam.com:anandalahari",
    "datestamp": "2026-12-18T00:00:00Z",
    "setSpecs": [
      "advaita"
    ],
    "title": "Ānandalaharī",
    "originalScriptTitle": "आनन्दलहरी",
    "creator": "Śrīmad Ādi Śaṅkarācārya (श्रीमच्छङ्करभगवत्पूज्यपादः)",
    "contributor": "Dr. Saibal Acharya & Vedāntatattvam Editorial Board (Editor)",
    "publisher": "Vedāntatattvam Digital Archive; Vedāntatattvam Digital Research Library (India)",
    "date": "2026",
    "created": "8th Century CE",
    "description": "Standalone 20-verse Śrī Ānandalaharī ('Wave of Bliss', opening 'Bhavāni stotuṁ tvāṁ prabhavati...') in Śikhariṇī metre traditionally attributed to Śrīmad Ādi Śaṅkarācārya, distinct from the 41-verse Part I of Saundaryalaharī. Celebrates Bhavānī's ineffable beauty (vv. 1–2), Gaurī, Mātaṅgī, and Aparṇā (vv. 3–7), the four puruṣārthas (v. 8), unconditioned grace and sole surrender (vv. 9–13), witty praise of how Her grace enriches Śiva (vv. 14–19), and the cooling spring-lake meditation banishing all fever (v. 20). [1 chapter, 20 digitized units.]",
    "subjects": [
      "Advaita Vedānta (Kevalādvaita — Śaṅkara Paramparā)",
      "Bhavānī / Gaurī / Mātaṅgī / Aparṇā (Hindu Devī)",
      "Bhakti & Advaita Samanvaya",
      "Vedanta",
      "Hindu hymns, Sanskrit",
      "Stotra / Laharī",
      "advaita",
      "20 Classical Śikhariṇī Ślokas",
      "Sanskrit",
      "Śikhariṇī",
      "DDC 181.482",
      "UDC 233-534"
    ],
    "source": "Vedāntatattvam Digital Archive",
    "languages": [
      "sa"
    ],
    "rights": "Public Domain Classical Text (CC0 1.0) / Editorial Apparatus CC BY-SA 4.0",
    "coverage": "India (South Asia)",
    "identifiers": [
      "https://www.vedantatattvam.com/text/anandalahari/1/1",
      "VT-ADV-8870",
      "ark:/82340/vt.adv.anandalahari"
    ],
    "formats": [
      "text/html",
      "text/plain; charset=UTF-8"
    ],
    "type": "Text"
  },
  {
    "id": "acyutastakam",
    "oaiIdentifier": "oai:vedantatattvam.com:acyutastakam",
    "datestamp": "2026-12-18T00:00:00Z",
    "setSpecs": [
      "advaita"
    ],
    "title": "Acyutāṣṭakam",
    "originalScriptTitle": "अच्युताष्टकम्",
    "creator": "Śrīmad Ādi Śaṅkarācārya (श्रीमच्छङ्करभगवत्पूज्यपादः)",
    "contributor": "Dr. Saibal Acharya & Vedāntatattvam Editorial Board (Editor)",
    "publisher": "Vedāntatattvam Digital Archive; Vedāntatattvam Digital Research Library (India)",
    "date": "2026",
    "created": "8th Century CE",
    "description": "Śrī Acyutāṣṭakam (8 verses + phalaśruti) is a beloved Vaiṣṇava-Advaita hymn in musical Sragviṇī metre traditionally attributed to Śrīmad Ādi Śaṅkarācārya. Harmonizes Kṛṣṇa, Rāma, Viṣṇu, and Nārāyaṇa as the one Imperishable Self (v. 3), invokes protection toward Draupadī, Daṇḍakāraṇya, and Vṛndāvana (vv. 4–6), contemplates His lightning-robed, flute-lovely form (vv. 7–8), and promises that loving daily recitation draws Hari swiftly near (v. 9). [1 chapter, 9 digitized units.]",
    "subjects": [
      "Advaita Vedānta (Kevalādvaita — Śaṅkara Paramparā)",
      "Acyuta / Kṛṣṇa / Rāma / Viṣṇu (Hindu Deity)",
      "Bhakti & Advaita Samanvaya",
      "Vedanta",
      "Hindu hymns, Sanskrit",
      "Stotra / Aṣṭakam",
      "advaita",
      "9 Classical Sragviṇī Ślokas",
      "Sanskrit",
      "Sragviṇī",
      "DDC 181.482",
      "UDC 233-534"
    ],
    "source": "Vedāntatattvam Digital Archive",
    "languages": [
      "sa"
    ],
    "rights": "Public Domain Classical Text (CC0 1.0) / Editorial Apparatus CC BY-SA 4.0",
    "coverage": "India (South Asia)",
    "identifiers": [
      "https://www.vedantatattvam.com/text/acyutastakam/1/1",
      "VT-ADV-8871",
      "ark:/82340/vt.adv.acyutastakam"
    ],
    "formats": [
      "text/html",
      "text/plain; charset=UTF-8"
    ],
    "type": "Text"
  },
  {
    "id": "bhagavanmanasapuja",
    "oaiIdentifier": "oai:vedantatattvam.com:bhagavanmanasapuja",
    "datestamp": "2026-12-18T00:00:00Z",
    "setSpecs": [
      "advaita"
    ],
    "title": "Bhagavanmānasapūjā",
    "originalScriptTitle": "भगवन्मानसपूजा",
    "creator": "Śrīmad Ādi Śaṅkarācārya (श्रीमच्छङ्करभगवत्पूज्यपादः)",
    "contributor": "Dr. Saibal Acharya & Vedāntatattvam Editorial Board (Editor)",
    "publisher": "Vedāntatattvam Digital Archive; Vedāntatattvam Digital Research Library (India)",
    "date": "2026",
    "created": "8th Century CE",
    "description": "Śrī Bhagavanmānasapūjā (10 verses in Śikhariṇī metre) is a luminous contemplative worship hymn traditionally attributed to Śrīmad Ādi Śaṅkarācārya. Guides the devotee through every classical upacāra offered mentally to Śrī Kṛṣṇa inside the heart-lotus—welcoming Him from the Milk Ocean (v. 2), bathing Him in Gaṅgā and Yamunā (v. 3), offering yellow silk, sacred thread, musk-sandal, and lotus-tulasī garland (v. 4), incense, lamp, and camphor hand-wash (v. 5), a six-tasted feast shared with His cowherd friends (v. 6), tāmbūla, fruits, and jeweled ārati (v. 7), a bilva-tulasī puṣpāñjali and four circumambulations (v. 8), eight-limb prostration and chidra-pūraṇa prayer (v. 9), and closing contemplation of rain-cloud-dark Kṛṣṇa (v. 10). [1 chapter, 10 digitized units.]",
    "subjects": [
      "Advaita Vedānta (Kevalādvaita — Śaṅkara Paramparā)",
      "Kṛṣṇa / Hari Mānasapūjā (Hindu Deity)",
      "Bhakti & Advaita Samanvaya",
      "Vedanta",
      "Hindu hymns, Sanskrit",
      "Stotra / Mānasapūjā",
      "advaita",
      "10 Classical Śikhariṇī Ślokas",
      "Sanskrit",
      "Śikhariṇī",
      "DDC 181.482",
      "UDC 233-534"
    ],
    "source": "Vedāntatattvam Digital Archive",
    "languages": [
      "sa"
    ],
    "rights": "Public Domain Classical Text (CC0 1.0) / Editorial Apparatus CC BY-SA 4.0",
    "coverage": "India (South Asia)",
    "identifiers": [
      "https://www.vedantatattvam.com/text/bhagavanmanasapuja/1/1",
      "VT-ADV-8872",
      "ark:/82340/vt.adv.bhagavanmanasapuja"
    ],
    "formats": [
      "text/html",
      "text/plain; charset=UTF-8"
    ],
    "type": "Text"
  },
  {
    "id": "govindastakam",
    "oaiIdentifier": "oai:vedantatattvam.com:govindastakam",
    "datestamp": "2026-12-18T00:00:00Z",
    "setSpecs": [
      "advaita"
    ],
    "title": "Govindāṣṭakam",
    "originalScriptTitle": "गोविन्दाष्टकम्",
    "creator": "Śrīmad Ādi Śaṅkarācārya (श्रीमच्छङ्करभगवत्पूज्यपादः)",
    "contributor": "Dr. Saibal Acharya & Vedāntatattvam Editorial Board (Editor)",
    "publisher": "Vedāntatattvam Digital Archive; Vedāntatattvam Digital Research Library (India)",
    "date": "2026",
    "created": "8th Century CE",
    "description": "Śrī Govindāṣṭakam (8 verses + phalaśruti) is a dazzling Advaita-bhakti hymn traditionally attributed to Śrīmad Ādi Śaṅkarācārya. Weaving Taittirīya Upaniṣad's 'satyaṁ jñānam anantam' with the līlās of Śrī Kṛṣṇa, each stanza pairs non-dual paradoxes with Vṛndāvana devotion—courtyard crawling (v. 1), fourteen worlds in His mouth (v. 2), butter and Kaivalya (v. 3), Govardhana (v. 4), Rāsa non-duality (v. 5), sattā-mātra Being (v. 6), dancing on Kāliya (v. 7), and Vṛndāvana bliss (v. 8)—culminating in realizing Govinda as the immortal Bliss within (v. 9). [1 chapter, 9 digitized units.]",
    "subjects": [
      "Advaita Vedānta (Kevalādvaita — Śaṅkara Paramparā)",
      "Govinda / Kṛṣṇa (Hindu Deity)",
      "Bhakti & Advaita Samanvaya",
      "Vedanta",
      "Hindu hymns, Sanskrit",
      "Stotra / Aṣṭakam",
      "advaita",
      "9 Classical Ślokas",
      "Sanskrit",
      "Classical Rhythmic Metre",
      "DDC 181.482",
      "UDC 233-534"
    ],
    "source": "Vedāntatattvam Digital Archive",
    "languages": [
      "sa"
    ],
    "rights": "Public Domain Classical Text (CC0 1.0) / Editorial Apparatus CC BY-SA 4.0",
    "coverage": "India (South Asia)",
    "identifiers": [
      "https://www.vedantatattvam.com/text/govindastakam/1/1",
      "VT-ADV-8873",
      "ark:/82340/vt.adv.govindastakam"
    ],
    "formats": [
      "text/html",
      "text/plain; charset=UTF-8"
    ],
    "type": "Text"
  },
  {
    "id": "hanumatpancaratnam",
    "oaiIdentifier": "oai:vedantatattvam.com:hanumatpancaratnam",
    "datestamp": "2026-12-18T00:00:00Z",
    "setSpecs": [
      "advaita"
    ],
    "title": "Hanumatpañcaratnam",
    "originalScriptTitle": "हनुमत्पञ्चरत्नम्",
    "creator": "Śrīmad Ādi Śaṅkarācārya (श्रीमच्छङ्करभगवत्पूज्यपादः)",
    "contributor": "Dr. Saibal Acharya & Vedāntatattvam Editorial Board (Editor)",
    "publisher": "Vedāntatattvam Digital Archive; Vedāntatattvam Digital Research Library (India)",
    "date": "2026",
    "created": "8th Century CE",
    "description": "Śrī Hanumatpañcaratnam (5 verses + phalaśruti) is a sparkling five-jewel hymn in musical Āryā metre traditionally attributed to Śrīmad Ādi Śaṅkarācārya. Portrays Śrī Hanumān as the desire-free paragon of Rāma-bhakti thrilled with tears of joy (v. 1), the living Sañjīvanī and blessing of Añjanā (v. 2), swifter than desire's arrow and sole refuge (v. 3), the reliever of Sītā's grief who shattered Rāvaṇa's pride (v. 4), and the ripened harvest of the Wind-god's penance (v. 5), crowning recitation with unwavering devotion to Śrī Rāma (v. 6). [1 chapter, 6 digitized units.]",
    "subjects": [
      "Advaita Vedānta (Kevalādvaita — Śaṅkara Paramparā)",
      "Hanumān / Rāma-bhakti (Hindu Deity)",
      "Bhakti & Vairāgya",
      "Vedanta",
      "Hindu hymns, Sanskrit",
      "Stotra / Pañcaratnam",
      "advaita",
      "6 Classical Āryā Ślokas",
      "Sanskrit",
      "Āryā",
      "DDC 181.482",
      "UDC 233-534"
    ],
    "source": "Vedāntatattvam Digital Archive",
    "languages": [
      "sa"
    ],
    "rights": "Public Domain Classical Text (CC0 1.0) / Editorial Apparatus CC BY-SA 4.0",
    "coverage": "India (South Asia)",
    "identifiers": [
      "https://www.vedantatattvam.com/text/hanumatpancaratnam/1/1",
      "VT-ADV-8874",
      "ark:/82340/vt.adv.hanumatpancaratnam"
    ],
    "formats": [
      "text/html",
      "text/plain; charset=UTF-8"
    ],
    "type": "Text"
  },
  {
    "id": "haristuti",
    "oaiIdentifier": "oai:vedantatattvam.com:haristuti",
    "datestamp": "2026-12-18T00:00:00Z",
    "setSpecs": [
      "advaita"
    ],
    "title": "Haristutiḥ (Harimīḍe Stotram)",
    "originalScriptTitle": "हरिस्तुतिः",
    "creator": "Śrīmad Ādi Śaṅkarācārya (श्रीमच्छङ्करभगवत्पूज्यपादः)",
    "contributor": "Dr. Saibal Acharya & Vedāntatattvam Editorial Board (Editor)",
    "publisher": "Vedāntatattvam Digital Archive; Vedāntatattvam Digital Research Library (India)",
    "date": "2026",
    "created": "8th Century CE",
    "description": "Śrī Haristutiḥ (Harimīḍe Stotram, 43 verses) is one of Śrīmad Ādi Śaṅkarācārya's grandest philosophical hymns. Each stanza ends with the refrain 'taṁ saṁsāra-dhvānta-vināśaṁ harim īḍe' ('I praise that Hari, destroyer of saṁsāra's darkness'). Distills the Upaniṣads and Bhagavad Gītā across two parts—objectless Awareness, praṇava-dhyāna, anvaya/vyatireka inquiry, Antaryāmin, Māṇḍūkya states, Taittirīya Bhṛgu-vallī (vv. 1–22), Chāndogya 'Tat Tvam Asi', Madhu-Brāhmaṇa, Kena, 'Neti Neti', Gārgī's Akṣara, and merging into the One Self (vv. 23–43). [2 chapters, 43 digitized units.]",
    "subjects": [
      "Advaita Vedānta (Kevalādvaita — Śaṅkara Paramparā)",
      "Hari / Viṣṇu as Parabrahman",
      "Upaniṣadic Mahāvākyas & Advaita-Bhakti",
      "Vedanta",
      "Hindu hymns, Sanskrit",
      "Stotra / Vedānta-Stuti",
      "advaita",
      "43 Classical Ślokas",
      "Sanskrit",
      "Classical Rhythmic Metre",
      "DDC 181.482",
      "UDC 233-534"
    ],
    "source": "Vedāntatattvam Digital Archive",
    "languages": [
      "sa"
    ],
    "rights": "Public Domain Classical Text (CC0 1.0) / Editorial Apparatus CC BY-SA 4.0",
    "coverage": "India (South Asia)",
    "identifiers": [
      "https://www.vedantatattvam.com/text/haristuti/1/1",
      "VT-ADV-8875",
      "ark:/82340/vt.adv.haristuti"
    ],
    "formats": [
      "text/html",
      "text/plain; charset=UTF-8"
    ],
    "type": "Text"
  },
  {
    "id": "krsnastakam",
    "oaiIdentifier": "oai:vedantatattvam.com:krsnastakam",
    "datestamp": "2026-12-18T00:00:00Z",
    "setSpecs": [
      "advaita"
    ],
    "title": "Kṛṣṇāṣṭakam",
    "originalScriptTitle": "कृष्णाष्टकम्",
    "creator": "Śrīmad Ādi Śaṅkarācārya (श्रीमच्छङ्करभगवत्पूज्यपादः)",
    "contributor": "Dr. Saibal Acharya & Vedāntatattvam Editorial Board (Editor)",
    "publisher": "Vedāntatattvam Digital Archive; Vedāntatattvam Digital Research Library (India)",
    "date": "2026",
    "created": "8th Century CE",
    "description": "Śrī Kṛṣṇāṣṭakam (opening 'śriyāśliṣṭo viṣṇuḥ', 8 verses in Śikhariṇī metre) is a devotional-philosophical hymn traditionally attributed to Śrīmad Ādi Śaṅkarācārya. Every stanza ends with the refrain 'śaraṇyo lokeśo mama bhavatu kṛṣṇo 'kṣi-viṣayaḥ', uniting Advaita Vedānta's Witness (dhiyāṁ sākṣī), Janmādi-kāraṇa, Antaryāmin, and yogic contemplation with warm devotion to Śrī Kṛṣṇa, friend of Vraja and Arjuna and unborn restorer of dharma. [1 chapter, 8 digitized units.]",
    "subjects": [
      "Advaita Vedānta (Kevalādvaita — Śaṅkara Paramparā)",
      "Kṛṣṇa / Viṣṇu as Parabrahman",
      "Antaryāmin & Advaita-Bhakti",
      "Vedanta",
      "Hindu hymns, Sanskrit",
      "Stotra / Aṣṭakam",
      "advaita",
      "8 Classical Ślokas",
      "Sanskrit",
      "Śikhariṇī Metre",
      "DDC 181.482",
      "UDC 233-534"
    ],
    "source": "Vedāntatattvam Digital Archive",
    "languages": [
      "sa"
    ],
    "rights": "Public Domain Classical Text (CC0 1.0) / Editorial Apparatus CC BY-SA 4.0",
    "coverage": "India (South Asia)",
    "identifiers": [
      "https://www.vedantatattvam.com/text/krsnastakam/1/1",
      "VT-ADV-8876",
      "ark:/82340/vt.adv.krsnastakam"
    ],
    "formats": [
      "text/html",
      "text/plain; charset=UTF-8"
    ],
    "type": "Text"
  },
  {
    "id": "lakshminrsimhakarunarasastotram",
    "oaiIdentifier": "oai:vedantatattvam.com:lakshminrsimhakarunarasastotram",
    "datestamp": "2026-12-18T00:00:00Z",
    "setSpecs": [
      "advaita"
    ],
    "title": "Lakṣmīnṛsiṁhakaruṇārasastotram",
    "originalScriptTitle": "लक्ष्मीनृसिंहकरुणारसस्तोत्रम्",
    "creator": "Śrīmad Ādi Śaṅkarācārya (श्रीमच्छङ्करभगवत्पूज्यपादः)",
    "contributor": "Dr. Saibal Acharya & Vedāntatattvam Editorial Board (Editor)",
    "publisher": "Vedāntatattvam Digital Archive; Vedāntatattvam Digital Research Library (India)",
    "date": "2026",
    "created": "8th Century CE",
    "description": "Śrī Lakṣmīnṛsiṁhakaruṇārasastotram (also known as the Karāvalambastotram, 17 verses in Vasantatilakā metre) is a deeply moving hymn attributed to Śrīmad Ādi Śaṅkarācārya. Sixteen verses close with 'lakṣmīnṛsiṁha mama dehi karāvalambam', tracing vivid saṁsāra allegories, loss of viveka, four-armed dhyāna, and the Bhāgavata lineage, culminating in a phalaśruti promising the undivided Reality (akhaṇḍa-rūpam). [1 chapter, 17 digitized units.]",
    "subjects": [
      "Advaita Vedānta (Kevalādvaita — Śaṅkara Paramparā)",
      "Lakṣmīnṛsiṁha & Karuṇā-Rasa Bhakti",
      "Śaraṇāgati & Viveka",
      "Vedanta",
      "Hindu hymns, Sanskrit",
      "Stotra / Karāvalambastotram",
      "advaita",
      "17 Classical Ślokas",
      "Sanskrit",
      "Vasantatilakā Metre",
      "DDC 181.482",
      "UDC 233-534"
    ],
    "source": "Vedāntatattvam Digital Archive",
    "languages": [
      "sa"
    ],
    "rights": "Public Domain Classical Text (CC0 1.0) / Editorial Apparatus CC BY-SA 4.0",
    "coverage": "India (South Asia)",
    "identifiers": [
      "https://www.vedantatattvam.com/text/lakshminrsimhakarunarasastotram/1/1",
      "VT-ADV-8877",
      "ark:/82340/vt.adv.lakshminrsimhakarunarasastotram"
    ],
    "formats": [
      "text/html",
      "text/plain; charset=UTF-8"
    ],
    "type": "Text"
  },
  {
    "id": "lakshminrsimhapancaratnam",
    "oaiIdentifier": "oai:vedantatattvam.com:lakshminrsimhapancaratnam",
    "datestamp": "2026-12-18T00:00:00Z",
    "setSpecs": [
      "advaita"
    ],
    "title": "Lakṣmīnṛsiṁha Pañcaratnam",
    "originalScriptTitle": "लक्ष्मीनृसिंहपञ्चरत्नम्",
    "creator": "Śrīmad Ādi Śaṅkarācārya (श्रीमच्छङ्करभगवत्पूज्यपादः)",
    "contributor": "Dr. Saibal Acharya & Vedāntatattvam Editorial Board (Editor)",
    "publisher": "Vedāntatattvam Digital Archive; Vedāntatattvam Digital Research Library (India)",
    "date": "2026",
    "created": "8th Century CE",
    "description": "Śrī Lakṣmīnṛsiṁha Pañcaratnam (5 verses) is a razor-sharp Advaita-bhakti gem attributed to Śrīmad Ādi Śaṅkarācārya. Addressing the mind as a honey-bee ('ceto-bhṛṅga'), each stanza weaves pratibimba-vāda, shell-silver illusion (śukti-rajata), the scentless śālmali blossom, transient pleasures (gandhaphalī), and the dream-like unreality of the waking world into a call to drink the nectar of Lakṣmīnarasiṁha's lotus feet. [1 chapter, 5 digitized units.]",
    "subjects": [
      "Advaita Vedānta (Kevalādvaita — Śaṅkara Paramparā)",
      "Lakṣmīnṛsiṁha & Pratibimba-Vāda",
      "Viveka, Vairāgya & Śukti-Rajata",
      "Vedanta",
      "Hindu hymns, Sanskrit",
      "Stotra / Pañcaratnam",
      "advaita",
      "5 Classical Ślokas",
      "Sanskrit",
      "Refrain Metre",
      "DDC 181.482",
      "UDC 233-534"
    ],
    "source": "Vedāntatattvam Digital Archive",
    "languages": [
      "sa"
    ],
    "rights": "Public Domain Classical Text (CC0 1.0) / Editorial Apparatus CC BY-SA 4.0",
    "coverage": "India (South Asia)",
    "identifiers": [
      "https://www.vedantatattvam.com/text/lakshminrsimhapancaratnam/1/1",
      "VT-ADV-8878",
      "ark:/82340/vt.adv.lakshminrsimhapancaratnam"
    ],
    "formats": [
      "text/html",
      "text/plain; charset=UTF-8"
    ],
    "type": "Text"
  },
  {
    "id": "mohamudgara",
    "oaiIdentifier": "oai:vedantatattvam.com:mohamudgara",
    "datestamp": "2026-12-18T00:00:00Z",
    "setSpecs": [
      "advaita"
    ],
    "title": "Mohamudgaraḥ (Bhaja Govindam)",
    "originalScriptTitle": "मोहमुद्गरः",
    "creator": "Śrīmad Ādi Śaṅkarācārya (श्रीमच्छङ्करभगवत्पूज्यपादः)",
    "contributor": "Dr. Saibal Acharya & Vedāntatattvam Editorial Board (Editor)",
    "publisher": "Vedāntatattvam Digital Archive; Vedāntatattvam Digital Research Library (India)",
    "date": "2026",
    "created": "8th Century CE",
    "description": "Mohamudgaraḥ ('Hammer Against Delusion'), universally cherished as Bhaja Govindam (31 rhymed verses), is Ādi Śaṅkarācārya's celebrated call to spiritual awakening—shattering shallow pedantry, craving, and outward pretension while lighting the ladder of satsaṅga to jīvanmukti, Self-inquiry ('ko 'ham'), equal vision of the one Viṣṇu in all beings, daily sādhana, and beholding the Lord within one's own heart. [1 chapter, 31 digitized units.]",
    "subjects": [
      "Advaita Vedānta (Kevalādvaita — Śaṅkara Paramparā)",
      "Bhaja Govindam & Viveka-Vairāgya",
      "Satsaṅga, Jīvanmukti & Ātma-Vicāra",
      "Vedanta",
      "Hindu hymns, Sanskrit",
      "Stotra / Prakaraṇa-Gītam",
      "advaita",
      "31 Classical Ślokas",
      "Sanskrit",
      "Pajjhaṭikā Metre",
      "DDC 181.482",
      "UDC 233-534"
    ],
    "source": "Vedāntatattvam Digital Archive",
    "languages": [
      "sa"
    ],
    "rights": "Public Domain Classical Text (CC0 1.0) / Editorial Apparatus CC BY-SA 4.0",
    "coverage": "India (South Asia)",
    "identifiers": [
      "https://www.vedantatattvam.com/text/mohamudgara/1/1",
      "VT-ADV-8879",
      "ark:/82340/vt.adv.mohamudgara"
    ],
    "formats": [
      "text/html",
      "text/plain; charset=UTF-8"
    ],
    "type": "Text"
  },
  {
    "id": "pandurangastakam",
    "oaiIdentifier": "oai:vedantatattvam.com:pandurangastakam",
    "datestamp": "2026-12-18T00:00:00Z",
    "setSpecs": [
      "advaita"
    ],
    "title": "Pāṇḍuraṅgāṣṭakam",
    "originalScriptTitle": "पाण्डुरङ्गाष्टकम्",
    "creator": "Śrīmad Ādi Śaṅkarācārya (श्रीमच्छङ्करभगवत्पूज्यपादः)",
    "contributor": "Dr. Saibal Acharya & Vedāntatattvam Editorial Board (Editor)",
    "publisher": "Vedāntatattvam Digital Archive; Vedāntatattvam Digital Research Library (India)",
    "date": "2026",
    "created": "8th Century CE",
    "description": "Śrī Pāṇḍuraṅgāṣṭakam (9 verses in Bhujaṅgaprayāta metre: 8 + phalaśruti) is a radiant hymn traditionally attributed to Śrīmad Ādi Śaṅkarācārya adoring Pāṇḍuraṅga / Viṭṭhala of Paṇḍharpūr as 'parabrahma-liṅgam'—standing on Puṇḍarīka's brick beside the Bhīmā river, holding His hips to assure devotees that saṁsāra is only waist-deep, playing the cowherd's flute, and shining as the One Kaivalya and Turīya. [1 chapter, 9 digitized units.]",
    "subjects": [
      "Advaita Vedānta (Kevalādvaita — Śaṅkara Paramparā)",
      "Pāṇḍuraṅga / Viṭṭhala as Parabrahman",
      "Advaita-Bhakti & Turīya",
      "Vedanta",
      "Hindu hymns, Sanskrit",
      "Stotra / Aṣṭakam",
      "advaita",
      "9 Classical Ślokas",
      "Sanskrit",
      "Bhujaṅgaprayāta Metre",
      "DDC 181.482",
      "UDC 233-534"
    ],
    "source": "Vedāntatattvam Digital Archive",
    "languages": [
      "sa"
    ],
    "rights": "Public Domain Classical Text (CC0 1.0) / Editorial Apparatus CC BY-SA 4.0",
    "coverage": "India (South Asia)",
    "identifiers": [
      "https://www.vedantatattvam.com/text/pandurangastakam/1/1",
      "VT-ADV-8880",
      "ark:/82340/vt.adv.pandurangastakam"
    ],
    "formats": [
      "text/html",
      "text/plain; charset=UTF-8"
    ],
    "type": "Text"
  },
  {
    "id": "visnupadadikesantastotram",
    "oaiIdentifier": "oai:vedantatattvam.com:visnupadadikesantastotram",
    "datestamp": "2026-12-18T00:00:00Z",
    "setSpecs": [
      "advaita"
    ],
    "title": "Viṣṇupādādikeśāntastotram",
    "originalScriptTitle": "विष्णुपादादिकेशान्तस्तोत्रम्",
    "creator": "Śrīmad Ādi Śaṅkarācārya (श्रीमच्छङ्करभगवत्पूज्यपादः)",
    "contributor": "Dr. Saibal Acharya & Vedāntatattvam Editorial Board (Editor)",
    "publisher": "Vedāntatattvam Digital Archive; Vedāntatattvam Digital Research Library (India)",
    "date": "2026",
    "created": "8th Century CE",
    "description": "Śrī Viṣṇupādādikeśāntastotram (52 opulent Sragdharā verses in 2 parts) is a monumental head-to-toe contemplation attributed to Śrīmad Ādi Śaṅkarācārya—moving from Viṣṇu's five weapons, Garuḍa, Ādiśeṣa, and Lakṣmī (vv. 1–9), upward from the lotus feet through the navel-lotus and ocean-like abdomen (vv. 10–26), across chest, Kaustubha, Vaijayantī, arms, smile, eyes, the crystal Śivaliṅga-like ūrdhvapuṇḍra (v. 43), crown, and Daśāvatāras (vv. 27–49), to Nirguṇa Brahman beyond speech (v. 50) and entry into Supreme Bliss (vv. 51–52). [2 chapters, 52 digitized units.]",
    "subjects": [
      "Advaita Vedānta (Kevalādvaita — Śaṅkara Paramparā)",
      "Viṣṇu Pādādikeśānta Dhyāna",
      "Hari-Hara Unity & Nirguṇa Brahman",
      "Vedanta",
      "Hindu hymns, Sanskrit",
      "Stotra / Pādādikeśānta",
      "advaita",
      "52 Classical Ślokas",
      "Sanskrit",
      "Sragdharā Metre",
      "DDC 181.482",
      "UDC 233-534"
    ],
    "source": "Vedāntatattvam Digital Archive",
    "languages": [
      "sa"
    ],
    "rights": "Public Domain Classical Text (CC0 1.0) / Editorial Apparatus CC BY-SA 4.0",
    "coverage": "India (South Asia)",
    "identifiers": [
      "https://www.vedantatattvam.com/text/visnupadadikesantastotram/1/1",
      "VT-ADV-8881",
      "ark:/82340/vt.adv.visnupadadikesantastotram"
    ],
    "formats": [
      "text/html",
      "text/plain; charset=UTF-8"
    ],
    "type": "Text"
  },
  {
    "id": "ramabhujangaprayatastotram",
    "oaiIdentifier": "oai:vedantatattvam.com:ramabhujangaprayatastotram",
    "datestamp": "2026-12-18T00:00:00Z",
    "setSpecs": [
      "advaita"
    ],
    "title": "Śrī Rāmabhujaṅgaprayātastotram",
    "originalScriptTitle": "श्रीरामभुजङ्गप्रयातस्तोत्रम्",
    "creator": "Śrīmad Ādi Śaṅkarācārya (श्रीमच्छङ्करभगवत्पूज्यपादः)",
    "contributor": "Dr. Saibal Acharya & Vedāntatattvam Editorial Board (Editor)",
    "publisher": "Vedāntatattvam Digital Archive; Vedāntatattvam Digital Research Library (India)",
    "date": "2026",
    "created": "8th Century CE",
    "description": "Śrī Rāmabhujaṅgaprayātastotram (29 verses in Bhujaṅgaprayāta metre) is a vibrant hymn attributed to Śrīmad Ādi Śaṅkarācārya adoring Śrī Rāma as pure Saccidānanda and the Tāraka-Brahman whispered by Śiva in Kāśī, depicting Him instructing Hanumān with the Cinmudrā, honoring His epic valor and the nectar of His name, and closing with an eightfold 'prasīda' prayer culminating in non-dual realization ('sa eva svayaṁ rāmacandraḥ'). [1 chapter, 29 digitized units.]",
    "subjects": [
      "Advaita Vedānta (Kevalādvaita — Śaṅkara Paramparā)",
      "Śrī Rāma as Tāraka-Brahman",
      "Cinmudrā-Guru & Ananya-Bhakti",
      "Vedanta",
      "Hindu hymns, Sanskrit",
      "Stotra / Bhujaṅgaprayāta",
      "advaita",
      "29 Classical Ślokas",
      "Sanskrit",
      "Bhujaṅgaprayāta Metre",
      "DDC 181.482",
      "UDC 233-534"
    ],
    "source": "Vedāntatattvam Digital Archive",
    "languages": [
      "sa"
    ],
    "rights": "Public Domain Classical Text (CC0 1.0) / Editorial Apparatus CC BY-SA 4.0",
    "coverage": "India (South Asia)",
    "identifiers": [
      "https://www.vedantatattvam.com/text/ramabhujangaprayatastotram/1/1",
      "VT-ADV-8882",
      "ark:/82340/vt.adv.ramabhujangaprayatastotram"
    ],
    "formats": [
      "text/html",
      "text/plain; charset=UTF-8"
    ],
    "type": "Text"
  },
  {
    "id": "visnubhujangaprayatastotram",
    "oaiIdentifier": "oai:vedantatattvam.com:visnubhujangaprayatastotram",
    "datestamp": "2026-12-18T00:00:00Z",
    "setSpecs": [
      "advaita"
    ],
    "title": "Śrī Viṣṇubhujaṅgaprayātastotram",
    "originalScriptTitle": "श्रीविष्णुभुजङ्गप्रयातस्तोत्रम्",
    "creator": "Śrīmad Ādi Śaṅkarācārya (श्रीमच्छङ्करभगवत्पूज्यपादः)",
    "contributor": "Dr. Saibal Acharya & Vedāntatattvam Editorial Board (Editor)",
    "publisher": "Vedāntatattvam Digital Archive; Vedāntatattvam Digital Research Library (India)",
    "date": "2026",
    "created": "8th Century CE",
    "description": "Śrī Viṣṇubhujaṅgaprayātastotram (14 verses in Bhujaṅgaprayāta metre) is a deeply moving hymn attributed to Śrīmad Ādi Śaṅkarācārya—moving from Turīya Brahman beyond space and time (vv. 1–2) and Aṣṭākṣara lotus contemplation (vv. 3–8) through honoring the 'Householder of the three worlds' with Śrī and Bhū (v. 9) to heartfelt final-hour surrender, eight sacred names, and union with Acyuta (vv. 10–14). [1 chapter, 14 digitized units.]",
    "subjects": [
      "Advaita Vedānta (Kevalādvaita — Śaṅkara Paramparā)",
      "Viṣṇu as Turīya Brahman",
      "Aṣṭākṣara Lotus Dhyāna & Śaraṇāgati",
      "Vedanta",
      "Hindu hymns, Sanskrit",
      "Stotra / Bhujaṅgaprayāta",
      "advaita",
      "14 Classical Ślokas",
      "Sanskrit",
      "Bhujaṅgaprayāta Metre",
      "DDC 181.482",
      "UDC 233-534"
    ],
    "source": "Vedāntatattvam Digital Archive",
    "languages": [
      "sa"
    ],
    "rights": "Public Domain Classical Text (CC0 1.0) / Editorial Apparatus CC BY-SA 4.0",
    "coverage": "India (South Asia)",
    "identifiers": [
      "https://www.vedantatattvam.com/text/visnubhujangaprayatastotram/1/1",
      "VT-ADV-8883",
      "ark:/82340/vt.adv.visnubhujangaprayatastotram"
    ],
    "formats": [
      "text/html",
      "text/plain; charset=UTF-8"
    ],
    "type": "Text"
  },
  {
    "id": "advaitanubhuti",
    "oaiIdentifier": "oai:vedantatattvam.com:advaitanubhuti",
    "datestamp": "2026-12-08T00:00:00Z",
    "setSpecs": [
      "advaita"
    ],
    "title": "Advaitānubhūtiḥ",
    "originalScriptTitle": "अद्वैतानुभूतिः",
    "creator": "Śrīmad Ādi Śaṅkarācārya (श्रीमच्छङ्करभगवत्पूज्यपादः)",
    "contributor": "Dr. Saibal Acharya & Vedāntatattvam Editorial Board (Editor)",
    "publisher": "Vedāntatattvam Digital Archive; Vedāntatattvam Digital Research Library (India)",
    "date": "2026",
    "created": "8th Century CE",
    "description": "The Advaitānubhūtiḥ ('Direct Experiential Realization of Non-Duality') is an 84-verse Kevalādvaita Prakaraṇa attributed in traditional manuscripts to Bhagavān Ādi Śaṅkarācārya, disciple of Śrī Govinda Bhagavatpūjyapāda. Beginning with the immediate thesis 'I am the pure, auspicious, immovable Non-Dual Self characterized by Bliss and Truth', it unfolds a sweeping sequence of luminous Vedic analogies—double moon (dvicandra), cosmic and pot-enclosed space (ghaṭākāśa), hailstone and bubble on water, serpent's discarded slough (ahinirlvayanī), heated iron, salt-water and jaggery-dough, flowers strung on one thread, sunlight streaming through woven cot-cords, dream vs. waking bodies, rock salt dissolving in water, sun reflected in water and earthen bowls, mirror-face, copper-fashioned deities, rope-snake, red-tinted crystal, swan separating milk from water, and post-and-thief—before culminating in five grand concluding verses dissolving the three Guṇas, three bodies, three states, Viśva-Taijasa-Prājña, and Virāṭ-Hiraṇyagarbha-Īśvara into Self-luminous Saccidānanda. [3 chapters, 84 digitized units.]",
    "subjects": [
      "Advaita Vedānta (Kevalādvaita — Śaṅkara Paramparā)",
      "Advaita -- Early works to 1800",
      "Vedanta",
      "Hindu philosophy",
      "Prakaraṇa Grantha",
      "advaita",
      "Sanskrit",
      "Vedānta",
      "DDC 181.482",
      "UDC 141.332(540)"
    ],
    "source": "Vedāntatattvam Digital Archive",
    "languages": [
      "sa"
    ],
    "rights": "Public Domain Classical Text (CC0 1.0) / Editorial Apparatus CC BY-SA 4.0",
    "coverage": "India (South Asia)",
    "identifiers": [
      "https://www.vedantatattvam.com/text/advaitanubhuti/1/1.1",
      "VT-ADV-8912",
      "ark:/82340/vt.adv.advaitanubhuti"
    ],
    "formats": [
      "text/html",
      "text/plain; charset=UTF-8"
    ],
    "type": "Text"
  },
  {
    "id": "anatmasrivigarhana",
    "oaiIdentifier": "oai:vedantatattvam.com:anatmasrivigarhana",
    "datestamp": "2026-12-08T00:00:00Z",
    "setSpecs": [
      "advaita"
    ],
    "title": "Anātmaśrīvigarhaṇam",
    "originalScriptTitle": "अनात्मश्रीविगर्हणप्रकरणम्",
    "creator": "Śrīmad Ādi Śaṅkarācārya (श्रीमच्छङ्करभगवत्पूज्यपादः)",
    "contributor": "Dr. Saibal Acharya & Vedāntatattvam Editorial Board (Editor)",
    "publisher": "Vedāntatattvam Digital Archive; Vedāntatattvam Digital Research Library (India)",
    "date": "2026",
    "created": "8th Century CE",
    "description": "The Anātmaśrīvigarhaṇaprakaraṇam ('Treatise Censuring the Splendors of the Non-Self') is an incisive 18-verse masterpiece attributed to Bhagavān Ādi Śaṅkarācārya, disciple of Śrī Govinda Bhagavatpūjyapāda. Echoing the famous refrain 'tataḥ kim — yena svātmā naiva sākṣātkṛto'bhūt' ('What of it, if one has not directly realized one's own Self?'), sixteen stately Śālinī verses systematically strip away pride in every imaginable worldly, ritual, yogic, alchemical, royal, ethical, and celestial attainment—from royal scholarship, wealth, pilgrimages, sixteen great dānas, and crores of mantra-japas to extraordinary siddhis like crossing oceans on foot, drinking poison, flying through the sky, transmuting metals, conquering the six inner passions, and even ruling Brahmāloka, Vaikuṇṭha, or Kailāsa—concluding in two Anuṣṭubh verses that only one in whose heart this thorough dispassion toward non-Self glories constantly shines is a true vessel for direct Self-realization (Ātma-sākṣātkāra). [1 chapter, 18 digitized units.]",
    "subjects": [
      "Advaita Vedānta (Kevalādvaita — Śaṅkara Paramparā)",
      "Advaita -- Early works to 1800",
      "Vedanta",
      "Hindu philosophy",
      "Prakaraṇa Grantha",
      "advaita",
      "18 Classical Metrical Ślokas",
      "Sanskrit",
      "Vedānta",
      "DDC 181.482",
      "UDC 141.332(540)"
    ],
    "source": "Vedāntatattvam Digital Archive",
    "languages": [
      "sa"
    ],
    "rights": "Public Domain Classical Text (CC0 1.0) / Editorial Apparatus CC BY-SA 4.0",
    "coverage": "India (South Asia)",
    "identifiers": [
      "https://www.vedantatattvam.com/text/anatmasrivigarhana/1/1.1",
      "VT-ADV-6454",
      "ark:/82340/vt.adv.anatmasrivigarhana"
    ],
    "formats": [
      "text/html",
      "text/plain; charset=UTF-8"
    ],
    "type": "Text"
  },
  {
    "id": "aparokshanubhuti",
    "oaiIdentifier": "oai:vedantatattvam.com:aparokshanubhuti",
    "datestamp": "2026-12-08T00:00:00Z",
    "setSpecs": [
      "advaita"
    ],
    "title": "Aparokṣānubhūtiḥ",
    "originalScriptTitle": "अपरोक्षानुभूतिः",
    "creator": "Śrīmad Ādi Śaṅkarācārya (श्रीमच्छङ्करभगवत्पादः)",
    "contributor": "Dr. Saibal Acharya & Vedāntatattvam Editorial Board (Editor)",
    "publisher": "Vedāntatattvam Digital Archive; Vedāntatattvam Digital Research Library (India)",
    "date": "2026",
    "created": "8th Century CE",
    "description": "The Aparokṣānubhūtiḥ ('Direct Experiential Realization') is one of the supreme classical Prakaraṇa manuals composed by Bhagavān Ādi Śaṅkarācārya. Across 144 lucid Anuṣṭubh verses, it maps the complete arc from preliminary ethical-spiritual preparation (Sādhana-catuṣṭaya) and deep existential Self-inquiry ('Ko'ham?'), through a rigorous logical and scriptural refutation of bodily identification (Dehātmavāda), dualistic pluralism, and even the residual binding force of Prārabdha-karma from the absolute standpoint, culminating in the celebrated Pañcadaśāṅga-Rājayoga—a transformative fifteen-limbed non-dual contemplation reinterpreting Yama, Niyama, Tyāga, Mauna, Āsana, Prāṇāyāma, Dṛk-sthiti, Dhāraṇā, Dhyāna, and Samādhi purely as abiding in Brahman. [4 chapters, 144 digitized units.]",
    "subjects": [
      "Advaita Vedānta (Kevalādvaita — Śaṅkara Paramparā)",
      "Advaita -- Early works to 1800",
      "Vedanta",
      "Hindu philosophy",
      "Prakaraṇa Grantha",
      "advaita",
      "Sanskrit",
      "Vedānta",
      "DDC 181.482",
      "UDC 141.332(540)"
    ],
    "source": "Vedāntatattvam Digital Archive",
    "languages": [
      "sa"
    ],
    "rights": "Public Domain Classical Text (CC0 1.0) / Editorial Apparatus CC BY-SA 4.0",
    "coverage": "India (South Asia)",
    "identifiers": [
      "https://www.vedantatattvam.com/text/aparokshanubhuti/1/1",
      "VT-ADV-4894",
      "ark:/82340/vt.adv.aparokshanubhuti"
    ],
    "formats": [
      "text/html",
      "text/plain; charset=UTF-8"
    ],
    "type": "Text"
  },
  {
    "id": "atmabodha",
    "oaiIdentifier": "oai:vedantatattvam.com:atmabodha",
    "datestamp": "2026-12-08T00:00:00Z",
    "setSpecs": [
      "advaita"
    ],
    "title": "Ātmabodhaḥ",
    "originalScriptTitle": "आत्मबोधः",
    "creator": "Śrīmad Ādi Śaṅkarācārya (श्रीमच्छङ्करभगवत्पादः)",
    "contributor": "Dr. Saibal Acharya & Vedāntatattvam Editorial Board (Editor)",
    "publisher": "Vedāntatattvam Digital Archive; Vedāntatattvam Digital Research Library (India)",
    "date": "2026",
    "created": "8th Century CE",
    "description": "The Ātmabodhaḥ ('Awakening to the Self') is one of the most beloved and luminous Prakaraṇa texts composed by Bhagavān Ādi Śaṅkarācārya for earnest seekers purified by tapas and dispassion. In sixty-eight compact, poetic verses rich in unforgettable similes—fire for cooking, clearing-nut powder (kataka-reṇu) settling muddy water, bubbles in water, gold bracelets, rice husked from chaff, crystal near colored cloth, a king watching ministers, moon amid racing clouds, forgotten necklace around one's neck, burning firewood on the Self's fire-stick, dawn before sunrise, Rāma crossing the ocean of delusion, lamp inside a pot, butter in milk, and burnished gold—it systematically unveils Advaitic discrimination, Mahāvākya realization ('Paraṁ brahmāham eva tat'), contemplative Nididhyāsana, and Jīvanmukti, culminating in the immortal pilgrimage to the inner shrine of the Self (Svātma-tīrtha). [2 chapters, 68 digitized units.]",
    "subjects": [
      "Advaita Vedānta (Kevalādvaita — Śaṅkara Paramparā)",
      "Advaita -- Early works to 1800",
      "Vedanta",
      "Hindu philosophy",
      "Prakaraṇa Grantha",
      "advaita",
      "Sanskrit",
      "Vedānta",
      "DDC 181.482",
      "UDC 141.332(540)"
    ],
    "source": "Vedāntatattvam Digital Archive",
    "languages": [
      "sa"
    ],
    "rights": "Public Domain Classical Text (CC0 1.0) / Editorial Apparatus CC BY-SA 4.0",
    "coverage": "India (South Asia)",
    "identifiers": [
      "https://www.vedantatattvam.com/text/atmabodha/1/1",
      "VT-ADV-9120",
      "ark:/82340/vt.adv.atmabodha"
    ],
    "formats": [
      "text/html",
      "text/plain; charset=UTF-8"
    ],
    "type": "Text"
  },
  {
    "id": "upadesasahasri",
    "oaiIdentifier": "oai:vedantatattvam.com:upadesasahasri",
    "datestamp": "2026-12-08T00:00:00Z",
    "setSpecs": [
      "advaita"
    ],
    "title": "Upadeśasāhasrī (Gadyaprabandhaḥ)",
    "originalScriptTitle": "उपदेशसाहस्री",
    "creator": "Śrīmad Ādi Śaṅkarācārya",
    "contributor": "Sengaku Mayeda (Editor)",
    "publisher": "Vedāntatattvam Digital Archive; Hokuseido Press (Tokyo)",
    "date": "1973",
    "created": "8th Century CE",
    "description": "The Upadeśasāhasrī ('A Thousand Teachings') is the only major independent non-commentarial treatise (Prakaraṇa Grantha) universally acknowledged by modern and traditional scholarship alike as an authentic work of Bhagavān Ādi Śaṅkarācārya, disciple of Śrī Govinda Bhagavatpūjyapāda. This edition presents the complete Gadyaprabandha (Prose Part) in 116 numbered sections across its three classical chapters—Śiṣyānuśāsanaprakaraṇam (§§ 1–44, on teacher/student qualifications, scriptural definitions of Brahman, cosmogony as clear water and foam, and incompatibility of ritual works with non-dual realization), Kūṭasthādvayātmabodhaprakaraṇam / Avagati (§§ 45–111, the celebrated Guru–Disciple dialogue analyzing superimposition, deep sleep, self-luminosity, and immutable Awareness), and Parisaṁkhyānaprakaraṇam (§§ 112–116, on contemplative immunity from all five sense modalities)—together with the five verses of Upadeśapañcakam preserved at the opening of the manuscript. [4 chapters, 121 digitized units.]",
    "subjects": [
      "Advaita Vedānta (Kevalādvaita — Śaṅkara Paramparā)",
      "Śaṅkarācārya. Upadeśasāhasrī",
      "Advaita -- Early works to 1800",
      "Gadyabandha",
      "Padyabandha",
      "Parisamkhyāna",
      "Tat Tvam Asi",
      "DDC 181.482",
      "UDC 141.332(540)"
    ],
    "source": "Vedāntatattvam Digital Archive",
    "languages": [
      "sa"
    ],
    "rights": "Public Domain (CC0 1.0)",
    "coverage": "India",
    "identifiers": [
      "https://www.vedantatattvam.com/text/upadesasahasri/1/1",
      "VT-ADV-0008",
      "ark:/82340/vt.adv.upadesasahasri",
      "https://www.wikidata.org/entity/Q7898216"
    ],
    "formats": [
      "text/html",
      "text/plain; charset=UTF-8"
    ],
    "type": "Text"
  },
  {
    "id": "tattvopadesa",
    "oaiIdentifier": "oai:vedantatattvam.com:tattvopadesa",
    "datestamp": "2026-12-08T00:00:00Z",
    "setSpecs": [
      "advaita"
    ],
    "title": "तत्त्वोपदेशः",
    "originalScriptTitle": "तत्त्वोपदेशः",
    "creator": "Ādi Śaṅkarācārya Bhagavatpāda",
    "contributor": "Dr. Saibal Acharya & Vedāntatattvam Editorial Board (Editor)",
    "publisher": "Vedāntatattvam Digital Archive; Vedāntatattvam Digital Research Library (India)",
    "date": "2026",
    "created": "8th Century CE",
    "description": "A luminous 87-verse Advaita Prakaraṇa attributed to Śrīmad Ādi Śaṅkarācārya Bhagavatpāda (disciple of Śrī Govinda Bhagavatpāda). Beginning with a systematic fivefold discrimination of the 'Tvam' term from the body, senses, prāṇa, mind, and intellect, it expounds the threefold Lakṣaṇā leading to Bhāgalakṣaṇā in 'Tat Tvam Asi', illustrates spiritual bondage and rescue through the Chāndogya parable of the blindfolded man from Gandhāra, affirms Gauḍapāda's Ajātivāda, and concludes with the celebrated maxim on Bhāvādvaita versus Kriyādvaita and lifelong reverence for the Guru. [3 chapters, 87 digitized units.]",
    "subjects": [
      "Śāṅkarādvaita (Unconditional Non-Dualism)",
      "Advaita -- Early works to 1800",
      "Vedanta",
      "Hindu philosophy",
      "advaita",
      "87 Ślokas",
      "Sanskrit",
      "Vedānta",
      "DDC 181.482",
      "UDC 141.332(540)"
    ],
    "source": "Vedāntatattvam Digital Archive",
    "languages": [
      "sa"
    ],
    "rights": "Public Domain Classical Text (CC0 1.0) / Editorial Apparatus CC BY-SA 4.0",
    "coverage": "India (South Asia)",
    "identifiers": [
      "https://www.vedantatattvam.com/text/tattvopadesa/1/1",
      "VT-ADV-9041",
      "ark:/82340/vt.adv.tattvopadesa"
    ],
    "formats": [
      "text/html",
      "text/plain; charset=UTF-8"
    ],
    "type": "Text"
  },
  {
    "id": "dasasloki",
    "oaiIdentifier": "oai:vedantatattvam.com:dasasloki",
    "datestamp": "2026-12-08T00:00:00Z",
    "setSpecs": [
      "advaita"
    ],
    "title": "दशश्लोकी",
    "originalScriptTitle": "दशश्लोकी",
    "creator": "Ādi Śaṅkarācārya Bhagavatpāda",
    "contributor": "Dr. Saibal Acharya & Vedāntatattvam Editorial Board (Editor)",
    "publisher": "Vedāntatattvam Digital Archive; Vedāntatattvam Digital Research Library (India)",
    "date": "2026",
    "created": "8th Century CE",
    "description": "The celebrated ten-verse Advaita masterpiece of Jagadguru Ādi Śaṅkarācārya Bhagavatpāda (also known as Cidānanda-daśakam and the root text of Madhusūdana Sarasvatī's Siddhāntabindu). Through ten luminous verses in Bhujaṅgaprayāta metre culminating in the refrain 'tad eko 'vaśiṣṭaḥ śivaḥ kevalo 'ham', it negates elements, senses, caste and āśrama identities, dualistic philosophical schools, spatial divisions, and the three states of consciousness, revealing the ineffable non-dual Witness-Self. [1 chapter, 10 digitized units.]",
    "subjects": [
      "Śāṅkarādvaita (Unconditional Non-Dualism)",
      "Advaita -- Early works to 1800",
      "Vedanta",
      "Hindu philosophy",
      "advaita",
      "10 Ślokas",
      "Sanskrit",
      "Vedānta",
      "DDC 181.482",
      "UDC 141.332(540)"
    ],
    "source": "Vedāntatattvam Digital Archive",
    "languages": [
      "sa"
    ],
    "rights": "Public Domain Classical Text (CC0 1.0) / Editorial Apparatus CC BY-SA 4.0",
    "coverage": "India (South Asia)",
    "identifiers": [
      "https://www.vedantatattvam.com/text/dasasloki/1/1",
      "VT-ADV-3362",
      "ark:/82340/vt.adv.dasasloki"
    ],
    "formats": [
      "text/html",
      "text/plain; charset=UTF-8"
    ],
    "type": "Text"
  },
  {
    "id": "kaupinapancakam",
    "oaiIdentifier": "oai:vedantatattvam.com:kaupinapancakam",
    "datestamp": "2026-12-08T00:00:00Z",
    "setSpecs": [
      "advaita"
    ],
    "title": "Kaupīnapañcakam",
    "originalScriptTitle": "कौपीनपञ्चकम्",
    "creator": "Śrīmad Ādi Śaṅkarācārya (श्रीमच्छङ्कराचार्यः)",
    "contributor": "Dr. Saibal Acharya & Vedāntatattvam Editorial Board (Editor)",
    "publisher": "Vedāntatattvam Digital Archive; Vedāntatattvam Digital Research Library (India)",
    "date": "2026",
    "created": "8th Century CE",
    "description": "The Kaupīnapañcakam ('Five Verses on the Loincloth') is a beloved 5-stanza hymn attributed to Bhagavān Ādi Śaṅkarācārya extolling the supreme inner freedom of the true paramahaṁsa renunciate. With the recurring refrain 'kaupīnavantaḥ khalu bhāgyavantaḥ' ('blessed indeed are those clad only in a loincloth'), it celebrates delighting in Vedāntic scriptures, dwelling beneath trees, contentment with alms, complete mastery of the senses, transcending body-consciousness, chanting Om, and contemplating 'I am Brahman'. [1 chapter, 5 digitized units.]",
    "subjects": [
      "Advaita Vedānta (Kevalādvaita — Śaṅkara Paramparā)",
      "Advaita -- Early works to 1800",
      "Vedanta",
      "Hindu philosophy",
      "Stotra / Pañcaka",
      "advaita",
      "5 Upajāti Verses + Colophon",
      "Sanskrit",
      "Vedānta",
      "DDC 181.482",
      "UDC 141.332(540)"
    ],
    "source": "Vedāntatattvam Digital Archive",
    "languages": [
      "sa"
    ],
    "rights": "Public Domain Classical Text (CC0 1.0) / Editorial Apparatus CC BY-SA 4.0",
    "coverage": "India (South Asia)",
    "identifiers": [
      "https://www.vedantatattvam.com/text/kaupinapancakam/1/1",
      "VT-ADV-3840",
      "ark:/82340/vt.adv.kaupinapancakam"
    ],
    "formats": [
      "text/html",
      "text/plain; charset=UTF-8"
    ],
    "type": "Text"
  },
  {
    "id": "jivanmuktanandalahari",
    "oaiIdentifier": "oai:vedantatattvam.com:jivanmuktanandalahari",
    "datestamp": "2026-12-08T00:00:00Z",
    "setSpecs": [
      "advaita"
    ],
    "title": "Jīvanmuktānandalaharī",
    "originalScriptTitle": "जीवन्मुक्तानन्दलहरी",
    "creator": "Śrīmad Ādi Śaṅkarācārya (श्रीमच्छङ्करभगवत्पूज्यपादः)",
    "contributor": "Dr. Saibal Acharya & Vedāntatattvam Editorial Board (Editor)",
    "publisher": "Vedāntatattvam Digital Archive; Vedāntatattvam Digital Research Library (India)",
    "date": "2026",
    "created": "8th Century CE",
    "description": "The Jīvanmuktānandalaharī ('Wave of the Bliss of Living Liberation') is a radiant 17-stanza Śikhariṇī hymn attributed to Bhagavān Ādi Śaṅkarācārya, disciple of Śrī Govinda Bhagavatpūjyapāda. Each of its first sixteen verses paints a vivid portrait of the realized sage (Jīvanmukta) moving freely through every stratum of existence—bustling cities and silent forests, royal palaces and hermit huts, laughing with children and weeping with anxious elders, conversing with scholars, poets, and logicians, worshipping with flowers or ash, crossing waking, dream, and sleep, dwelling seamlessly with Śaivas, Śāktas, Vaiṣṇavas, Sauras, and Gāṇapatyas—ever anchored by the refrain 'munir na vyāmohaṁ bhajati guru-dīkṣā-kṣata-tamāḥ' ('whose darkness has been shattered by the Guru's initiation, never falls into delusion'). [1 chapter, 17 digitized units.]",
    "subjects": [
      "Advaita Vedānta (Kevalādvaita — Śaṅkara Paramparā)",
      "Advaita -- Early works to 1800",
      "Vedanta",
      "Hindu philosophy",
      "Stotra / Prakaraṇa",
      "advaita",
      "17 Śikhariṇī Verses + Traditional Colophon",
      "Sanskrit",
      "Vedānta",
      "DDC 181.482",
      "UDC 141.332(540)"
    ],
    "source": "Vedāntatattvam Digital Archive",
    "languages": [
      "sa"
    ],
    "rights": "Public Domain Classical Text (CC0 1.0) / Editorial Apparatus CC BY-SA 4.0",
    "coverage": "India (South Asia)",
    "identifiers": [
      "https://www.vedantatattvam.com/text/jivanmuktanandalahari/1/1",
      "VT-ADV-6606",
      "ark:/82340/vt.adv.jivanmuktanandalahari"
    ],
    "formats": [
      "text/html",
      "text/plain; charset=UTF-8"
    ],
    "type": "Text"
  },
  {
    "id": "dasaslokistuti",
    "oaiIdentifier": "oai:vedantatattvam.com:dasaslokistuti",
    "datestamp": "2026-12-08T00:00:00Z",
    "setSpecs": [
      "advaita"
    ],
    "title": "दशश्लोकीस्तुतिः",
    "originalScriptTitle": "दशश्लोकीस्तुतिः",
    "creator": "Ādi Śaṅkarācārya Bhagavatpāda",
    "contributor": "Dr. Saibal Acharya & Vedāntatattvam Editorial Board (Editor)",
    "publisher": "Vedāntatattvam Digital Archive; Vedāntatattvam Digital Research Library (India)",
    "date": "2026",
    "created": "8th Century CE",
    "description": "A majestic ten-verse hymn in Śārdūlavikrīḍita metre attributed to Śrīmacchaṅkarācārya Bhagavatpāda, celebrating Sāmba-Śiva as the non-dual Parabrahman ('sāmbe parabrahmaṇi'). Opening with a complete eight-case grammatical declension sequence (vibhakti-mālā) on 'Sāmba', the stotra weaves Purāṇic narratives (Tripuradahana, Kāma-bhasma, Viṣṇu's lotus-eye offering, Liṅgodbhava, Kālakūṭa rescue) together with Aṣṭamūrti cosmology and Māṇḍūkya Upaniṣad's 'Turīyaṁ Śivam'. [1 chapter, 10 digitized units.]",
    "subjects": [
      "Śāṅkarādvaita (Unconditional Non-Dualism)",
      "Advaita -- Early works to 1800",
      "Vedanta",
      "Hindu philosophy",
      "advaita",
      "10 Ślokas",
      "Sanskrit",
      "Vedānta",
      "DDC 181.482",
      "UDC 141.332(540)"
    ],
    "source": "Vedāntatattvam Digital Archive",
    "languages": [
      "sa"
    ],
    "rights": "Public Domain Classical Text (CC0 1.0) / Editorial Apparatus CC BY-SA 4.0",
    "coverage": "India (South Asia)",
    "identifiers": [
      "https://www.vedantatattvam.com/text/dasaslokistuti/1/1",
      "VT-ADV-5695",
      "ark:/82340/vt.adv.dasaslokistuti"
    ],
    "formats": [
      "text/html",
      "text/plain; charset=UTF-8"
    ],
    "type": "Text"
  },
  {
    "id": "dhanyastakam",
    "oaiIdentifier": "oai:vedantatattvam.com:dhanyastakam",
    "datestamp": "2026-12-08T00:00:00Z",
    "setSpecs": [
      "advaita"
    ],
    "title": "Dhanyāṣṭakam",
    "originalScriptTitle": "धन्याष्टकम्",
    "creator": "Śrīmad Ādi Śaṅkarācārya (श्रीमच्छङ्कराचार्यः)",
    "contributor": "Dr. Saibal Acharya & Vedāntatattvam Editorial Board (Editor)",
    "publisher": "Vedāntatattvam Digital Archive; Vedāntatattvam Digital Research Library (India)",
    "date": "2026",
    "created": "8th Century CE",
    "description": "The Dhanyāṣṭakam ('Eight Verses on the Blessed Ones') is a luminous lyrical hymn attributed to Bhagavān Ādi Śaṅkarācārya, set in the stately Vasantatilakā metre. Punctuated by the triumphant refrain 'dhanyāḥ' ('blessed indeed are they'), its eight stanzas portray the life, inner mastery, and non-dual wisdom of awakened seekers: defining true knowledge as that which stills the senses, conquering pride, delusion, attachment, and aversion, drinking the nectar of Upaniṣadic meaning in solitude, dropping the bondage of 'I' and 'mine', relinquishing the three worldly longings (eṣaṇā-traya), meditating upon Brahman beyond all dualistic attributes, severing saṁsāra with the sword of knowledge, and dwelling in serene fellowship contemplating the non-dual Reality. [1 chapter, 8 digitized units.]",
    "subjects": [
      "Advaita Vedānta (Kevalādvaita — Śaṅkara Paramparā)",
      "Advaita -- Early works to 1800",
      "Vedanta",
      "Hindu philosophy",
      "Stotra / Aṣṭakam",
      "advaita",
      "8 Vasantatilakā Verses",
      "Sanskrit",
      "Vedānta",
      "DDC 181.482",
      "UDC 141.332(540)"
    ],
    "source": "Vedāntatattvam Digital Archive",
    "languages": [
      "sa"
    ],
    "rights": "Public Domain Classical Text (CC0 1.0) / Editorial Apparatus CC BY-SA 4.0",
    "coverage": "India (South Asia)",
    "identifiers": [
      "https://www.vedantatattvam.com/text/dhanyastakam/1/1",
      "VT-ADV-3273",
      "ark:/82340/vt.adv.dhanyastakam"
    ],
    "formats": [
      "text/html",
      "text/plain; charset=UTF-8"
    ],
    "type": "Text"
  },
  {
    "id": "nirgunamanasapuja",
    "oaiIdentifier": "oai:vedantatattvam.com:nirgunamanasapuja",
    "datestamp": "2026-12-08T00:00:00Z",
    "setSpecs": [
      "advaita"
    ],
    "title": "Nirguṇamānasapūjā",
    "originalScriptTitle": "निर्गुणमानसपूजा",
    "creator": "Śrīmad Ādi Śaṅkarācārya (श्रीमच्छङ्कराचार्यः)",
    "contributor": "Dr. Saibal Acharya & Vedāntatattvam Editorial Board (Editor)",
    "publisher": "Vedāntatattvam Digital Archive; Vedāntatattvam Digital Research Library (India)",
    "date": "2026",
    "created": "8th Century CE",
    "description": "The Nirguṇamānasapūjā ('Mental Worship of the Attributeless Absolute'), attributed in its traditional colophon to Bhagavān Śrī Śaṅkarācārya (disciple of Śrī Govinda Bhagavatpāda), is a radiant Guru–Śiṣya dialogue reconciling liturgical devotion with strict Advaita Non-Dualism. In the first eight stanzas (Śiṣya Uvāca), the disciple raises a razor-sharp question: when Reality is indivisible, all-full, spotless, formless, and non-dual, how can one offer invocation, seat, bath, clothing, flowers, lamp, food, circumambulation, or dismissal? In verses 9–33 (Gurur Uvāca), the Guru transforms every single one of the classical ritual upacāras into a direct act of Advaitic realization—culminating in 'Īśvaro gurur ātmeti' (the trifoliate Bilva offering), 'Brahmāṇḍākhyaṁ mahodanam' (offering the cosmos itself), and the effortless repose of Samādhi in non-dual Brahman. [2 chapters, 33 digitized units.]",
    "subjects": [
      "Advaita Vedānta (Kevalādvaita — Śaṅkara Paramparā)",
      "Advaita -- Early works to 1800",
      "Vedanta",
      "Hindu philosophy",
      "Stotra / Mānasapūjā",
      "advaita",
      "33 Verses",
      "Sanskrit",
      "Vedānta",
      "DDC 181.482",
      "UDC 141.332(540)"
    ],
    "source": "Vedāntatattvam Digital Archive",
    "languages": [
      "sa"
    ],
    "rights": "Public Domain Classical Text (CC0 1.0) / Editorial Apparatus CC BY-SA 4.0",
    "coverage": "India (South Asia)",
    "identifiers": [
      "https://www.vedantatattvam.com/text/nirgunamanasapuja/1/1",
      "VT-ADV-2914",
      "ark:/82340/vt.adv.nirgunamanasapuja"
    ],
    "formats": [
      "text/html",
      "text/plain; charset=UTF-8"
    ],
    "type": "Text"
  },
  {
    "id": "nirvanamanjari",
    "oaiIdentifier": "oai:vedantatattvam.com:nirvanamanjari",
    "datestamp": "2026-12-08T00:00:00Z",
    "setSpecs": [
      "advaita"
    ],
    "title": "Nirvāṇamañjarī",
    "originalScriptTitle": "निर्वाणमञ्जरी",
    "creator": "Śrīmad Ādi Śaṅkarācārya (श्रीमच्छङ्करभगवत्पादः)",
    "contributor": "Dr. Saibal Acharya & Vedāntatattvam Editorial Board (Editor)",
    "publisher": "Vedāntatattvam Digital Archive; Vedāntatattvam Digital Research Library (India)",
    "date": "2026",
    "created": "8th Century CE",
    "description": "The Nirvāṇamañjarī ('Bouquet of Liberation'), attributed in its traditional colophon to Śrī Śaṅkara Bhagavatpāda (disciple of Śrī Govinda Bhagavatpāda), is a concise twelve-stanza contemplative hymn in sweeping Bhujaṅgaprayāta cadence. In verses 1–5 and 7, the seeker negates all superimpositions of species, gender, age, varṇa, āśrama, sensory/mental agency, and worldly vs. ascetic compulsion to affirm 'Śivo'ham'—I am auspicious, self-luminous Śiva. In verses 6 and 8–12, the contemplation expands into cosmic non-duality ('Tad evāham asmi'), recognizing the Self as the unmodified substratum beyond Māyā, the light energizing the fourfold antaḥkaraṇa, the source of sun, moon, and lightning before whom even Time and Death tremble, and the space-like Supreme Light shining within as Śaṅkara. [1 chapter, 12 digitized units.]",
    "subjects": [
      "Advaita Vedānta (Kevalādvaita — Śaṅkara Paramparā)",
      "Advaita -- Early works to 1800",
      "Vedanta",
      "Hindu philosophy",
      "Stotra / Mañjarī",
      "advaita",
      "12 Verses",
      "Sanskrit",
      "Vedānta",
      "DDC 181.482",
      "UDC 141.332(540)"
    ],
    "source": "Vedāntatattvam Digital Archive",
    "languages": [
      "sa"
    ],
    "rights": "Public Domain Classical Text (CC0 1.0) / Editorial Apparatus CC BY-SA 4.0",
    "coverage": "India (South Asia)",
    "identifiers": [
      "https://www.vedantatattvam.com/text/nirvanamanjari/1/1",
      "VT-ADV-6282",
      "ark:/82340/vt.adv.nirvanamanjari"
    ],
    "formats": [
      "text/html",
      "text/plain; charset=UTF-8"
    ],
    "type": "Text"
  },
  {
    "id": "nirvanasatkam",
    "oaiIdentifier": "oai:vedantatattvam.com:nirvanasatkam",
    "datestamp": "2026-12-08T00:00:00Z",
    "setSpecs": [
      "advaita"
    ],
    "title": "Nirvāṇaṣaṭkam",
    "originalScriptTitle": "निर्वाणषट्कम् (आत्मषट्कम्)",
    "creator": "Śrīmad Ādi Śaṅkarācārya",
    "contributor": "Śrī Vāṇī Vilās Press Editorial Board (Works of Śrī Śaṅkarācārya, Vol. 17) (Editor)",
    "publisher": "Vedāntatattvam Digital Archive; Vāṇī Vilās Press (Srirangam)",
    "date": "1910",
    "created": "8th Century CE",
    "description": "The Nirvāṇaṣaṭkam (also revered as Ātmaṣaṭkam, 'Six Stanzas on Liberation') is one of the most iconic contemplative hymns of Śrīmad Ādi Śaṅkarācārya. Employing systematic Upaniṣadic negation (neti neti), each stanza strips away identification with the inner instrument (antaḥkaraṇa), senses, five elements, vital breaths, bodily constituents, five sheaths, passions, four puruṣārthas, religious merits, ritual forms, kinship ties, and dualistic notions of bondage and freedom—culminating in the luminous refrain: 'cidānandarūpaḥ śivo'ham śivo'ham' ('I am of the nature of Consciousness and Bliss; I am Śiva, the auspicious Self'). [1 chapter, 6 digitized units.]",
    "subjects": [
      "Advaita Vedānta (Kevalādvaita — Śaṅkara Paramparā)",
      "Śaṅkarācārya. Ātmaṣaṭka",
      "Advaita",
      "Hindu hymns, Sanskrit",
      "Ātmaṣaṭkam",
      "Cidānandarūpaḥ Śivo'ham",
      "Neti Neti",
      "Bhujaṅgaprayāta",
      "DDC 181.482",
      "UDC 233-534"
    ],
    "source": "Vedāntatattvam Digital Archive",
    "languages": [
      "sa"
    ],
    "rights": "Public Domain (CC0 1.0)",
    "coverage": "Kālaḍī (Kerala) / Pan-Indian",
    "identifiers": [
      "https://www.vedantatattvam.com/text/nirvanasatkam/1/1",
      "VT-ADV-0011",
      "ark:/82340/vt.adv.nirvanasatkam",
      "https://www.wikidata.org/entity/Q12994030"
    ],
    "formats": [
      "text/html",
      "text/plain; charset=UTF-8"
    ],
    "type": "Text"
  },
  {
    "id": "naiskarmyasiddhi",
    "oaiIdentifier": "oai:vedantatattvam.com:naiskarmyasiddhi",
    "datestamp": "2026-12-08T00:00:00Z",
    "setSpecs": [
      "advaita"
    ],
    "title": "Naiṣkarmyasiddhiḥ",
    "originalScriptTitle": "नैष्कर्म्यसिद्धिः",
    "creator": "Śrī Sureśvarācārya",
    "contributor": "M. Hiriyanna (with Jñānottama's Candrikā) (Editor)",
    "publisher": "Vedāntatattvam Digital Archive; Bhandarkar Oriental Research Institute (Bombay Sanskrit & Prakrit Series 38) (Poona (Pune))",
    "date": "1925 (rev. 1980)",
    "created": "8th – 9th Century CE",
    "description": "The Naiṣkarmyasiddhiḥ ('Realization of Actionless Freedom') is the celebrated independent masterpiece of Śrī Sureśvarācārya, the direct disciple of Śrīmad Ādi Śaṅkarācārya and author of the monumental Bṛhadāraṇyaka and Taittirīya Vārttikas. Composed in four chapters combining crisp kārikās with Sureśvara's own prose sambandhokti links, it systematically refutes ritualism and Jñāna-karma-samuccaya, performs rigorous anvaya-vyatireka discrimination of the Self from the ego and body-mind complex, expounds the triple semantic mechanism of Mahāvākyas ('Tat Tvam Asi'), and culminates in a concise summary affirming citations from Gauḍapāda and Śaṅkara. [4 chapters, 422 digitized units.]",
    "subjects": [
      "Advaita Vedānta (Kevalādvaita — Śaṅkara Paramparā)",
      "Sureśvarācārya. Naiṣkarmyasiddhi",
      "Advaita -- Early works to 1800",
      "Karma",
      "Vārttikakāra",
      "Sambandhokti",
      "Jñāna-karma-samuccaya",
      "Anvaya-vyatireka",
      "Siddhi Grantha",
      "DDC 181.482",
      "UDC 141.332(540)"
    ],
    "source": "Vedāntatattvam Digital Archive",
    "languages": [
      "sa"
    ],
    "rights": "Public Domain Sanskrit Text (CC0 1.0)",
    "coverage": "India (Śṛṅgerī Paramparā)",
    "identifiers": [
      "https://www.vedantatattvam.com/text/naiskarmyasiddhi/1/1.1",
      "VT-ADV-0012",
      "ark:/82340/vt.adv.naiskarmyasiddhi",
      "https://www.wikidata.org/entity/Q6959786"
    ],
    "formats": [
      "text/html",
      "text/plain; charset=UTF-8"
    ],
    "type": "Text"
  },
  {
    "id": "vedantasara",
    "oaiIdentifier": "oai:vedantatattvam.com:vedantasara",
    "datestamp": "2026-12-08T00:00:00Z",
    "setSpecs": [
      "advaita"
    ],
    "title": "Vedāntasāra",
    "originalScriptTitle": "वेदान्तसारः",
    "creator": "Sadānanda Yogīndra",
    "contributor": "M. Hiriyanna (Editor)",
    "publisher": "Vedāntatattvam Digital Archive; Oriental Book Agency (Poona (Pune))",
    "date": "1929",
    "created": "c. 1500 CE",
    "description": "The Vedāntasāra ('The Essence of Vedānta') composed by Śrī Sadānanda Yogīndra Sarasvatī is the universally celebrated introductory treatise (Prakaraṇa Grantha) of the Kevalādvaita school of Ādi Śaṅkarācārya. Celebrated for its crystal-clear pedagogical architecture, it systematically expounds the entire arc of non-dual philosophy: starting from the fourfold qualification (Anubandha-Catuṣṭaya and Sādhana-Catuṣṭaya), the dialectical method of deliberate superimposition and sublation (Adhyāropāpavāda-Nyāya), the twofold power of ignorance (Āvaraṇa and Vikṣepa Śakti), the cosmic evolution of subtle and gross bodies through Pañcīkaraṇa, the refutation of the materialist and nihilist views from body to void (Dehātma-vāda to Śūnyavāda), the rigorous semantic hermeneutics of 'Tat Tvam Asi' through Jahadajahallakṣaṇā (Bhāgalakṣaṇā), the awakening of the indivisible mental modification (Akhaṇḍākāra-cittavṛtti), the distinction between Vṛtti-vyāpti and Phala-vyāpti, the practical path of contemplation (Śravaṇa, Manana, Nididhyāsana, and Nirvikalpaka Samādhi overcoming its four obstacles), culminating in the living glory of Jīvanmukti and supreme Videhamukti. [7 chapters, 38 digitized units.]",
    "subjects": [
      "Advaita Vedānta (Kevalādvaita — Śaṅkara Paramparā)",
      "Sadānanda Yogīndra. Vedāntasāra",
      "Advaita",
      "Anubandha-catuṣṭaya",
      "Adhyāropa-apavāda",
      "Pañcīkaraṇa",
      "Samādhi",
      "Jīvanmukti",
      "DDC 181.482",
      "UDC 141.332(540)"
    ],
    "source": "Vedāntatattvam Digital Archive",
    "languages": [
      "sa"
    ],
    "rights": "Public Domain (CC0 1.0)",
    "coverage": "India (Vārāṇasī)",
    "identifiers": [
      "https://www.vedantatattvam.com/text/vedantasara/1/1",
      "VT-ADV-0015",
      "ark:/82340/vt.adv.vedantasara",
      "https://www.wikidata.org/entity/Q7917908"
    ],
    "formats": [
      "text/html",
      "text/plain; charset=UTF-8"
    ],
    "type": "Text"
  },
  {
    "id": "jivanmuktiviveka",
    "oaiIdentifier": "oai:vedantatattvam.com:jivanmuktiviveka",
    "datestamp": "2026-12-08T00:00:00Z",
    "setSpecs": [
      "advaita"
    ],
    "title": "Jīvanmuktiviveka",
    "originalScriptTitle": "जीवन्मुक्तिविवेकः",
    "creator": "Śrī Vidyāraṇya Svāmī",
    "contributor": "Pandit S. Subrahmanya Sastri & T. R. Srinivasa Ayyangar (Editor)",
    "publisher": "Vedāntatattvam Digital Archive; Adyar Library and Research Centre (Madras (Chennai))",
    "date": "1978",
    "created": "14th Century CE (c. 1380 CE)",
    "description": "Composed by Śrī Vidyāraṇya Svāmī (the celebrated 12th Jagadguru of Śrī Śṛṅgerī Śāradā Pīṭham and patron saint of the Vijayanagara Empire), the Jīvanmuktiviveka ('Discernment of Liberation in Life') is the crowning masterpiece on the practical attainment of steady illumination (Jīvanmukti). Drawing seamlessly from the Upaniṣads, the Bhagavad Gītā, Patañjali's Yoga Sūtras, and the Yogavāsiṣṭha, Vidyāraṇya establishes that theoretical Self-knowledge (Tattvajñāna) secures disembodied liberation (Videhamukti), but living liberation (Jīvanmukti)—freedom from mental agitation, grief, and suffering while still embodied—requires the simultaneous, lifelong cultivation of the triad: Tattvajñāna (Wisdom), Vāsanākṣaya (Dissolution of subconscious latencies), and Manonāśa (Dissolution of the functional ego-mind). The work systematically articulates the nature of Vidvat-sannyāsa, the eradication of impure vāsanās, the conquering of the four meditative obstacles, and the seven ascending stages of wisdom (Sapta Jñāna-bhūmikās), culminating in spontaneous, unconditioned bliss. [5 chapters, 24 digitized units.]",
    "subjects": [
      "Advaita Vedānta (Śaṅkara Paramparā — Vivaraṇa & Yoga Synthesis)",
      "Mādhava, -1386. Jīvanmuktiviveka",
      "Jīvanmukti",
      "Advaita",
      "Sannyāsa",
      "Vāsanākṣaya",
      "Manonāśa",
      "Tattvajñāna",
      "Vidvat-sannyāsa",
      "DDC 181.482",
      "UDC 141.332(540)"
    ],
    "source": "Vedāntatattvam Digital Archive",
    "languages": [
      "sa"
    ],
    "rights": "Public Domain (CC0 1.0)",
    "coverage": "Śṛṅgerī / Vijayanagara (Karṇāṭaka)",
    "identifiers": [
      "https://www.vedantatattvam.com/text/jivanmuktiviveka/1/1",
      "VT-ADV-0013",
      "ark:/82340/vt.adv.jivanmuktiviveka",
      "https://www.wikidata.org/entity/Q17062472"
    ],
    "formats": [
      "text/html",
      "text/plain; charset=UTF-8"
    ],
    "type": "Text"
  },
  {
    "id": "pancadasi",
    "oaiIdentifier": "oai:vedantatattvam.com:pancadasi",
    "datestamp": "2026-12-08T00:00:00Z",
    "setSpecs": [
      "advaita"
    ],
    "title": "Pañcadaśī",
    "originalScriptTitle": "पञ्चदशी",
    "creator": "Śrī Vidyāraṇya Svāmī (with Śrī Bhāratī Tīrtha)",
    "contributor": "Narayana Ram Acharya (with Rāmakṛṣṇa's Tātparyabodhinī commentary) (Editor)",
    "publisher": "Vedāntatattvam Digital Archive; Nirṇaya Sāgara Press (Bombay (Mumbai))",
    "date": "1949",
    "created": "14th Century CE (c. 1350–1380 CE)",
    "description": "The Pañcadaśī ('Fifteen Chapters') of Śrī Vidyāraṇya Svāmī (14th-century Jagadguru of Śrī Śṛṅgerī Śāradā Pīṭham, traditionally authored in collaboration with his guru Śrī Bhāratī Tīrtha) is the premier encyclopedic prakaraṇa treatise of Advaita Vedānta. Organized into three symmetrical pentads corresponding to Sat, Cit, and Ānanda—Vivekapañcaka (Ch. 1–5, discrimination of Sat), Dīpapañcaka (Ch. 6–10, lamps of Cit), and Ānandapañcaka (Ch. 11–15, exposition of Brahmānanda)—it illuminates the full breadth of non-dual metaphysics, epistemology, meditation, and living liberation (Jīvanmukti) through memorable analogies such as the painted canvas (Citradīpa), theater lamp (Nāṭakadīpa), jewel-luster error (saṁvādi-bhrama), and sunlight on a wall (Kūṭasthadīpa). [15 chapters, 1556 digitized units.]",
    "subjects": [
      "Advaita Vedānta (Kevalādvaita — Śaṅkara Paramparā)",
      "Mādhava, -1386. Pañcadaśī",
      "Advaita -- Early works to 1800",
      "Vedanta -- Early works to 1800",
      "Vivekapañcaka",
      "Dīpapañcaka",
      "Ānandapañcaka",
      "Citradīpa",
      "Kūṭastha",
      "Cidābhāsa",
      "Jīvanmukti",
      "Śṛṅgerī",
      "DDC 181.482",
      "UDC 141.332(540)"
    ],
    "source": "Vedāntatattvam Digital Archive (Cleaned from Sanskrit Wikisource critical text)",
    "languages": [
      "sa"
    ],
    "rights": "Public Domain Sanskrit Text (CC0 1.0) / Editorial Apparatus CC BY-SA 4.0",
    "coverage": "Śṛṅgerī / Vijayanagara (Karṇāṭaka, South India)",
    "identifiers": [
      "https://www.vedantatattvam.com/text/pancadasi/1/1.1",
      "VT-ADV-0014",
      "ark:/82340/vt.adv.pancadasi",
      "https://www.wikidata.org/entity/Q2724727"
    ],
    "formats": [
      "text/html",
      "text/plain; charset=UTF-8"
    ],
    "type": "Text"
  },
  {
    "id": "drgdrsyaviveka",
    "oaiIdentifier": "oai:vedantatattvam.com:drgdrsyaviveka",
    "datestamp": "2026-12-08T00:00:00Z",
    "setSpecs": [
      "advaita"
    ],
    "title": "Dṛgdṛśyaviveka",
    "originalScriptTitle": "दृग्दृश्यविवेकः",
    "creator": "Śrī Bhāratī Tīrtha / Śrī Vidyāraṇya Svāmī",
    "contributor": "Swami Nikhilananda (with text & notes) (Editor)",
    "publisher": "Vedāntatattvam Digital Archive; Sri Ramakrishna Ashrama (Mysore)",
    "date": "1931",
    "created": "14th Century CE",
    "description": "The Dṛgdṛśyaviveka ('Discrimination Between the Seer and the Seen', also celebrated as Vākyasudhā), traditionally ascribed in its colophon to the illustrious Śṛṅgerī Pontiff Śrī Bhāratī Tīrtha Svāmī (14th century CE, preceptor-brother of Śrī Vidyāraṇya), is one of the most lucid and surgically precise manuals of Kevalādvaita Vedānta. Opening with the immortal chain—external forms are seen by the eye, the eye by the mind, mental states by the pure Witness who is never seen—these forty-six concise Anuṣṭubh verses unravel the heated iron-ball fusion of ego and reflected Consciousness, the two powers of Māyā (vikṣepa and āvaraṇa), the five aspects of every experience (Asti–Bhāti–Priya–Rūpa–Nāma), a complete sixfold system of internal and external Samādhi culminating in Sahaja Samādhi, and the exact ontological harmony of Pāramārthika, Vyāvahārika, and Prātibhāsika orders illustrated by the ocean, wave, and foam. [2 chapters, 46 digitized units.]",
    "subjects": [
      "Advaita Vedānta (Kevalādvaita — Śṛṅgerī Śāradā Pīṭha Paramparā)",
      "Dṛgdṛśyaviveka",
      "Advaita",
      "Consciousness",
      "Vākyasudhā",
      "Seer and Seen",
      "Sākṣī",
      "Savikalpa and Nirvikalpa Samādhi",
      "DDC 181.482",
      "UDC 141.332(540)"
    ],
    "source": "Vedāntatattvam Digital Archive",
    "languages": [
      "sa"
    ],
    "rights": "Public Domain (CC0 1.0)",
    "coverage": "Śṛṅgerī (Karṇāṭaka)",
    "identifiers": [
      "https://www.vedantatattvam.com/text/drgdrsyaviveka/1/1",
      "VT-ADV-0016",
      "ark:/82340/vt.adv.drgdrsyaviveka",
      "https://www.wikidata.org/entity/Q5307094"
    ],
    "formats": [
      "text/html",
      "text/plain; charset=UTF-8"
    ],
    "type": "Text"
  },
  {
    "id": "vedantaparibhasa",
    "oaiIdentifier": "oai:vedantatattvam.com:vedantaparibhasa",
    "datestamp": "2026-12-08T00:00:00Z",
    "setSpecs": [
      "advaita"
    ],
    "title": "Vedāntaparibhāṣā",
    "originalScriptTitle": "वेदान्तपरिभाषा",
    "creator": "Dharmarājādhvarīndra",
    "contributor": "S. S. Suryanarayana Sastri (Editor)",
    "publisher": "Vedāntatattvam Digital Archive; Adyar Library and Research Centre (Madras (Chennai))",
    "date": "1942",
    "created": "17th Century CE",
    "description": "Authored by the profound 17th-century polymath Śrī Dharmarāja Adhvarīndra of Velāṅguḍi, the Vedāntaparibhāṣā ('Definitions of Vedānta') is universally recognized as the foundational manual on Advaita epistemology (Pramāṇa-vicāra) and dialectics. Using the rigorous logical precision of the Navya-Nyāya school while upholding the Vivaraṇa tradition of Padmapādācārya and Prakāśātman, Adhvarīndra systematically examines the six valid means of knowledge (Pramāṇas): Perception (Pratyakṣa), Inference (Anumāna), Comparison (Upamāna), Verbal Testimony (Āgama), Postulation (Arthāpatti), and Non-Apprehension (Anupalabdhi). The work formulates the threefold division of Consciousness (Pramātṛ, Pramāṇa, and Viṣaya Caitanya), explains the mental modification (Vṛtti) mechanism, validates the non-relational direct cognition (Akhaṇḍārtha) of 'Tat Tvam Asi', proves the cosmic falsity (Mithyātva) of non-Brahman entities across three levels of reality, defends the intrinsic validity of truth (Svataḥ-prāmāṇya), outlines the Svarūpa and Taṭastha definitions of Brahman, and establishes Mokṣa as the experiential realization of eternally attained bliss (Prāpta-prāpti). [8 chapters, 17 digitized units.]",
    "subjects": [
      "Advaita Vedānta (Vivaraṇa Prasthāna & Navya-Nyāya Epistemic Synthesis)",
      "Dharmarājādhvarīndra. Vedāntaparibhāṣā",
      "Advaita",
      "Knowledge, Theory of (Hinduism)",
      "Six Pramāṇas",
      "Pratyakṣa",
      "Anumāna",
      "Upamāna",
      "Āgama",
      "Arthāpatti",
      "Anupalabdhi",
      "DDC 181.482",
      "UDC 165(540)"
    ],
    "source": "Vedāntatattvam Digital Archive",
    "languages": [
      "sa"
    ],
    "rights": "Public Domain (CC0 1.0)",
    "coverage": "Kaṇḍaramāṇikkam (Tanjore, Tamil Nadu)",
    "identifiers": [
      "https://www.vedantatattvam.com/text/vedantaparibhasa/1/1-6",
      "VT-ADV-0017",
      "ark:/82340/vt.adv.vedantaparibhasa",
      "https://www.wikidata.org/entity/Q7917906"
    ],
    "formats": [
      "text/html",
      "text/plain; charset=UTF-8"
    ],
    "type": "Text"
  },
  {
    "id": "advaitasiddhi",
    "oaiIdentifier": "oai:vedantatattvam.com:advaitasiddhi",
    "datestamp": "2026-12-08T00:00:00Z",
    "setSpecs": [
      "advaita"
    ],
    "title": "Advaitasiddhiḥ",
    "originalScriptTitle": "अद्वैतसिद्धिः",
    "creator": "Madhusūdana Sarasvatī",
    "contributor": "Mahamahopadhyaya Anantakrishna Sastri (with Laghucandrikā) (Editor)",
    "publisher": "Vedāntatattvam Digital Archive; Nirṇaya Sāgara Press (Bombay)",
    "date": "1917",
    "created": "Late 16th Century CE",
    "description": "Composed by the 16th-century Bengali-Vārāṇasī polymath and mystic Śrī Madhusūdana Sarasvatī ('Advaita-Siṁha', Lion of Non-Duality), the Advaitasiddhi is universally hailed as the supreme dialectical pinnacle of Advaita Vedānta. Written directly in response to Śrī Vyāsatīrtha's formidable Dvaita critique Nyāyāmṛta, this edition presents Paricchedas 1, 2, and 4 using Navya-Nyāya precision, Pūrva Mīmāṁsā hermeneutics, and Upaniṣadic realization. Pariccheda 1 (Saparīkara-prapañca-mithyātva-nirūpaṇam, §§ 1–33 & II.1–44) establishes cosmic falsity, Pratikarma-vyavasthā, Dṛṣṭisṛṣṭi-vāda, positive Anirvacanīya-Avidyā, and threefold Sattā. Pariccheda 2 (Ātmanirūpaṇam, §§ P2.1–33) establishes Akhaṇḍārthatva ('Tat tvam asi'), Nirguṇatva, Vivarta causality, Svaprakāśatva, the refutation of Bheda-pañcaka and Jīvāṇutva. Pariccheda 4 (Muktinirūpaṇam, §§ P4.1–5 + Upasaṁhāra) establishes Avidyā-nivṛtti, Brahmākāra-vṛtti via the Sūryakānta maxim, Nirviśeṣa-Ānanda as Puruṣārtha, Jīvanmukti, and the refutation of Mokṣa-tāratamya. [22 chapters, 186 digitized units.]",
    "subjects": [
      "Advaita Vedānta (Navya-Nyāya Dialectical Siddhānta)",
      "Madhusūdana Sarasvatī. Advaitasiddhi",
      "Advaita",
      "Navya-Nyāya",
      "Mithyātva",
      "Nyāyāmṛta refutation",
      "Navya-Nyāya dialectics",
      "Siddhi Grantha",
      "DDC 181.482",
      "UDC 141.332(540)"
    ],
    "source": "Vedāntatattvam Digital Archive",
    "languages": [
      "sa"
    ],
    "rights": "Public Domain (CC0 1.0)",
    "coverage": "Koṭālipāḍā (Bengal) / Vārāṇasī",
    "identifiers": [
      "https://www.vedantatattvam.com/text/advaitasiddhi/1.1/1",
      "VT-ADV-0018",
      "ark:/82340/vt.adv.advaitasiddhi",
      "https://www.wikidata.org/entity/Q4686058"
    ],
    "formats": [
      "text/html",
      "text/plain; charset=UTF-8"
    ],
    "type": "Text"
  },
  {
    "id": "taptacakrankanavidhvamsanam",
    "oaiIdentifier": "oai:vedantatattvam.com:taptacakrankanavidhvamsanam",
    "datestamp": "2026-12-08T00:00:00Z",
    "setSpecs": [
      "advaita"
    ],
    "title": "तप्तचक्रांकनविध्वंसनम्",
    "originalScriptTitle": "तप्तचक्रांकनविध्वंसनम्",
    "creator": "Śrī Garuḍācala Yajvā (Veluveṇṭi Lineage, Veṅkaṭagiri Saṁsthāna)",
    "contributor": "Dr. Saibal Acharya & Vedāntatattvam Editorial Board (Editor)",
    "publisher": "Vedāntatattvam Digital Archive; Vedāntatattvam Digital Research Library (India)",
    "date": "2026",
    "created": "Classical Post-Śaṅkara Tradition",
    "description": "A rigorous Śāṅkarādvaita Smārta-Mīmāṁsā polemical treatise composed by Śrī Veluveṇṭi Garuḍācala Yajvā of the Veṅkaṭagiri Saṁsthāna, opening with salutations to Śrī Jñānaprasūnāmbā-Kālahastīśvara and Jagadguru Ādi Śaṅkarācārya. Systematically dismantling the claim that heated discus-branding (taptacakrāṅkana) has Vedic sanction, it examines the Śrauta and Smārta viniyoga of 'Pavitraṁ te', 'Caraṇaṁ pavitram', 'Lokasya dvāram', and 'Camūṣac chyenaḥ', applies Pāṇinian grammar and the Caraṇa-, Kapiñjala-, Utpattyasambhava-, and Apaśūdra-adhikaraṇas, and marshals Hemādri, Vaidyanāthīya, Smṛticandrikā, and Mādhavācārya's Parāśara-Anukramaṇikā. [3 chapters, 10 digitized units.]",
    "subjects": [
      "Śāṅkarādvaita / Smārta-Mīmāṁsā",
      "Advaita -- Early works to 1800",
      "Vedanta",
      "Hindu philosophy",
      "advaita",
      "10 Analytical Prakaraṇas",
      "Sanskrit",
      "Vedānta",
      "DDC 181.482",
      "UDC 141.332(540)"
    ],
    "source": "Vedāntatattvam Digital Archive",
    "languages": [
      "sa"
    ],
    "rights": "Public Domain Classical Text (CC0 1.0) / Editorial Apparatus CC BY-SA 4.0",
    "coverage": "India (South Asia)",
    "identifiers": [
      "https://www.vedantatattvam.com/text/taptacakrankanavidhvamsanam/1/1",
      "VT-ADV-3047",
      "ark:/82340/vt.adv.taptacakrankanavidhvamsanam"
    ],
    "formats": [
      "text/html",
      "text/plain; charset=UTF-8"
    ],
    "type": "Text"
  },
  {
    "id": "vivekacudamani",
    "oaiIdentifier": "oai:vedantatattvam.com:vivekacudamani",
    "datestamp": "2026-12-08T00:00:00Z",
    "setSpecs": [
      "advaita"
    ],
    "title": "Vivekacūḍāmaṇi",
    "originalScriptTitle": "विवेकचूडामणि",
    "creator": "Ādi Śaṅkarācārya (Attributed)",
    "contributor": "Dr. Saibal Acharya & Vedāntatattvam Editorial Board (Editor)",
    "publisher": "Vedāntatattvam Digital Archive; Vedāntatattvam Digital Research Library (India)",
    "date": "2026",
    "created": "8th Century CE",
    "description": "The 'Crest-Jewel of Discrimination' is the quintessential introductory treatise on Advaita Vedānta. It elucidates the direct path of discriminating the eternal Witness Self (Sākṣī-Ātman) from the non-self (Anātman) through the systematic removal of the five sheaths (Pañcakośa). [1 chapter, 3 digitized units.]",
    "subjects": [
      "Advaita (Unconditional Non-Dualism)",
      "Advaita -- Early works to 1800",
      "Vedanta",
      "Hindu philosophy",
      "Kevalādvaita",
      "advaita",
      "Sanskrit",
      "Vedānta",
      "DDC 181.482",
      "UDC 141.332(540)"
    ],
    "source": "Vedāntatattvam Digital Archive",
    "languages": [
      "sa"
    ],
    "rights": "Public Domain Classical Text (CC0 1.0) / Editorial Apparatus CC BY-SA 4.0",
    "coverage": "India (South Asia)",
    "identifiers": [
      "https://www.vedantatattvam.com/text/vivekacudamani/1/1",
      "VT-ADV-8989",
      "ark:/82340/vt.adv.vivekacudamani"
    ],
    "formats": [
      "text/html",
      "text/plain; charset=UTF-8"
    ],
    "type": "Text"
  },
  {
    "id": "sribhasya",
    "oaiIdentifier": "oai:vedantatattvam.com:sribhasya",
    "datestamp": "2026-12-08T00:00:00Z",
    "setSpecs": [
      "visistadvaita"
    ],
    "title": "Śrībhāṣya",
    "originalScriptTitle": "श्रीभाष्यम्",
    "creator": "Bhagavān Śrī Rāmānujācārya (भगवच्छ्रीरामानुजाचार्यविरचितम्)",
    "contributor": "Dr. Saibal Acharya & Vedāntatattvam Editorial Board (Editor)",
    "publisher": "Vedāntatattvam Digital Archive; Vedāntatattvam Digital Research Library (India)",
    "date": "2026",
    "created": "11th - 12th Century CE (1017–1137 CE)",
    "description": "The complete Śrībhāṣya of Bhagavān Śrī Rāmānujācārya is the definitive, epoch-making philosophical commentary on all four Adhyāyas (16 Pādas, 545 Sūtras) of the Brahma Sūtras from the Viśiṣṭādvaita perspective, following the ancient Bodhāyana Vṛtti. Beginning with its monumental Jijñāsādhikaraṇam (1.1.1) across 8 dialectical chapters—establishing Eka-śāstratva, Saviśeṣa-Brahman as Śrīnivāsa, Mahāpūrvapakṣa, Mahāsiddhānta, Saptavidha-Anupapatti, Satkhyātivāda, and Śarīra-Śarīrī-Bhāva—this edition spans the entire Samanvayādhyāya (1.1.2–1.4.29), Avirodhādhyāya (2.1.1–2.4.19), Sādhanādhyāya (3.1.1–3.4.51), and Phalādhyāya (4.1.1–4.4.22). [24 chapters, 575 digitized units.]",
    "subjects": [
      "Viśiṣṭādvaita (Śrī Sampradāya — Ubhayavedānta)",
      "Viśiṣṭādvaita",
      "Vaishnavism",
      "Vedanta",
      "Prasthānatrayī Bhāṣya",
      "visistadvaita",
      "24 Chapters — 8 Dialectical Chapters",
      "Sanskrit",
      "Vedānta",
      "DDC 181.483",
      "UDC 141.332(540)"
    ],
    "source": "Vedāntatattvam Digital Archive",
    "languages": [
      "sa"
    ],
    "rights": "Public Domain Classical Text (CC0 1.0) / Editorial Apparatus CC BY-SA 4.0",
    "coverage": "India (South Asia)",
    "identifiers": [
      "https://www.vedantatattvam.com/text/sribhasya/1/1",
      "VT-VIS-9747",
      "ark:/82340/vt.vis.sribhasya"
    ],
    "formats": [
      "text/html",
      "text/plain; charset=UTF-8"
    ],
    "type": "Text"
  },
  {
    "id": "yatindramatadipika",
    "oaiIdentifier": "oai:vedantatattvam.com:yatindramatadipika",
    "datestamp": "2026-12-08T00:00:00Z",
    "setSpecs": [
      "visistadvaita"
    ],
    "title": "Yatīndramatadīpikā",
    "originalScriptTitle": "यतीन्द्रमतदीपिका",
    "creator": "Śrīnivāsadāsa",
    "contributor": "Dr. Saibal Acharya & Vedāntatattvam Editorial Board (Editor)",
    "publisher": "Vedāntatattvam Digital Archive; Vedāntatattvam Digital Research Library (India)",
    "date": "2026",
    "created": "17th Century CE",
    "description": "The most widely studied introductory manual of Viśiṣṭādvaita philosophy. It systematically covers the three Pramāṇas (Pratyakṣa, Anumāna, Śabda) and the six Prameyas (Prakṛti, Kāla, Śuddha-sattva, Dharmabhūta-jñāna, Jīva, and Īśvara). [1 chapter, 1 digitized unit.]",
    "subjects": [
      "Viśiṣṭādvaita (Śrī Sampradāya Manual)",
      "Viśiṣṭādvaita",
      "Vaishnavism",
      "Vedanta",
      "Vaḍakalai / Teṅkalai Harmony",
      "visistadvaita",
      "10 Avatāras",
      "Sanskrit",
      "Vedānta",
      "DDC 181.483",
      "UDC 141.332(540)"
    ],
    "source": "Vedāntatattvam Digital Archive",
    "languages": [
      "sa"
    ],
    "rights": "Public Domain Classical Text (CC0 1.0) / Editorial Apparatus CC BY-SA 4.0",
    "coverage": "India (South Asia)",
    "identifiers": [
      "https://www.vedantatattvam.com/text/yatindramatadipika/1/1",
      "VT-VIS-1258",
      "ark:/82340/vt.vis.yatindramatadipika"
    ],
    "formats": [
      "text/html",
      "text/plain; charset=UTF-8"
    ],
    "type": "Text"
  },
  {
    "id": "upadhikhandana",
    "oaiIdentifier": "oai:vedantatattvam.com:upadhikhandana",
    "datestamp": "2026-12-08T00:00:00Z",
    "setSpecs": [
      "dvaita"
    ],
    "title": "Upādhikhaṇḍana",
    "originalScriptTitle": "उपाधिखण्डन",
    "creator": "Śrī Madhvācārya (Ānandatīrtha)",
    "contributor": "Dr. Saibal Acharya & Vedāntatattvam Editorial Board (Editor)",
    "publisher": "Vedāntatattvam Digital Archive; Vedāntatattvam Digital Research Library (India)",
    "date": "2026",
    "created": "13th Century CE",
    "description": "A profound polemical masterpiece refuting the Advaitic theory of 'Upādhis' (limiting adjuncts). Śrī Madhva demonstrates with razor-sharp epistemological scrutiny that an indivisible, partless conscious entity cannot be divided into ignorant souls by fictitious external adjuncts. [1 chapter, 1 digitized unit.]",
    "subjects": [
      "Dvaita (Absolute Dualism / Tattvavāda)",
      "Dvaita (Vedanta)",
      "Vaishnavism",
      "Hindu philosophy",
      "Brahmā-Mādhva Sampradāya",
      "dvaita",
      "Kārikā and Vigraha Dialectic",
      "Sanskrit",
      "Vedānta",
      "DDC 181.4841",
      "UDC 141.332(540)"
    ],
    "source": "Vedāntatattvam Digital Archive",
    "languages": [
      "sa"
    ],
    "rights": "Public Domain Classical Text (CC0 1.0) / Editorial Apparatus CC BY-SA 4.0",
    "coverage": "India (South Asia)",
    "identifiers": [
      "https://www.vedantatattvam.com/text/upadhikhandana/1/1",
      "VT-DVA-1004",
      "ark:/82340/vt.dva.upadhikhandana"
    ],
    "formats": [
      "text/html",
      "text/plain; charset=UTF-8"
    ],
    "type": "Text"
  },
  {
    "id": "visnutattvavinirnaya",
    "oaiIdentifier": "oai:vedantatattvam.com:visnutattvavinirnaya",
    "datestamp": "2026-12-08T00:00:00Z",
    "setSpecs": [
      "dvaita"
    ],
    "title": "Viṣṇutattvavinirṇaya",
    "originalScriptTitle": "विष्णुतत्त्वविनिर्णयः",
    "creator": "Śrī Madhvācārya (Ānandatīrtha)",
    "contributor": "Bannanje Govindacharya (Sarvamūla Granthāḥ) (Editor)",
    "publisher": "Vedāntatattvam Digital Archive; Akhila Bhārata Mādhva Mahāmaṇḍala (Udupi)",
    "date": "1969",
    "created": "13th Century CE",
    "description": "The crown jewel of Śrī Madhvācārya's Daśa Prakaraṇas (Ten Philosophical Treatises). Across three Paricchedas, Madhva systematically proves the three foundational epithets of Lord Nārāyaṇa declared in his opening Maṅgala verse: (1) Sadāgamaika-vijñeyatva (known uniquely through the eternal Apauruṣeya Vedas and Panchabheda realism, demolishing Advaita's Anirvacanīya-khyāti, Upādhi-bheda, Ekajīvavāda, and re-reading the nine Chāndogya 'Atat Tvam Asi' analogies); (2) Samatīta-kṣarākṣaratva (absolute supremacy over both perishable Devas and imperishable Śrī Lakṣmī, with Sarvanāmatā of Viṣṇu); and (3) Nirdoṣāśeṣa-sadguṇatva (freedom from all defects, Svarūpa-Viśeṣa uniting infinite attributes without internal division, and graded bliss in liberation). [3 chapters, 25 digitized units.]",
    "subjects": [
      "Dvaita (Absolute Dualism / Tattvavāda)",
      "Madhva, 13th cent. Viṣṇutattvavinirṇaya",
      "Dvaita (Vedanta)",
      "Daśaprakaraṇa",
      "Pañcabheda",
      "Svatantra-asvatantra",
      "Apauruṣeyatva",
      "Sākṣī",
      "DDC 181.4841",
      "UDC 141.332(540)"
    ],
    "source": "Vedāntatattvam Digital Archive",
    "languages": [
      "sa"
    ],
    "rights": "Public Domain Sanskrit Text (CC0 1.0)",
    "coverage": "Uḍupi (Karṇāṭaka)",
    "identifiers": [
      "https://www.vedantatattvam.com/text/visnutattvavinirnaya/1/1.1",
      "VT-DVA-0001",
      "ark:/82340/vt.dva.visnutattvavinirnaya",
      "https://www.wikidata.org/entity/Q7936172"
    ],
    "formats": [
      "text/html",
      "text/plain; charset=UTF-8"
    ],
    "type": "Text"
  },
  {
    "id": "nyayamrta",
    "oaiIdentifier": "oai:vedantatattvam.com:nyayamrta",
    "datestamp": "2026-12-08T00:00:00Z",
    "setSpecs": [
      "dvaita"
    ],
    "title": "Nyāyāmṛta",
    "originalScriptTitle": "न्यायामृत",
    "creator": "Śrī Vyāsatīrtha (Vyāsarāja)",
    "contributor": "Dr. Saibal Acharya & Vedāntatattvam Editorial Board (Editor)",
    "publisher": "Vedāntatattvam Digital Archive; Vedāntatattvam Digital Research Library (India)",
    "date": "2026",
    "created": "15th-16th Century CE",
    "description": "The pinnacle of Dvaita polemical philosophy. It systematically deconstructs Advaita's concepts of Mithyātva (unreality/indescribability of the cosmos), Adhyāsa (superimposition), and Jīvanmukti, setting off the greatest multi-century debate in Indian philosophical history (Nyāyāmṛta vs. Advaitasiddhi). [1 chapter, 1 digitized unit.]",
    "subjects": [
      "Dvaita (Polemical Realism)",
      "Dvaita (Vedanta)",
      "Vaishnavism",
      "Hindu philosophy",
      "Vyāsatraya Tradition",
      "dvaita",
      "4 Paricchedas",
      "Sanskrit",
      "Vedānta",
      "DDC 181.4841",
      "UDC 141.332(540)"
    ],
    "source": "Vedāntatattvam Digital Archive",
    "languages": [
      "sa"
    ],
    "rights": "Public Domain Classical Text (CC0 1.0) / Editorial Apparatus CC BY-SA 4.0",
    "coverage": "India (South Asia)",
    "identifiers": [
      "https://www.vedantatattvam.com/text/nyayamrta/1/1.1",
      "VT-DVA-8389",
      "ark:/82340/vt.dva.nyayamrta"
    ],
    "formats": [
      "text/html",
      "text/plain; charset=UTF-8"
    ],
    "type": "Text"
  },
  {
    "id": "anubhasya",
    "oaiIdentifier": "oai:vedantatattvam.com:anubhasya",
    "datestamp": "2026-12-08T00:00:00Z",
    "setSpecs": [
      "suddhadvaita"
    ],
    "title": "Anubhāṣya",
    "originalScriptTitle": "अणुभाष्य",
    "creator": "Śrī Vallabhācārya & Śrī Viṭṭhalanātha",
    "contributor": "Dr. Saibal Acharya & Vedāntatattvam Editorial Board (Editor)",
    "publisher": "Vedāntatattvam Digital Archive; Vedāntatattvam Digital Research Library (India)",
    "date": "2026",
    "created": "15th-16th Century CE",
    "description": "The foundational commentary on the Brahma Sūtras from the Śuddhādvaita perspective. It establishes that Brahman (Lord Kṛṣṇa) is pure Being, Consciousness, and Bliss (Saccidānanda) who manifests the cosmos through His own intrinsic nature without relying on any illusory Māyā. [1 chapter, 1 digitized unit.]",
    "subjects": [
      "Śuddhādvaita (Pure Non-Dualism)",
      "Śuddhādvaita",
      "Vallabhachars",
      "Vedanta",
      "Rudra / Puṣṭimārga Sampradāya",
      "suddhadvaita",
      "4 Adhyāyas",
      "Sanskrit",
      "Vedānta",
      "DDC 181.4844",
      "UDC 141.332(540)"
    ],
    "source": "Vedāntatattvam Digital Archive",
    "languages": [
      "sa"
    ],
    "rights": "Public Domain Classical Text (CC0 1.0) / Editorial Apparatus CC BY-SA 4.0",
    "coverage": "India (South Asia)",
    "identifiers": [
      "https://www.vedantatattvam.com/text/anubhasya/1.1/1.1.1",
      "VT-SUD-2729",
      "ark:/82340/vt.sud.anubhasya"
    ],
    "formats": [
      "text/html",
      "text/plain; charset=UTF-8"
    ],
    "type": "Text"
  },
  {
    "id": "vedanta-parijata-saurabha",
    "oaiIdentifier": "oai:vedantatattvam.com:vedanta-parijata-saurabha",
    "datestamp": "2026-12-08T00:00:00Z",
    "setSpecs": [
      "dvaitadvaita"
    ],
    "title": "Vedānta-Pārijāta-Saurabha",
    "originalScriptTitle": "वेदान्तपारिजातसौरभ",
    "creator": "Śrī Nimbārkācārya",
    "contributor": "Dr. Saibal Acharya & Vedāntatattvam Editorial Board (Editor)",
    "publisher": "Vedāntatattvam Digital Archive; Vedāntatattvam Digital Research Library (India)",
    "date": "2026",
    "created": "11th-12th Century CE",
    "description": "The foundational commentary on the Brahma Sūtras by Śrī Nimbārkācārya. It presents the doctrine of Svābhāvika-Bhedābheda: the relationship between Brahman (Śrī Kṛṣṇa) and the world of souls and matter is naturally and eternally both distinct (Bheda) and non-distinct (Abheda). [1 chapter, 1 digitized unit.]",
    "subjects": [
      "Dvaitādvaita (Natural Dualism-in-Non-Dualism)",
      "Dvaitādvaita",
      "Nimbārka (Sect)",
      "Vedanta",
      "Sanakādi / Nimbārka Sampradāya",
      "dvaitadvaita",
      "545 Sūtras concised in lucid poetic prose",
      "Sanskrit",
      "Vedānta",
      "DDC 181.4842",
      "UDC 141.332(540)"
    ],
    "source": "Vedāntatattvam Digital Archive",
    "languages": [
      "sa"
    ],
    "rights": "Public Domain Classical Text (CC0 1.0) / Editorial Apparatus CC BY-SA 4.0",
    "coverage": "India (South Asia)",
    "identifiers": [
      "https://www.vedantatattvam.com/text/vedanta-parijata-saurabha/1/1.1.1",
      "VT-DVA2-7085",
      "ark:/82340/vt.dva2.vedanta-parijata-saurabha"
    ],
    "formats": [
      "text/html",
      "text/plain; charset=UTF-8"
    ],
    "type": "Text"
  },
  {
    "id": "caitanyacandramrtam",
    "oaiIdentifier": "oai:vedantatattvam.com:caitanyacandramrtam",
    "datestamp": "2026-12-08T00:00:00Z",
    "setSpecs": [
      "acintya"
    ],
    "title": "Caitanyacandrāmṛtam",
    "originalScriptTitle": "चैतन्यचन्द्रामृतम्",
    "creator": "Śrīla Prabodhānanda Sarasvatī",
    "contributor": "Haridāsa Dāsa (with Ānandī Ṭīkā of Ānandī) (Editor)",
    "publisher": "Vedāntatattvam Digital Archive; Haribola Kuṭīra (Navadvīpa)",
    "date": "1949",
    "created": "16th Century CE",
    "description": "The Śrī Caitanyacandrāmṛtam ('Nectar of the Moon of Śrī Caitanya') is the celebrated 144-verse Sanskrit devotional-philosophical masterpiece of Śrī Prabodhānanda Sarasvatī, a direct contemporary transformed by the grace of Śrī Caitanya Mahāprabhu. Composed in soaring classical metres, it exalts the incomparable munificence (audārya), golden beauty, ecstatic saṅkīrtana, and inner Rādhā-bhāva of Śrī Gaurāṅga, demonstrating that the supreme hidden treasure of Vṛndāvana Prema-bhakti—rare even to sages, yogīs, and liberation-seekers—is freely bestowed through Śrī Caitanya’s causeless mercy. [3 chapters, 144 digitized units.]",
    "subjects": [
      "Acintya Bhedābheda (Gauḍīya Vaiṣṇava Sampradāya)",
      "Chaitanya, 1486-1534 -- Poetry",
      "Vaishnavism -- Bengal",
      "Gauḍīya Vaiṣṇavism",
      "Acintya Bhedābheda",
      "Prabodhānanda Sarasvatī",
      "Navadvīpa",
      "Prema-bhakti",
      "DDC 294.5512",
      "UDC 233-534"
    ],
    "source": "Vedāntatattvam Digital Archive",
    "languages": [
      "sa"
    ],
    "rights": "Public Domain Sanskrit Text (CC0 1.0)",
    "coverage": "Vṛndāvana / Navadvīpa / Śrīraṅgam",
    "identifiers": [
      "https://www.vedantatattvam.com/text/caitanyacandramrtam/1/1",
      "VT-ACI-0001",
      "ark:/82340/vt.aci.caitanyacandramrtam",
      "https://www.wikidata.org/entity/Q16250608"
    ],
    "formats": [
      "text/html",
      "text/plain; charset=UTF-8"
    ],
    "type": "Text"
  },
  {
    "id": "siddhantaratna",
    "oaiIdentifier": "oai:vedantatattvam.com:siddhantaratna",
    "datestamp": "2026-12-08T00:00:00Z",
    "setSpecs": [
      "acintya"
    ],
    "title": "Siddhāntaratna",
    "originalScriptTitle": "सिद्धान्तरत्न",
    "creator": "Baladeva Vidyābhūṣaṇa",
    "contributor": "Dr. Saibal Acharya & Vedāntatattvam Editorial Board (Editor)",
    "publisher": "Vedāntatattvam Digital Archive; Vedāntatattvam Digital Research Library (India)",
    "date": "2026",
    "created": "18th Century CE",
    "description": "The foundational prolegomena of the Gauḍīya Vedānta school, demonstrating how Lord Kṛṣṇa is the Supreme Brahman possessing inconceivable energies (Acintya-śakti), reconciling all conflicting Upaniṣadic statements of identity and difference. [1 chapter, 1 digitized unit.]",
    "subjects": [
      "Acintya Bhedābheda (Inconceivable Difference-in-Identity)",
      "Acintyabhedābheda",
      "Vaishnavism -- Bengal",
      "Vedanta",
      "Brahma-Mādhva-Gauḍīya",
      "acintya",
      "8 Pādas",
      "Sanskrit",
      "Vedānta",
      "DDC 294.5512",
      "UDC 233-1(540.31)"
    ],
    "source": "Vedāntatattvam Digital Archive",
    "languages": [
      "sa"
    ],
    "rights": "Public Domain Classical Text (CC0 1.0) / Editorial Apparatus CC BY-SA 4.0",
    "coverage": "India (South Asia)",
    "identifiers": [
      "https://www.vedantatattvam.com/text/siddhantaratna/1/1.1",
      "VT-ACI-3215",
      "ark:/82340/vt.aci.siddhantaratna"
    ],
    "formats": [
      "text/html",
      "text/plain; charset=UTF-8"
    ],
    "type": "Text"
  },
  {
    "id": "vivekananda-practical-vedanta",
    "oaiIdentifier": "oai:vedantatattvam.com:vivekananda-practical-vedanta",
    "datestamp": "2026-12-08T00:00:00Z",
    "setSpecs": [
      "neo_vedanta"
    ],
    "title": "Practical Vedānta",
    "originalScriptTitle": "व्यावहारिक",
    "creator": "Swami Vivekananda",
    "contributor": "Dr. Saibal Acharya & Vedāntatattvam Editorial Board (Editor)",
    "publisher": "Vedāntatattvam Digital Archive; Vedāntatattvam Digital Research Library (India)",
    "date": "2026",
    "created": "19th-20th Century CE (1896)",
    "description": "The revolutionary manifesto bringing Vedānta from forest hermitages and monastic debates into the active, practical everyday life of all humanity. Swami Vivekananda demonstrates that the highest truths of the Upaniṣads are intensely practical, abolishing fatalism, cowardice, and sectarian privilege while inspiring selfless service to suffering humanity as the supreme form of worship. [1 chapter, 2 digitized units.]",
    "subjects": [
      "Navyānubhava Vedānta (Universal Practical Non-Dualism)",
      "Vedanta",
      "Hindu philosophy",
      "Sanskrit literature",
      "Ramakrishna-Vivekananda Lineage",
      "neo vedanta",
      "4 Master Discourses",
      "Sanskrit",
      "Vedānta",
      "DDC 181.48",
      "UDC 141.332(540)"
    ],
    "source": "Vedāntatattvam Digital Archive",
    "languages": [
      "sa",
      "en"
    ],
    "rights": "Public Domain Classical Text (CC0 1.0) / Editorial Apparatus CC BY-SA 4.0",
    "coverage": "India (South Asia)",
    "identifiers": [
      "https://www.vedantatattvam.com/text/vivekananda-practical-vedanta/1/1",
      "VT-VED-3541",
      "ark:/82340/vt.ved.vivekananda-practical-vedanta"
    ],
    "formats": [
      "text/html",
      "text/plain; charset=UTF-8"
    ],
    "type": "Text"
  },
  {
    "id": "aurobindo-life-divine",
    "oaiIdentifier": "oai:vedantatattvam.com:aurobindo-life-divine",
    "datestamp": "2026-12-08T00:00:00Z",
    "setSpecs": [
      "neo_vedanta"
    ],
    "title": "The Life Divine",
    "originalScriptTitle": "दिव्यजीवनम्",
    "creator": "Sri Aurobindo",
    "contributor": "Dr. Saibal Acharya & Vedāntatattvam Editorial Board (Editor)",
    "publisher": "Vedāntatattvam Digital Archive; Vedāntatattvam Digital Research Library (India)",
    "date": "2026",
    "created": "20th Century CE (1939–1940)",
    "description": "The magnum opus of Integral Vedānta. Sri Aurobindo harmonizes the reality of Matter and Spirit through the evolutionary ascent of consciousness. He demonstrates that creation is not an illusory snare (Māyā to be escaped), but a progressive divine adventure of the Spirit manifesting through Matter, Life, Mind, and the Supramental Truth-Consciousness (Vijñāna). [1 chapter, 1 digitized unit.]",
    "subjects": [
      "Navyānubhava Vedānta (Pūrṇa-Advaita / Integral Vedānta)",
      "Vedanta",
      "Hindu philosophy",
      "Sanskrit literature",
      "Sri Aurobindo Ashram (Integral Yoga)",
      "neo vedanta",
      "Over 1,000 pages of synthesized metaphysics",
      "Sanskrit",
      "Vedānta",
      "DDC 181.48",
      "UDC 141.332(540)"
    ],
    "source": "Vedāntatattvam Digital Archive",
    "languages": [
      "en"
    ],
    "rights": "Public Domain Classical Text (CC0 1.0) / Editorial Apparatus CC BY-SA 4.0",
    "coverage": "India (South Asia)",
    "identifiers": [
      "https://www.vedantatattvam.com/text/aurobindo-life-divine/1.4/4",
      "VT-VED-9595",
      "ark:/82340/vt.ved.aurobindo-life-divine"
    ],
    "formats": [
      "text/html",
      "text/plain; charset=UTF-8"
    ],
    "type": "Text"
  },
  {
    "id": "ramana-ulladu-narpadu",
    "oaiIdentifier": "oai:vedantatattvam.com:ramana-ulladu-narpadu",
    "datestamp": "2026-12-08T00:00:00Z",
    "setSpecs": [
      "neo_vedanta"
    ],
    "title": "Uḷḷadu Nāṟpadu (Sad-Darśanam)",
    "originalScriptTitle": "सद्दर्शनम्",
    "creator": "Bhagavan Sri Ramana Maharshi (Sanskrit rendering by Kavyakantha Ganapati Muni)",
    "contributor": "Dr. Saibal Acharya & Vedāntatattvam Editorial Board (Editor)",
    "publisher": "Vedāntatattvam Digital Archive; Vedāntatattvam Digital Research Library (India)",
    "date": "2026",
    "created": "20th Century CE (1928)",
    "description": "The core philosophical exposition of Bhagavan Sri Ramana Maharshi. It cuts through scholastic intellectualism by providing the direct methodology of Self-Inquiry (Ātma-Vicāra): tracing the source of the 'I'-thought (Aham-vṛtti) to its resting place in the spiritual Heart (Hṛdayam), whereupon the ego vanishes and pure non-dual Consciousness shines uninterruptedly. [1 chapter, 2 digitized units.]",
    "subjects": [
      "Navyānubhava Vedānta (Direct Vicāra-Mārga / Experiential Advaita)",
      "Vedanta",
      "Hindu philosophy",
      "Sanskrit literature",
      "Sri Ramanasramam (Arunachala)",
      "neo vedanta",
      "40 Verses + 2 Invocatory Verses",
      "Sanskrit",
      "Vedānta",
      "DDC 181.48",
      "UDC 141.332(540)"
    ],
    "source": "Vedāntatattvam Digital Archive",
    "languages": [
      "sa",
      "ta"
    ],
    "rights": "Public Domain Classical Text (CC0 1.0) / Editorial Apparatus CC BY-SA 4.0",
    "coverage": "India (South Asia)",
    "identifiers": [
      "https://www.vedantatattvam.com/text/ramana-ulladu-narpadu/1/1",
      "VT-VED-4635",
      "ark:/82340/vt.ved.ramana-ulladu-narpadu"
    ],
    "formats": [
      "text/html",
      "text/plain; charset=UTF-8"
    ],
    "type": "Text"
  },
  {
    "id": "chinmayananda-holy-geeta",
    "oaiIdentifier": "oai:vedantatattvam.com:chinmayananda-holy-geeta",
    "datestamp": "2026-12-08T00:00:00Z",
    "setSpecs": [
      "neo_vedanta"
    ],
    "title": "The Holy Geeta",
    "originalScriptTitle": "श्रीमद्भगवद्गीता",
    "creator": "Swami Chinmayananda",
    "contributor": "Dr. Saibal Acharya & Vedāntatattvam Editorial Board (Editor)",
    "publisher": "Vedāntatattvam Digital Archive; Vedāntatattvam Digital Research Library (India)",
    "date": "2026",
    "created": "20th Century CE (1960)",
    "description": "The most celebrated modern commentary on the Bhagavad Gītā, renowned for making profound Vedantic metaphysics accessible, logical, and actionable for youth, professionals, and seekers across the globe. Swami Chinmayananda applies the Gītā's timeless wisdom to conquer the internal Kurukṣetra of human doubt, anxiety, and lethargy. [1 chapter, 1 digitized unit.]",
    "subjects": [
      "Navyānubhava Vedānta (Modern Systematic Exegesis)",
      "Vedanta",
      "Hindu philosophy",
      "Sanskrit literature",
      "Chinmaya Mission Lineage",
      "neo vedanta",
      "18 Chapters with Detailed Analytical Commentary",
      "Sanskrit",
      "Vedānta",
      "DDC 181.48",
      "UDC 141.332(540)"
    ],
    "source": "Vedāntatattvam Digital Archive",
    "languages": [
      "en"
    ],
    "rights": "Public Domain Classical Text (CC0 1.0) / Editorial Apparatus CC BY-SA 4.0",
    "coverage": "India (South Asia)",
    "identifiers": [
      "https://www.vedantatattvam.com/text/chinmayananda-holy-geeta/2/2.47",
      "VT-VED-6415",
      "ark:/82340/vt.ved.chinmayananda-holy-geeta"
    ],
    "formats": [
      "text/html",
      "text/plain; charset=UTF-8"
    ],
    "type": "Text"
  },
  {
    "id": "radhakrishnan-idealist-view",
    "oaiIdentifier": "oai:vedantatattvam.com:radhakrishnan-idealist-view",
    "datestamp": "2026-12-08T00:00:00Z",
    "setSpecs": [
      "neo_vedanta"
    ],
    "title": "An Idealist View of Life",
    "originalScriptTitle": "आदर्शवादी जीवनदर्शनम्",
    "creator": "Dr. Sarvepalli Radhakrishnan",
    "contributor": "Dr. Saibal Acharya & Vedāntatattvam Editorial Board (Editor)",
    "publisher": "Vedāntatattvam Digital Archive; Vedāntatattvam Digital Research Library (India)",
    "date": "2026",
    "created": "20th Century CE (1932)",
    "description": "One of the 20th century's most luminous defenses of spiritual intuition and Vedantic idealism against Western naturalism, mechanistic materialism, and religious dogmatism. Dr. Radhakrishnan demonstrates that direct intuitive insight (Aparokṣānubhūti) provides the ultimate synthetic vision reconciling scientific inquiry with mystical transcendence. [1 chapter, 1 digitized unit.]",
    "subjects": [
      "Navyānubhava Vedānta (Academic Comparative Philosophy)",
      "Vedanta",
      "Hindu philosophy",
      "Sanskrit literature",
      "Global Academic & Perennial Vedānta",
      "neo vedanta",
      "8 Lectures / Chapters",
      "Sanskrit",
      "Vedānta",
      "DDC 181.48",
      "UDC 141.332(540)"
    ],
    "source": "Vedāntatattvam Digital Archive",
    "languages": [
      "en"
    ],
    "rights": "Public Domain Classical Text (CC0 1.0) / Editorial Apparatus CC BY-SA 4.0",
    "coverage": "India (South Asia)",
    "identifiers": [
      "https://www.vedantatattvam.com/text/radhakrishnan-idealist-view/5/5",
      "VT-VED-2265",
      "ark:/82340/vt.ved.radhakrishnan-idealist-view"
    ],
    "formats": [
      "text/html",
      "text/plain; charset=UTF-8"
    ],
    "type": "Text"
  },
  {
    "id": "swaminarayan-brahmasutra-bhashyam",
    "oaiIdentifier": "oai:vedantatattvam.com:swaminarayan-brahmasutra-bhashyam",
    "datestamp": "2026-12-08T00:00:00Z",
    "setSpecs": [
      "swaminarayan"
    ],
    "title": "Brahmasūtra-Svāminārāyaṇa-Bhāṣyam",
    "originalScriptTitle": "ब्रह्मसूत्र",
    "creator": "Mahāmahopādhyāya Bhadreśadāsa Svāmī",
    "contributor": "Dr. Saibal Acharya & Vedāntatattvam Editorial Board (Editor)",
    "publisher": "Vedāntatattvam Digital Archive; Vedāntatattvam Digital Research Library (India)",
    "date": "2026",
    "created": "21st Century CE (Contemporary Classical Bhāṣya)",
    "description": "The monumental Sanskrit commentary on the Brahma Sūtras composed by Mahāmahopādhyāya Bhadreshdas Swami. Systematically demonstrates that Bādarāyaṇa's sūtras establish two distinct ontological conscious transcendent entities: Akṣarabrahman (the all-pervasive conscious divine abode and ideal servitor) and Parabrahman (the Supreme Sovereign Godhead, Puruṣottama). Recognized globally by the 17th World Sanskrit Conference and Kashi Vidwat Parishad as a canonical Bhāṣya in the unbroken classical lineage. [2 chapters, 3 digitized units.]",
    "subjects": [
      "Svāminārāyaṇa Vedānta (Akṣara-Puruṣottama Darśana)",
      "Vedanta",
      "Hindu philosophy",
      "Sanskrit literature",
      "Nyāya Prasthāna (Brahma Sūtras)",
      "swaminarayan",
      "Sanskrit",
      "Vedānta",
      "DDC 181.48",
      "UDC 141.332(540)"
    ],
    "source": "Vedāntatattvam Digital Archive",
    "languages": [
      "sa"
    ],
    "rights": "Public Domain Classical Text (CC0 1.0) / Editorial Apparatus CC BY-SA 4.0",
    "coverage": "India (South Asia)",
    "identifiers": [
      "https://www.vedantatattvam.com/text/swaminarayan-brahmasutra-bhashyam/1.1/1.1.1",
      "VT-VED-4395",
      "ark:/82340/vt.ved.swaminarayan-brahmasutra-bhashyam"
    ],
    "formats": [
      "text/html",
      "text/plain; charset=UTF-8"
    ],
    "type": "Text"
  },
  {
    "id": "swaminarayan-upanishad-bhashyam",
    "oaiIdentifier": "oai:vedantatattvam.com:swaminarayan-upanishad-bhashyam",
    "datestamp": "2026-12-08T00:00:00Z",
    "setSpecs": [
      "swaminarayan"
    ],
    "title": "Upaniṣat-Svāminārāyaṇa-Bhāṣyam",
    "originalScriptTitle": "उपनिषत्",
    "creator": "Mahāmahopādhyāya Sādhu Bhadreśadāsa Svāmī",
    "contributor": "Dr. Saibal Acharya & Vedāntatattvam Editorial Board (Editor)",
    "publisher": "Vedāntatattvam Digital Archive; Vedāntatattvam Digital Research Library (India)",
    "date": "2026",
    "created": "21st Century CE (Composed 2005–2007; 3rd ed. Dec 2022)",
    "description": "The classical Sanskrit commentary on the principal Upaniṣads authored by Mahāmahopādhyāya Sādhu Bhadreśadāsa (inspired by Brahmasvarūpa Pramukh Swāmī Mahārāj; published by Swaminarayan Aksharpith, Ahmedabad; Īśādyaṣṭopaniṣat ISBN 978-81-7526-929-3 & Bṛhadāraṇyakopaniṣat ISBN 978-81-7526-931-6). Systematically expounds the five eternal realities (Jīva, Īśvara, Māyā, Akṣarabrahman, and Parabrahman) and the core Upaniṣadic Brahmavidyā of becoming Brahmarūpa to offer pure loving devotion to Parabrahman Puruṣottama. This digital edition merges 349 verbatim commentary entries across 9 principal Upaniṣads alongside canonical mūla, IAST transliteration, word-by-word splits, prose order, and English translations. [9 chapters, 349 digitized units.]",
    "subjects": [
      "Svāminārāyaṇa Vedānta (Akṣara-Puruṣottama Darśana)",
      "Vedanta",
      "Hindu philosophy",
      "Sanskrit literature",
      "Śruti Prasthāna (9 Principal Upaniṣads)",
      "swaminarayan",
      "Sanskrit",
      "Vedānta",
      "DDC 181.48",
      "UDC 141.332(540)"
    ],
    "source": "Vedāntatattvam Digital Archive",
    "languages": [
      "sa"
    ],
    "rights": "Public Domain Classical Text (CC0 1.0) / Editorial Apparatus CC BY-SA 4.0",
    "coverage": "India (South Asia)",
    "identifiers": [
      "https://www.vedantatattvam.com/text/swaminarayan-upanishad-bhashyam/1/4",
      "VT-VED-5646",
      "ark:/82340/vt.ved.swaminarayan-upanishad-bhashyam"
    ],
    "formats": [
      "text/html",
      "text/plain; charset=UTF-8"
    ],
    "type": "Text"
  },
  {
    "id": "swaminarayan-gita-bhashyam",
    "oaiIdentifier": "oai:vedantatattvam.com:swaminarayan-gita-bhashyam",
    "datestamp": "2026-12-08T00:00:00Z",
    "setSpecs": [
      "swaminarayan"
    ],
    "title": "Śrīmad-Bhagavad-Gītā-Svāminārāyaṇa-Bhāṣyam",
    "originalScriptTitle": "श्रीमद्भगवद्गीता",
    "creator": "Mahāmahopādhyāya Bhadreśadāsa Svāmī",
    "contributor": "Dr. Saibal Acharya & Vedāntatattvam Editorial Board (Editor)",
    "publisher": "Vedāntatattvam Digital Archive; Vedāntatattvam Digital Research Library (India)",
    "date": "2026",
    "created": "21st Century CE (Contemporary Classical Bhāṣya)",
    "description": "The classical Sanskrit Bhāṣya on the Bhagavad Gītā by Mahāmahopādhyāya Bhadreshdas Swami. Systematically illuminates the Gītā's core metaphysical triad of Kṣara, Akṣara, and Puruṣottama in Chapter 15 (Puruṣottama Yoga), as well as the path of becoming 'Brahmabhūta' in Chapter 18 to attain supreme Bhakti to Lord Puruṣottama. [2 chapters, 3 digitized units.]",
    "subjects": [
      "Svāminārāyaṇa Vedānta (Akṣara-Puruṣottama Darśana)",
      "Vedanta",
      "Hindu philosophy",
      "Sanskrit literature",
      "Smṛti Prasthāna (Bhagavad Gītā)",
      "swaminarayan",
      "Sanskrit",
      "Vedānta",
      "DDC 181.48",
      "UDC 141.332(540)"
    ],
    "source": "Vedāntatattvam Digital Archive",
    "languages": [
      "sa"
    ],
    "rights": "Public Domain Classical Text (CC0 1.0) / Editorial Apparatus CC BY-SA 4.0",
    "coverage": "India (South Asia)",
    "identifiers": [
      "https://www.vedantatattvam.com/text/swaminarayan-gita-bhashyam/15/15.16-17",
      "VT-VED-2124",
      "ark:/82340/vt.ved.swaminarayan-gita-bhashyam"
    ],
    "formats": [
      "text/html",
      "text/plain; charset=UTF-8"
    ],
    "type": "Text"
  },
  {
    "id": "swaminarayan-siddhanta-sudha",
    "oaiIdentifier": "oai:vedantatattvam.com:swaminarayan-siddhanta-sudha",
    "datestamp": "2026-12-08T00:00:00Z",
    "setSpecs": [
      "swaminarayan"
    ],
    "title": "Svāminārāyaṇa-Siddhānta-Sudhā",
    "originalScriptTitle": "स्वामिनारायण",
    "creator": "Mahāmahopādhyāya Bhadreśadāsa Svāmī",
    "contributor": "Dr. Saibal Acharya & Vedāntatattvam Editorial Board (Editor)",
    "publisher": "Vedāntatattvam Digital Archive; Vedāntatattvam Digital Research Library (India)",
    "date": "2026",
    "created": "21st Century CE (Contemporary Sanskrit Dialectical Canon)",
    "description": "The definitive dialectical masterwork (Vāda-Grantha) authored by Mahāmahopādhyāya Bhadreshdas Swami, structured in the rigorous style of Sri Harṣa's Khaṇḍanakhaṇḍakhādya, Madhusūdana Sarasvatī's Advaitasiddhi, and Vedānta Deśika's Śatadūṣaṇī. Systematically expounds the Pramāṇa-Paddhati (epistemology), establishes the Pañca-Tattva ontology (Jīva, Īśvara, Māyā, Akṣarabrahman, Parabrahman), refutes counter-theories (Pūrvapakṣas), and formulates the theological proofs for the manifest Akṣarabrahman Guru lineage. [1 chapter, 1 digitized unit.]",
    "subjects": [
      "Svāminārāyaṇa Vedānta (Akṣara-Puruṣottama Darśana)",
      "Vedanta",
      "Hindu philosophy",
      "Sanskrit literature",
      "Dialectical Treatise (Vāda-Grantha)",
      "swaminarayan",
      "Sanskrit",
      "Vedānta",
      "DDC 181.48",
      "UDC 141.332(540)"
    ],
    "source": "Vedāntatattvam Digital Archive",
    "languages": [
      "sa"
    ],
    "rights": "Public Domain Classical Text (CC0 1.0) / Editorial Apparatus CC BY-SA 4.0",
    "coverage": "India (South Asia)",
    "identifiers": [
      "https://www.vedantatattvam.com/text/swaminarayan-siddhanta-sudha/1/1.1",
      "VT-VED-3271",
      "ark:/82340/vt.ved.swaminarayan-siddhanta-sudha"
    ],
    "formats": [
      "text/html",
      "text/plain; charset=UTF-8"
    ],
    "type": "Text"
  },
  {
    "id": "vachanamrut",
    "oaiIdentifier": "oai:vedantatattvam.com:vachanamrut",
    "datestamp": "2026-12-08T00:00:00Z",
    "setSpecs": [
      "swaminarayan"
    ],
    "title": "Vachanāmrut & Shikshāpatrī",
    "originalScriptTitle": "वचनामृतम् एवं शिक्षापत्री",
    "creator": "Bhagavān Svāminārāyaṇa",
    "contributor": "Dr. Saibal Acharya & Vedāntatattvam Editorial Board (Editor)",
    "publisher": "Vedāntatattvam Digital Archive; Vedāntatattvam Digital Research Library (India)",
    "date": "2026",
    "created": "19th Century CE (1819–1829 CE)",
    "description": "The primary scripture of the Swaminarayan Sampradāya, containing the authenticated transcript of 273 philosophical and spiritual discourses delivered by Bhagwan Swaminarayan between 1819 and 1829 across Gujarat. The text was recorded in real time and verified by four senior Paramahamsas (Gopalanand, Muktanand, Nityanand, and Shuk Muni). [1 chapter, 1 digitized unit.]",
    "subjects": [
      "Svāminārāyaṇa Vedānta",
      "Vedanta",
      "Hindu philosophy",
      "Sanskrit literature",
      "Foundational Canon of Swaminarayan Sampradaya",
      "swaminarayan",
      "Sanskrit",
      "Vedānta",
      "DDC 181.48",
      "UDC 141.332(540)"
    ],
    "source": "Vedāntatattvam Digital Archive",
    "languages": [
      "sa",
      "gu"
    ],
    "rights": "Public Domain Classical Text (CC0 1.0) / Editorial Apparatus CC BY-SA 4.0",
    "coverage": "India (South Asia)",
    "identifiers": [
      "https://www.vedantatattvam.com/text/vachanamrut/1/71",
      "VT-VED-1649",
      "ark:/82340/vt.ved.vachanamrut"
    ],
    "formats": [
      "text/html",
      "text/plain; charset=UTF-8"
    ],
    "type": "Text"
  },
  {
    "id": "vijnana-vedanta-infinite-paths",
    "oaiIdentifier": "oai:vedantatattvam.com:vijnana-vedanta-infinite-paths",
    "datestamp": "2026-12-08T00:00:00Z",
    "setSpecs": [
      "neo_vedanta"
    ],
    "title": "Infinite Paths to Infinite Reality: Vijñāna Vedānta",
    "originalScriptTitle": "विज्ञानवेदान्तः",
    "creator": "Ayon Maharaj (Swami Medhananda)",
    "contributor": "Dr. Saibal Acharya & Vedāntatattvam Editorial Board (Editor)",
    "publisher": "Vedāntatattvam Digital Archive; Vedāntatattvam Digital Research Library (India)",
    "date": "2026",
    "created": "21st Century CE (Oxford University Press, 2018)",
    "description": "The seminal philosophical reconstruction of Sri Ramakrishna's thought as a distinct, sophisticated school of Vedānta termed 'Vijñāna Vedānta'. Ayon Maharaj (Swami Medhananda) demonstrates that Ramakrishna was not merely an unsystematic mystic or orthodox Advaitin, but a rigorous philosopher whose experiential realization of Vijñāna provides a nonsectarian, non-relativist framework for religious pluralism, reconciling the Impersonal Absolute (Nirguṇa) with the Personal God (Saguṇa) and the Nitya (Transcendent) with Līlā (Dynamic Play). [1 chapter, 2 digitized units.]",
    "subjects": [
      "Navyānubhava Vedānta (Vijñāna Vedānta Epistemology)",
      "Vedanta",
      "Hindu philosophy",
      "Sanskrit literature",
      "Ramakrishna-Vivekananda Academic Philosophy",
      "neo vedanta",
      "Monograph & Peer-Reviewed Research Series",
      "Sanskrit",
      "Vedānta",
      "DDC 181.48",
      "UDC 141.332(540)"
    ],
    "source": "Vedāntatattvam Digital Archive",
    "languages": [
      "sa",
      "en",
      "bn"
    ],
    "rights": "Public Domain Classical Text (CC0 1.0) / Editorial Apparatus CC BY-SA 4.0",
    "coverage": "India (South Asia)",
    "identifiers": [
      "https://www.vedantatattvam.com/text/vijnana-vedanta-infinite-paths/3/1",
      "VT-VED-6454",
      "ark:/82340/vt.ved.vijnana-vedanta-infinite-paths"
    ],
    "formats": [
      "text/html",
      "text/plain; charset=UTF-8"
    ],
    "type": "Text"
  },
  {
    "id": "anirvan-veda-mimamsa",
    "oaiIdentifier": "oai:vedantatattvam.com:anirvan-veda-mimamsa",
    "datestamp": "2026-12-08T00:00:00Z",
    "setSpecs": [
      "neo_vedanta"
    ],
    "title": "Veda-Mīmāṁsā & Cinmayapratyakṣavāda",
    "originalScriptTitle": "वेदमीमांसा एवं चिन्मयप्रत्यक्षवादः",
    "creator": "Śrīmat Anirvān (Nirvānānanda Saraswatī)",
    "contributor": "Dr. Saibal Acharya & Vedāntatattvam Editorial Board (Editor)",
    "publisher": "Vedāntatattvam Digital Archive; Vedāntatattvam Digital Research Library (India)",
    "date": "2026",
    "created": "20th Century CE (1961–1970, Rabindra Puraskar)",
    "description": "The magnum opus of Śrīmat Anirvān, recognized with the Rabindra Puraskar as one of the most profound Indian contributions to Vedic scholarship in modern history. Anirvān propounds 'Cinmaya-Pratyakṣavāda' (the doctrine of luminous direct spiritual perception) to unveil the esoteric, mystical core of the Vedas. He demonstrates that the Ṛgvedic Mantras are not primitive pastoral chants or barren sacrificial formulas, but direct transcripts of supramental consciousness experienced by the ancient Ṛṣis (Mantra-Draṣṭāraḥ). [1 chapter, 1 digitized unit.]",
    "subjects": [
      "Navyānubhava Vedānta (Vedic Cinmaya-Pratyakṣa)",
      "Vedanta",
      "Hindu philosophy",
      "Sanskrit literature",
      "Vedic Mystic Hermeneutics",
      "neo vedanta",
      "Sanskrit",
      "Vedānta",
      "DDC 181.48",
      "UDC 141.332(540)"
    ],
    "source": "Vedāntatattvam Digital Archive",
    "languages": [
      "sa",
      "bn"
    ],
    "rights": "Public Domain Classical Text (CC0 1.0) / Editorial Apparatus CC BY-SA 4.0",
    "coverage": "India (South Asia)",
    "identifiers": [
      "https://www.vedantatattvam.com/text/anirvan-veda-mimamsa/1/1.164.46",
      "VT-VED-5277",
      "ark:/82340/vt.ved.anirvan-veda-mimamsa"
    ],
    "formats": [
      "text/html",
      "text/plain; charset=UTF-8"
    ],
    "type": "Text"
  },
  {
    "id": "anirvan-buddhiyoga",
    "oaiIdentifier": "oai:vedantatattvam.com:anirvan-buddhiyoga",
    "datestamp": "2026-12-08T00:00:00Z",
    "setSpecs": [
      "neo_vedanta"
    ],
    "title": "Buddhiyoga of the Gītā and Other Essays",
    "originalScriptTitle": "बुद्धियोगः",
    "creator": "Śrīmat Anirvān",
    "contributor": "Dr. Saibal Acharya & Vedāntatattvam Editorial Board (Editor)",
    "publisher": "Vedāntatattvam Digital Archive; Vedāntatattvam Digital Research Library (India)",
    "date": "2026",
    "created": "20th Century CE (1983)",
    "description": "Śrīmat Anirvān's classic essays on Buddhiyoga in the Bhagavad Gītā, Vedic hermeneutics, and the inner unity of Hindu spiritual traditions, combining Pāṇinian scholarship with lived sādhanā. Includes Ram Swarup's complete five-part Introduction and Chapter I (Sections V–VIII, pp. 21–40) with scholarly footnotes. [2 chapters, 10 digitized units.]",
    "subjects": [
      "Navyānubhava Vedānta (Vedic Cinmaya-Pratyakṣa & Gītā Yoga)",
      "Vedanta",
      "Hindu philosophy",
      "Sanskrit literature",
      "Gītā Buddhiyoga & Vedic Mysticism",
      "neo vedanta",
      "Introduction",
      "Sanskrit",
      "Vedānta",
      "DDC 181.48",
      "UDC 141.332(540)"
    ],
    "source": "Vedāntatattvam Digital Archive",
    "languages": [
      "sa",
      "en"
    ],
    "rights": "Public Domain Classical Text (CC0 1.0) / Editorial Apparatus CC BY-SA 4.0",
    "coverage": "India (South Asia)",
    "identifiers": [
      "https://www.vedantatattvam.com/text/anirvan-buddhiyoga/1/1",
      "VT-VED-3327",
      "ark:/82340/vt.ved.anirvan-buddhiyoga"
    ],
    "formats": [
      "text/html",
      "text/plain; charset=UTF-8"
    ],
    "type": "Text"
  },
  {
    "id": "kc-bhattacharya-subject-freedom",
    "oaiIdentifier": "oai:vedantatattvam.com:kc-bhattacharya-subject-freedom",
    "datestamp": "2026-12-08T00:00:00Z",
    "setSpecs": [
      "neo_vedanta"
    ],
    "title": "The Subject as Freedom & Studies in Vedantism",
    "originalScriptTitle": "आत्मस्वातन्य्र्यवादः एवं वेदान्त",
    "creator": "Krishna Chandra Bhattacharyya (K.C. Bhattacharya)",
    "contributor": "Dr. Saibal Acharya & Vedāntatattvam Editorial Board (Editor)",
    "publisher": "Vedāntatattvam Digital Archive; Vedāntatattvam Digital Research Library (India)",
    "date": "2026",
    "created": "20th Century CE (1875–1949, Published 1930)",
    "description": "The seminal philosophical masterwork of Krishna Chandra Bhattacharyya (1875–1949), former George V Professor of Philosophy at the University of Calcutta. Bhattacharyya executes a pioneering phenomenological reconstruction of Advaita Vedānta, articulating the Self (Cit/Ātman) as 'the Subject as Freedom'. He demonstrates that consciousness is never an objective datum or relational entity, but progressive de-objectification (freedom from bodily, psychic, and conceptual constraints). In 'Studies in Vedantism' and 'Swaraj in Ideas', he championed rigorous intellectual autonomy and conceptual decolonization. [1 chapter, 1 digitized unit.]",
    "subjects": [
      "Navyānubhava Vedānta (Phenomenology of Subjectivity)",
      "Vedanta",
      "Hindu philosophy",
      "Sanskrit literature",
      "Modern Analytical Advaita",
      "neo vedanta",
      "Sanskrit",
      "Vedānta",
      "DDC 181.48",
      "UDC 141.332(540)"
    ],
    "source": "Vedāntatattvam Digital Archive",
    "languages": [
      "sa",
      "en"
    ],
    "rights": "Public Domain Classical Text (CC0 1.0) / Editorial Apparatus CC BY-SA 4.0",
    "coverage": "India (South Asia)",
    "identifiers": [
      "https://www.vedantatattvam.com/text/kc-bhattacharya-subject-freedom/1/1-4",
      "VT-VED-4322",
      "ark:/82340/vt.ved.kc-bhattacharya-subject-freedom"
    ],
    "formats": [
      "text/html",
      "text/plain; charset=UTF-8"
    ],
    "type": "Text"
  },
  {
    "id": "nigamananda-vedanta-viveka",
    "oaiIdentifier": "oai:vedantatattvam.com:nigamananda-vedanta-viveka",
    "datestamp": "2026-12-08T00:00:00Z",
    "setSpecs": [
      "neo_vedanta"
    ],
    "title": "Vedānta Viveka & Sārasvata Granthāvalī",
    "originalScriptTitle": "वेदान्त",
    "creator": "Swami Nigamananda Saraswati Paramahamsa",
    "contributor": "Dr. Saibal Acharya & Vedāntatattvam Editorial Board (Editor)",
    "publisher": "Vedāntatattvam Digital Archive; Vedāntatattvam Digital Research Library (India)",
    "date": "2026",
    "created": "20th Century CE (1880–1935 CE)",
    "description": "The complete philosophical and practical spiritual corpus of Swami Nigamananda Saraswati, the great master of the Saraswatī Daśanāmī order. Nigamananda synthesized the four principal paths of Indian spirituality into the immortal principle: 'Jñāne Śaṅkara, Bhāve Gaurāṅga, Yoge Patāñjali' (Advaita knowledge of Śaṅkarācārya in philosophical understanding, divine ecstasy of Śrī Caitanya Mahāprabhu in emotion, and Patāñjali-Tantra in meditative discipline). His 'Vedānta Viveka' stands as a luminous dialectical exposition of non-duality lived in everyday household and monastic life. [1 chapter, 1 digitized unit.]",
    "subjects": [
      "Navyānubhava Vedānta (Sārasvata Samanvaya)",
      "Vedanta",
      "Hindu philosophy",
      "Sanskrit literature",
      "Saraswata Math / Daśanāmī Lineage",
      "neo vedanta",
      "Sanskrit",
      "Vedānta",
      "DDC 181.48",
      "UDC 141.332(540)"
    ],
    "source": "Vedāntatattvam Digital Archive",
    "languages": [
      "sa",
      "bn"
    ],
    "rights": "Public Domain Classical Text (CC0 1.0) / Editorial Apparatus CC BY-SA 4.0",
    "coverage": "India (South Asia)",
    "identifiers": [
      "https://www.vedantatattvam.com/text/nigamananda-vedanta-viveka/1/1",
      "VT-VED-5237",
      "ark:/82340/vt.ved.nigamananda-vedanta-viveka"
    ],
    "formats": [
      "text/html",
      "text/plain; charset=UTF-8"
    ],
    "type": "Text"
  }
];
