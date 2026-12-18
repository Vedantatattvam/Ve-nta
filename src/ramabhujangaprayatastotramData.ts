import { TextEntry, GranthaVerse } from "./types";

export const RAMABHUJANGAPRAYATA_COLOPHON =
  "इति श्रीमत्परमहंसपरिव्राजकाचार्यस्य श्रीगोविन्दभगवत्पूज्यपादशिष्यस्य श्रीमच्छङ्करभगवतः कृतौ श्रीरामभुजङ्गप्रयातस्तोत्रं सम्पूर्णम् ॥";

const RB_BH = (id: string, mulaExtract: string, englishExplanation: string) => [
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

const mkRb = (
  n: number,
  devNum: string,
  title: string,
  mulaSanskrit: string,
  mulaIast: string,
  englishTranslation: string,
  bhashyaExtract: string,
  commentaryNotes: string
): GranthaVerse => ({
  id: `rmbh-${n}`,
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
  bhashyas: RB_BH(`rmbh-bh-${n}`, bhashyaExtract, commentaryNotes),
});

const rawVerses: GranthaVerse[] = [
  mkRb(
    1,
    "१",
    "विशुद्धं परं सञ्चिदानन्दरूपम् — Refuge in Rāma, Pure Saccidānanda",
    "विशुद्धं परं सञ्चिदानन्दरूपं\nगुणाधारमाधारहीनं वरेण्यम्।\nमहान्तं विभान्तं गुहान्तं गुणान्तं\nसुखान्तं स्वयं धाम रामं प्रपद्ये।।1।।",
    "viśuddhaṁ paraṁ sañcidānanda-rūpaṁ\nguṇādhāram ādhārahīnaṁ vareṇyam |\nmahāntaṁ vibhāntaṁ guhāntaṁ guṇāntaṁ\nsukhāntaṁ svayaṁ dhāma rāmaṁ prapadye || 1 ||",
    "I take refuge in Śrī Rāma—utterly pure, supreme Saccidānanda, support of all qualities yet Himself supportless, most worthy of adoration, great, self-radiant, dwelling inside the cave of the heart, beyond all guṇas, pure bliss, and His own supreme abode!",
    "विवरणम्: 'गुहान्तम्' इति हृदयगुहानिवासिनं, 'स्वयं धाम' इति स्वप्रकाशं निर्गुणसच्चिदानन्दं परब्रह्म श्रीरामं प्रपद्ये।",
    "Majestic opening in Bhujaṅgaprayāta metre defining Rāma immediately in pure Upaniṣadic Advaita terms. Preserves printed 'सञ्चिदानन्दरूपं' (standard: 'सच्चिदानन्दरूपं')."
  ),
  mkRb(
    2,
    "२",
    "शिवं नित्यमेकं विभुम् — Śiva, Eternal, Formless & Supreme Sovereign",
    "शिवं नित्यमेकं विभुं तारकाख्यं\nसुखाकारमाकारशून्यं सुमान्यम्।\nमहेशं कलेशं सुरेशं परेशं\nनरेशं निरीशं महीशं प्रपद्ये।।2।।",
    "śivaṁ nityam ekaṁ vibhuṁ tārakākhyaṁ\nsukhākāram ākāra-śūnyaṁ sumānyam |\nmaheśaṁ kaleśaṁ sureśaṁ pareśaṁ\nnareśaṁ nirīśaṁ mahīśaṁ prapadye || 2 ||",
    "I take refuge in Śrī Rāma—auspicious, eternal, One, all-pervading, known as the Liberating Mantra (Tāraka), very form of bliss yet beyond all form, supreme Lord, Master of cosmic digits, Sovereign of gods, humans, and earth, with no lord above Himself!",
    "विवरणम्: 'शिवम्' 'निरीशम्' इति अद्वैतपरमात्मनः एकमेवाद्वितीयत्वं रामनाम्नि स्थापितम्।",
    "Harmonizes Śaiva and Vaiṣṇava devotion seamlessly by hailing Rāma as 'Śivaṁ' and 'Maheśaṁ' while introducing the Tāraka-brahman theme."
  ),
  mkRb(
    3,
    "३",
    "यदावर्णयत्कर्णमूलेऽन्तकाले — The Tāraka-Brahman Whispered by Śiva in Kāśī",
    "यदावर्णयत्कर्णमूलेऽन्तकाले\nशिवो राम रामेति रामेति काश्याम्।\nतदेकं परं तारकब्रह्मरूपं\nभजेऽहं भजेऽहं भजेऽहं भजेऽहम्।।3।।",
    "yad āvarṇayat karṇa-mūle 'nta-kāle\nśivo rāma rāmeti rāmeti kāśyām |\ntad ekaṁ paraṁ tāraka-brahma-rūpaṁ\nbhaje 'haṁ bhaje 'haṁ bhaje 'haṁ bhaje 'ham || 3 ||",
    "That which Lord Śiva whispers into the ear at the final hour in Kāśī—'Rāma, Rāma, Rāma!'—that One supreme Tāraka-Brahman I adore, I adore, I adore, I adore!",
    "विवरणम्: काश्यां मरणकाले शिवोपदिष्टं 'राम' इति तारकब्रह्ममन्त्रम्—जन्ममरणसंसारतारकं परं तत्त्वम्।",
    "Celebrated verse evoking the ancient Kāśī tradition where Lord Viśvanātha initiates departing souls into the Tāraka-nāma 'Rāma'."
  ),
  mkRb(
    4,
    "४",
    "महारत्नपीठे शुभे कल्पमूले — Enthroned With Sītā & Lakṣmaṇa",
    "महारत्नपीठे शुभे कल्पमूले\nसुखासीनमादित्यकोटिप्रकाशम्।\nसदा जानकीलक्ष्मणोपेतमेकं\nसदा रामचन्द्रं भजेऽहं भजेऽहम्।।4।।",
    "mahā-ratna-pīṭhe śubhe kalpa-mūle\nsukhāsīnam āditya-koṭi-prakāśam |\nsadā jānakī-lakṣmaṇopetam ekaṁ\nsadā rāmacandraṁ bhaje 'haṁ bhaje 'ham || 4 ||",
    "Seated serenely upon a grand jewel-throne beneath the auspicious wish-fulfilling tree, shining with the brilliance of ten million suns, forever accompanied by Jānakī and Lakṣmaṇa—that One Rāmacandra I forever adore, I adore!",
    "विवरणम्: कल्पवृक्षमूले रत्नसिंहासने सीता-लक्ष्मणसहितं सूर्यकोटिप्रभं श्रीरामचन्द्रध्यानम्।",
    "Iconic dhyāna-śloka visualizing Rāma in His eternal Sāketa-court beneath the Kalpavṛkṣa."
  ),
  mkRb(
    5,
    "५",
    "क्वणद्रत्नमञ्जीर — Radiant Anklets, Yellow Silk & Kaustubha",
    "क्कणद्रत्नमञ्जीरपादारविन्दं\nलसन्मेखलाचारूपीताम्बराढ्यम्।\nमहारत्नहारोल्लसत्कौस्तुभाङ्गं\nनदञ्चञ्चरीमञ्जरीलोलमालम्।।5।।",
    "kkaṇad-ratna-mañjīra-pādāravindaṁ\nlasan-mekhalā-cārū-pītāmbarāḍhyam |\nmahā-ratna-hārollasat-kaustubhāṅgaṁ\nnadañ-cañcarī-mañjarī-lola-mālam || 5 ||",
    "His lotus feet adorned with softly chiming gem-anklets, draped in lovely yellow silk with a glittering girdle, chest radiant with grand jewel-necklaces and Kaustubha, wearing a swaying garland humming with swarms of bees—",
    "विवरणम्: पादारविन्दात् वक्षःस्थलपर्यन्तं श्रीरामस्य मनोहरभूषणवर्णनम् (6–7 श्लोकान्वितम्)।",
    "Forms a syntactic three-verse portrait continuing through v. 6 into the main verb 'bhaje 'ham' in v. 7. Preserves printed 'क्कणद्रत्न', 'चारूपीताम्बराढ्यम्', 'नदञ्चञ्चरी' (standard: 'क्वणद्रत्न', 'चारुपीताम्बराढ्यम्', 'नदच्चञ्चरी')."
  ),
  mkRb(
    6,
    "६",
    "लसच्चन्द्रिकास्मेर — Moonlight Smile & Feet Lit by Bowing Crowns",
    "लसञ्चन्द्रिकास्मेरशोणाधराभं\nसमुद्यत्पतङ्गेन्दुकोटिप्रकाशम्।\nनमद्भह्मरूद्रादिकोटिररत्न-\nस्फुरत्कान्तिनीराजनाराधिताङ्घ्रिम्।।6।।",
    "lasañ-candrikā-smera-śoṇādharābhaṁ\nsamudyat-pataṅgendu-koṭi-prakāśam |\nnamad-bhahma-rūdrādi-koṭira-ratna-\nsphurat-kānti-nīrājanārādhitāṅghrim || 6 ||",
    "His rosy lips brightened by a moonlit smile, shining like ten million rising suns and moons together, His feet worshipped by the waving light of crown-jewels as Brahmā, Rudra, and the gods bow down—",
    "विवरणम्: ब्रह्मारुद्रादिकिरीटरत्नप्रभाभिः नीराजनारचितचरणस्य श्रीरामस्य ध्यानम्।",
    "Preserves printed 'लसञ्चन्द्रिका', 'नमद्भह्मरूद्रादिकोटिररत्न' (standard: 'लसच्चन्द्रिका', 'नमद्ब्रह्मरुद्रादिकोटीररत्न')."
  ),
  mkRb(
    7,
    "७",
    "पुरः प्राञ्जलीन् — Teaching Hanumān & Devotees With the Cinmudrā",
    "पुरः प्राञ्जलीनाञ्जनेयादिभक्ता-\nन्स्वचिन्मुद्रया भद्रया बोधयन्तम्।\nभजेऽहं भजेऽहं सदा रामचन्द्रं\nत्वदन्यं न मन्ये न मन्ये न मन्ये।।7।।",
    "puraḥ prāñjalīn āñjaneyādi-bhaktān\nsva-cin-mudrayā bhadrayā bodhayantam |\nbhaje 'haṁ bhaje 'haṁ sadā rāmacandraṁ\ntvad-anyaṁ na manye na manye na manye || 7 ||",
    "Instructing Hanumān and the other devotees standing before Him with folded hands through His auspicious Cinmudrā (gesture of non-dual Knowledge)—forever I adore, I adore Śrī Rāmacandra! Other than You I acknowledge none, none, none!",
    "विवरणम्: चिन्मुद्राद्वारा आञ्जनेयादिभक्तेभ्यः अद्वैततत्त्वोपदेशं कुर्वन्तं गुरुस्वरूपं श्रीरामं भजे।",
    "Rare and radiant depiction of Śrī Rāma as Dakṣiṇāmūrti-like Advaita Guru displaying the Cinmudrā to Hanumān—concluding with an ecstatic threefold oath of exclusive devotion!"
  ),
  mkRb(
    8,
    "८",
    "यदा मत्समीपं कृतान्तः — Protect Me With Bow & Arrow at Death's Hour",
    "यदा मत्समीपं कृतान्तः समेत्य\nप्रचण्डप्रकोपैर्भटैर्भीषयेन्माम्।\nतदाविष्करोषि त्वदीयं स्वरूपं\nसदापत्प्रणाशं सकोदण्डबाणम्।।8।।",
    "yadā mat-samīpaṁ kṛtāntaḥ sametya\npracaṇḍa-prakopair bhaṭair bhīṣayen mām |\ntadāviṣkaroṣi tvadīyaṁ svarūpaṁ\nsadāpat-praṇāśaṁ sakodaṇḍa-bāṇam || 8 ||",
    "Whenever Death (Kṛtānta) approaches me with his fierce, raging messengers to strike terror into my heart, at that moment reveal to me Your own form bearing bow and arrow—forever the destroyer of all peril!",
    "विवरणम्: मरणकाले यमभयनाशनाय सकोदण्डबाणस्य श्रीरामस्वरूपस्य आविर्भावप्रार्थना।",
    "Classic prayer for fearless remembrance at the moment of passing."
  ),
  mkRb(
    9,
    "९",
    "निजे मानसे मन्दिरे — Abide Within the Temple of My Mind",
    "निजे मानसे मन्दिरे संनिधेहि\nप्रसीद प्रसीद प्रभो रामचन्द्र।\nससौमित्रिणा कैकयीनन्दनेन\nस्वशक्त्यानुभक्त्या च संसेव्यमान।।9।।",
    "nije mānase mandire saṁnidhehi\nprasīda prasīda prabho rāmacandra |\nsasaumitriṇā kaikeyī-nandanena\nsva-śaktyānubhaktyā ca saṁsevyamāna || 9 ||",
    "Take Your dwelling in the shrine of my own mind; be gracious, be gracious, O Lord Rāmacandra—ever served by Lakṣmaṇa, Bharata (son of Kaikeyī), Your own Śakti (Sītā), and Your loving devotees!",
    "विवरणम्: स्वहृदयमन्दिरे सीता-लक्ष्मण-भरतसहितस्य श्रीरामस्य नित्यसांनिध्यप्रार्थना।",
    "Tender invocation turning the inner heart ('mānase mandire') into Ayodhyā's sanctum."
  ),
  mkRb(
    10,
    "१०",
    "स्वभक्ताग्रगण्यैः — Guide Me Into Illumination, O Lord!",
    "स्वभक्ताग्रगण्यैः कपीशैर्महीशै-\nरनीकैरनेकैश्च राम प्रसीद।\nनमस्ते नमोऽस्त्वीश राम प्रसीद\nप्रशाधि प्रशाधि प्रकाशं प्रभो माम्।।10।।",
    "sva-bhaktāgra-gaṇyaiḥ kapīśair mahīśair\nanīkair anekaiś ca rāma prasīda |\nnamas te namo 'stv īśa rāma prasīda\npraśādhi praśādhi prakāśaṁ prabho mām || 10 ||",
    "Surrounded by Your foremost devotees, the monkey-chiefs, kings, and countless hosts—be gracious, O Rāma! Salutations, salutations to You, O Lord Rāma, be gracious—instruct me, lead me into radiant Light!",
    "विवरणम्: 'प्रशाधि प्रकाशं माम्'—अज्ञानान्धकारात् आत्मप्रकाशं प्रति मार्गदर्शनप्रार्थना।",
    "Echoes the Upaniṣadic cry 'tamaso mā jyotir gamaya' in rhythmic urgency."
  ),
  mkRb(
    11,
    "११",
    "त्वमेवासि दैवं परम् — Pure Consciousness From Whom the Universe Arises",
    "त्वमेवासि दैवं परं मे यदेकं\nसुजैतन्यमेतत्त्वदन्यं न मन्ये।\nयतोऽभूदमेयं वियद्वायुतेजो-\nजलोर्व्यादिकार्यं चरं चाचरं च।।11।।",
    "tvam evāsi daivaṁ paraṁ me yad ekaṁ\nsujaitanyam etat tvad-anyaṁ na manye |\nyato 'bhūd ameyaṁ viyad-vāyu-tejo-\njalorvy-ādi-kāryaṁ caraṁ cācaraṁ ca || 11 ||",
    "You alone are my Supreme Deity, that One pure Consciousness; nothing apart from You do I acknowledge—from whom arose the immeasurable creation of space, air, fire, water, earth, and all moving and unmoving beings!",
    "विवरणम्: पञ्चमहाभूतप्रपञ्चस्य एकमेव कारणं सुचैतन्यस्वरूपः श्रीरामः।",
    "Unites Taittirīya Upaniṣad's five-element emanation (2.1.1) directly with pure Consciousness. Preserves printed 'सुजैतन्यमेतत्' (standard: 'सुचैतन्यमेतत्')."
  ),
  mkRb(
    12,
    "१२",
    "नमः सञ्चिदानन्दरूपाय — Salutations to Rāma, Lord of Jānakī",
    "नमः सञ्चिदानन्दरूपाय तस्मै\nनमो देवदेवाय रामाय तुभ्यम्।\nनमो जानकीजीवितेशाय तुभ्यं\nनमः पुण्डरीकायाताक्षाय तुभ्यम्।।12।।",
    "namaḥ sañcidānanda-rūpāya tasmai\nnamo devadevāya rāmāya tubhyam |\nnamo jānakī-jīviteśāya tubhyaṁ\nnamaḥ puṇḍarīkāyatākṣāya tubhyam || 12 ||",
    "Salutations to that Embodiment of Existence-Consciousness-Bliss! Salutations to You, Rāma, God of gods! Salutations to You, very life-breath of Jānakī! Salutations to You, long lotus-eyed Lord!",
    "विवरणम्: अद्वैतसच्चिदानन्दस्य जानकीजीवितेशस्य रामाय नमस्काराष्टकक्रमारम्भः।",
    "Preserves printed 'सञ्चिदानन्द' and 'पुण्डरीकायाताक्षाय' (standard: 'सच्चिदानन्द', 'पुण्डरीकायताक्षाय')."
  ),
  mkRb(
    13,
    "१३",
    "नमो भक्तियुक्तानुरक्ताय — Accessible Through Merit & Devotion",
    "नमो भक्तियुक्तानुरक्ताय तुभ्यं\nनमः पुण्यपुञ्जैकलभ्याय तुभ्यम्।\nनमो वेदवेद्याय चाद्याय पुंसे\nनमः सुन्दरायेन्दिरावल्लभाय।।13।।",
    "namo bhakti-yuktānuraktāya tubhyaṁ\nnamaḥ puṇya-puñjaika-labhyāya tubhyam |\nnamo veda-vedyāya cādyāya puṁse\nnamaḥ sundarāyendirā-vallabhāya || 13 ||",
    "Salutations to You who love those filled with devotion! Salutations to You attained solely through abundant merit! Salutations to the primal Puruṣa known by the Vedas! Salutations to the handsome Beloved of Indirā (Lakṣmī)!",
    "विवरणम्: भक्तिवश्यता, वेदवेद्यत्वम्, आदिपुरुषत्वं च श्रीरामस्य संकीर्तितम्।",
    "Gracefully pairs Vedic majesty ('veda-vedyāya cādyāya puṁse') with intimate warmth ('bhakti-yuktānuraktāya')."
  ),
  mkRb(
    14,
    "१४",
    "नमो विश्वकर्त्रे — Creator, Withdrawer, Guide & Parent of the Universe",
    "नमो विश्वकर्त्रे नमो विश्वहर्त्रे\nनमो विश्वभोक्त्रे नमो विश्वमात्रे।\nनमो विश्वनेत्रे नमो विश्वजेत्रे\nनमो विश्वपित्रे नमो विश्वमात्रे।।14।।",
    "namo viśva-kartre namo viśva-hartre\nnamo viśva-bhoktre namo viśva-mātre |\nnamo viśva-netre namo viśva-jetre\nnamo viśva-pitre namo viśva-mātre || 14 ||",
    "Salutations to the Maker of the universe, Withdrawer of the universe, Enjoyer of the universe, Mother of the universe! Salutations to the Leader of the universe, Conqueror of the universe, Father of the universe, Mother of the universe!",
    "विवरणम्: जगत्कर्तृत्वादिभिः सर्वव्यापित्वं, मातापितृवत् करुणामयत्वं च प्रतिपाद्यते।",
    "Litany of eight universal epithets ('viśva-'). Preserves printed 'विश्वमात्रे' in both pādas 2 and 4 (standard variant sometimes reads 'विश्वधात्रे' in pāda 2)."
  ),
  mkRb(
    15,
    "१५",
    "नमस्ते नमस्ते समस्तप्रपञ्च — Serving Your Feet for Awakening of Pure Consciousness",
    "नमस्ते नमस्ते समस्तप्रपञ्च-\nप्रभोगप्रयोगप्रमाणप्रवीण।\nमदीयं मनस्त्वत्पदद्वन्द्वसेवां\nविधातुं प्रवृत्तं सुचैतन्यसिद्धयै।।15।।",
    "namas te namas te samasta-prapañca-\nprabhoga-prayoga-pramāṇa-pravīṇa |\nmadīyaṁ manas tvat-pada-dvandva-sevāṁ\nvidhātuṁ pravṛttaṁ sucaitanya-siddhayai || 15 ||",
    "Salutations, salutations to You, supreme Master governing the entire world's experience and order! My mind has turned earnestly to serving Your twin lotus feet for the attainment of pure Consciousness (sucaitanya)!",
    "विवरणम्: लोकभोगप्रपञ्चनियन्तृत्वेऽपि भक्तस्य चित्तं सुचैतन्यसिद्ध्यर्थं पादसेवायां प्रवृत्तम्।",
    "Frames devotion explicitly as a direct means to realizing pure Consciousness ('sucaitanya-siddhi'). Preserves printed 'सिद्धयै' (standard: 'सिद्ध्यै')."
  ),
  mkRb(
    16,
    "१६",
    "शिलापि त्वदङ्घ्रिक्षमासङ्गिरेणु — Even a Stone Awakened at Your Touch",
    "शिलापि त्वदङ्घ्रिक्षमासङ्गिरेणु-\nप्रसादाद्धि चैतन्यमाधत्त राम।\nनरस्त्वत्पदद्वन्द्वसेवाविधाना-\nत्सुचैतन्यमेतीति किं चित्रमत्र।।16।।",
    "śilāpi tvad-aṅghri-kṣamā-saṅgi-reṇu-\nprasādādd hi caitanyam ādhatta rāma |\nnaras tvat-pada-dvandva-sevā-vidhānāt\nsucaitanyam etīti kiṁ citram atra || 16 ||",
    "Even a lifeless stone (Ahalyā) received living consciousness by the grace of the dust touching Your feet, O Rāma! What wonder then if a human being attains pure awakening through worshipping Your twin lotus feet?",
    "विवरणम्: अहल्याशापमोचनदृष्टान्तेन पादसेवायाः चैतन्यप्रदत्वम् उपपादितम्।",
    "Beloved kaivalya logic (kaimutika-nyāya): if dust alone revived stone Ahalyā, devoted service surely awakens the human heart!"
  ),
  mkRb(
    17,
    "१७",
    "पवित्रं चरित्रम् — Remembering Your Sacred Story Frees From Death",
    "पवित्रं चरित्रं विचित्रं त्वदीयं\nनरा ये स्मरन्त्यन्वहं रामचन्द्र।\nभवन्तं भवान्तं भरन्तं भजन्तो\nलभन्ते कृतान्तं न पश्यन्त्यतोऽन्ते।।17।।",
    "pavitraṁ caritraṁ vicitraṁ tvadīyaṁ\nnarā ye smaranty anvahaṁ rāmacandra |\nbhavantaṁ bhavāntaṁ bharantaṁ bhajanto\nlabhante kṛtāntaṁ na paśyanty ato 'nte || 17 ||",
    "Those mortals who daily remember Your pure, wondrous story, O Rāmacandra—adoring You, the End of rebirth and Sustainer of all—attain You and at the end never behold Death!",
    "विवरणम्: नित्यरामचरितस्मरणेन भवान्तप्राप्तिः, मृत्युभयनाशश्च।",
    "Musical 'bh-' alliteration ('bhavantaṁ bhavāntaṁ bharantaṁ bhajanto') echoing the healing power of Rāmāyaṇa smaraṇa."
  ),
  mkRb(
    18,
    "१८",
    "स पुण्यः स गण्यः — Blessed Is He Who Knows Rāma Beyond Speech & Mind",
    "स पुण्यः स गण्यः शरण्यो ममायं\nनरो वेद यो देवचूडामणिं त्वाम्।\nसदाकारमेकं चिदानन्दरूपं\nमनोवागगम्यं परं धाम राम।।18।।",
    "sa puṇyaḥ sa gaṇyaḥ śaraṇyo mamāyaṁ\nnaro veda yo devacūḍāmaṇiṁ tvām |\nsadākāram ekaṁ cidānanda-rūpaṁ\nmano-vāg-agamyaṁ paraṁ dhāma rāma || 18 ||",
    "Blessed, honored, and my very refuge is that person who knows You, crest-jewel of the gods, O Rāma—the One eternal Reality, Bliss-Consciousness, supreme Abode beyond the reach of mind and speech!",
    "विवरणम्: 'यतो वाचो निवर्तन्ते' इति श्रुतिसारं रामं यो जानाति स एव पूज्यः शरण्यश्च।",
    "Deeply egalitarian Advaita reverence: whoever realizes Rāma as 'mano-vāg-agamyaṁ paraṁ dhāma' is blessed and worthy of refuge."
  ),
  mkRb(
    19,
    "१९",
    "प्रचण्डप्रताप — Breaking Śiva's Mighty Bow in Boyhood",
    "प्रचण्डप्रतापप्रभावाभिभूत-\nप्रभूतारिवीर प्रभो रामचन्द्र।\nबलं ते कथं वर्ण्यतेऽतीव बाल्ये\nयतोऽखण्डि चण्डीशकोदण्डदण्डम्।।19।।",
    "pracaṇḍa-pratāpa-prabhāvābhibhūta-\nprabhūtāri-vīra prabho rāmacandra |\nbalaṁ te kathaṁ varṇyate 'tīva bālye\nyato 'khaṇḍi caṇḍīśa-kodaṇḍa-daṇḍam || 19 ||",
    "O Lord Rāmacandra, whose blazing prowess overwhelms hosts of mighty foes! How can Your strength ever be described, when even in boyhood You snapped in two the mighty bow of Lord Śiva (Pināka)?",
    "विवरणम्: बाल्यकाले एव शिवधनुर्भङ्गलीलया भगवतोऽमितं बलं प्रदर्शितम्।",
    "Celebrates the iconic Sītā-svayaṁvara feat in crisp, vigorous Bhujaṅgaprayāta cadence."
  ),
  mkRb(
    20,
    "२०",
    "दशग्रीवमुग्रम् — Who Else Could Vanquish Rāvaṇa Across Three Worlds?",
    "दशग्रीवमुग्रं सपुत्रं समित्रं\nसरिद्दुर्गमध्यस्थरक्षोगणेशम्।\nभवन्तं विना राम वीरो नरो वा-\nसुरो वामरो वा जयेत्कस्त्रिलोक्याम्।।20।।",
    "daśagrīvam ugraṁ saputraṁ samitraṁ\nsarid-durga-madhyastha-rakṣo-gaṇeśam |\nbhavantaṁ vinā rāma vīro naro vā-\nsuro vāmaro vā jayet kas trilokyām || 20 ||",
    "Without You, O Rāma, what hero across the three worlds—human, demon, or god—could ever have conquered fierce ten-headed Rāvaṇa with his sons and allies inside his ocean-girt fortress?",
    "विवरणम्: महापराक्रमस्य रावणस्य वधे श्रीरामस्य अद्वितीयं शौर्यम्।",
    "Note the clever sandhi wordplay: 'vā-suro vā-maro vā' (or asura or god)."
  ),
  mkRb(
    21,
    "२१",
    "सदा राम रामेति — Adoring Hanumān Drinking Rāma-Nectar",
    "सदा राम रामेति रामामृतं ते\nसदाराममानन्दनिष्यन्दकन्दम्।\nपिबन्तं नमन्तं सुदन्तं हसन्तं\nहनूमन्तमन्तर्भजे तं नितान्तम्।।21।।",
    "sadā rāma rāmeti rāmāmṛtaṁ te\nsadārāmam ānanda-niṣyanda-kandam |\npibantaṁ namantaṁ sudantaṁ hasantaṁ\nhanūmantam antar bhaje taṁ nitāntam || 21 ||",
    "Constantly drinking the nectar of Your name 'Rāma, Rāma!'—the ever-joyful fountainhead of flowing bliss—bowing with bright smiling face, I deeply adore Hanumān within my heart!",
    "विवरणम्: नित्यरामनामसुधापानरतं श्रीहनूमन्तं स्वहृदये ध्यायति।",
    "Charming internal rhyme ('pibantaṁ namantaṁ sudantaṁ hasantaṁ hanūmantam') celebrating the archetypal bhakta."
  ),
  mkRb(
    22,
    "२२",
    "पिबन्नन्वहं नन्वहं नैव मृत्योः — Fearless of Death Through Your Grace Alone",
    "सदा राम रामेति रामामृतं ते\nसदाराममानन्दनिष्यन्दकन्दम्।\nपिबन्नन्वहं नन्वहं नैव मृत्यो-\nर्बिभेमि प्रसादादसादात्तवैव।।22।।",
    "sadā rāma rāmeti rāmāmṛtaṁ te\nsadārāmam ānanda-niṣyanda-kandam |\npibann anvahaṁ nanv ahaṁ naiva mṛtyor\nbibhemi prasādād asādāt tavaiva || 22 ||",
    "Drinking daily that nectar of Your name 'Rāma, Rāma!'—the ever-joyful root of overflowing bliss—truly I have no fear of death whatsoever, solely through Your grace, Your grace!",
    "विवरणम्: रामनामसुधायाः नित्यसेवनेन मृत्युभयात् पूर्णं स्वातन्त्र्यम्।",
    "Directly echoes v. 21's refrain, applying Hanumān's joy to the singer's own fearless heart! Preserves printed 'प्रसादादसादात्तवैव' (standard: 'प्रसादात्प्रसादात्तवैव')."
  ),
  mkRb(
    23,
    "२३",
    "असीतासमेतैः — No Need for Any Deity Apart From Rāma (I)",
    "असीतासमेतैरकोदण्डभूषै-\nरसौमित्रिवन्द्यैरचण्डप्रतापैः।\nअलङ्केशकालैरसुग्रीवमित्रै-\nररामाभिधेयैरलं दैवतैर्नः।।23।।",
    "asītā-sametair akodaṇḍa-bhūṣair\nasaumitri-vandyair acaṇḍa-pratāpaiḥ |\nalaṅkeśa-kālair asugrīva-mitrair\narāmābhidheyair alaṁ daivatair naḥ || 23 ||",
    "Enough for us of deities without Sītā, unadorned with the bow, unhonored by Lakṣmaṇa, lacking fierce valor, not fatal to Laṅkā's lord, unbefriended by Sugrīva—deities not named Rāma!",
    "विवरणम्: अनन्यभक्तिं दर्शयत् 'अरामाभिधेयैरलं दैवतैर्नः' इति प्रसिद्धं श्लोकत्रयम्।",
    "First of a fiery three-verse ananyabhakti triad celebrating complete single-pointed devotion to Śrī Rāma."
  ),
  mkRb(
    24,
    "२४",
    "अवीरासनस्थैः — No Need for Any Deity Apart From Rāma (II)",
    "अवीरासनस्थैरचिन्मुद्रिकाढ्यै-\nरभक्ताञ्जनेयादितत्त्वप्रकाशैः।\nअमन्दारमूलैरमन्दारमालै-\nररामाभिधेयैरलं दैवतैर्नः।।24।।",
    "avīrāsanasthair acinmudrikāḍhyair\nabhaktāñjaneyādi-tattva-prakāśaiḥ |\namandāra-mūlair amandāra-mālair\narāmābhidheyair alaṁ daivatair naḥ || 24 ||",
    "Enough for us of deities not seated in vīrāsana, not showing the Cinmudrā, not revealing Truth to devotees like Hanumān, not resting beneath the mandāra tree wearing mandāra garlands—deities not named Rāma!",
    "विवरणम्: योगिराज-चिन्मुद्राधारी-गुरुस्वरूपस्य श्रीरामस्य अनन्यस्तुतिः।",
    "Second of the ananyabhakti triad, highlighting Rāma's yogic posture and teaching role."
  ),
  mkRb(
    25,
    "२५",
    "असिन्धुप्रकोपैः — No Need for Any Deity Apart From Rāma (III)",
    "असिन्धुप्रकोपैरवन्द्यप्रतापै-\nरबन्धुप्रयाणैरमन्दस्मिताढ्यैः।\nअदण्डप्रवासैरखण्डप्रबोधै-\nररामाभिधेयैरलं दैवतैर्नः।।25।।",
    "asindhu-prakopair avandya-pratāpair\nabandhu-prayāṇair amanda-smitāḍhyaiḥ |\nadaṇḍa-pravāsair akhaṇḍa-prabodhair\narāmābhidheyair alaṁ daivatair naḥ || 25 ||",
    "Enough for us of deities who never roused the ocean's awe, lacked incomparable valor, did not journey with brothers, wore no bright gentle smile, undertook no exile to uphold dharma, or lacked unbroken awakening (akhaṇḍa-prabodha)—deities not named Rāma!",
    "विवरणम्: 'अखण्डप्रबोधैः' इति निर्गुणब्रह्मस्वरूपतायाः अनन्यनिष्ठा।",
    "Crowning stanza of the triad uniting epic Rāmāyaṇa episodes with non-dual 'akhaṇḍa-prabodha'."
  ),
  mkRb(
    26,
    "२६",
    "हरे राम सीतापते — Look Upon Me Chanting Your Names, O Kinsman of All!",
    "हरे राम सीतापते रावणारे\nखरारे मुरारेऽसुरारे परेति।\nलपन्तं नयन्तं सदाकालमेवं\nसमालोकयालोकयाशेषबन्धो।।26।।",
    "hare rāma sītāpate rāvaṇāre\nkharāre murāre 'surāre pareti |\nlapantaṁ nayantaṁ sadā-kālam evaṁ\nsamālokayālokayāśeṣa-bandho || 26 ||",
    "'O Hari, Rāma, Lord of Sītā, Foe of Rāvaṇa, Foe of Khara, Foe of Mura, Foe of demons, Supreme One!'—O Kinsman of all beings, look kindly, look upon me passing all my days ever whispering these names!",
    "विवरणम्: नामजपपरायणस्य भक्तस्य उपरि करुणादृष्टिपाताय आर्तप्रार्थना।",
    "Tender plea uniting Rāma and Kṛṣṇa names ('rāvaṇāre / murāre') in unceasing nāma-japa."
  ),
  mkRb(
    27,
    "२७",
    "नमस्ते सुमित्रासुपुत्राभिवन्द्य — Salutations to Rāma Adored by Lakṣmaṇa, Bharata & Hanumān",
    "नमस्ते सुमित्रासुपुत्राभिवन्द्य\nनमस्ते सदा कैकयीनन्दनेड्य।\nनमस्ते सदा वानराधीशवन्द्य\nनमस्ते नमस्ते सदा रामचन्द्र।।27।।",
    "namas te sumitrā-suputrābhivandya\nnamas te sadā kaikeyī-nandaneḍya |\nnamas te sadā vānarādhīśa-vandya\nnamas te namas te sadā rāmacandra || 27 ||",
    "Salutations to You, adored by Sumitrā's noble son (Lakṣmaṇa)! Salutations to You, praised ever by Kaikeyī's son (Bharata)! Salutations to You, worshipped by the monkey-chiefs (Sugrīva and Hanumān)! Salutations, salutations to You forever, O Rāmacandra!",
    "विवरणम्: लक्ष्मण-भरत-वानराधीशवन्दितस्य श्रीरामस्य नमनचतुष्टयम्।",
    "Pure rhythmic crescendo leading straight into the closing prasāda prayer."
  ),
  mkRb(
    28,
    "२८",
    "प्रसीद प्रसीद प्रचण्डप्रताप — Be Gracious, Be Gracious, O Compassionate Lord!",
    "प्रसीद प्रसीद प्रचण्डप्रताप\nप्रसीद प्रसीद प्रचण्डारिकाल।\nप्रसीद प्रसीद प्रपन्नानुकम्पिन्\nप्रसीद प्रसीद प्रभो रामचन्द्र।।28।।",
    "prasīda prasīda pracaṇḍa-pratāpa\nprasīda prasīda pracaṇḍāri-kāla |\nprasīda prasīda prapannānukampin\nprasīda prasīda prabho rāmacandra || 28 ||",
    "Be gracious, be gracious, O Mighty in splendor! Be gracious, be gracious, O Destroyer of fierce foes! Be gracious, be gracious, O Compassionate to those who surrender! Be gracious, be gracious, O Lord Rāmacandra!",
    "विवरणम्: अष्टवारं 'प्रसीद' इति शरणार्थिनः परमदीनप्रार्थना।",
    "Eightfold 'prasīda' litany surrendering everything into Rāma's grace."
  ),
  mkRb(
    29,
    "२९",
    "भुजङ्गप्रयातं परं वेदसारम् — Phalaśruti: Becoming One With Rāmacandra",
    "भुजङ्गप्रयातं परं वेदसारं\nमुदा रामचन्द्रस्य भक्त्या च नित्यम्।\nपठन्सन्ततं चिंन्तयन्स्वान्तरङ्गे\nस एव स्वयं रामचन्द्रः स धन्यः।।29।।",
    "bhujaṅga-prayātaṁ paraṁ veda-sāraṁ\nmudā rāmacandrasya bhaktyā ca nityam |\npaṭhan santataṁ ciṁntayan svāntaraṅge\nsa eva svayaṁ rāmacandraḥ sa dhanyaḥ || 29 ||",
    "Whoever daily recites with joy and devotion this Bhujaṅgaprayāta hymn—the very essence of the Vedas—ever contemplating Rāmacandra within his own heart, that blessed one is himself Rāmacandra!",
    "विवरणम्: 'स एव स्वयं रामचन्द्रः'—ब्रह्मविद् ब्रह्मैव भवतीति अद्वैतफलश्रुतिः।",
    "Pure Advaita climax matching Muṇḍaka Upaniṣad 3.2.9 ('brahma veda brahmaiva bhavati'): knowing Rāma within, the devotee realizes non-difference from Him! Preserves printed 'चिंन्तयन्' (standard: 'चिन्तयन्')."
  ),
];

export const RAMABHUJANGAPRAYATA_VERSES: GranthaVerse[] = rawVerses.map((v, idx) =>
  idx === rawVerses.length - 1
    ? { ...v, bhashyaExtract: `${v.bhashyaExtract}\n\n${RAMABHUJANGAPRAYATA_COLOPHON}` }
    : v
);

export const RAMABHUJANGAPRAYATA_GRANTHA: TextEntry = {
  id: "ramabhujangaprayatastotram",
  title: "Śrī Rāmabhujaṅgaprayātastotram",
  transliteratedTitle:
    "Śrī Rāmabhujaṅgaprayātastotram (श्रीरामभुजङ्गप्रयातस्तोत्रम् — श्रीमच्छङ्करभगवत्पूज्यपादविरचितम्)",
  author: "Śrīmad Ādi Śaṅkarācārya (श्रीमच्छङ्करभगवत्पूज्यपादः)",
  century: "8th Century CE",
  school: "Advaita Vedānta (Kevalādvaita — Śaṅkara Paramparā)",
  paramparaId: "advaita",
  schoolTag: "Stotra / Bhujaṅgaprayāta",
  foundationalText:
    "Sweeping Twenty-Nine-Verse Bhujaṅgaprayāta Hymn Adoring Śrī Rāma as Tāraka-Brahman, Cinmudrā-Guru & Pure Saccidānanda",
  totalVersesOrSutras: "29 Classical Ślokas (Bhujaṅgaprayāta Metre)",
  language: "Classical Philosophical Sanskrit (संस्कृतम्)",
  scriptStyle: "Bhujaṅgaprayāta Metre (12 syllables per pāda)",
  description:
    "Śrī Rāmabhujaṅgaprayātastotram is an electrifying twenty-nine-verse hymn in the galloping Bhujaṅgaprayāta metre traditionally attributed to Śrīmad Ādi Śaṅkarācārya. Opening with Rāma as pure Saccidānanda, Śiva, and the Tāraka-Brahman whispered in Kāśī (vv. 1–3), it envisions Him teaching Hanumān through the Cinmudrā (vv. 4–7), invokes His bow-and-arrow protection at death (v. 8), hails Him as pure Consciousness reviving even stone Ahalyā (vv. 11–18), sings His epic prowess and the nectar of His name (vv. 19–22), offers a fiery three-verse oath of exclusive devotion (vv. 23–25), and closes with an eightfold 'prasīda' litany culminating in non-dual realization: 'sa eva svayaṁ rāmacandraḥ' (v. 29).",
  refutationsDet:
    "Dissolves fear of death and scattered devotion, declaring that Rāma is neither remote nor limited to external form but shines as pure Consciousness (sucaitanya) within.",
  supportsDet:
    "Tāraka-Brahman nāma-smaraṇa, Rāma as Cinmudrā-Guru, exclusive ananya-bhakti, and Advaita identity ('sa eva svayaṁ rāmacandraḥ').",
  chapters: [
    {
      id: "rmbh-ch1",
      chapterTitle: "Śrī Rāmabhujaṅgaprayātastotram — Complete Hymn (Verses 1–29)",
      chapterTitleSanskrit: "श्रीरामभुजङ्गप्रयातस्तोत्रम् — सम्पूर्णम् (श्लोकाः १–२९)",
      summary:
        "Complete 29-verse Bhujaṅgaprayāta hymn praising Śrī Rāma as Tāraka-Brahman, Cinmudrā-teacher to Hanumān, destroyer of death's fear, and one's own supreme Self.",
      verses: RAMABHUJANGAPRAYATA_VERSES,
    },
  ],
};
