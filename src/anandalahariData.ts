import { TextEntry, GranthaVerse } from "./types";

export const ANANDALAHARI_COLOPHON =
  "इति श्रीमत्परमहंसपरिव्राजकाचार्यस्य श्रीगोविन्दभगवत्पूज्यपादशिष्यस्य श्रीमच्छङ्करभगवतः कृतौ श्रीआनन्दलहरी (विंशतिश्लोकी) सम्पूर्णा ॥";

const A_BH = (id: string, mulaExtract: string, englishExplanation: string) => [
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

const mkAl = (
  n: number,
  devNum: string,
  title: string,
  mulaSanskrit: string,
  mulaIast: string,
  englishTranslation: string,
  bhashyaExtract: string,
  commentaryNotes: string
): GranthaVerse => ({
  id: `anlh-${n}`,
  number: `श्लोक ${devNum}`,
  title,
  mulaSanskrit,
  mulaIast,
  padaccheda: mulaSanskrit.replace(/\n/g, " ").replace(/।।\d+।?।?/g, "").replace(/[।,]/g, "").trim(),
  anvaya: mulaSanskrit.replace(/\n/g, " ").replace(/।।\d+।?।?/g, "।").trim(),
  bhashyaExtract,
  englishTranslation,
  commentaryNotes,
  bhashyas: A_BH(`anlh-bh-${n}`, bhashyaExtract, commentaryNotes),
});

const rawVerses: GranthaVerse[] = [
  mkAl(1, "१", "भवानि स्तोतुं त्वाम् — Beyond the Praise of Brahmā, Śiva, Skanda & Ādiśeṣa",
    "भवानि स्तोतुं त्वां प्रभवति चतुर्भिर्न वदनैः\nप्रजानामीशानस्त्रिपुरमथनः पञ्चभिरपि।\nन षड्भिः सेनानीर्दशशतमुखैरप्यहिपति-\nस्तदान्येषां केषां कथय कथमस्मिन्नवसरः।।1।।",
    "bhavāni stotuṁ tvāṁ prabhavati caturbhir na vadanaiḥ\nprajānām īśānas tripuramathanaḥ pañcabhir api |\nna ṣaḍbhiḥ senānīr daśa-śata-mukhair apy ahipati-\ns tad anyeṣāṁ keṣāṁ kathaya katham asminn avasaraḥ || 1 ||",
    "O Bhavānī! Brahmā cannot adequately praise Thee with four mouths, nor Śiva with five, nor Skanda with six, nor even Ādiśeṣa with a thousand! Tell me then, how can ordinary beings ever hope to succeed in this?",
    "विवरणम्: चतुर्मुख-पञ्चमुख-षण्मुख-सहस्रमुखैरपि ब्रह्मादिभिः स्तोतुमशक्यायाः देव्याः अवाङ्मनसगोचरत्वम् आविष्करोति।",
    "Opening Śikhariṇī stanza of the standalone 20-verse Ānandalaharī (distinct from the 41-verse Part I of Saundaryalaharī), establishing the ineffable grandeur of Mother Bhavānī."
  ),
  mkAl(2, "२", "घृतक्षीरद्राक्षा — Her Beauty Known Only to Paramaśiva's Eye",
    "घृतक्षीरद्राक्षामधुमधुरिमा कैरपि पदै-\nर्विशिष्यानाख्येयो भवति रसनामात्रविषयः।\nतथा ते सौन्दर्यं परमशिवदृङ्मात्रविषयः\nकथंकारं ब्रूमः सकलनिगमागोचरगुणे।।2।।",
    "ghṛta-kṣīra-drākṣā-madhu-madhurimā kair api padai-\nr viśiṣyānākhyeyo bhavati rasanā-mātra-viṣayaḥ |\ntathā te saundaryaṁ paramaśiva-dṛṅ-mātra-viṣayaḥ\nkathaṅkāraṁ brūmaḥ sakala-nigamāgocara-guṇe || 2 ||",
    "Just as the distinct sweetness of ghee, milk, grape, and honey cannot be described in words—being known solely to the tongue—so Thy beauty is known solely to the gaze of Paramaśiva! How can we describe it, O Thou whose virtues transcend all the Vedas?",
    "विवरणम्: यथा घृतादीनां मधुरिमा रसनामात्रवेद्यः, तथा ते सौन्दर्यं परमशिवदृङ्मात्रवेद्यम्।",
    "A classic Advaita-aesthetic analogy: direct experience (svānubhūti) surpasses verbal categorization."
  ),
  mkAl(3, "३", "मुखे ते ताम्बूलं — Unceasing Meditation on Lovely Gaurī",
    "मुखे ते ताम्बूलं नयनयुगले कज्जलकला\nललाटे काश्मीरं विलसति गले मौक्तिकलता।\nस्फुरत्काञ्ची शाटी पृथुकटितटे हाटकमयी\nभजामि त्वां गौरीं नगपतिकिशोरीमविरतम्।।3।।",
    "mukhe te tāmbūlaṁ nayana-yugale kajjala-kalā\nlalāṭe kāśmīraṁ vilasati gale mauktika-latā |\nsphurat-kāñcī śāṭī pṛthu-kaṭi-taṭe hāṭakamayī\nbhajāmi tvāṁ gaurīṁ nagapati-kiśorīm aviratam || 3 ||",
    "Fragrant tāmbūla graces Thy lips, delicate collyrium Thy twin eyes, saffron tilaka Thy brow, a pearl strand Thy neck, and a bright golden-bordered silk saree with gleaming girdle Thy waist—ceaselessly I worship Thee, O Gaurī, youthful Daughter of the Mountain King!",
    "विवरणम्: ताम्बूल-कज्जल-काश्मीर-मुक्ताहार-हाटककाञ्चीशोभितां गौरीम् अविरतं भजामि।",
    "Vivid devotional dhyāna picture in crisp Śikhariṇī rhythm."
  ),
  mkAl(4, "४", "विराजन्मन्दार — Victory of Devī Mātaṅgī, Beloved of Śambhu",
    "विराजन्मन्दारद्रुमकुसुमहारस्तनतटी-\nनदद्वीणानादश्रवणविलसत्कुण्डलगुणा।\nनताङ्गी मातङ्गी रुचिरगतिभङ्गी भगवती\nसती शंभोरम्भोरुहचटुलचक्षुर्विजयते।।4।।",
    "virājan-mandāra-druma-kusuma-hāra-stana-taṭī-\nnadad-vīṇā-nāda-śravaṇa-vilasat-kuṇḍala-guṇā |\nnatāṅgī mātaṅgī rucira-gati-bhaṅgī bhagavatī\nsatī śaṁbhor ambhoruha-caṭula-cakṣur vijayate || 4 ||",
    "Victorious is Goddess Mātaṅgī, virtuous Consort of Śambhu—lotus-eyed, gracefully bent, walking in charming cadence, wearing mandāra-blossom garlands, Her jeweled earrings gleaming as She listens to the sweet music of Her singing vīṇā!",
    "विवरणम्: मन्दारकुसुमहारशोभिता वीणानादरसिका लोललोचना मातङ्गी भगवती विजयते।",
    "Celebrates the musical Rājaśyāmalā / Mātaṅgī aspect of Mother Tripurasundarī."
  ),
  mkAl(5, "५", "नवीनार्कभ्राजन् — Prayer to Aparṇā for Boundless Bliss",
    "नवीनार्कभ्राजन्मणिकनकभूषापरिकरै-\nर्वृताङ्गी सारङ्गीरुचिरनयनाङ्गीकृतशिवा।\nतटित्पीता पीताम्बरललितमञ्जीरसुभगा\nममापर्णा पूर्णा निरवधिसुखैरस्तु सुमुखी।।5।।",
    "navīnārka-bhrājan-maṇi-kanaka-bhūṣā-parikarai-\nr vṛtāṅgī sāraṅgī-rucira-nayanāṅgīkṛta-śivā |\ntaṭit-pītā pītāmbara-lalita-mañjīra-subhagā\nmamāparṇā pūrṇā niravadhi-sukhair astu sumukhī || 5 ||",
    "Decked in gold and gems bright as the rising sun, doe-eyed, having accepted Śiva as Her own, golden as lightning in yellow silk and lovely anklets—may Aparṇā, full with boundless bliss, ever turn Her gracious face toward me!",
    "विवरणम्: नूतनार्कतेजोमयभूषणा पीताम्बरसुभगा पूर्णा अपर्णा निरवधिसुखैः मयि सुमुखी भवतु।",
    "Charming alliteration and internal rhyme ('sāraṅgī... aṅgīkṛta', 'taṭit-pītā pītāmbara', 'aparnā pūrṇā')."
  ),
  mkAl(6, "६", "हिमाद्रेः संभूता — The Creeper of Consciousness-Bliss",
    "हिमाद्रेः संभूता सुललितकरैः पल्लवयुता\nसुपुष्पा मुक्ताभिर्भ्रमरकलिता चालकभरैः।\nकृतस्थाणुस्थाना कुचफलनता सूक्तिसरसा\nरुजां हन्त्री गन्त्री विलसति चिदानन्दलतिका।।6।।",
    "himādreḥ saṁbhūtā sulalita-karaiḥ pallava-yutā\nsupuṣpā muktābhir bhramara-kalitā cālaka-bharaiḥ |\nkṛta-sthāṇu-sthānā kuca-phala-natā sūkti-sarasā\nrujāṁ hantrī gantrī vilasati cid-ānanda-latikā || 6 ||",
    "Sprung from the Himālaya, blossoming with tender-hand shoots, flowered with pearls, visited by dark-curl bees, twining around the pillar of Śiva, sweet with nectarous speech, destroyer of all maladies—shines forth the luminous Creeper of Consciousness-Bliss!",
    "विवरणम्: पार्वतीं चिदानन्दलतिकारूपेण रूपयित्वा सर्वदुःखहन्त्रीं स्तौति।",
    "Extended rūpaka (metaphor) comparing Pārvatī to a heavenly kalpa-latikā twined around Sthāṇu (both 'tree-trunk' and 'Lord Śiva')."
  ),
  mkAl(7, "७", "सपर्णामाकीर्णां — Aparṇā Alone Yields Kaivalya",
    "सपर्णामाकीर्णां कतिपयगुणैः सादरमिह\nश्रयन्त्यन्ये वल्लीं मम तु मतिरेवं विलसति।\nअपर्णैका सेव्या जगति सकलैर्यत्परिवृतः\nपुराणोऽपि स्थाणुः फलति किल कैवल्यपदवीम्।।7।।",
    "saparṇām ākīrṇāṁ katipaya-guṇaiḥ sādaram iha\nśrayanty anye vallīṁ mama tu matir evaṁ vilasati |\naparṇaikā sevyā jagati sakalair yat-parivṛtaḥ\npurāṇo 'pi sthāṇuḥ phalati kila kaivalya-padavīm || 7 ||",
    "Others here reverently cling to leafy creepers boasting a few merits; yet my mind sees clearly that Aparṇā ('the leafless one') alone should be worshipped by all—embraced by whom even the ancient bare stump Sthāṇu bears the supreme fruit of Kaivalya (liberation)!",
    "विवरणम्: अन्यवल्लीः विहाय अपर्णैव सेव्या, यस्याः संगत्या पुराणः स्थाणुरपि (शिवोऽपि) कैवल्यफलं ददाति।",
    "Brilliant śleṣa (double meaning): a 'leafless' creeper makes a withered trunk ('sthāṇu') yield the fruit of absolute freedom ('kaivalya')."
  ),
  mkAl(8, "८", "विधात्री धर्माणां — Source of the Four Puruṣārthas & Veda-Mother",
    "विधात्री धर्माणां त्वमसि सकलाम्नायजननी\nत्वमर्थानां मूलं धनदनमनीयाङ्घ्रिकमले।\nत्वमादिः कामानां जननि कृतकन्दर्पविजये\nसतां मुक्तेर्बीजं त्वमसि परमब्रह्ममहिषी।।8।।",
    "vidhātrī dharmāṇāṁ tvam asi sakalāmnāya-jananī\ntvam arthānāṁ mūlaṁ dhanada-namanīyāṅghri-kamale |\ntvam ādiḥ kāmānāṁ janani kṛta-kandarpa-vijaye\nsatāṁ mukter bījaṁ tvam asi parabrahma-mahiṣī || 8 ||",
    "Mother of all the Vedas, Thou art the ordainer of Dharma; Thou art the root of Artha, O Thou whose lotus feet Kubera worships; Thou art the source of Kāma, O Conqueror of Cupid; and O Queen of Parabrahman, Thou art the very seed of Mokṣa for the noble!",
    "विवरणम्: धर्मार्थकाममोक्षरूपचतुर्विधपुरुषार्थप्रदात्रीं वेदजननीं परमब्रह्ममहिषीं स्तौति।",
    "Hails the Goddess as the sole fountainhead of all four puruṣārthas (dharma, artha, kāma, mokṣa)."
  ),
  mkAl(9, "९", "प्रभूता भक्तिस्ते — Mercy Like the Rain-Cloud to the Cātaka",
    "प्रभूता भक्तिस्ते यदपि न ममालोलमनस-\nस्त्वया तु श्रीमत्या सदयमवलोक्योऽहमधुना।\nपयोदः पानीयं दिशति मधुरं चातकमुखे\nभृशं शङ्के कैर्वा विधिभिरनुनीता मम मतिः।।9।।",
    "prabhūtā bhaktis te yad api na mamālola-manasa-\ns tvayā tu śrīmatyā sadayam avalokyo 'ham adhunā |\npayodaḥ pānīyaṁ diśati madhuraṁ cātaka-mukhe\nbhṛśaṁ śaṅke kair vā vidhibhir anunītā mama matiḥ || 9 ||",
    "Even though my restless mind lacks abundant devotion to Thee, do Thou still gaze upon me mercifully now, O Glorious One! For the rain-cloud pours sweet water into the thirsty cātaka's beak effortlessly—by what unknown grace does my mind turn to Thee!",
    "विवरणम्: भक्तिहीनस्यापि मयि कृपां कुरु; यथा मेघः अयाचितेऽपि चातकाय जलं ददाति।",
    "Classic bhakti image of unmerited grace (nirhetuka-kṛpā) compared to the monsoon cloud feeding the cātaka bird."
  ),
  mkAl(10, "१०", "कृपापाङ्गालोकं — Wish-Fulfilling Creeper Grants Beyond Asking",
    "कृपापाङ्गालोकं वितर तरसा साधुचरिते\nन ते युक्तोपेक्षा मयि शरणदीक्षामुपगते।\nन चेदिष्टं दद्यादनुपदमहो कल्पलतिका\nविशेषः सामान्यैः कथमितरवल्लीपरिकरैः।।10।।",
    "kṛpāpāṅgālokaṁ vitara tarasā sādhu-carite\nna te yuktopekṣā mayi śaraṇa-dīkṣām upagate |\nna ced iṣṭaṁ dadyād anupadam aho kalpa-latikā\nviśeṣaḥ sāmānyaiḥ katham itara-vallī-parikaraiḥ || 10 ||",
    "Swiftly cast Thy merciful sidelong glance upon me, O Virtuous One! It ill befits Thee to ignore one who has taken the vow of surrender to Thee. If the wish-fulfilling creeper did not grant every wish immediately, how would it differ from ordinary creepers?",
    "विवरणम्: शरणागते मयि उपेक्षा न युक्ता; कल्पलता सामान्यवल्लीभ्यो भिन्ना सद्यः फलदात्री हि।",
    "Tender, playful logic of surrender (prapatti) appealing directly to Her reputation as the divine Kalpalatikā."
  ),
  mkAl(11, "११", "महान्तं विश्वासं — Mother of Gaṇeśa, My Sole Refuge",
    "महान्तं विश्वासं तव चरणपङ्केरुहयुगे\nनिधायान्यन्नैवाश्रितमिह मया दैवतमुमे।\nतथापि त्वच्चेतो यदि मयि न जायेत सदयं\nनिरालम्बो लम्बोदरजननि कं यामि शरणम्।।11।।",
    "mahāntaṁ viśvāsaṁ tava caraṇa-paṅkeruha-yuge\nnidhāyānyan naivāśritam iha mayā daivatam ume |\ntathāpi tvac-ceto yadi mayi na jāyeta sadayaṁ\nnirālambo lambodara-janani kaṁ yāmi śaraṇam || 11 ||",
    "Placing supreme faith in Thy pair of lotus feet, I have taken refuge in no other deity, O Umā! Even then, if Thy heart should not grow merciful toward me, helpless as I am, O Mother of Lambodara, to whom else can I turn for refuge?",
    "विवरणम्: अन्यदैवतनिराशेन मया तव चरणौ आश्रितौ; हे लम्बोदरजननि, त्वयि अकृपणायां का मे गतिः?",
    "Classic ananya-śaraṇāgati verse (unwavering single-pointed refuge), echoing 'tvayy akṛpāyāṁ kā gatiḥ'."
  ),
  mkAl(12, "१२", "अयः स्पर्शे लग्नं — Iron Turned to Gold & Street-Water Made Gaṅgā",
    "अयः स्पर्शे लग्नं सपदि लभते हेमपदवीं\nयथा रथ्यापाथः शुचि भवति गङ्गौघमिलितम्।\nतथा तत्तत्पापैरतिमलिनमन्तर्मम यदि\nत्वयि प्रेम्णा सक्तं कथमिव न जायेत विमलम्।।12।।",
    "ayaḥ sparśe lagnaṁ sapadi labhate hema-padavīṁ\nyathā rathyā-pāthaḥ śuci bhavati gaṅgaugha-militam |\ntathā tat-tat-pāpair ati-malinam antar mama yadi\ntvayi premṇā saktaṁ katham iva na jāyeta vimalam || 12 ||",
    "Just as iron touching the philosopher's stone instantly becomes gold, and street-water merging with the Gaṅgā becomes pure—so how could my sin-stained heart fail to become spotless once attached to Thee in love?",
    "विवरणम्: स्पर्शमणि-गङ्गाजलन्यायाभ्यां देव्याः प्रेमासक्त्याः पावनत्वमवबोधयति।",
    "Uses the two beloved Advaita-bhakti analogies of sparśamaṇi (touchstone) and rathyāpāthaḥ (street runoff joining the Gaṅgā)."
  ),
  mkAl(13, "१३", "त्वदन्यस्मादिच्छा — Giving Beyond Even the Wishes of the Ignorant",
    "त्वदन्यस्मादिच्छाविषयफललाभे न नियम-\nस्त्वमज्ञानामिच्छाधिकमपि समर्था वितरणे।\nइति प्राहुः प्राञ्चः कमलभवनाद्यास्त्वयि मन-\nस्त्वदासक्तं नक्तंदिवमुचितमीशानि कुरु तत्।।13।।",
    "tvad-anyasmād icchā-viṣaya-phala-lābhe na niyama-\ns tvam ajñānām icchādhikam api samarthā vitaraṇe |\niti prāhuḥ prāñcaḥ kamala-bhavanādyās tvayi mana-\ns tvad-āsaktaṁ naktaṁ-divam ucitam īśāni kuru tat || 13 ||",
    "From any other deity, obtaining one's wish is uncertain; yet Thou art able to bestow even more than the ignorant ask! So say the ancient masters headed by Brahmā. Do Thou then make my mind cling to Thee day and night, O Īśānī!",
    "विवरणम्: अज्ञानामिच्छाधिकमपि दातुं समर्था त्वं मम मनः अहर्निशं त्वयि आसक्तं कुरु।",
    "Shifts prayer from worldly wish-fulfillment to unceasing devotion ('tvad-āsaktaṁ naktaṁ-divam')."
  ),
  mkAl(14, "१४", "स्फुरन्नानारत्न — Victory of the Jewel Palace of the Queen of Three Worlds",
    "स्फुरन्नानारत्नस्फटिकमयभित्तिप्रतिफल-\nत्त्वदाकारं चञ्चच्छशधरकलासौधशिखरम्।\nमुकुन्दब्रह्मेन्द्रप्रभृतिपरिवारं विजयते\nतवागारं रम्यं त्रिभुवनमहाराजगृहिणि।।14।।",
    "sphuran-nānā-ratna-sphaṭikamaya-bhitti-pratiphala-\nt tvad-ākāraṁ cañcac-chaśadhara-kalā-saudha-śikharam |\nmukunda-brahmendra-prabhṛti-parivāraṁ vijayate\ntavāgāraṁ ramyaṁ tribhuvana-mahārāja-gṛhiṇi || 14 ||",
    "Victorious is Thy lovely palace, O Empress of the Three Worlds—where Thy image reflects on walls of gleaming gem and crystal, crescent-moon light dances on its turrets, and Viṣṇu, Brahmā, and Indra form Thy courtly retinue!",
    "विवरणम्: स्फटिकभित्तिप्रतिफलितत्वदाकारं ब्रह्मेन्द्रादिसेवितं तव दिव्यगृहं विजयते।",
    "Radiant architectural meditation crowning the royal sovereignty of the Mother."
  ),
  mkAl(15, "१५", "निवासः कैलासे — Her Matchless Fortune & Majesty",
    "निवासः कैलासे विधिशतमखाद्याः स्तुतिकराः\nकुटुम्बं त्रैलोक्यं कृतकरपुटः सिद्धिनिकरः।\nमहेशः प्राणेशस्तदवनिधराधीशतनये\nन ते सौभाग्यस्य क्वचिदपि मनागस्ति तुलना।।15।।",
    "nivāsaḥ kailāse vidhi-śatamakhādyāḥ stuti-karāḥ\nkuṭumbaṁ trailokyaṁ kṛta-kara-puṭaḥ siddhi-nikaraḥ |\nmaheśaḥ prāṇeśas tad avanidharādhīśa-tanaye\nna te saubhāgyasya kvacid api manāg asti tulanā || 15 ||",
    "Kailāsa is Thy dwelling, Brahmā and Indra sing Thy praise, the three worlds are Thy family, all siddhis stand with folded palms, and Maheśvara Himself is the Lord of Thy life! O Daughter of the Mountain King, nowhere is there even the slightest match for Thy good fortune!",
    "विवरणम्: कैलासवास-त्रैलोक्यकुटुम्ब-महेशप्राणेशत्वादिभिः तव सौभाग्यं निरुपमम्।",
    "Playful, affectionate inventory of the Mother's cosmic household (cf. verse 16)."
  ),
  mkAl(16, "१६", "वृषो वृद्धो यानं — Śiva's Greatness Is Entirely Her Saubhāgya",
    "वृषो वृद्धो यानं विषमशनमाशा निवसनं\nश्मशानं क्रीडाभूर्भुजगनिवहो भूषणविधिः।\nसमग्रा सामग्री जगति विदितैव स्मररिपो-\nर्यदेतस्यैश्वर्यं तव जननि सौभाग्यमहिमा।।16।।",
    "vṛṣo vṛddho yānaṁ viṣam aśanam āśā nivasanam\nśmaśānaṁ krīḍā-bhūr bhujaga-nivaho bhūṣaṇa-vidhiḥ |\nsamagrā sāmagrī jagati viditaiva smara-ripo-\nr yad etasyaiśvaryaṁ tava janani saubhāgya-mahimā || 16 ||",
    "An old bull for mount, poison for food, the directions for clothes, the cremation ground for playground, and tangled snakes for ornaments—Śiva's whole worldly estate is famous enough! O Mother, all His majesty is purely the glory of Thy blessed auspiciousness!",
    "विवरणम्: अकिञ्चनस्यापि शिवस्य यदैश्वर्यं तत्सर्वं केवलं तव सौभाग्यमहिमा।",
    "One of the wittiest and most beloved stanzas in Sanskrit stotra literature (also echoed in Saundaryalaharī / Śivānandalaharī tradition)."
  ),
  mkAl(17, "१७", "अशेषब्रह्माण्ड — Her Grace Turned Śiva's Destruction Into Compassion",
    "अशेषब्रह्माण्डप्रलयविधिनैसर्गिकमतिः\nश्मशानेष्वासीनः कृतभसितलेपः पशुपतिः।\nदधौ कण्ठे हालाहलमखिलभूगोलकृपया\nभवत्याः संगत्या फलमिति च कल्याणि कलये।।17।।",
    "aśeṣa-brahmāṇḍa-pralaya-vidhi-naisargika-matiḥ\nśmaśāneṣv āsīnaḥ kṛta-bhasita-lepaḥ paśupatiḥ |\ndadhau kaṇṭhe hālā-halam akhila-bhūgola-kṛpayā\nbhavatyāḥ saṅgatyā phalam iti ca kalyāṇi kalaye || 17 ||",
    "O Auspicious One! That Paśupati—whose very nature is cosmic dissolution, ash-smeared and seated in cremation grounds—held the deadly halāhala poison in His throat out of pity for the whole world, I deem to be the fruit of His union with Thee!",
    "विवरणम्: प्रलयकरोऽपि पशुपतिः लोकरक्षाय हालाहलं कण्ठे दधौ; इदं तव संगतेरेव फलम्।",
    "Poetic theology portraying Śiva's world-saving compassion (hālāhala-dhāraṇa) as the sweet fruit of union with Bhavānī."
  ),
  mkAl(18, "१८", "त्वदीयं सौन्दर्यं — Gaṅgā Melted Into Water Beholding Her Beauty",
    "त्वदीयं सौन्दर्यं निरतिशयमालोक्य परया\nभियैवासीद्गङ्गा जलमयतनुः शैलतनये।\nतदेतस्यास्तस्माद्वदनकमलं वीक्ष्य कृपया\nप्रतिष्ठामातन्वन्निजशिरसि वासेन गिरिशः।।18।।",
    "tvadīyaṁ saundaryaṁ niratiśayam ālokya parayā\nbhiyaivāsīd gaṅgā jalamaya-tanuḥ śaila-tanaye |\ntad etasyās tasmād vadana-kamalaṁ vīkṣya kṛpayā\npratiṣṭhām ātanvan nija-śirasi vāsena giriśaḥ || 18 ||",
    "Beholding Thy peerless beauty, O Daughter of the Mountain, Gaṅgā dissolved into water from sheer awe! Then, seeing her downcast lotus face, merciful Giriśa restored her honor by giving her a home upon His own head!",
    "विवरणम्: तव निरतिशयसौन्दर्यदर्शनेन गङ्गा जलीभूता; तां कृपया शिवः स्वशिरसि अस्थापयत्।",
    "Charming utprekṣā imagining why Gaṅgā flows as liquid and dwells upon Śiva's matted crest."
  ),
  mkAl(19, "१९", "विशालश्रीखण्ड — Brahmā Creates Celestial Beauties From Her Bath-Water",
    "विशालश्रीखण्डद्रवमृगमदाकीर्णघुसृण-\nप्रसूनव्यामिश्रं भगवति तवाभ्यङ्गसलिलम्।\nसमादाय स्रष्टा चलितपदपांसून्निजकरैः\nसमाधत्ते सृष्टिं विबुधपुरपङ्केरुहदृशाम्।।19।।",
    "viśāla-śrīkhaṇḍa-drava-mṛgamadākīrṇa-ghusṛṇa-\nprasūna-vyāmiśraṁ bhagavati tavābhyaṅga-salilam |\nsamādāya sraṣṭā calita-pada-pāṁsūn nija-karaiḥ\nsamādhatte sṛṣṭiṁ vibudha-pura-paṅkeruha-dṛśām || 19 ||",
    "O Goddess, gathering in his hands Thy fragrant bath-water mingled with sandalwood, musk, saffron, and flower petals—along with the dust brushed from Thy feet—Brahmā fashions the lotus-eyed beauties of heaven!",
    "विवरणम्: चन्दन-कस्तूरी-कुङ्कुममिश्रितं तवाभ्यङ्गसलिलं पादपांसुं चादाय ब्रह्मा देवस्त्रीः सृजति।",
    "Hyperbolic aesthetic praise (atiśayokti) linking even the Mother's bath-water to heavenly beauty."
  ),
  mkAl(20, "२०", "वसन्ते सानन्दे — Meditation in the Lotus Lake Removing All Fever",
    "वसन्ते सानन्दे कुसुमितलताभिः परिवृते\nस्फुरन्नानापद्मे सरसि कलहंसालिसुभगे।\nसखीभिः खेलन्तीं मलयपवनान्दोलितजले\nस्मरेद्यस्त्वां तस्य ज्वरजनितपीडापसरति।।20।।",
    "vasante sānande kusumita-latābhiḥ parivṛte\nsphuran-nānā-padme sarasi kalahaṁsāli-subhage |\nsakhībhiḥ khelantīṁ malaya-pavanāndolita-jale\nsmared yas tvāṁ tasya jvara-janita-pīḍāpasarati || 20 ||",
    "In joyful spring, ringed by blooming creepers, amidst a lake bright with varied lotuses and graceful swans whose waters ripple in the cool Malaya breeze—whoever remembers Thee sporting there with Thy companions is swiftly freed from all fever and torment!",
    "विवरणम्: वसन्ते पद्मसरोवरे सखीभिः खेलन्तीं देवीं स्मरतः ताप-ज्वरपीडा अपसरति।",
    "Serene closing dhyāna-phalaśruti verse of the 20-verse Ānandalaharī, cooling both bodily fever and the threefold torment (tāpatraya)."
  ),
];

export const ANANDALAHARI_VERSES: GranthaVerse[] = rawVerses.map((v, idx) =>
  idx === rawVerses.length - 1
    ? { ...v, bhashyaExtract: `${v.bhashyaExtract}\n\n${ANANDALAHARI_COLOPHON}` }
    : v
);

export const ANANDALAHARI_GRANTHA: TextEntry = {
  id: "anandalahari",
  title: "Ānandalaharī",
  transliteratedTitle:
    "Ānandalaharī (आनन्दलहरी — विंशतिश्लोकी, श्रीमच्छङ्करभगवत्पूज्यपादविरचितम्)",
  author: "Śrīmad Ādi Śaṅkarācārya (श्रीमच्छङ्करभगवत्पूज्यपादः)",
  century: "8th Century CE",
  school: "Advaita Vedānta (Kevalādvaita — Śaṅkara Paramparā)",
  paramparaId: "advaita",
  schoolTag: "Stotra / Laharī",
  foundationalText:
    "Standalone 20-Verse Hymn in Śikhariṇī Metre ('Bhavāni stotuṁ tvāṁ...') — Distinct from Part I of Saundaryalaharī",
  totalVersesOrSutras: "20 Classical Śikhariṇī Ślokas",
  language: "Classical Philosophical Sanskrit (संस्कृतम्)",
  scriptStyle: "Śikhariṇī Metre (17 syllables per pāda)",
  description:
    "This standalone 20-verse Śrī Ānandalaharī ('Wave of Bliss', opening 'Bhavāni stotuṁ tvāṁ prabhavati...') is a celebrated devotional-poetic hymn in Śikhariṇī metre traditionally attributed to Śrīmad Ādi Śaṅkarācārya, distinct from the 41-verse Ānandalaharī forming Part I of Saundaryalaharī. It moves effortlessly from awe at Her ineffability (vv. 1–2), luminous visualizations of Gaurī, Mātaṅgī, and Aparṇā (vv. 3–7), Her role as source of the four puruṣārthas (v. 8), tender pleas of unconditioned surrender (vv. 9–13), witty praise of how Her grace enriches ash-smeared Śiva and turns Gaṅgā into water (vv. 14–19), to a cool, healing spring-lake meditation banishing every fever and sorrow (v. 20).",
  refutationsDet:
    "Refutes reliance on lesser pursuits over Aparṇā (v. 7), doubt in divine mercy toward the imperfect devotee (vv. 9–12), and verbal reductionism of divine beauty (vv. 1–2).",
  supportsDet:
    "Nirhetuka-kṛpā (unconditioned grace), ananya-śaraṇāgati (sole refuge), Advaita-bhakti synthesis, puruṣārtha-samanvaya, and healing meditative visualization.",
  chapters: [
    {
      id: "anlh-ch1",
      chapterTitle: "Ānandalaharī — Complete Twenty-Verse Hymn (Verses 1–20)",
      chapterTitleSanskrit: "आनन्दलहरी — सम्पूर्णा विंशतिश्लोकी (श्लोकाः १–२०)",
      summary:
        "Complete standalone 20-verse Śikhariṇī hymn praising Mother Bhavānī's ineffable beauty, grace, sovereignty over the puruṣārthas, and healing spring-lake meditation.",
      verses: ANANDALAHARI_VERSES,
    },
  ],
};
