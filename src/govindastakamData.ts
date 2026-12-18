import { TextEntry, GranthaVerse } from "./types";

export const GOVINDASTAKAM_COLOPHON =
  "इति श्रीमत्परमहंसपरिव्राजकाचार्यस्य श्रीगोविन्दभगवत्पूज्यपादशिष्यस्य श्रीमच्छङ्करभगवतः कृतौ श्रीगोविन्दाष्टकं सम्पूर्णम् ॥";

const GV_BH = (id: string, mulaExtract: string, englishExplanation: string) => [
  {
    id,
    name: "Advaita Vivaraṇa (अद्वैत-विवरणम्)",
    author: "Śaṅkara Paramparā Exposition",
    school: "Kevalādvaita Vedānta (केवलद्वैतम्)",
    century: "Classical Tradition",
    mulaExtract,
    englishExplanation,
  },
];

const mkGv = (
  n: number,
  devNum: string,
  title: string,
  mulaSanskrit: string,
  mulaIast: string,
  englishTranslation: string,
  bhashyaExtract: string,
  commentaryNotes: string
): GranthaVerse => ({
  id: `gvnd-${n}`,
  number: `श्लोक ${devNum}`,
  title,
  mulaSanskrit,
  mulaIast,
  padaccheda: mulaSanskrit.replace(/\n/g, " ").replace(/।।\d+।?।?/g, "").replace(/[।,]/g, "").trim(),
  anvaya: mulaSanskrit.replace(/\n/g, " ").replace(/।।\d+।?।?/g, "।").trim(),
  bhashyaExtract,
  englishTranslation,
  commentaryNotes,
  bhashyas: GV_BH(`gvnd-bh-${n}`, bhashyaExtract, commentaryNotes),
});

const rawVerses: GranthaVerse[] = [
  mkGv(1, "१", "सत्यं ज्ञानमनन्तं — Bowing to Govinda, Truth, Knowledge, Infinite & Child of Gokula",
    "सत्यं ज्ञानमनन्तं नित्यमनाकाशं परमाकाशं\nगोष्ठप्राङ्गणरिङ्खणलोलमनायासं परमायासम्।\nमायाकल्पितनानाकारमनाकारं भुवनाकारं\nक्ष्मामानाथमनाथं प्रणमत गोविन्दं परमानन्दम्।।1।।",
    "satyaṁ jñānam anantaṁ nityam anākāśaṁ paramākāśaṁ\ngoṣṭha-prāṅgaṇa-riṅkhaṇa-lolam anāyāsaṁ paramāyāsam |\nmāyā-kalpita-nānākāram anākāraṁ bhuvanākāraṁ\nkṣmāmānātham anāthaṁ praṇamata govindaṁ paramānandam || 1 ||",
    "Bow to Govinda, Supreme Bliss—Truth, Knowledge, Infinite, Eternal, beyond space yet the supreme Space; playful crawling across the cowherd courtyard; effortless yet appearing in grand striving; assuming myriad forms through māyā, formless yet cosmic-formed; Lord of Earth and Lakṣmī, yet Himself without any lord above!",
    "विवरणम्: 'सत्यं ज्ञानमनन्तम्' (तै. उ. 2.1.1) इति निर्गुणब्रह्मणः, गोष्ठप्राङ्गणलीलायाश्च एकस्मिन् गोविन्दे अद्वैतानुभवः।",
    "Opens directly with Taittirīya Upaniṣad 2.1.1 ('satyaṁ jñānam anantam'), weaving majestic Advaita paradoxes with Bāla-Kṛṣṇa's courtyard crawling."
  ),
  mkGv(2, "२", "मृत्त्नामत्सीहेति — Fourteen Worlds Seen Inside the Child's Mouth",
    "मृत्त्नामत्सीहेति यशोदाताडनशैशवसंत्रासं\nव्यादितवक्त्रालोकितलोकालोकचतुर्दशलोकालिम्।\nलोकत्रयपुरमूलस्तम्भं लोकालोकमनालोकं\nलोकेशं परमेशं प्रणमत गोविन्दं परमानन्दम्।।2।।",
    "mṛttnām atsīheti yaśodā-tāḍana-śaiśava-saṁtrāsaṁ\nvyādita-vaktrālokita-lokāloka-caturdaśa-lokālim |\nloka-traya-pura-mūla-stambhaṁ lokālokam anālokaṁ\nlokeśaṁ parameśaṁ praṇamata govindaṁ paramānandam || 2 ||",
    "Bow to Govinda, Supreme Bliss—trembling in childlike fright as Yaśodā scolds 'Are you eating clay?', yet showing all fourteen worlds ringed by Lokāloka inside His open mouth; root-pillar of the three worlds, light and beyond all sight, Lord of the universe and Supreme Lord!",
    "विवरणम्: मृद्भक्षणभयनाट्यम्, मुखमध्ये चतुर्दशभुवनदर्शनं च सगुण-निर्गुणोभयलीलां प्रकाशयति।",
    "Iconic Bhāgavata episode of the clay-eating child revealing the cosmos inside His mouth. Preserves printed 'मृत्त्नामत्सीहेति' (standard: 'मृत्स्नामत्सीहेति')."
  ),
  mkGv(3, "३", "त्रैविष्टपरिपुवीरघ्नं — Butter-Eater, World-Absorber & Pure Peace",
    "त्रैविष्टपरिपुवीरघ्नं क्षितिभारघ्नं भवरोगघ्नं\nकैवल्यं नवनीताहारमनाहारं भुवनाहारम्।\nवैमल्यस्फुटचेतोवृत्तिविशेषभासमनाभासं\nशैवं केवलशान्तं प्रणमत गोविन्दं परमानन्दम्।।3।।",
    "traiviṣṭapa-ripu-vīraghnaṁ kṣiti-bhāraghnaṁ bhava-rogaghnaṁ\nkaivalyaṁ navanītāhāram anāhāraṁ bhuvanāhāram |\nvaimalya-sphuṭa-cetovṛtti-viśeṣa-bhāsam anābhāsaṁ\nśaivaṁ kevala-śāntaṁ praṇamata govindaṁ paramānandam || 3 ||",
    "Bow to Govinda, Supreme Bliss—slayer of the gods' foes, lifter of Earth's burden, healer of rebirth's malady; pure Kaivalya, eating butter, yet fasting beyond hunger and absorbing whole universes at dissolution; shining clearly in purified thoughts yet beyond all appearance, auspicious and utterly serene!",
    "विवरणम्: भवरोगघ्नं, नवनीताहारमपि ब्रह्माण्डसंहारकारकं, शुद्धचित्तप्रकाशं, केवलशान्तं गोविन्दं प्रणमत।",
    "Notice 'śaivaṁ kevala-śāntaṁ'—blending Śaiva and Vaiṣṇava non-dual realization effortlessly in the heart of Advaita."
  ),
  mkGv(4, "४", "गोपालं प्रभुलीलाविग्रह — Govinda Beyond Speech, Senses & Intellect",
    "गोपालं प्रभुलीलाविग्रहगोपालं कुलगोपालं\nगोपीखेलनगोवर्धनधृतिलीलालालितगोपालम्।\nगोभिर्निगदितगोविन्दस्फुटनामानं बहुनामानं\nगोधीगोचरदूरं प्रणमत गोविन्दं परमानन्दम्।।4।।",
    "gopālaṁ prabhu-līlā-vigraha-gopālaṁ kula-gopālaṁ\ngopī-khelana-govardhana-dhṛti-līlā-lālita-gopālam |\ngobhir nigadita-govinda-sphuṭa-nāmānaṁ bahu-nāmānaṁ\ngo-dhī-gocara-dūraṁ praṇamata govindaṁ paramānandam || 4 ||",
    "Bow to Govinda, Supreme Bliss—Gopāla, the Lord playfully embodied as cowherd protector of His race, delighting in Gopī play and lifting Mount Govardhana; clearly named 'Govinda' by the sacred cows and Vedas, bearing countless names, yet far beyond the reach of speech, senses, and intellect!",
    "विवरणम्: गोभिः (वेदैर्धेनुभिश्च) निगदितं गोविन्दनामानम्, इन्द्रियबुद्ध्यतीतं गोपालं प्रणमत।",
    "Brilliant play on the root 'go' (cow, earth, sense-organ, word/Veda, and ray of light) throughout the stanza."
  ),
  mkGv(5, "५", "गोपीमण्डलगोष्ठीभेदं — Non-Dual Bliss Revealed to Faith & Devotion",
    "गोपीमण्डलगोष्ठीभेदं भेदावस्थमभेदाभं\nशश्वद्गोखुरनिर्धूतोद्गतधूलीधूसरसौभाग्यम्।\nश्रद्धाभक्तिगृहीतानन्दमचिन्त्यं चिन्तितसद्भावं\nचिन्तामणिमहिमानं प्रणमत गोविन्दं परमानन्दम्।।5।।",
    "gopī-maṇḍala-goṣṭhī-bhedaṁ bhedāvastham abhedābhaṁ\nśaśvad-go-khura-nirdhūtodgata-dhūlī-dhūsara-saubhāgyam |\nśraddhā-bhakti-gṛhītānandam acintyaṁ cintita-sadbhāvaṁ\ncintāmaṇi-mahimānaṁ praṇamata govindaṁ paramānandam || 5 ||",
    "Bow to Govinda, Supreme Bliss—shining in distinct playful forms within the circle of Gopīs yet radiating unbroken non-duality; lovely and dusted with swirling hoof-dust of returning cows; grasped as Bliss through faith and devotion, unthinkable yet ever-present to loving hearts, mighty as the wish-fulfilling jewel!",
    "विवरणम्: भेदावस्थमपि अभेदप्रकाशं, श्रद्धाभक्तिवेद्यमानन्दं, चिन्तामणितुल्यमहिमानं गोविन्दं प्रणमत।",
    "Expresses acintya-bhedābheda-like poetic wonder resolved into pure Advaita: 'bhedāvastham abhedābham'."
  ),
  mkGv(6, "६", "स्नानव्याकुलयोषिद्वस्त्र — Pure Existence Beyond Duality & Delusion",
    "स्नानव्याकुलयोषिद्वस्त्रमुपादायागमुपारूढं\nव्यादित्सन्तीरथ दिग्वस्त्रा दातुमुपाकर्षन्तं ताः।\nनिर्धूतद्वयशोकविमोहं बुद्धं बुद्धेरन्तःस्थं\nसत्तामात्रशरीरं प्रणमत गोविन्दं परमानन्दम्।।6।।",
    "snāna-vyākula-yoṣid-vastram upādāyāgam upārūḍhaṁ\nvyāditsantīr atha dig-vastrā dātum upākarṣantaṁ tāḥ |\nnirdhūta-dvaya-śoka-vimohaṁ buddhaṁ buddher antaḥsthaṁ\nsattā-mātra-śarīraṁ praṇamata govindaṁ paramānandam || 6 ||",
    "Bow to Govinda, Supreme Bliss—who climbed the tree with the bathing maidens' garments playfully calling them forth to draw away their shame and veil of duality; Himself untouched by pairs of opposites, grief, or delusion; the Awakened Witness within the intellect, whose very body is pure Existence alone!",
    "विवरणम्: द्वन्द्वशोकमोहविनिर्मुक्तं, बुद्धेरन्तर्भासमानं, सत्तामात्रस्वरूपं गोविन्दं प्रणमत।",
    "Reads the famous Vastraharaṇa līlā allegorically in pure Advaita terms: shedding all outward coverings of ego and duality before pure 'sattā-mātra' Being!"
  ),
  mkGv(7, "७", "कान्तं कारणकारणम् — Dancing on Kāliya, Time Beyond Time",
    "कान्तं कारणकारणमादिमनादिं कालघनाभासं\nकालिन्दीगतकालियशिरसि सुनृत्यन्तं मुहुरत्यन्तम्।\nकालं कालकलातीतं कलिताशेषं कलिदोषघ्नं\nकालत्रयगतिहेतुं प्रणमत गोविन्दं परमानन्दम्।।7।।",
    "kāntaṁ kāraṇa-kāraṇam ādim anādiṁ kāla-ghanābhāsaṁ\nkālindī-gata-kāliya-śirasi sunṛtyantaṁ muhur atyantam |\nkālaṁ kāla-kalātītaṁ kalitāśeṣaṁ kali-doṣaghnaṁ\nkāla-traya-gati-hetuṁ praṇamata govindaṁ paramānandam || 7 ||",
    "Bow to Govinda, Supreme Bliss—lovely Cause of causes, beginning yet beginningless, dark as a rain-cloud; dancing wondrously upon the hoods of Kāliya in the Yamunā; Time itself yet beyond every fragment of time, encompassing all, destroying the faults of Kali, and source of past, present, and future!",
    "विवरणम्: कालियमर्दनलीलायुक्तं, कालकलातीतं, कलिकल्मषहारिणं, त्रिकालनियामकं गोविन्दं प्रणमत।",
    "Alliterative play on 'kāla' (dark cloud, time, Kāliya, Kālindī, Kali Yuga), contrasting temporal play with timeless Brahman."
  ),
  mkGv(8, "८", "बृन्दावनभुवि बृन्दारक — Worshipped in the Hearts of Great Sages",
    "बृन्दावनभुवि बृन्दारकगणबृन्दाराधितवन्द्याया\nकुन्दाभामलमन्दस्मेरसुधानन्दं सुमहानन्दम्।\nवन्द्याशेषमहामुनिमानसवन्द्यानन्दपदद्वन्द्वं\nनन्द्याशेषगुणाब्धिं प्रणमत गोविन्दं परमानन्दम्।।8।।",
    "bṛndāvana-bhuvi bṛndāraka-gaṇa-bṛndārādhita-vandyāyā\nkundābhāmala-manda-smera-sudhānandaṁ sumahānandam |\nvandyāśeṣa-mahāmuni-mānasa-vandyānanda-pada-dvandvaṁ\nnandyāśeṣa-guṇābdhiṁ praṇamata govindaṁ paramānandam || 8 ||",
    "Bow to Govinda, Supreme Bliss—worshipped by throngs of gods in Vṛndāvana, whose gentle jasmine-bright smile pours nectarous supreme joy; whose blissful twin feet are adored within the minds of all great sages, an ocean of boundless auspicious virtues!",
    "विवरणम्: वृन्दावने देवबृन्दाराधितं, महामुनिमानसवन्दितचरणद्वन्द्वं, गुणसागरं गोविन्दं प्रणमत।",
    "Preserves user printed orthography 'बृन्दावन', 'बृन्दारकगणबृन्दाराधितवन्द्याया' (standard: 'वृन्दावन', 'वृन्दारकगणवृन्दाराधितवन्द्याया' / 'वृन्दाराधितवन्द्याय')."
  ),
  mkGv(9, "९", "गोविन्दाष्टकमेतदधीते — Phalaśruti: Attaining Inner Govinda",
    "गोविन्दाष्टकमेतदधीते गोविन्दार्पिचेता यो\nगोविन्दाच्युत माधव विष्णो गोकुलनायक कृष्णेति।\nगोविन्दाङ्घ्रिसरोजध्यानसुधाजलधौतसमस्ताघो\nगोविन्दं परमानन्दाममृतमन्तस्थं स तमभ्येति।।9।।",
    "govindāṣṭakam etad adhīte govindārpita-cetā yo\ngovindācyuta mādhava viṣṇo gokula-nāyaka kṛṣṇeti |\ngovindāṅghri-saroja-dhyāna-sudhā-jala-dhauta-samastāgho\ngovindaṁ paramānandam amṛtam antaḥsthaṁ sa tam abhyeti || 9 ||",
    "Whoever studies this Govindāṣṭakam with mind surrendered to Govinda—calling 'O Govinda, Acyuta, Mādhava, Viṣṇu, Lord of Gokula, Kṛṣṇa!'—with all sins washed away by the nectar-waters of meditating on His lotus feet, attains that Immortal Govinda, Supreme Bliss dwelling within his own heart!",
    "विवरणम्: गोविन्दार्पितचित्तेन एतदष्टकं पठन् सर्वपापमुक्तः सन् अन्तःस्थं परमानन्दामृतं गोविन्दं प्राप्नोति।",
    "Concludes with Advaita inwardness: 'antaḥsthaṁ'—Govinda dwells within! Preserves printed 'गोविन्दार्पिचेता' (standard: 'गोविन्दार्पितचेता') and 'परमानन्दाममृतमन्तस्थं' (standard: 'परमानन्दामृतमन्तःस्थं')."
  ),
];

export const GOVINDASTAKAM_VERSES: GranthaVerse[] = rawVerses.map((v, idx) =>
  idx === rawVerses.length - 1
    ? { ...v, bhashyaExtract: `${v.bhashyaExtract}\n\n${GOVINDASTAKAM_COLOPHON}` }
    : v
);

export const GOVINDASTAKAM_GRANTHA: TextEntry = {
  id: "govindastakam",
  title: "Govindāṣṭakam",
  transliteratedTitle:
    "Govindāṣṭakam (गोविन्दाष्टकम् — श्रीमच्छङ्करभगवत्पूज्यपादविरचितम्)",
  author: "Śrīmad Ādi Śaṅkarācārya (श्रीमच्छङ्करभगवत्पूज्यपादः)",
  century: "8th Century CE",
  school: "Advaita Vedānta (Kevalādvaita — Śaṅkara Paramparā)",
  paramparaId: "advaita",
  schoolTag: "Stotra / Aṣṭakam",
  foundationalText:
    "Classic Eight-Verse Hymn (+ Phalaśruti) Harmonizing Nirguṇa Brahman & Saguṇa Kṛṣṇa-Līlā",
  totalVersesOrSutras: "9 Classical Ślokas (8 + Phalaśruti)",
  language: "Classical Philosophical Sanskrit (संस्कृतम्)",
  scriptStyle: "Rhythmic Classical Metre (Refrain: 'praṇamata govindaṁ paramānandam')",
  description:
    "Śrī Govindāṣṭakam is a dazzling jewel of Advaita-bhakti synthesis traditionally attributed to Śrīmad Ādi Śaṅkarācārya. Opening with Taittirīya Upaniṣad's 'satyaṁ jñānam anantam' alongside the crawling child of Gokula (v. 1), every stanza weaves sublime non-dual paradoxes directly into the beloved līlās of Śrī Kṛṣṇa—the fourteen worlds in His mouth (v. 2), butter-theft and Kaivalya (v. 3), Govardhana and the limits of thought (v. 4), Rāsa non-duality (v. 5), shedding ego-coverings into pure 'sattā-mātra' Being (v. 6), dancing on Kāliya as timeless Time (v. 7), and Vṛndāvana bliss in the hearts of sages (v. 8)—culminating in realizing Govinda as the immortal Bliss dwelling within (v. 9).",
  refutationsDet:
    "Refutes any rigid opposition between nirguṇa Brahman and saguṇa bhakti, transcending duality, grief, and delusion (v. 6).",
  supportsDet:
    "Non-dual Advaita-Kṛṣṇa synthesis, sattā-mātra realization, śraddhā-bhakti contemplation, and discovery of the indwelling Lord (antaḥstha).",
  chapters: [
    {
      id: "gvnd-ch1",
      chapterTitle: "Govindāṣṭakam — Complete Hymn (Verses 1–9)",
      chapterTitleSanskrit: "गोविन्दाष्टकम् — सम्पूर्णम् (श्लोकाः १–९)",
      summary:
        "Complete 8-verse hymn plus phalaśruti bowing to Govinda as Supreme Bliss—uniting Upaniṣadic non-duality with the joyous līlās of Vṛndāvana.",
      verses: GOVINDASTAKAM_VERSES,
    },
  ],
};
