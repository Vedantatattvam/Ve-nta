import { TextEntry, GranthaVerse } from "./types";

export const HANUMATPANCARATNAM_COLOPHON =
  "इति श्रीमत्परमहंसपरिव्राजकाचार्यस्य श्रीगोविन्दभगवत्पूज्यपादशिष्यस्य श्रीमच्छङ्करभगवतः कृतौ श्रीहनुमत्पञ्चरत्नं सम्पूर्णम् ॥";

const HP_BH = (id: string, mulaExtract: string, englishExplanation: string) => [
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

const mkHp = (
  n: number,
  devNum: string,
  title: string,
  mulaSanskrit: string,
  mulaIast: string,
  englishTranslation: string,
  bhashyaExtract: string,
  commentaryNotes: string
): GranthaVerse => ({
  id: `hnmp-${n}`,
  number: `श्लोक ${devNum}`,
  title,
  mulaSanskrit,
  mulaIast,
  padaccheda: mulaSanskrit.replace(/\n/g, " ").replace(/।।\d+।?।?/g, "").replace(/[।,]/g, "").trim(),
  anvaya: mulaSanskrit.replace(/\n/g, " ").replace(/।।\d+।?।?/g, "।").trim(),
  bhashyaExtract,
  englishTranslation,
  commentaryNotes,
  bhashyas: HP_BH(`hnmp-bh-${n}`, bhashyaExtract, commentaryNotes),
});

const rawVerses: GranthaVerse[] = [
  mkHp(1, "१", "वीताखिलविषयेच्छं — Contemplating Desires-Free Hanumān, Tears of Bliss",
    "वीताखिलविषयेच्छं\nजातानन्दाश्रुपुलकमत्यच्छम्।\nसीतापतिदूताद्यं\nवातात्मजमद्य भावये हृद्यम्।।1।।",
    "vītākhila-viṣayecchaṁ\njātānandāśru-pulakam atyaccham |\nsītāpati-dūtādyaṁ\nvātātmajam adya bhāvaye hṛdyam || 1 ||",
    "Today in my heart I contemplate the dear Son of the Wind-god—free of every worldly desire, utterly pure, thrilled with tears of joy and horripilation, foremost messenger of Lord Rāma, Husband of Sītā!",
    "विवरणम्: सर्वविषयवासनाशून्यं, रामभक्तिजनित-आनन्दाश्रुपुलकितम्, अत्यन्तनिर्मलं सीतापतेः आद्यदूतं हनुमन्तं हृदि भावयामि।",
    "Opening Āryā gem setting the ideal of Rāma-bhakti and vairāgya embodied by Śrī Hanumān."
  ),
  mkHp(2, "२", "तरूणारुणमुखकमलं — Fortune of Añjanā, Giver of True Life",
    "तरूणारुणमुखकमलं\nकरुणारसपूरपूरितापाङ्गम्।\nसंजीवनमाशासे\nमञ्जुलमहिमानमञ्जनाभाग्यम्।।2।।",
    "taruṇāruṇa-mukha-kamalaṁ\nkaruṇā-rasa-pūra-pūritāpāṅgam |\nsañjīvanam āśāse\nmañjula-mahimānam añjanā-bhāgyam || 2 ||",
    "I look to that living life-giver, the blessed fortune of Mother Añjanā—his lotus face glowing like the morning sun, his eyes brimming with floods of compassion, and his glory sweetly enchanting!",
    "विवरणम्: बालार्कवदरुणमुखं, करुणारसपूर्णनयनं, संजीवनौषधरूपं, अञ्जनायाः परं भाग्यं हनुमन्तम् आश्रये।",
    "Playful reference to the Sañjīvanī herb—Hanumān himself is the 'sañjīvanam' restoring life to broken hearts. Preserves printed 'तरूणारुण' (standard: 'तरुणारुण')."
  ),
  mkHp(3, "३", "शम्बरवैरिशरातिग — Swifter Than Kāma's Arrow, My Sole Support",
    "शम्बरवैरिशरातिग-\nमम्बुजदलविपुललोचनोदारम्।\nकम्बुगलमनिलदिष्टं\nबिम्बज्वलितोष्ठमेकमवलम्बे।।3।।",
    "śambara-vairi-śarātiga-\nm ambuja-dala-vipula-locanodāram |\nkambu-galam anila-diṣṭaṁ\nbimba-jvalitoṣṭham ekam avalambe || 3 ||",
    "I take sole refuge in that one mighty Being—swifter than Kāma's arrow, noble with wide lotus-petal eyes, conch-shaped neck, blessed by the Wind-god, and lips bright as the bimba fruit!",
    "विवरणम्: कामबाणादपि वेगवन्तं, पद्मपत्रायतलोचनं, कम्बुग्रीवं, वायुतनयं हनुमन्तमेकमवलम्बे।",
    "'Śambara-vairi' is Pradyumna/Kāmadeva—praising Hanumān's unmatched speed and purity. Preserves printed 'कम्बुगलमनिलदिष्टं' (variant: 'कम्बुगलमनिलदिष्टा')."
  ),
  mkHp(4, "४", "दूरीकृतसीतार्तिः — May Hanumān's Form Shine Ever Before Me",
    "दूरीकृतसीतार्तिः\nप्रकटीकृतरामवैभवस्फूर्तिः।\nदारितदशमुखकीर्तिः\nपुरतो मम भातु हनुमतो मूर्तिः।।4।।",
    "dūrī-kṛta-sītārtiḥ\nprakaṭī-kṛta-rāma-vaibhava-sphūrtiḥ |\ndārita-daśamukha-kīrtiḥ\npurato mama bhātu hanumato mūrtiḥ || 4 ||",
    "May the radiant form of Hanumān shine ever before me—he who banished Sītā's grief, revealed the shining glory of Śrī Rāma, and shattered the renown of ten-headed Rāvaṇa!",
    "विवरणम्: सीतायाः दुःखनाशिनी, रामवैभवप्रकाशिका, रावणकीर्तिविदारिणी हनुमतो मूर्तिः मम पुरतो भातु।",
    "Crisp triple-rhyming Āryā (sītārtiḥ / sphūrtiḥ / kīrtiḥ / mūrtiḥ)—the most widely chanted stanza of the hymn."
  ),
  mkHp(5, "५", "वानरनिकराध्यक्षं — Beholding the Fruit of the Wind-God's Tapas",
    "वानरनिकराध्यक्षं\nदानवकुलकुमुदरविकरसदृक्षम।\nदीनजनावनदीक्षं\nपवनतपःपाकपुञ्जमद्राक्षम्।।5।।",
    "vānara-nikarādhyakṣaṁ\ndānava-kula-kumuda-ravikara-sadṛśam |\ndīna-janāvana-dīkṣaṁ\npavana-tapaḥ-pāka-puñjam adrākṣam || 5 ||",
    "I have beheld him—lord of the vānara hosts, like sunbeams closing the night-lilies of the demon race, vowed to protect the humble, the very ripened harvest of the Wind-god's penance!",
    "विवरणम्: दीनजनरक्षणदीक्षितं, राक्षससंहारकं, वायुदेवस्य तपःफलरूपं हनुमन्तमहम् अपश्यम्।",
    "Poetic metaphor: as sunbeams make night-blooming water-lilies (kumuda) fold shut, Hanumān quells the demons. Preserves printed 'सदृक्षम' (standard: 'सदृशम्')."
  ),
  mkHp(6, "६", "एतत्पवनसुतस्य — Phalaśruti: Gaining Supreme Rāma-Bhakti",
    "एतत्पवनसुतस्य\nस्तोत्रं यः पठति पञ्चरत्नाख्यम।\nचिरमिह निखिलान्भोगा-\nन्भुङ्क्त्वा श्रीरामभक्तिभाग्भवति।।6।।",
    "etat pavana-sutasya\nstotraṁ yaḥ paṭhati pañcaratnākhyam |\nciram iha nikhilān bhogā-\nn bhuṅktvā śrī-rāma-bhakti-bhāg bhavati || 6 ||",
    "Whoever recites this five-jewel hymn to the Son of the Wind enjoys all auspicious blessings long in this world and attains supreme devotion to Śrī Rāma!",
    "विवरणम्: हनुमत्पञ्चरत्नपाठेन इहलोके सकलभोगसंपदं, अन्ते परमां श्रीरामभक्तिं च लभते।",
    "Concluding phalaśruti promising the highest crown of Hanumān's grace: unwavering Rāma-bhakti. Preserves printed 'पञ्चरत्नाख्यम'."
  ),
];

export const HANUMATPANCARATNAM_VERSES: GranthaVerse[] = rawVerses.map((v, idx) =>
  idx === rawVerses.length - 1
    ? { ...v, bhashyaExtract: `${v.bhashyaExtract}\n\n${HANUMATPANCARATNAM_COLOPHON}` }
    : v
);

export const HANUMATPANCARATNAM_GRANTHA: TextEntry = {
  id: "hanumatpancaratnam",
  title: "Hanumatpañcaratnam",
  transliteratedTitle:
    "Hanumatpañcaratnam (हनुमत्पञ्चरत्नम् — श्रीमच्छङ्करभगवत्पूज्यपादविरचितम्)",
  author: "Śrīmad Ādi Śaṅkarācārya (श्रीमच्छङ्करभगवत्पूज्यपादः)",
  century: "8th Century CE",
  school: "Advaita Vedānta (Kevalādvaita — Śaṅkara Paramparā)",
  paramparaId: "advaita",
  schoolTag: "Stotra / Pañcaratnam",
  foundationalText:
    "Classic Five-Jewel Hymn (+ Phalaśruti) to Śrī Hanumān in Lilting Āryā Metre",
  totalVersesOrSutras: "6 Classical Āryā Ślokas (5 + Phalaśruti)",
  language: "Classical Philosophical Sanskrit (संस्कृतम्)",
  scriptStyle: "Āryā Metre (Mātrā-vṛtta)",
  description:
    "Śrī Hanumatpañcaratnam (5 verses + phalaśruti) is a sparkling five-jewel hymn in musical Āryā metre traditionally attributed to Śrīmad Ādi Śaṅkarācārya. It portrays Śrī Hanumān as the desire-free paragon of Rāma-bhakti thrilled with tears of joy (v. 1), the living Sañjīvanī and blessing of Añjanā (v. 2), swifter than desire's arrow and sole refuge (v. 3), the reliever of Sītā's grief who shattered Rāvaṇa's pride (v. 4), and the ripened harvest of the Wind-god's penance (v. 5), crowning recitation with unwavering devotion to Śrī Rāma (v. 6).",
  refutationsDet:
    "Refutes worldly desire (vītākhila-viṣayeccha), arrogance (daśamukha-kīrti), and fear in the face of adversity.",
  supportsDet:
    "Vairāgya, niṣkāma Rāma-bhakti, compassionate service (dīna-janāvana-dīkṣā), and unwavering surrender.",
  chapters: [
    {
      id: "hnmp-ch1",
      chapterTitle: "Hanumatpañcaratnam — Complete Five-Jewel Hymn (Verses 1–6)",
      chapterTitleSanskrit: "हनुमत्पञ्चरत्नम् — सम्पूर्णम् (श्लोकाः १–६)",
      summary:
        "Complete 5-verse Pañcaratnam plus phalaśruti praising Śrī Hanumān's dispassion, compassion, might, and devotion to Śrī Rāma.",
      verses: HANUMATPANCARATNAM_VERSES,
    },
  ],
};
