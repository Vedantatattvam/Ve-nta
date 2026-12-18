import { TextEntry, GranthaVerse } from "./types";

export const BHAGAVANMANASAPUJA_COLOPHON =
  "इति श्रीमत्परमहंसपरिव्राजकाचार्यस्य श्रीगोविन्दभगवत्पूज्यपादशिष्यस्य श्रीमच्छङ्करभगवतः कृतौ श्रीभगवन्मानसपूजा सम्पूर्णा ॥";

const BM_BH = (id: string, mulaExtract: string, englishExplanation: string) => [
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

const mkBm = (
  n: number,
  devNum: string,
  title: string,
  mulaSanskrit: string,
  mulaIast: string,
  englishTranslation: string,
  bhashyaExtract: string,
  commentaryNotes: string
): GranthaVerse => ({
  id: `bgmp-${n}`,
  number: `श्लोक ${devNum}`,
  title,
  mulaSanskrit,
  mulaIast,
  padaccheda: mulaSanskrit.replace(/\n/g, " ").replace(/।।\d+।?।?/g, "").replace(/[।,]/g, "").trim(),
  anvaya: mulaSanskrit.replace(/\n/g, " ").replace(/।।\d+।?।?/g, "।").trim(),
  bhashyaExtract,
  englishTranslation,
  commentaryNotes,
  bhashyas: BM_BH(`bgmp-bh-${n}`, bhashyaExtract, commentaryNotes),
});

const rawVerses: GranthaVerse[] = [
  mkBm(1, "१", "हृदम्भोजे कृष्णः — Opening Dhyāna of Kṛṣṇa in the Heart-Lotus",
    "हृदम्भोजे कृष्णः सजलजलदश्यामलतनुः\nसरोजाक्षः स्रग्वी मकुटकटकाद्याभरणवान्।\nशरद्राकानाथप्रतिमवदनः श्रीमुरलिकां\nवहन्ध्येयो गोपीगणपरिवृतः कुङ्कुमचितः।।1।।",
    "hṛd-ambhoje kṛṣṇaḥ sajala-jalada-śyāmala-tanuḥ\nsarojākṣaḥ sragvī makuṭa-kaṭakādy-ābharaṇavān |\nśarad-rākānātha-pratima-vadanaḥ śrī-muralikāṁ\nvahan dhyeyo gopī-gaṇa-parivṛtaḥ kuṅkuma-citaḥ || 1 ||",
    "Within the lotus of the heart should Śrī Kṛṣṇa be contemplated—dark-hued like a rain-filled cloud, lotus-eyed, garlanded, decked with crown and bracelets, His face serene as the autumn full moon, bearing the sacred flute, encircled by the Gopīs, and dusted with saffron!",
    "विवरणम्: हृदयपद्मे मेघश्यामं मुरलीधरं गोपीपरिवृतं श्रीकृष्णं ध्यायेत् इति मानसपूजारम्भः।",
    "Opening Śikhariṇī meditation establishing the inner sanctum (hṛd-ambhoja) for the complete mental ṣoḍaśopacāra pūjā."
  ),
  mkBm(2, "२", "पयोम्भोधेर्द्वीपात् — Āvāhana, Āsana, Pādya & Arghya",
    "पयोम्भोधेर्द्वीपान्मम हृदयमायाहि भगव-\nन्मणिव्रातभ्राजत्कनकवरपीठं भज हरे।\nसुचिह्नौ ते पादौ यदुकुलज नेनेज्मि सुजलै-\nर्गृहाणेदं दूर्वाफलजलवदर्ध्यं मुररिपो।।2।।",
    "payombhodher dvīpān mama hṛdayam āyāhi bhagava-\nn maṇi-vrāta-bhrājat-kanaka-vara-pīṭhaṁ bhaja hare |\nsucihnau te pādau yadukulaja nenejmi sujalai-\nr gṛhāṇedaṁ dūrvā-phala-jalavad arghyaṁ muraripo || 2 ||",
    "Come into my heart, O Lord, from the island in the Milk Ocean! Ascend this finest golden throne blazing with clusters of gems, O Hari! O Scion of the Yadus, I wash Thy auspiciously marked feet with pure water; O Slayer of Mura, accept this arghya offering of water, dūrvā grass, and fruit!",
    "विवरणम्: क्षीरसागरद्वीपात् आवाहनं, मणिकाञ्चनपीठं (आसनं), पाद्यम्, अर्घ्यं च क्रमेण समर्पयामि।",
    "Offers the first four upacāras: āvāhana, āsana, pādya, and arghya. Preserves user printed reading 'दूर्वाफलजलवदर्ध्यं' (standard: 'दूर्वाफलजलवदर्घ्यं')."
  ),
  mkBm(3, "३", "त्वमाचामोपेन्द्र — Ācamana, Pañcāmṛta & Sacred Bath",
    "त्वमाचामोपेन्द्र त्रिदशसरिदम्भोऽतिशिशिरं\nभजस्वेमं पञ्चामृतफलरसाप्लावमघहन्।\nद्युनद्याः कालिन्द्या अपि कनककुम्भस्थितमिदं\nजलं तेन स्नानं कुरु कुरु कुरुष्वाचमनकम्।।3।।",
    "tvam ācāmopendra tridaśa-sarid-ambho 'tiśiśiraṁ\nbhajasvemaṁ pañcāmṛta-phala-rasāplāvam aghahan |\ndyunadyāḥ kālindyā api kanaka-kumbha-sthitam idaṁ\njalaṁ tena snānaṁ kuru kuru kuruṣvācamanakam || 3 ||",
    "Sip this coolest Gaṅgā water in ācamana, O Upendra! Receive this bath of pañcāmṛta and sweet fruit-juices, O Remover of sins! Bathe in these waters of Gaṅgā and Yamunā poured from golden pitchers, and accept pure ācamana again!",
    "विवरणम्: गङ्गाजलेन आचमनं, पञ्चामृतफलरसस्नानं, गङ्गायमुनाजलस्नानं पुनराचमनं च समर्पयामि।",
    "Unites the twin sacred rivers Gaṅgā ('dyunadī') and Yamunā ('kālindī') in the mental abhiṣeka."
  ),
  mkBm(4, "४", "तटिद्वर्णे वस्त्रं — Yellow Silk, Sacred Thread, Sandal & Garland",
    "तटिद्वर्णे वस्त्रं भज विजयकान्ताधिहरण\nप्रलम्बारिभ्रातर्मृदुलमुवीतं कुरु गले।\nललाटे पाटीरं मृगमदयुतं धारय हरे\nगृहाणेदं माल्यं शतदलतुलस्यादिरचितम्।।4।।",
    "taṭid-varṇe vastraṁ bhaja vijaya-kāntādhi-haraṇa\npralambāri-bhrātar mṛdulam upavītaṁ kuru gale |\nlalāṭe pāṭīraṁ mṛgamada-yutaṁ dhāraya hare\ngṛhāṇedaṁ mālyaṁ śatadala-tulasyādi-racitam || 4 ||",
    "Wear these lightning-golden silk robes, O Reliever of Arjuna's and Draupadī's sorrow! Place this soft sacred thread around Thy neck, O Brother of Balarāma! Wear musk-blended sandalwood paste upon Thy brow, O Hari, and accept this garland woven of lotuses and tulasī!",
    "विवरणम्: पीताम्बरं, यज्ञोपवीतं, कस्तूरीचन्दनं, कमलातुलसीमाल्यं च समर्पयामि।",
    "Offers vastra, upavīta, gandha, and mālya. Preserves user printed reading 'मृदुलमुवीतं' (standard: 'मृदुलमुपवीतं')."
  ),
  mkBm(5, "५", "दशाङ्गं धूपं — Incense, Lamp, Camphor Hand-Wash & Ācamana",
    "दशाङ्गं धूपं सद्वरद चरणाग्रेऽर्पितमिदं\nमुखं दीपेनेन्दुप्रभविरजसं देव कलये।\nइमौ पाणी वाणीपतिनुत सकर्पूररजसा\nविशोध्याग्रे दत्तं सलिलमिदमाचाम नृहरे।।5।।",
    "daśāṅgaṁ dhūpaṁ sad-varada caraṇāgre 'rpitam idaṁ\nmukhaṁ dīpenendu-prabha-virajasaṁ deva kalaye |\nimau pāṇī vāṇīpati-nuta sakarpūra-rajasā\nviśodhyāgre dattaṁ salilam idam ācāma nṛhare || 5 ||",
    "O Giver of Boons, accept this ten-ingredient incense offered before Thy feet! By this lamp's glow I behold Thy spotless moon-bright face! O Thou praised by Brahmā, cleanse Thy hands with camphor powder, and sip this pure water set before Thee, O Nṛhari!",
    "विवरणम्: दशाङ्गधूपं, दीपं, कर्पूरचूर्णेन हस्तप्रक्षालनम् आचमनं च समर्पयामि।",
    "Offers dhūpa, dīpa, and preparatory hand-cleansing before the royal banquet (naivedya)."
  ),
  mkBm(6, "६", "सदा तृप्तान्नं — Six-Tasted Feast Shared With His Friends",
    "सदा तृप्तान्नं षड्रसवदखिलव्यञ्जनयुतं\nसुवर्णामत्रे गोघृतचषकयुक्ते स्थितमिदम्।\nयशोदासूनो तत्परमदययाशान सखिभिः\nप्रसादं वाञ्छद्भिः सह तदनु नीरं पिब विभो।।6।।",
    "sadā tṛptānnaṁ ṣaḍ-rasavad akhila-vyañjana-yutaṁ\nsuvarṇāmatre go-ghṛta-caṣaka-yukte sthitam idam |\nyaśodā-sūno tat parama-dayayāśāna sakhibhiḥ\nprasādaṁ vāñchadbhiḥ saha tadanu nīraṁ piba vibho || 6 ||",
    "O Son of Yaśodā, graciously partake of this satisfying rice-feast with all six tastes and varied dishes laid in golden vessels with cups of cow-ghee, sharing it with Thy friends eager for prasāda—and then drink pure cool water, O All-Pervading Lord!",
    "विवरणम्: षड्रसान्वितं नैवेद्यं सखिभिः सह कृपया स्वीकृत्य उदकं पिब इति प्रार्थना।",
    "Warm Vṛndāvana touch: Yaśodā's son eats together with His cowherd friends ('sakhibhiḥ prasādaṁ vāñchadbhiḥ saha')."
  ),
  mkBm(7, "७", "सचूर्णं ताम्बूलं — Tāmbūla, Fragrant Fruits & Jeweled Ārati",
    "सचूर्णं ताम्बूलं मुखशुचिकरं भक्षय हरे\nफलं स्वादु प्रीत्या परिमलवदास्वादय चिरम्।\nसपर्यापर्याह्यै कनकमणिजातं स्थितमिदं\nप्रदीपैरारार्ति जलधितनयाश्लिष्ट रचये।।7।।",
    "sacūrṇaṁ tāmbūlaṁ mukha-śucikaraṁ bhakṣaya hare\nphalaṁ svādu prītyā parimalavad āsvādaya ciram |\nsaparyā-paryāhyai kanaka-maṇi-jātaṁ sthitam idaṁ\npradīpair ārārti jaladhi-tanayāśliṣṭa racaye || 7 ||",
    "Enjoy spiced, mouth-refreshing tāmbūla, O Hari, and lovingly savor sweet, fragrant fruits! O Thou embraced by Lakṣmī, to fulfill Thy worship I offer these treasures of gold and gems and wave bright lamps in ārati!",
    "विवरणम्: ताम्बूलं, सुस्वादुफलानि, स्वर्णमणिदाक्षिणा, मङ्गलारार्तिं च समर्पयामि।",
    "Offers tāmbūla, phala, dakṣiṇā, and nīrājana/ārati. Preserves user printed reading 'सपर्यापर्याह्यै' (variant: 'सपर्यापर्याप्तै')."
  ),
  mkBm(8, "८", "विजातीयैः पुष्पैः — Puṣpāñjali & Fourfold Circumambulation",
    "विजातीयैः पुष्पैरतिसुरभिभिर्बिल्वतुलसी-\nयुतैश्चैमं पुष्पाञ्जलिमजित ते मूर्ध्नि निदधे।\nतव प्रादक्षिण्यक्त्रमणमघविध्वंसि रचितं\nचतुर्वारं विष्णो जनिपथगतेश्चान्तविदुषा।।8।।",
    "vijātīyaiḥ puṣpair atisurabhibhir bilva-tulasī-\nyutaiś caimaṁ puṣpāñjalim ajita te mūrdhni nidadhe |\ntava prādakṣiṇya-kramaṇam agha-vidhvaṁsi racitaṁ\ncatur-vāraṁ viṣṇo jani-patha-gateś cānta-viduṣā || 8 ||",
    "O Unconquered One, upon Thy crown I place this brimming puṣpāñjali of diverse fragrant blossoms mingled with bilva and tulasī! And seeking an end to the cycle of rebirth, O Viṣṇu, I perform four sin-destroying circumambulations around Thee!",
    "विवरणम्: बिल्वतुलसीयुतं पुष्पाञ्जलिं समर्प्य जन्मचक्रनिवृत्तये चतुर्वारं प्रदक्षिणां करोमि।",
    "Notably pairs bilva (Śaiva) with tulasī (Vaiṣṇava) in Advaita harmony! Preserves printed 'प्रादक्षिण्यक्त्रमणमघविध्वंसि' (standard: 'प्रादक्षिण्यक्रमणमघविध्वंसि')."
  ),
  mkBm(9, "९", "नमस्कारोऽष्टाङ्गः — Eight-Limb Prostration, Forgiveness & Self-Offering",
    "नमस्कारोऽष्टाङ्गः सकलदुरितध्वंसनपटुः\nकृतं नृत्यं गीतं स्तुतिरपि रमाकान्त त इयम्।\nतव प्रीत्यै भूयादहमपि च दासस्तव विभो\nकृतं छिद्रं पूर्णं कुरु कुरु नमस्तेऽस्तु भगवन्।।9।।",
    "namaskāro 'ṣṭāṅgaḥ sakala-durita-dhvaṁsana-paṭuḥ\nkṛtaṁ nṛtyaṁ gītaṁ stutir api ramākānta ta iyam |\ntava prītyai bhūyād aham api ca dāsas tava vibho\nkṛtaṁ chidraṁ pūrṇaṁ kuru kuru namas te 'stu bhagavan || 9 ||",
    "May this eight-limb prostration—potent to destroy all sins—and this dance, song, and hymn be pleasing to Thee, O Lord of Lakṣmī! I am Thy servant, O All-Pervading Lord; make whole whatever flaw I have committed! Salutations to Thee, O Bhagavān!",
    "विवरणम्: साष्टाङ्गप्रणामं, नृत्य-गीत-स्तुतीश्च समर्प्य छिद्रपूर्णतायै (अपराधक्षमायै) प्रार्थये।",
    "Graceful liturgical completion: aṣṭāṅga-namaskāra, gīta-nṛtya-stuti, dāsa-bhāva, and chidra-pūraṇa prayer."
  ),
  mkBm(10, "१०", "सदा सेव्यः कृष्णः — Closing Contemplation of Child & Flute-Bearing Kṛṣṇa",
    "सदा सेव्यः कृष्णः सजलघननीलः करतले\nदधानो दध्यन्नं तदनु नवनीतं मुरलिकाम्।\nकदाचित्कान्तानां कुचकलशपत्रालिरचना-\nसमासक्तः स्निग्धैः सह शिशुविहारं विरचयन्।।10।।",
    "sadā sevyaḥ kṛṣṇaḥ sajala-ghana-nīlaḥ karatale\ndadhāno dadhy-annaṁ tadanu navanītaṁ muralikām |\nkadācit kāntānāṁ kuca-kalaśa-patrāli-racanā-\nsamāsaktaḥ snigdhaiḥ saha śiśu-vihāraṁ viracayan || 10 ||",
    "Ever to be served is Śrī Kṛṣṇa, dark as a rain-laden cloud—holding curd-rice in His palm, then fresh butter, then His flute; now absorbed in joyful līlā with His beloveds, now sporting playfully with His affectionate childhood companions!",
    "विवरणम्: दध्यन्न-नवनीत-मुरलीधरं लीलाविहारिणं सजलघननीलं श्रीकृष्णं सदा सेवे।",
    "Serene closing dhyāna uniting Bāla-Kṛṣṇa's innocence (dadhyanna, navanīta) with the blissful līlā of Vṛndāvana."
  ),
];

export const BHAGAVANMANASAPUJA_VERSES: GranthaVerse[] = rawVerses.map((v, idx) =>
  idx === rawVerses.length - 1
    ? { ...v, bhashyaExtract: `${v.bhashyaExtract}\n\n${BHAGAVANMANASAPUJA_COLOPHON}` }
    : v
);

export const BHAGAVANMANASAPUJA_GRANTHA: TextEntry = {
  id: "bhagavanmanasapuja",
  title: "Bhagavanmānasapūjā",
  transliteratedTitle:
    "Bhagavanmānasapūjā (भगवन्मानसपूजा — श्रीमच्छङ्करभगवत्पूज्यपादविरचितम्)",
  author: "Śrīmad Ādi Śaṅkarācārya (श्रीमच्छङ्करभगवत्पूज्यपादः)",
  century: "8th Century CE",
  school: "Advaita Vedānta (Kevalādvaita — Śaṅkara Paramparā)",
  paramparaId: "advaita",
  schoolTag: "Stotra / Mānasapūjā",
  foundationalText:
    "Complete 10-Verse Mental Worship (Ṣoḍaśopacāra Mānasapūjā) of Śrī Kṛṣṇa in Śikhariṇī Metre",
  totalVersesOrSutras: "10 Classical Śikhariṇī Ślokas",
  language: "Classical Philosophical Sanskrit (संस्कृतम्)",
  scriptStyle: "Śikhariṇī Metre (17 syllables per pāda)",
  description:
    "Śrī Bhagavanmānasapūjā is an exquisite 10-verse contemplative worship hymn in Śikhariṇī metre traditionally attributed to Śrīmad Ādi Śaṅkarācārya. Beginning inside the heart-lotus (v. 1), it guides the devotee through every classical upacāra offered mentally to Śrī Kṛṣṇa: welcoming Him from the Milk Ocean to a golden gem-throne with pādya and arghya (v. 2), bathing Him in Gaṅgā, Yamunā, and pañcāmṛta (v. 3), offering yellow silk, sacred thread, musk-sandal, and lotus-tulasī garland (v. 4), incense, lamp, and camphor hand-wash (v. 5), a six-tasted feast shared with His cowherd friends (v. 6), tāmbūla, fruits, and jeweled ārati (v. 7), a bilva-tulasī puṣpāñjali and four circumambulations (v. 8), eight-limb prostration and prayer to make flaws whole (v. 9), and a serene closing contemplation of rain-cloud-dark Kṛṣṇa (v. 10).",
  refutationsDet:
    "Refutes dependence on external wealth or sectarian exclusivity (uniting bilva and tulasī in v. 8), placing pure loving interiority above material ceremony.",
  supportsDet:
    "Mānasapūjā (interiorized ṣoḍaśopacāra worship), Advaita-Vaiṣṇava harmony, dāsa-bhāva humility, and joyful Vṛndāvana dhyāna.",
  chapters: [
    {
      id: "bgmp-ch1",
      chapterTitle: "Bhagavanmānasapūjā — Complete Mental Worship (Verses 1–10)",
      chapterTitleSanskrit: "भगवन्मानसपूजा — सम्पूर्णा (श्लोकाः १–१०)",
      summary:
        "Complete 10-verse Śikhariṇī inner worship offering every sacred upacāra to Śrī Kṛṣṇa enthroned within the lotus of the heart.",
      verses: BHAGAVANMANASAPUJA_VERSES,
    },
  ],
};
