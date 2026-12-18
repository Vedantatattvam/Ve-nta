import { GranthaVerse } from "./types";

const VP_BH = (id: string, mulaExtract: string, englishExplanation: string) => [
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

const mkVp = (
  n: number,
  devNum: string,
  title: string,
  mulaSanskrit: string,
  mulaIast: string,
  englishTranslation: string,
  bhashyaExtract: string,
  commentaryNotes: string
): GranthaVerse => ({
  id: `vpdk-${n}`,
  number: `श्लोक ${devNum}`,
  title,
  mulaSanskrit,
  mulaIast,
  padaccheda: mulaSanskrit
    .replace(/\n/g, " ")
    .replace(/।।\d+।?।?/g, "")
    .replace(/[।,]/g, "")
    .trim(),
  anvaya: mulaSanskrit
    .replace(/\n/g, " ")
    .replace(/।।\d+।?।?/g, "।")
    .trim(),
  bhashyaExtract,
  englishTranslation,
  commentaryNotes,
  bhashyas: VP_BH(`vpdk-bh-${n}`, bhashyaExtract, commentaryNotes),
});

export const VISNUPADADIKESANTA_PART1: GranthaVerse[] = [
  mkVp(
    1,
    "१",
    "पाञ्चजन्यः — The Conch Pāñcajanya, Moon on a Dark Peak",
    "लक्ष्मीभर्तुर्भुजाग्रे कृतवसति सितं यस्य रूपं विशालं\nनीलाद्रेस्तुङ्गश्रृङ्गस्थितमिव रजनीनाथबिम्बं विभाति।\nपायान्नः पाञ्चजन्यः स दितिसुतकुलत्रासनैः पूरयन्स्वै-\nर्निध्वानैर्नीरदौघध्वनिपरिभवदैरम्बरं कम्बुराजः।।1।।",
    "lakṣmī-bhartur bhujāgre kṛta-vasati sitaṁ yasya rūpaṁ viśālaṁ\nnīlādres tuṅga-śṛṅga-sthitam iva rajanīnātha-bimbaṁ vibhāti |\npāyān naḥ pāñcajanyaḥ sa diti-suta-kula-trāsanaiḥ pūrayan svair\nnirdhvānair nīra-daugha-dhvani-paribhavadair ambaraṁ kambu-rājaḥ || 1 ||",
    "May that king of conches, Pāñcajanya—whose vast white form dwelling in the hand of Lakṣmī's Lord shines like the full moon perched upon the lofty crest of a dark-blue mountain, filling the sky with roars that shame thunderclouds and strike terror into the hordes of demons—protect us!",
    "विवरणम्: स्रग्धराछन्दसि विरचितस्य पादादिकेशान्तस्तोत्रस्य मङ्गलारम्भे श्रीविष्णोः पाञ्चजन्यशङ्खस्तुतिः—नीलाद्रेः श्रृङ्गे स्थितचन्द्रबिम्बवत्।",
    "Opens the grand Sragdharā sequence by invoking Viṣṇu's five weapons (āyudhas) before moving upward from the feet to the crown. Preserves printed 'श्रृङ्ग' and 'र्निध्वानैर्' (standard: 'शृङ्ग', 'र्निर्ध्वानैर्')."
  ),
  mkVp(
    2,
    "२",
    "सुदर्शनचक्रम् — The Discus Sudarśana, Wheel of Time & Light",
    "आहुर्यस्य स्वरूपं क्षणमुखमखिलं सूरयः कालमेतं\nध्वान्तस्यैकान्तमन्तं यदपि च परमं सर्वधाम्नां च धाम।\nचक्त्रं तञ्चक्त्रपाणेर्दितिजतनुगलद्रक्तधाराक्तधारं\nशश्वन्नो विश्ववन्द्यं वितरतु विपुलं शर्म घर्मांशुशोभम्।।2।।",
    "āhur yasya svarūpaṁ kṣaṇa-mukham akhilaṁ sūrayaḥ kālam etaṁ\ndhvāntasyaikāntam antaṁ yad api ca paramaṁ sarva-dhāmnāṁ ca dhāma |\ncaktraṁ tañ caktra-pāṇer ditija-tanu-galad-rakta-dhārākta-dhāraṁ\nśaśvan no viśva-vandyaṁ vitaratu vipulaṁ śarma gharmāṁśu-śobham || 2 ||",
    "Whose form the wise call all of Time beginning with a single instant, the utter end of darkness, and the supreme light of all lights—may that sun-radiant, universally adored discus of Viṣṇu, its edge stained with the streaming blood of demons, ever grant us abundant happiness!",
    "विवरणम्: सुदर्शनचक्रं कालचक्ररूपं, अज्ञानध्वान्तनिवर्तकं, परमं तेजः; भक्तसंरक्षणाय तस्य नित्यस्तुतिः।",
    "Identifies Sudarśana with cosmic Time (kāla-cakra) and light dispelling both outer and inner darkness. Preserves printed 'चक्त्रं तञ्चक्त्रपाणेर्' (standard: 'चक्रं तच्चक्रपाणेर्')."
  ),
  mkVp(
    3,
    "३",
    "शार्ङ्गधनुः — The Bow Śārṅga, Storm-Cloud of Cosmic Dissolution",
    "अव्यान्निर्घातघोरो हरिभुजपवनामर्शनाध्मातमूर्ते-\nरस्मान्विस्मेरनेत्रत्रिदशनुतिवचःसाधुकारैः सुतारः।\nसर्वं संहर्तुमिच्छोररिकुलभुवनं स्फारविष्फारनादः\nसंयत्कल्पान्तसिन्धौ शरसलिलघटावार्मुचः कार्मुकस्य।।3।।",
    "avyān nirghāta-ghoro hari-bhuja-pavanāmarśanādhmāta-mūrter\nasmān vismera-netra-tridaśa-nuti-vacaḥ-sādhukāraiḥ sutāraḥ |\nsarvaṁ saṁhartum icchor arikula-bhuvanaṁ sphāra-viṣphāra-nādaḥ\nsaṁyat-kalpānta-sindhau śara-salila-ghaṭā-vārmucaḥ kārmukasya || 3 ||",
    "May the thunderbolt-fierce twang of Hari's bow Śārṅga—swelled by the wind-touch of His arm, raised high by the wide-eyed gods' cries of 'Well done!', a rain-cloud pouring torrents of arrows over the ocean of cosmic dissolution to sweep away the realms of foes—protect us!",
    "विवरणम्: शार्ङ्गधनुषः टङ्कारनादस्य प्रलयमेघगर्जनवत् वर्णनम्।",
    "Dramatic battle metaphor (rūpaka): the bow is a doomsday rain-cloud raining shafts across the battlefield ocean."
  ),
  mkVp(
    4,
    "४",
    "नन्दकासिः — The Sword Nandaka, Lightning in Hari's Dark Hand",
    "जीमूतश्यामभासा मुहुरपि भगवद्बाहुना मोहयन्ती\nयुद्धेषूद्धूयमाना झटिति तटिदिवालक्ष्यते यस्य मूर्तिः।\nसोऽसिस्त्रासाकुलाक्षत्रिदशरिपुवपुःशोणितास्वादतृप्तो\nनित्यानन्दाय भूयान्मधुमथनमनोन्दनो नन्दको नः।।4।।",
    "jīmūta-śyāma-bhāsā muhur api bhagavad-bāhunā mohayantī\nyuddheṣūddhūyamānā jhaṭiti taṭid ivālakṣyate yasya mūrtiḥ |\nso 'sis trāsākulākṣa-tridaśa-ripu-vapuḥ-śoṇitāsvāda-tṛpto\nnityānandāya bhūyān madhumathana-manondano nandako naḥ || 4 ||",
    "Brandished in battle by the rain-cloud-dark arm of the Lord, flashing suddenly like dazzling lightning—may that sword Nandaka, sated on the blood of wide-eyed trembling foes and delighting the heart of Madhu's Slayer, bring us eternal joy!",
    "विवरणम्: श्यामभगवद्बाहौ विद्युलतेव शोभमानस्य ज्ञानरूपस्य नन्दकासेः स्तवनम्।",
    "Symbolically Nandaka represents sharp discriminating wisdom (vidyā) cleaving ignorance. Preserves printed 'मनोन्दनो' (standard: 'मनोनन्दनो')."
  ),
  mkVp(
    5,
    "५",
    "कौमोदकी गदा — The Mace Kaumodakī, Beloved Companion of Murāri",
    "कम्राकारा मुरारेः करकमलतलेनानुरागाद्गृहीता\nसम्यग्वृत्ता स्थिताग्रे सपदि न सहते दर्शनं या परेषाम्।\nराजन्ती दैत्यजीवासवमदुमुदिता लोहितालेपनार्द्रा\nकामं दीप्तांशुकान्ता प्रदिशतु दयितेवास्य कौमोदकी नः।।5।।",
    "kamrākārā murāreḥ kara-kamala-talenānurāgād gṛhītā\nsamyag-vṛttā sthitāgre sapadi na sahate darśanaṁ yā pareṣām |\nrājantī daitya-jīvāsava-madu-muditā lohitālepanārdrā\nkāmaṁ dīptāṁśu-kāntā pradiśatu dayitevāsya kaumodakī naḥ || 5 ||",
    "Gracefully rounded, held lovingly in Murāri's lotus hand, standing before Him unable to brook the very sight of rivals, glowing red-anointed and radiant as a bride in bright silk—may His mace Kaumodakī, like a faithful beloved, grant us our heart's desire!",
    "विवरणम्: कौमोदकी गदा (बुद्धिशक्तिः) कुलस्त्रीव पत्युः सन्निधौ शोभमाना अस्माकमभीष्टं ददातु।",
    "Personifies Kaumodakī (traditionally representing buddhi-śakti / intellect) as a devoted consort through playful double meanings. Preserves printed 'मदुमुदिता' (standard: 'मदमुदिता')."
  ),
  mkVp(
    6,
    "६",
    "सुपर्णः (गरुडः) — Garuḍa, King of Birds & Living Embodiment of the Vedas",
    "यो विश्वप्राणभूतस्तनुरपि च हरेर्यानकेतुस्वरूपो\nयं संचिन्त्यैव सद्यः स्वयमुरगवधूवर्गगर्भाः पतन्ति।\nचञ्चञ्चण्डोरूतुण्डत्रुटितफणिवसारक्तपङ्काङ्कितास्यं\nवन्दे छन्दोमयं तं खगपतिममलस्वर्णवर्णं सुपर्णम्।।6।।",
    "yo viśva-prāṇa-bhūtas tanur api ca harer yāna-ketu-svarūpo\nyaṁ saṁcintyaiva sadyaḥ svayam uraga-vadhū-varga-garbhāḥ patanti |\ncañcañ-caṇḍorū-tuṇḍa-truṭita-phaṇi-vasā-rakta-paṅkāṅkitāsyaṁ\nvande chandomayaṁ taṁ khagapatim amala-svarṇa-varṇaṁ suparṇam || 6 ||",
    "Very life-breath of the cosmos, serving Hari as both mount and banner-emblem, whose mere thought strikes terror into serpent-brides, his fierce moving beak marked with vanquished serpents—I bow to golden-hued Suparṇa (Garuḍa), king of birds, formed of the very Vedic metres!",
    "विवरणम्: 'सुपर्णो वै छन्दोमयः' इति श्रुत्यनुसारं वेदस्वरूपस्य गरुडस्य वन्दना।",
    "Grounded in Vedic symbolism where Garuḍa ('Suparṇa') embodies the sacred metres (Chandas). Preserves printed 'चण्डोरू' (standard: 'चण्डोरु')."
  ),
  mkVp(
    7,
    "७",
    "अनन्तः (आदिशेषः) — Ādiśeṣa, Couch of Viṣṇu & Supporter of Worlds",
    "विष्णोर्विश्वेश्वरस्य प्रवरशयनकृत्सर्वलोकैकधर्ता\nसोऽनन्तः सर्वभूतः पृथुविमलयशाः सर्ववेदैश्च वेद्यः।\nपाता विश्वस्य शश्वत्सकलसुररिपुध्वंसनः पापहन्ता\nसर्वज्ञः सर्वसाक्षी सकलविषभयात्पातु भोगीश्वरो नः।।7।।",
    "viṣṇor viśveśvarasya pravara-śayana-kṛt sarva-lokaika-dhartā\nso 'nantaḥ sarva-bhūtaḥ pṛthu-vimala-yaśāḥ sarva-vedaiś ca vedyaḥ |\npātā viśvasya śaśvat sakala-sura-ripu-dhvaṁsanaḥ pāpa-hantā\nsarvajñaḥ sarva-sākṣī sakala-viṣa-bhayāt pātu bhogīśvaro naḥ || 7 ||",
    "Forming the noble couch of Viṣṇu, Lord of the universe, and single-handedly supporting all worlds—may that Endless One (Ananta), all-pervading, stainless in renown, known through all the Vedas, destroyer of sin and dread, all-knowing universal Witness, protect us from every fear of poison!",
    "विवरणम्: सर्वलोकधर्तुः अनन्तस्य (आदिशेषस्य) स्तुत्या सर्वविषभय-पापविनाशः।",
    "Celebrates Ādiśeṣa as the boundless foundation of cosmic order, sharing in Viṣṇu's own attributes of omniscience and witnesshood."
  ),
  mkVp(
    8,
    "८",
    "इन्दिरा (महालक्ष्मीः) — Goddess Indirā, Whose Glance Grants All Wealth",
    "वाग्भूगौर्यादिभेदैर्विदुरिह मुनयो यां यदीयैश्च पुंसां\nकारूण्यार्द्रैः कटाक्षैः सकृदपि पतितैः संपदः स्युः समग्रः।\nकुन्देन्दुस्वच्छमन्दस्मितमधुरमुखाम्भोरुहां सुन्दराङ्गीं\nवन्दे वन्द्यामशेषैरपि मुरभिदुरोमन्दिरामिन्दिरां ताम्।।8।।",
    "vāg-bhū-gauryādi-bhedair vidur iha munayo yāṁ yadīyaiś ca puṁsāṁ\nkārūṇyārdraiḥ kaṭākṣaiḥ sakṛd api patitaiḥ sampadaḥ syuḥ samagraḥ |\nkundendu-svaccha-manda-smita-madhura-mukhāmbhoruhāṁ sundarāṅgīṁ\nvande vandyām aśeṣair api mura-bhid-uro-mandirām indirāṁ tām || 8 ||",
    "Whom sages know under manifold aspects as Sarasvatī, Bhū, Gaurī, and more; a single compassion-moistened glance from whom bestows every prosperity upon mortals; lotus-faced with a smile pure as jasmine and moon, lovely in every limb—I bow to Indirā (Lakṣmī), adored by all, dwelling on the chest of Mura's Slayer!",
    "विवरणम्: वाणी-भू-गौर्यादिरूपेण प्रकाशितायाः, विष्णोरुसि स्थितायाः महालक्ष्म्याः करुणाकटाक्षप्रार्थना।",
    "Unites Śākta non-sectarianism (Vāk, Bhū, Gaurī are one Śakti) with Vaiṣṇava devotion. Preserves printed 'कारूण्यार्द्रैः' and 'समग्रः' (standard: 'कारुण्यार्द्रैः', 'समग्राः')."
  ),
  mkVp(
    9,
    "९",
    "विश्वशक्तिः — Śrī, the Immutable World-Energy of Viṣṇu",
    "या सूते सत्त्वजालं सकलमपि सदा संनिधानेन पुंसो\nधत्ते या तत्त्वयोगाञ्चरमचरमिदं भूतये भूतजातम्।\nधात्रीं स्थात्रीं जनित्रीं प्रकृतिमविकृतिं विश्वशक्तिं विधात्रीं\nविष्णोर्विश्वात्मनस्तां विपुलगुणमयीं प्राणनाथां प्रणौमि।।9।।",
    "yā sūte sattva-jālaṁ sakalam api sadā saṁnidhānena puṁso\ndhatte yā tattva-yogāñ caram acaram idaṁ bhūtaye bhūta-jātam |\ndhātrīṁ sthātrīṁ janitrīṁ prakṛtim avikṛtiṁ viśva-śaktiṁ vidhātrīṁ\nviṣṇor viśvātmanas tāṁ vipula-guṇamayīṁ prāṇanāthāṁ praṇaumi || 9 ||",
    "Who, simply in the presence of the Supreme Puruṣa, brings forth all living beings and sustains this moving and unmoving creation for its welfare; supporter, abode, mother, Prakṛti yet unchanging, universal Energy and ordainer—I bow to her, the richly endowed beloved of all-souled Viṣṇu!",
    "विवरणम्: पुरुषसंनिधौ जगत्प्रसविनीं, सगुण-निर्गुणोभयसमन्वितां विष्णुमायां प्रणमति।",
    "Echoes Sāṅkhya-Vedānta synthesis ('saṁnidhānena puṁso') identifying Lakṣmī with cosmic Māyā/Prakṛti. Preserves printed 'तत्त्वयोगाञ्चरमचरमिदं' (standard: 'तत्त्वयोगाच्चरमचरमिदं')."
  ),
  mkVp(
    10,
    "१०",
    "पादाब्जपांसवः — The Sacred Dust of Viṣṇu's Lotus Feet",
    "येभ्योऽसूयद्भिरुञ्चैः सपदि पदमुरू त्यज्यते दैत्यवर्गै-\nर्येभ्यो धर्तुं च मूर्ध्ना स्पृहयति सततं सर्वगीर्वाणवर्गः।\nनित्यं निर्मूलयेयुर्निचिततरममी भक्तिनिघ्नात्मनां नः\nपह्माक्षस्याङ्घ्रिपद्मद्वयतलनिलयाः पांसवः पापपङ्कम्।।10।।",
    "yebhyo 'sūyadbhir uñcaiḥ sapadi padam urū tyajyate daitya-vargair\nyebhyo dhartuṁ ca mūrdhnā spṛhayati satataṁ sarva-gīrvāṇa-vargaḥ |\nnityaṁ nirmūlayeyur nicitataram amī bhakti-nighnātmanāṁ naḥ\npahmākṣasyāṅghri-padma-dvaya-tala-nilayāḥ pāṁsavaḥ pāpa-paṅkam || 10 ||",
    "Envious of which the mighty demons swiftly lose their exalted stations, and which all the hosts of gods ever long to bear upon their heads—may those specks of dust resting beneath the twin lotus feet of Lotus-eyed Viṣṇu forever uproot the deep mire of sin from us, whose hearts are steeped in devotion!",
    "विवरणम्: पादधूलिस्तवेन पादादिकेशान्तमुख्यवर्णनस्य आरम्भः।",
    "Marks the beginning of the 'pādādi' (feet-upward) contemplation! Preserves printed 'उञ्चैः', 'पदमुरू', 'पह्माक्षस्य' (standard: 'उच्चैः', 'पदमुरु', 'पद्माक्षस्य')."
  ),
  mkVp(
    11,
    "११",
    "चरणतलरेखाः — Auspicious Lines Upon the Soles Caressed by Lakṣmī",
    "रेखा लेखादिवन्द्याश्चरणतलगताश्चक्रमत्स्यादिरुपाः\nस्निग्धाः सूक्ष्माः सुजाता मृदुललिततरक्षौमसूत्रायमाणाः।\nदद्युर्नो मङ्गलानि भ्रमरभरजुषा कोमलेनाब्धिजायाः\nकम्रेणाम्रेड्यमानाः किसलयमृदुना पाणिना चक्त्रपाणेः।।11।।",
    "rekhā lekhādi-vandyāś caraṇa-tala-gatāś cakra-matsyādi-rupāḥ\nsnigdhāḥ sūkṣmāḥ sujātā mṛdu-lalitatara-kṣauma-sūtrāyamāṇāḥ |\ndadyur no maṅgalāni bhramara-bhara-juṣā komalenābdhijāyāḥ\nkamreṇāmreḍyamānāḥ kisalaya-mṛdunā pāṇinā caktrapāṇeḥ || 11 ||",
    "Adored by the gods, shaped like discus, fish, and auspicious emblems, smooth, fine, and delicate as threads of soft silk, gently caressed again and again by Lakṣmī's lovely tender hand soft as a fresh sprout—may those sacred lines on the soles of Discus-bearer Viṣṇu bestow every blessing upon us!",
    "विवरणम्: पादतलेष्वङ्कितानां चक्र-मत्स्यादिमङ्गलरेखानां लक्ष्मीकरपरिमर्दितत्वेन ध्यानम्।",
    "Traditional sāmudrika-lakṣaṇa meditation on the divine marks (dhvaja, vajra, cakra, matsya) beneath Viṣṇu's soles. Preserves printed 'रुपाः' and 'चक्त्रपाणेः' (standard: 'रूपाः', 'चक्रपाणेः')."
  ),
  mkVp(
    12,
    "१२",
    "त्रिविक्रमपादौ — Twin Feet That Measured Heaven & Earth",
    "यस्मादाक्त्रामतो द्यां गरूडमणिशिलाकेतुदण्डायमाना-\nदाश्च्योतन्ती बभासे सुरसरिदमला वैजयन्तीव कान्ता।\nभूमिष्ठो यस्तथान्यो भुवनगृहबृहत्स्तम्भशोभां दधौ नः\nपातामेतौ पयोजोदरललिततलौ पङ्कजाक्षस्य पादौ।।12।।",
    "yasmād āktrāmato dyāṁ garūḍa-maṇi-śilā-ketu-daṇḍāyamānād\nāścyotantī babhāse sura-sarid amalā vaijayantīva kāntā |\nbhūmiṣṭho yas tathānyo bhuvana-gṛha-bṛhat-stambha-śobhāṁ dadhau naḥ\npātām etau payojodara-lalita-talau paṅkajākṣasya pādau || 12 ||",
    "From one of which, striding skyward like an emerald flagpole, the pure celestial Gaṅgā streamed down like a lovely fluttering banner, while the other stood upon the earth like the mighty pillar supporting the house of the cosmos—may those twin feet of Lotus-eyed Viṣṇu, soft within like lotus petals, protect us!",
    "विवरणम्: त्रिविक्रमावतारे स्वर्लोकमाक्रामतः पादात् गङ्गोद्भवः, अपरस्य भूमिष्ठस्य लोकस्तम्भत्वम्।",
    "Grand poetic tableau of the Trivikrama stride spawning the Gaṅgā! Preserves printed 'आक्त्रामतो' and 'गरूड' (standard: 'आक्रामतो', 'गरुड')."
  ),
  mkVp(
    13,
    "१३",
    "प्रणतिः पादपङ्केरुहाभ्याम् — Bowing to the Feet That Decided Bali & Indra",
    "आक्त्रामद्भयां त्रिलोकीमसुरसुरपती तत्क्षणादेव नीतौ\nयाभ्यां वैरोचनीन्द्रौ युगपदपि विपत्संपदोरेकधाम।\nताभ्यां ताम्रोदराभ्यां मुहुरहमजितस्याञ्चिताभ्यामुभाभ्यां\nप्राज्यैश्वर्यप्रदाभ्यां प्रणतिमुपगतः पादपङ्केरूहाभ्याम्।।13।।",
    "āktrāmadbhayāṁ trilokīm asura-sura-patī tat-kṣaṇād eva nītau\nyābhyāṁ vairocanīndrau yugapad api vipat-sampador eka-dhāma |\ntābhyāṁ tāmrodarābhyāṁ muhur aham ajitasyāñcitābhyām ubhābhyāṁ\nprājyaiśvarya-pradābhyāṁ praṇatim upagataḥ pāda-paṅkerūhābhyām || 13 ||",
    "Which in a single instant, striding the three worlds, brought Bali (lord of asuras) and Indra (lord of gods) simultaneously to humility and restored glory—again and again I bow down to both copper-red, worshipful, sovereignty-bestowing lotus feet of the Invincible Lord!",
    "विवरणम्: अजिताङ्घ्रिपद्मद्वयस्य शरणागतिपूर्वकं वारंवारं नमस्कारः।",
    "Preserves printed 'आक्त्रामद्भयां' and 'पङ्केरूहाभ्याम्' (standard: 'आक्रामद्भ्यां', 'पङ्केरुहाभ्याम्')."
  ),
  mkVp(
    14,
    "१४",
    "पुरुषसूक्तपादौ — The Thousand-Fold Cosmic Feet of Virāṭ",
    "येभ्यो वर्णश्चतुर्थश्चरमत उदभूदादिसर्गे प्रजानां\nसाहस्री चापि संख्या प्रकटमभिहिता सर्ववेदेषु येषाम्।\nप्राप्ता विश्वंभरा यैरतिवितततनोर्विश्वमूर्तेर्विराजो\nविष्णोस्तेभ्यो महद्य्भः सततमपि नमोऽस्त्वङ्घ्रिपङ्केरूहेभ्यः।।14।।",
    "yebhyo varṇaś caturthaś caramata udabhūd ādi-sarge prajānāṁ\nsāhasrī cāpi saṁkhyā prakaṭam abhihitā sarva-vedeṣu yeṣām |\nprāptā viśvaṁbharā yair ativitata-tanor viśva-mūrter virājo\nviṣṇos tebhyo mahadybhaḥ satatam api namo 'stv aṅghri-paṅkerūhebhyah || 14 ||",
    "From which the fourth order of society arose at creation's dawn, whose thousandfold number is openly proclaimed across all the Vedas ('sahasra-pād'), and by which the entire earth is sustained—ceaseless salutations to those mighty lotus feet of the vast cosmic Virāṭ, Viṣṇu!",
    "विवरणम्: पुरुषसूक्तप्रतिपादितस्य सहस्रपाद्विराट्पुरुषस्य अङ्घ्रिध्यानम्।",
    "Direct homage to the Vedic Puruṣasūkta (Ṛgveda 10.90). Preserves printed 'महद्य्भः' and 'पङ्केरूहेभ्यः' (standard: 'महद्भ्यः', 'पङ्केरुहेभ्यः')."
  ),
  mkVp(
    15,
    "१५",
    "पादाङ्गुलयः — Toes Gleaming Like Dew-Kissed Lotus Petals",
    "विष्णोः पादद्वयाग्रे विमलनखमणिभ्राजिता राजते या\nराजीवस्येव रम्या हिमजलकणिकालंकृताग्रा दलाली।\nअस्माकं विस्मयार्हाण्यखिलजनमनःप्रार्थनीया हि सेयं\nदद्यादाद्यानवद्या ततिरतिरूचिरा मङ्गलान्यङ्गुलीनाम्।।15।।",
    "viṣṇoḥ pāda-dvayāgre vimala-nakha-maṇi-bhrājitā rājate yā\nrājīvasyeva ramyā hima-jala-kaṇikālaṁkṛtāgrā dalālī |\nasmākaṁ vismayārhāṇy akhila-jana-manaḥ-prārthanīyā hi seyaṁ\ndadyād ādyānavadyā tatir atirūcirā maṅgalāny aṅgulīnām || 15 ||",
    "Shining at the tips of Viṣṇu's twin feet, sparkling with spotless jewel-like nails like a row of lovely lotus petals tipped with morning dewdrops—may that primal, flawless, exquisite row of toes, cherished by all hearts, grant us wondrous blessings!",
    "विवरणम्: हिमजलकणिकासदृशनखयुक्तपादाङ्गुलीनां कमनीयध्यानम्।",
    "Delicate nature simile comparing the Lord's toenails to dewdrops trembling on lotus petal tips. Preserves printed 'अतिरूचिरा' (standard: 'अतिरुचिरा')."
  ),
  mkVp(
    16,
    "१६",
    "नखाली — The Row of Nails Mirroring Bowing Devas",
    "यस्यां दृष्ट्वामलायां प्रतिकृतिममराः संभवन्त्यानमन्तः\nसेन्द्राः सान्द्रीकृतेर्ष्यास्त्वपरसुरकुलाशङ्कयातङ्कवन्तः।\nसा सद्यः सातिरेकां सकलसुखकरीं संपदं साधयेन्न-\nश्चञ्चञ्चार्वंशुचक्रा चरणनलिनयोश्चक्रपाणेर्नखाली।।16।।",
    "yasyāṁ dṛṣṭvāmalāyāṁ pratikṛtim amarāḥ sambhavanty ānamantaḥ\nsendrāḥ sāndrī-kṛterṣyās tv apara-sura-kulāśaṅkayātaṅkavantaḥ |\nsā sadyaḥ sātirekāṁ sakala-sukha-karīṁ sampadaṁ sādhayen naś\ncañcañ-cārvaṁśu-cakrā caraṇa-nalinayoś cakrapāṇer nakhālī || 16 ||",
    "In whose spotless sheen the gods headed by Indra, bowing low, glimpse their own reflections and suddenly grow startled with envy fearing rival gods have arrived!—may that sparkling, circle-rayed row of nails on Discus-bearer Viṣṇu's lotus feet swiftly bring us boundless joyous prosperity!",
    "विवरणम्: पादनखदर्पणे स्वप्रतिबिम्बं दृष्ट्वा इन्द्रादीनां चमत्कारवर्णनं (उत्प्रेक्षालङ्कारः)।",
    "Charming classical utprekṣā humor: Indra mistakes his own reflection in the mirror-bright toenails for a competing god!"
  ),
  mkVp(
    17,
    "१७",
    "प्रपदयुगम् — The Insteps Rivaling an Emerald Tortoise",
    "पादाम्भोजन्मसेवासमवनतसुरव्रातभास्वत्किरीट-\nप्रत्युप्तोञ्चावचाश्मप्रवरकरगणैश्चित्रितं यद्विभाति।\nनम्राङ्गानां हरेर्नो हरिदुपलमहाकूर्मसौन्दर्यहारि-\nच्छायं श्रेयःप्रदायि प्रपदयुगमिदं प्रापयेत्पापमन्तम्।।17।।",
    "pādāmbhojanma-sevā-samavanata-sura-vrāta-bhāsvat-kirīṭa-\npratyuptoñcāvacāśma-pravara-kara-gaṇaiś citritaṁ yad vibhāti |\nnamrāṅgānāṁ harer no harid-upala-mahā-kūrma-saundarya-hāri-\ncchāyaṁ śreyaḥ-pradāyi prapada-yugam idaṁ prāpayet pāpam antam || 17 ||",
    "Variegated with radiant rays from the many-colored jewels set in the glittering crowns of gods bowing in service, its hue stealing the beauty of a great emerald tortoise—may Hari's auspicious twin insteps bring all sins of us humble devotees to an end!",
    "विवरणम्: हरिनिर्भरप्रपदयुगलस्य इन्द्रनीलकूर्मवत् सौन्दर्यध्यानम्।",
    "Continues the smooth upward anatomical progression from nails to the curved instep (prapada). Preserves printed 'प्रत्युप्तोञ्चावचाश्म' (standard: 'प्रत्युप्तोच्चावचाश्म')."
  ),
  mkVp(
    18,
    "१८",
    "जङ्घायुगम् — The Graceful Shins, Twin Sapphire Pillars",
    "श्रीमत्यौ चारुवृत्ते करपरिमलनानन्दहृष्टे रमायाः\nसौन्दर्याढ्येन्द्रनीलोपलरचितमहादण्डयोः कान्तिचोरे।\nसूरीन्द्रैः स्तूयमाने सुरकुलसुखदे सूदितारातिसंघे\nजङ्घे नारायणीये मुहुरपि जयतामस्मदंहो हरन्त्यौ।।18।।",
    "śrīmatyau cāru-vṛtte kara-parimalanānanda-hṛṣṭe ramāyāḥ\nsaundaryāḍhyendra-nīlopala-racita-mahā-daṇḍayoḥ kānti-core |\nsūrīndraiḥ stūyamāne sura-kula-sukhade sūditārāti-saṁghe\njaṅghe nārāyaṇīye muhur api jayatām asmad-aṁho harantyau || 18 ||",
    "Glorious, smoothly rounded, thrilled by the loving touch of Lakṣmī's hands, stealing the lustre of twin grand pillars carved from sapphire, praised by foremost sages, gladdening the gods and crushing foes—all glory to the twin shins of Nārāyaṇa, ever clearing away our sins!",
    "विवरणम्: इन्द्रनीलस्तम्भनिभे, लक्ष्मीहस्तसंवाहिते श्रीनारायणस्य जङ्घायुगले नमस्कारः।",
    "Classic luminous devotional visualization pairing sapphire radiance with Lakṣmī's tender service."
  ),
  mkVp(
    19,
    "१९",
    "जानुनी — The Rounded Knees, Jewel-Caskets Holding the Heart",
    "सम्यक्साह्यं विधातुं सममिव सततं जङ्घयोः खिन्नयोर्ये\nभारीभूतोरूदण्डद्वयभरणकृतोत्तम्भभावं भजेते।\nचित्तादर्शं निधातुं महितमिव सतां ते समुद्गायमाने\nवृत्ताकारे विधत्तां हृदि मुदमजितर्यानिशं जानुनी नः।।19।।",
    "samyak sāhayaṁ vidhātuṁ samam iva satataṁ jaṅghayoḥ khinnayor ye\nbhārī-bhūtorū-daṇḍa-dvaya-bharaṇa-kṛtottambha-bhāvaṁ bhajete |\ncittādarśaṁ nidhātuṁ mahitam iva satāṁ te samudgāyamāne\nvṛttākāre vidhattāṁ hṛdi mudam ajitaryāniśaṁ jānunī naḥ || 19 ||",
    "Acting like sturdy braces supporting the weight of the thighs to aid the shins, rounded like twin polished caskets crafted to guard the mirror-hearts of the virtuous—may the invincible Lord's twin knees ever fill our hearts with delight!",
    "विवरणम्: सतां चित्तादर्शरक्षार्थं समुद्गाकारे (रत्नसम्पुटसदृशे) जानुनी ध्यायति।",
    "Imaginative simile: Viṣṇu's rounded knees are jewel-boxes storing the pure mirror-minds of saints! Preserves printed 'भारीभूतोरू' and 'अजितर्यानिशं' (standard: 'भारीभूतोरु', 'अजितस्यानिशं')."
  ),
  mkVp(
    20,
    "२०",
    "ऊरुयुगलम् — The Mighty Cloud-Dark Thighs That Vanquished Madhu & Kaiṭabha",
    "देवो भीतिं विधातुः सपदि विदधतौ कैटभाख्यं मधुं चा-\nप्यारोप्यारूढगर्वावधिजलधि ययोरादिदैत्यो जघान।\nवृत्तावन्योन्यतुल्यौ चतुरमुपचयं बिभ्रतावभ्रनीला-\nवूरू चारू हरेस्तौ मुदमतिशयिनीं मानसे नो विधत्ताम्।।20।।",
    "devo bhītiṁ vidhātuḥ sapadi vidadhatau kaiṭabhākhyaṁ madhuṁ cā-\npy āropyārūḍha-garvāv adhi-jaladhi yayor ādi-daityo jaghāna |\nvṛttāv anyonya-tulyau caturam upacayaṁ bibhratāv abhra-nīlā-\nv ūrū cārū hares tau mudam atiśayinīṁ mānase no vidhattām || 20 ||",
    "Resting upon which, above the primeval waters, the Lord slew the two proud primal demons Madhu and Kaiṭabha who had terrified Brahmā—smooth, evenly matched, gracefully full, dark as rain-clouds, may those lovely thighs of Hari fill our minds with surpassing joy!",
    "विवरणम्: मधुकैटभवधलीलायाः स्मारकं श्रीहरेः ऊरुयुगलध्यानम्।",
    "References the celebrated Purāṇic episode of Viṣṇu slaying Madhu and Kaiṭabha upon His thighs over the cosmic ocean."
  ),
  mkVp(
    21,
    "२१",
    "पीताम्बरजघनम् — The Waist Radiant in Golden Silk",
    "पीतेन द्योतते यञ्चतुरपरिहितेनाम्बरेणात्युदारं\nजातालंकारयोगं जलमिव जलधेर्बाडबाग्निप्रभाभिः।\nएतत्पातित्यदान्नो जघनमतिघनादेनसो माननीयं\nसातत्येनैव चेतोविषयमवतरत्पातु पीताम्बरस्य।।21।।",
    "pītena dyotate yañ catura-parihitenāmbareṇātyudāraṁ\njātālaṁkāra-yogaṁ jalam iva jaladher bāḍabāgni-prabhābhiḥ |\netat-pātitya-dān no jaghanam atighanād enaso mānanīyaṁ\nsātatyeṇaiva ceto-viṣayam avatarat pātu pītāmbarasya || 21 ||",
    "Shining splendidly with skillfully draped yellow silk like dark ocean waters lit by the glow of the submarine fire (vaḍavāgni)—may the revered waist of Pītāmbara, descending continually into our contemplation, guard us from the deepest sins that drag us down!",
    "विवरणम्: श्यामवर्णे पीताम्बरशोभा—जलधौ वाडवाग्निप्रभावत्।",
    "Stunning color contrast: dark sapphire skin wrapped in glowing yellow silk resembles the midnight ocean lit by volcanic fire. Preserves printed 'यञ्चतुर' (standard: 'यच्चतुर')."
  ),
  mkVp(
    22,
    "२२",
    "काञ्चीदाम — The Golden Girdle Shining Like Ādiśeṣa Around Mandara",
    "यस्या दाम्ना त्रिधाम्नो जघनकलितया भ्राजतेऽङ्गं यथाब्धे-\nर्मध्यस्थो मन्दराद्रिर्भुजगपतिमहाभोगसंनद्धमध्यः।\nकाञ्ची सा काञ्चनाभा मणिवरकिरणैरूल्लसद्भिः प्रदीप्ता\nकल्यां कल्याणदात्री मम मतिमनिशं कम्ररूपा करोतु।।22।।",
    "yasyā dāmnā tridhāmno jaghana-kalitayā bhrājate 'ṅgaṁ yathābdher\nmadhyastho mandara-ādrir bhujaga-pati-mahābhoga-saṁnaddha-madhyaḥ |\nkāñcī sā kāñcanābhā maṇi-vara-kiraṇair ūllasadbhiḥ pradīptā\nkalyāṁ kalyāṇa-dātrī mama matim aniśaṁ kamra-rūpā karotu || 22 ||",
    "Bound with whose golden belt the Lord of three realms shines like Mount Mandara rising from the ocean, encircled around its waist by Vāsuki's mighty coils—may that lovely, gem-radiant, auspicious girdle ever keep my mind pure and whole!",
    "विवरणम्: मन्दराद्रौ वासुकिवलयवत् त्रिविक्रमाङ्गे शोभमानायाः काञ्च्याः ध्यानम्।",
    "Recalls the Samudra-manthana myth! Preserves printed 'किरणैरूल्लसद्भिः' (standard: 'किरणैरुल्लसद्भिः')."
  ),
  mkVp(
    23,
    "२३",
    "नाभीसरः — The Navel-Lake Holding the Primeval Lotus",
    "उन्नम्रं कम्रमुञ्चैरूपचितमुदभूद्यत्र पत्रैर्विचित्रैः\nपूर्वं गीर्वाणपूज्यं कमलजमधुपस्यास्पदं तत्पयोजम्।\nयस्मिन्नीलाश्मनीलैस्तरलरुचिजलैः पूरिते केलिबुद्धया\nनालीकाक्षस्य नाभीसरसि वसतु नश्चित्तहंसश्चिराय।।23।।",
    "unnamraṁ kamram uñcair ūpacitam udabhūd yatra patrair vicitraiḥ\npūrvaṁ gīrvāṇa-pūjyaṁ kamalaja-madhupasyāspadaṁ tat payojam |\nyasmin nīlāśma-nīlais tarala-ruci-jalaiḥ pūrite keli-buddhyā\nnālīkākṣasya nābhī-sarasi vasatu naś citta-haṁsaś cirāya || 23 ||",
    "From which once rose the lofty, wondrous-petaled lotus revered by gods—dwelling-place of bee-like Brahmā—may the swan of our mind dwell playfully forever within the navel-lake of Lotus-eyed Viṣṇu, brimming with sapphire-blue shimmering waters of lustre!",
    "विवरणम्: नाभीसरसि ब्रह्मारूपमधुपास्पदपद्मे स्वचित्तहंसस्य विहारप्रार्थना।",
    "Classic hamsa/mānasa imagery uniting the cosmic birth of Brahmā with quiet inward absorption. Preserves printed 'मुञ्चैरूपचितम्' (standard: 'मुच्चैरुपचितम्')."
  ),
  mkVp(
    24,
    "२४",
    "नाभिपद्मम् — The Cosmic Lotus Rooted in Pātāla, Crowned by Meru",
    "पातालं यस्य नालं वलयमपि दिशां पत्रपङ्क्तीर्नगेन्द्रा-\nन्विद्वांसः केसरालीर्विदुरिह विपुलां कर्णिकां स्वर्णशैलम्।\nभूयाद्गायत्स्वयंभूमधुकरभवनं भूमयं कामदं नो\nनालीकं नाभिपद्माकरभवमुरू तन्नागशय्यस्य शौरेः।।24।।",
    "pātālaṁ yasya nālaṁ valayam api diśāṁ patra-paṅktīr nagendrān\nvidvāṁsaḥ kesarālīr vidur iha vipulāṁ karṇikāṁ svarṇa-śailam |\nbhūyād gāyat-svayaṁbhū-madhukara-bhavanaṁ bhūmayaṁ kāmadaṁ no\nnālīkaṁ nābhi-padmākara-bhavam urū tan nāga-śayyasya śaureḥ || 24 ||",
    "Whose stalk sages know as Pātāla, whose ring of petals is the circle of directions, whose filaments are the mighty mountain ranges, and whose vast seed-cup is golden Mount Meru—may that great cosmic lotus born from serpent-couched Śauri's navel-lake, home of humming bee-like Brahmā, grant us every blessing!",
    "विवरणम्: लोकपद्मकल्पनायाः विराट् सौन्दर्यम्—पातालं नालं, दिशः पत्राणि, पर्वताः केसराः, मेरुः कर्णिका।",
    "Sweeping cosmographic metaphor mapping the entire universe onto Viṣṇu's navel lotus. Preserves printed 'भवमुरू' (standard: 'भवमुरु')."
  ),
  mkVp(
    25,
    "२५",
    "क्रोडभागः (उदरम्) — The Space-Like Abdomen Containing All Worlds",
    "आदौ कल्पस्य यस्मात्प्रभति विततं विश्वमेतद्विकल्पैः\nकल्पान्ते यस्य चान्तः प्रविशति सकलं स्थावरं जङ्गमं च।\nअत्यन्ताचिन्त्यमूर्तेश्चिरतरमजितस्यान्तरिक्षस्वरूपे\nतस्मिन्नस्माकमन्तःकरणमतिमुदा क्त्रीडतात्क्रोडभागे।।25।।",
    "ādau kalpasya yasmāt prabhati vitataṁ viśvam etad vikalpaiḥ\nkalpānte yasya cāntaḥ praviśati sakalaṁ sthāvaraṁ jaṅgamaṁ ca |\natyantācintya-mūrteś cirataram ajitasyāntarikṣa-svarūpe\ntasminn asmākam antaḥkaraṇam atimudā ktrīḍatāt kroḍa-bhāge || 25 ||",
    "From which this manifold universe spreads forth at creation's dawn, and into which all moving and unmoving things re-enter at dissolution—may our inner mind sport with utmost joy forever within that sky-like cosmic abdomen of the unthinkable, invincible Lord!",
    "विवरणम्: ब्रह्माण्डाधारस्य भगवदुदरस्य अनन्ताकाशवत् ध्यानम्।",
    "Turns anatomy into vast Advaita space ('antarikṣa-svarūpe'). Preserves printed 'प्रभति' and 'क्त्रीडतात्' (standard: 'प्रभवति', 'क्रीडतात्')."
  ),
  mkVp(
    26,
    "२६",
    "दामोदरोदरसलिलनिधिः — The Mind-Fish Sporting in Dāmodara's Ocean",
    "कान्त्यम्भःपूरपूर्णे लसदसितवलीभङ्गभास्वत्तरङ्गे\nगम्भीराकारनाभीचतुरतरमहावर्तशोभिन्युदारे।\nक्त्रीडत्वानद्धहेमोदरनहनमहाबाडबाग्निप्रभाढ्ये\nकामं दामोदरीयोदरसलिलनिधौ चित्तमत्स्यश्चिरं नः।।26।।",
    "kānty-ambhaḥ-pūra-pūrṇe lasad-asita-valī-bhaṅga-bhāsvat-taraṅge\ngambhīrākāra-nābhī-caturatara-mahāvarta-śobhiny udāre |\nktrīḍatv ānaddha-hemodara-nahana-mahā-bāḍabāgni-prabhāḍhye\nkāmaṁ dāmodarīyodara-salila-nidhau citta-matsyaś ciraṁ naḥ || 26 ||",
    "Filled with surging waters of lustre, rippled with gleaming dark skin-folds like waves, graced by the deep navel like a stately whirlpool, glowing with the golden waist-cord like submarine fire—may the fish of our mind swim gladly forever in the ocean of Dāmodara's abdomen!",
    "विवरणम्: लसद्वलीतरङ्गयुते, गम्भीरनाभीवर्ते, सुवर्णमेखलावाडवाग्निप्रभे भगवदुदरसागरे चित्तमत्स्यस्य विहारः।",
    "One of the most playful, vivid rūpakas in Sanskrit stotra literature: mind as a fish swimming happily in Dāmodara's navel-whirlpool ocean! Preserves printed 'क्त्रीडत्वा' (standard: 'क्रीडत्वा')."
  ),
];
