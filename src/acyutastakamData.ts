import { TextEntry, GranthaVerse } from "./types";

export const ACYUTASTAKAM_COLOPHON =
  "इति श्रीमत्परमहंसपरिव्राजकाचार्यस्य श्रीगोविन्दभगवत्पूज्यपादशिष्यस्य श्रीमच्छङ्करभगवतः कृतौ श्रीअच्युताष्टकं सम्पूर्णम् ॥";

const AC_BH = (id: string, mulaExtract: string, englishExplanation: string) => [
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

const mkAc = (
  n: number,
  devNum: string,
  title: string,
  mulaSanskrit: string,
  mulaIast: string,
  englishTranslation: string,
  bhashyaExtract: string,
  commentaryNotes: string
): GranthaVerse => ({
  id: `acyt-${n}`,
  number: `श्लोक ${devNum}`,
  title,
  mulaSanskrit,
  mulaIast,
  padaccheda: mulaSanskrit.replace(/\n/g, " ").replace(/।।\d+।?।?/g, "").replace(/[।,]/g, "").trim(),
  anvaya: mulaSanskrit.replace(/\n/g, " ").replace(/।।\d+।?।?/g, "।").trim(),
  bhashyaExtract,
  englishTranslation,
  commentaryNotes,
  bhashyas: AC_BH(`acyt-bh-${n}`, bhashyaExtract, commentaryNotes),
});

const rawVerses: GranthaVerse[] = [
  mkAc(1, "१", "अच्युतं केशवं रामनारायणं — Worshipping the Imperishable Lord as Kṛṣṇa & Rāma",
    "अच्युतं केशवं रामनारायणं\nकृष्णदामोदरं वासुदेवं हरिम्।\nश्रीधरं माधवं गोपिकावल्लभं\nजानकीनायकं रामचन्द्रं भजे।।1।।",
    "acyutaṁ keśavaṁ rāma-nārāyaṇaṁ\nkṛṣṇa-dāmodaraṁ vāsudevaṁ harim |\nśrīdharaṁ mādhavaṁ gopikā-vallabhaṁ\njānakī-nāyakaṁ rāmacandraṁ bhaje || 1 ||",
    "I worship Rāmacandra, Lord of Jānakī—the Imperishable Acyuta, Keśava, Rāma-Nārāyaṇa, Kṛṣṇa-Dāmodara, Vāsudeva, Hari, Śrīdhara, Mādhava, and Beloved of the Gopikās!",
    "विवरणम्: रामकृष्णनारायणादीनां नानानामावतारभेदानां एकस्मिन् अच्युते ब्रह्मणि अभिन्नतां भावयन् भजामि।",
    "Beloved opening Sragviṇī (ra-ra-ra-ra: 12 syllables) verse harmonizing Kṛṣṇa, Rāma, and Nārāyaṇa as one non-dual Lord."
  ),
  mkAc(2, "२", "अच्युतं केशवं सत्यभामाधवं — Contemplating the Son of Devakī & Nanda",
    "अच्युतं केशवं सत्यभामाधवं\nमाधवं श्रीधरं राधिकाराधितम्।\nइन्दिरामन्दिरं चेतसा सुन्दरं\nदेवकीनन्दनं नन्दजं संदधे।।2।।",
    "acyutaṁ keśavaṁ satyabhāmā-dhavaṁ\nmādhavaṁ śrīdharaṁ rādhikārādhitam |\nindirā-mandiraṁ cetasā sundaraṁ\ndevakī-nandanaṁ nandajaṁ sandadhe || 2 ||",
    "In my heart I ever hold the lovely Son of Devakī, cherished by Nanda—Acyuta, Keśava, Lord of Satyabhāmā, Mādhava, Śrīdhara, adored by Rādhikā, and the very abode of Lakṣmī!",
    "विवरणम्: सत्यभामा-राधिका-लक्ष्मीसेवितं देवकी-नन्दनन्दनं सुन्दरमच्युतं हृदि संदधे।",
    "Unites Dvārakā (Satyabhāmā), Vṛndāvana (Rādhikā, Nandaja), and Mathurā (Devakīnandana) in a single inward meditation."
  ),
  mkAc(3, "३", "विष्णवे जिष्णवे शङ्खिने चक्रिणे — Salutations to the Conch- & Discus-Bearer",
    "विष्णवे जिष्णवे शङ्खिने चक्रिणे\nरुक्मणीरागिणे जानकीजानये।\nवल्लवीवल्लभायार्चितायात्मने\nकंसविध्वंसिने वंशिने ते नमः।।3।।",
    "viṣṇave jiṣṇave śaṅkhine cakriṇe\nrukmaṇī-rāgiṇe jānakī-jānaye |\nvallavī-vallabhāyārcitāyātmane\nkaṁsa-vidhvaṁsine vaṁśine te namaḥ || 3 ||",
    "Salutations to Thee, all-pervading Viṣṇu, victorious Jiṣṇu, bearer of conch and discus, Beloved of Rukmiṇī, Lord of Jānakī, cherished by the Gopīs, adored innermost Self, destroyer of Kaṁsa, and player of the flute!",
    "विवरणम्: सर्वात्मने शङ्खचक्रधराय, वंशीवादिने, कंसविध्वंसिने, रुक्मिणीजानकीपते ते नमः।",
    "Dative chain of salutations culminating in 'ātmane' (the innermost Self). Preserves user printed reading 'रुक्मणीरागिणे' (standard: 'रुक्मिणीरागिणे')."
  ),
  mkAc(4, "४", "कृष्ण गोवन्दि हे राम नारायण — Calling Out the Divine Names",
    "कृष्ण गोवन्दि हे राम नारायण\nश्रीपते वासुदेवाजित श्रीनिधे।\nअच्युतानन्त हे माधवाधोक्षज\nद्वारकानायक द्रौपदीरक्षक।।4।।",
    "kṛṣṇa govindi he rāma nārāyaṇa\nśrīpate vāsudevājita śrīnidhe |\nacyutānanta he mādhavādhokṣaja\ndvārakā-nāyaka draupadī-rakṣaka || 4 ||",
    "O Kṛṣṇa! O Govinda! O Rāma! O Nārāyaṇa! O Lord of Śrī, unconquered Vāsudeva, Treasure of grace! O Acyuta, Infinite Ananta, Mādhava, Adhokṣaja! O Lord of Dvārakā, Protector of Draupadī!",
    "विवरणम्: आर्तभावेन भगवतः नानानामानि संबोध्य शरणागतिं प्रकटयति।",
    "Pure nāma-saṅkīrtana vocative stanza invoking the Lord as Draupadī's ever-ready savior. Preserves user printed orthography 'गोवन्दि' (standard: 'गोविन्द')."
  ),
  mkAc(5, "५", "राक्षसक्षोभितः सीतया शोभितो — Prayer to Rāghava for Protection",
    "राक्षसक्षोभितः सीतया शोभितो\nदण्डकारण्यभूपुण्यताकारणम्।\nलक्ष्मणेनान्वितो वानरैः सेवितो\nऽगस्त्यसंपूजितो राघवः पातु माम्।।5।।",
    "rākṣasa-kṣobhitaḥ sītayā śobhito\ndaṇḍakāraṇya-bhū-puṇyatā-kāraṇam |\nlakṣmaṇenānvito vānaraiḥ sevito\n'gastya-saṁpūjito rāghavaḥ pātu mām || 5 ||",
    "May Rāghava protect me—aroused against demons yet graced by Sītā, the very cause of Daṇḍakāraṇya's sanctity, accompanied by Lakṣmaṇa, served by the vānaras, and worshipped by Sage Agastya!",
    "विवरणम्: सीतालक्ष्मणयुतः अगस्त्यपूजितः श्रीरामचन्द्रः मां पातु।",
    "Compact portrait of the Araṇyakāṇḍa and Kiṣkindhākāṇḍa journey of Śrī Rāma."
  ),
  mkAc(6, "६", "धेनुकारिष्टहानिष्टकृद्वेषिणां — Child Gopāla's Protection Forever",
    "धेनुकारिष्टहानिष्टकृद्वेषिणां\nकेशिहा कंसहृद्वंशिकावादकः।\nपूतनाकोपकः सूरजाखेलनो\nबालगोपालकः पातु मां सर्वदा।।6।।",
    "dhenukāriṣṭahāniṣṭa-kṛd-dveṣiṇāṁ\nkeśihā kaṁsa-hṛd vaṁśikā-vādakaḥ |\npūtanā-kopakaḥ sūrajā-khelano\nbāla-gopālakaḥ pātu māṁ sarvadā || 6 ||",
    "May Bāla Gopāla protect me always—slayer of Dhenuka, Ariṣṭa, Keśin, and Kaṁsa, stern toward Pūtanā and harmful foes, playful upon the banks of Yamunā, and sweet player of the flute!",
    "विवरणम्: दुष्टदैत्यसंहर्ता यमुनातीरविहारी वंशीधरः बालगोपालकः सर्वदा मां पातु।",
    "'Sūrajā' means daughter of the Sun (the sacred Yamunā river) where young Kṛṣṇa sported."
  ),
  mkAc(7, "७", "विद्युदुद्योतवत्प्रस्फुरद्वाससं — Worshipping the Lightning-Robed Lotus-Eyed Lord",
    "विद्युदुद्योतवत्प्रस्फुरद्वाससं\nप्रावृडम्भोदवत्प्रोल्लसद्विग्रहम्।\nवन्यया मालया शोभितोरःस्थलं\nलोहिताङघ्रिद्वयं वारिजाक्षं भजे।।7।।",
    "vidyud-udyotavat prasphurad-vāsasaṁ\nprāvṛḍ-ambhodavat prollasad-vigraham |\nvanyayā mālayā śobhitoraḥ-sthalaṁ\nlohitāṅghri-dvayaṁ vārijākṣaṁ bhaje || 7 ||",
    "I worship the lotus-eyed Lord with rosy twin feet—His yellow garment flashing like lightning, His dark form radiant as a monsoon cloud, and His chest adorned with a fresh forest-flower garland!",
    "विवरणम्: विद्युत्तुल्यपीताम्बरं मेघश्यामं वनमालाशोभितं पद्मनेत्रं हरिं भजे।",
    "Classic Vaiṣṇava iconography in Sragviṇī metre (pītāmbara, megha-śyāma, vanamālā). Preserves printed 'लोहिताङघ्रिद्वयं' (standard: 'लोहिताङ्घ्रिद्वयं')."
  ),
  mkAc(8, "८", "कुञ्चितैः कुन्तलैर्भ्राजमानाननं — Worshipping the Crowned, Flute-Lovely Śyāmala",
    "कुञ्चितैः कुन्तलैर्भ्राजमानाननं\nरत्नमौलिं लसत्कुण्डलं गण्डयोः।\nहारकेयूरकं कङ्कणप्रोज्ज्वलं\nकिंकिणीमञ्जुलं श्यामलं तं भजे।।8।।",
    "kuñcitaiḥ kuntalair bhrājamānānanaṁ\nratna-mauliṁ lasat-kuṇḍalaṁ gaṇḍayoḥ |\nhāra-keyūrakaṁ kaṅkaṇa-projjvalaṁ\nkiṅkiṇī-mañjulaṁ śyāmalaṁ taṁ bhaje || 8 ||",
    "I worship that dark-hued Śyāmala—His face framed by curling locks, crowned with a jeweled diadem, earrings gleaming on His cheeks, bright with necklaces, armlets, and bracelets, and charming with tinkling waist-bells!",
    "विवरणम्: कुञ्चितकेश-रत्नमौलि-कुण्डल-हार-केयूर-कङ्कण-किङ्किणीशोभितं श्यामलं तं भजे।",
    "Radiant crown-to-waist (keśādi) contemplation completing the eight-stanza core of Acyutāṣṭakam."
  ),
  mkAc(9, "९", "अच्युतस्याष्टकं यः पठेदिष्टदं — Phalaśruti: Winning the Heart of Hari",
    "अच्युतस्याष्टकं यः पठेदिष्टदं\nप्रेमतः प्रत्यहं पूरुषः सस्पृहम्।\nवृत्ततः सुन्दरं वेद्यविश्वंभरं\nतस्य वश्यो हरिर्जायते सत्वरम्।।9।।",
    "acyutasyāṣṭakaṁ yaḥ paṭhed iṣṭadaṁ\npremataḥ pratyahaṁ pūruṣaḥ saspṛham |\nvṛttataḥ sundaraṁ vedya-viśvaṁbharaṁ\ntasya vaśyo harir jāyate satvaram || 9 ||",
    "Whoever daily recites with eager love this wish-granting Acyutāṣṭakam—lovely in metre and revealing the Sustainer of the Universe—unto him Lord Hari swiftly becomes wholly devoted and near!",
    "विवरणम्: प्रेमपूर्वकं प्रत्यहम् अच्युताष्टकं पठतः भक्ताधीनः हरिः सद्यः वश्यो भवति।",
    "Closing phalaśruti verse celebrating the sweet promise of Hari's swift grace ('tasya vaśyo harir jāyate satvaram')."
  ),
];

export const ACYUTASTAKAM_VERSES: GranthaVerse[] = rawVerses.map((v, idx) =>
  idx === rawVerses.length - 1
    ? { ...v, bhashyaExtract: `${v.bhashyaExtract}\n\n${ACYUTASTAKAM_COLOPHON}` }
    : v
);

export const ACYUTASTAKAM_GRANTHA: TextEntry = {
  id: "acyutastakam",
  title: "Acyutāṣṭakam",
  transliteratedTitle:
    "Acyutāṣṭakam (अच्युताष्टकम् — श्रीमच्छङ्करभगवत्पूज्यपादविरचितम्)",
  author: "Śrīmad Ādi Śaṅkarācārya (श्रीमच्छङ्करभगवत्पूज्यपादः)",
  century: "8th Century CE",
  school: "Advaita Vedānta (Kevalādvaita — Śaṅkara Paramparā)",
  paramparaId: "advaita",
  schoolTag: "Stotra / Aṣṭakam",
  foundationalText:
    "Classic Eight-Verse Hymn (+ Phalaśruti) to Lord Acyuta / Kṛṣṇa / Rāma in Sragviṇī Metre",
  totalVersesOrSutras: "9 Classical Sragviṇī Ślokas (8 + Phalaśruti)",
  language: "Classical Philosophical Sanskrit (संस्कृतम्)",
  scriptStyle: "Sragviṇī Metre (12 syllables per pāda)",
  description:
    "Śrī Acyutāṣṭakam is one of the most cherished Vaiṣṇava-Advaita hymns traditionally attributed to Śrīmad Ādi Śaṅkarācārya. Composed in musical Sragviṇī metre, it harmonizes Kṛṣṇa, Rāma, Viṣṇu, and Nārāyaṇa as the one Imperishable Self (ātman, v. 3), celebrates the Lord's protecting grace toward Draupadī (v. 4), Daṇḍakāraṇya (v. 5), and Vṛndāvana (v. 6), paints two luminous meditations on His lightning-robed, flute-lovely form (vv. 7–8), and closes with the promise that loving daily recitation draws Hari swiftly near (v. 9).",
  refutationsDet:
    "Refutes sectarian division between Rāma, Kṛṣṇa, and Nārāyaṇa, affirming one imperishable innermost Self (v. 3).",
  supportsDet:
    "Hari-nāma-saṅkīrtana, Advaita-bhakti synthesis, loving remembrance (prema-smaraṇa), and bhakta-vatsala grace.",
  chapters: [
    {
      id: "acyt-ch1",
      chapterTitle: "Acyutāṣṭakam — Complete Hymn (Verses 1–9)",
      chapterTitleSanskrit: "अच्युताष्टकम् — सम्पूर्णम् (श्लोकाः १–९)",
      summary:
        "Complete 8-verse hymn plus phalaśruti praising Lord Acyuta as Kṛṣṇa, Rāma, and Nārāyaṇa in Sragviṇī metre.",
      verses: ACYUTASTAKAM_VERSES,
    },
  ],
};
