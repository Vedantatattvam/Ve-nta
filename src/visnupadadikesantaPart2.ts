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

export const VISNUPADADIKESANTA_PART2: GranthaVerse[] = [
  mkVp(
    27,
    "२७",
    "रोमराजिः — The Line of Dark Hair Ascending to the Lotus Face",
    "नाभीनालीकमूलादधिकपरिमलोन्मोहितानामलीनां\nमाला नीलेव यान्ती स्फुरति रूचिमती वक्त्रपद्मोन्मुखी या।\nरम्या सा रोमराजिर्माहितरूचिकरी मध्यभागस्य विष्णो-\nश्चित्तस्था मा विरंसीञ्चिरतरमुचितां साधयन्ती श्रीयं नः।।27।।",
    "nābhī-nālīka-mūlād adhika-parimalonmohitānām alīnāṁ\nmālā nīleva yāntī sphurati rūcimatī vaktra-padmonmukhī yā |\nramyā sā romarājir māhita-rūcikarī madhya-bhāgasya viṣṇoś\ncittasthā mā viraṁsīñ cirataram ucitāṁ sādhayantī śrīyaṁ naḥ || 27 ||",
    "Rising like a dark line of bees intoxicated by richer fragrance ascending from the navel-lotus toward the lotus face—may that lovely line of hair adorning Viṣṇu's waist, abiding in our mind, never cease securing lasting grace and prosperity for us!",
    "विवरणम्: नाभिपद्मात् मुखपद्मं प्रति धावन्तीव भ्रमरमाला—इति रोमराजेः रम्योत्प्रेक्षा।",
    "Classic poetic bridge moving from the waist upward to the chest. Preserves printed 'रूचिमती', 'र्माहितरूचिकरी', 'विरंसीञ्चिरतर', 'श्रीयं' (standard: 'रुचिमती', 'महितरुचिकरी', 'विरंसीच्चिरतर', 'श्रियं')."
  ),
  mkVp(
    28,
    "२८",
    "वक्षःस्थलम् — The Broad Chest, Cool Pleasure-Garden for Weary Pilgrims",
    "संस्तीर्णं कौस्तुभांशुप्रसरकिसलयैर्मुग्धमुक्ताफलाढ्यं\nश्रीवत्सोल्लासि फुल्लप्रतिनववनमालाङ्कि राजद्भुजान्तम्।\nवक्षः श्रीवृक्षकान्तं मधुकरनिकरश्यामलं शार्ङ्गपाणेः\nसंसाराध्वश्रमार्तैरुपवनमिव यत्सेवितं तत्प्रपद्ये।।28।।",
    "saṁstīrṇaṁ kaustubhāṁśu-prasara-kisalayair mugdha-muktāphalāḍhyaṁ\nśrīvatsollāsi phulla-pratinava-vanamālāṅki rājad-bhujāntam |\nvakṣaḥ śrī-vṛkṣa-kāntaṁ madhukara-nikara-śyāmalaṁ śārṅgapāṇeḥ\nsaṁsārādhva-śramārtair upavanam iva yat sevitaṁ tat prapadye || 28 ||",
    "Strewn with glowing Kaustubha rays like tender sprouts, rich with lovely pearls, bright with Śrīvatsa, garlanded with fresh blooming forest flowers, dark as a swarm of bees—I take refuge in that chest of Śārṅga-bearing Viṣṇu, like a shaded pleasure-garden sought by travelers exhausted on the road of saṁsāra!",
    "विवरणम्: संसारमार्गश्रान्तानां जीवानां विश्रामोपवनरूपं श्रीविष्णोर्वक्षःस्थलम्।",
    "Deeply comforting image: Viṣṇu's chest is a cool forest grove ('upavanam') welcoming weary saṁsāra travelers."
  ),
  mkVp(
    29,
    "२९",
    "श्रीवत्सः — The Śrīvatsa Mark Like a Bee Upon a Blossom",
    "कान्तं वक्षो नितानतं विदधदिव गलं कालिमा कालशत्रो-\nरिन्दोर्बिम्बं यथाङ्को मधुप इव तरोर्मञ्जरीं राजते यः।\nश्रीमान्नित्यं विधेयादविरलमिलितः कौस्तुभश्रीप्रतानैः\nश्रीवत्सः श्रीपतेः स श्रिय इव दयितो वत्स उञ्चैःश्रियं नः।।29।।",
    "kāntaṁ vakṣo nitānataṁ vidadhad iva galaṁ kālimā kāla-śatror\nindor bimbaṁ yathāṅko madhupa iva taror mañjarīṁ rājate yaḥ |\nśrīmān nityaṁ vidheyād avirala-militaḥ kaustubha-śrī-pratānaiḥ\nśrīvatsaḥ śrīpateḥ sa śriya iva dayito vatsa uñcaiḥ-śriyaṁ naḥ || 29 ||",
    "Adorning His chest as the dark blue hue adorns Śiva's throat, as the cool spot graces the full moon, as a bee graces a flowering cluster—may that glorious Śrīvatsa mark, blended inseparably with Kaustubha's rays and dear as a child to Lakṣmī, forever grant us supreme splendor!",
    "विवरणम्: नीलकण्ठस्य गरलशोभावत्, चन्द्राङ्कवत् श्रीपतेः श्रीवत्सचिह्नस्य सौन्दर्यवर्णनम्।",
    "Harmonious Śaiva-Vaiṣṇava simile comparing Śrīvatsa on Viṣṇu's chest to the blue mark on Śiva's throat. Preserves printed 'नितानतं' and 'उञ्चैःश्रियं' (standard: 'नितान्तं', 'उच्चैःश्रियं')."
  ),
  mkVp(
    30,
    "३०",
    "कौस्तुभमणिः — The Kaustubha Jewel, Sun in the Sky of Nārāyaṇa's Chest",
    "संभूयाम्भोधिमध्यात्सपदि सहजया यः श्रिया संनिधत्ते\nनीले नारायणोरःस्थलगगनतले हारतारोपसेव्ये।\nआशाः सर्वाः प्रकाशा विदधदपिदधञ्चात्मभासान्यतेजां-\nस्याश्र्यर्यस्याकरो नो द्युमणिरिव मणिः कौस्तुभः सोऽस्तु भूत्यै।।30।।",
    "saṁbhūyāmbhodhi-madhyāt sapadi sahajayā yaḥ śriyā saṁnidhatte\nnīle nārāyaṇoraḥ-sthala-gagana-tale hāra-tāropasevye |\nāśāḥ sarvāḥ prakāśā vidadhad apidadhañ cātma-bhāsānya-tejāṁ-\nsy āśryaryasyākaro no dyumaṇir iva maṇiḥ kaustubhaḥ so 'stu bhūtyai || 30 ||",
    "Born straight from the ocean alongside His twin sister Śrī, resting in the deep blue sky of Nārāyaṇa's chest attended by pearl necklaces like stars, flooding every quarter with light while eclipsing all other splendors—may that wondrous jewel Kaustubha, like the blazing sun, bless us with prosperity!",
    "विवरणम्: वक्षःस्थलगगने हारतारकापरिवृतस्य सूर्यसदृशस्य कौस्तुभमणेः ध्यानम्।",
    "Radiant astronomical metaphor: dark chest = night sky, pearls = stars, Kaustubha = sun! Preserves printed 'आश्र्यर्यस्याकरो' (standard: 'आश्चर्यस्याकरो')."
  ),
  mkVp(
    31,
    "३१",
    "वैजयन्ती वनमाला — The Five-Colored Garland Swaying Upon His Shoulders",
    "या वायावानुकूल्यात्सरति मणिरूचा भासमाना समाना\nसाकं साकम्पमंसे वसित विदधती वासुभद्रं सुभद्रम्।\nसारं सारङ्गसंघैर्मुखरितकुसुमा मेचकान्ता च कान्ता\nमाला मालालितास्मान्न विरमतु सुखैर्योजयन्ती जयन्ती।।31।।",
    "yā vāyāv ānukūlyāt sarati maṇi-rūcā bhāsamānā samānā\nsākaṁ sākampam aṁse vasita vidadhatī vāsubhadraṁ subhadram |\nsāraṁ sāraṅga-saṁghair mukharita-kusumā mecakāntā ca kāntā\nmālā mālālitāsmān na viramatu sukhair yojayantī jayantī || 31 ||",
    "Swaying gently in the breeze, shimmering with gem-light upon the Lord's broad shoulders, its dark-blue blossoms humming with delighted bees—may that victorious, lovely garland Vaijayantī never cease uniting us with unfailing joy!",
    "विवरणम्: शब्डालंकारयुक्तायां स्रग्धरायां वनमालायाः सजीवसौन्दर्यवर्णनम्।",
    "Virtuoso yamaka alliteration ('samānā / sākaṁ / sāraṁ / mālā mālālitā'). Preserves printed 'मणिरूचा' (standard: 'मणिरुचा')."
  ),
  mkVp(
    32,
    "३२",
    "बाहुमूलम् — The Shoulders Removing the Pain of Bondage",
    "हारस्योरूप्रभाभिः प्रतिनववनमालांशुभिः प्रांशुरूपैः\nश्रीभिश्चाप्यङ्गदानां कबलितरुचि यन्निष्कभाभिश्च भाति।\nबाहुल्येनैव बद्धाञ्जलिपुटमजितस्याभियाचामहे त-\nद्बन्धार्तिं बाधतां नो बहुविहतिकरीं बन्धुरं बाहुमूलम्।।32।।",
    "hārasyorū-prabhābhiḥ pratinava-vanamālāṁśubhiḥ prāṁśu-rūpaiḥ\nśrībhiś cāpy aṅgadānāṁ kabalita-ruci yan niṣka-bhābhiś ca bhāti |\nbāhulyenaiva baddhāñjali-puṭam ajitasyābhiyācāmahe tad\nbandhārtiṁ bādhatāṁ no bahu-vihatikarīṁ bandhuraṁ bāhumūlam || 32 ||",
    "Aglow with blended rays of pearl necklaces, fresh flower garlands, armlets, and golden breast-ornaments—with folded hands we repeatedly pray that the graceful shoulders of the Invincible Lord shatter the painful knots of our worldly bondage!",
    "विवरणम्: बाहुमूलस्तुत्या भवबन्धनानां निवृत्तिः प्रार्थ्यते।",
    "Rich 'ba/bh' alliteration underscoring 'bandhārtiṁ' (suffering of bondage) destroyed by 'bāhumūlam'. Preserves printed 'हारस्योरू' (standard: 'हारस्योरु')."
  ),
  mkVp(
    33,
    "३३",
    "हरिबाहवः — The Mighty Arms Dispelling All Delusion",
    "विश्वत्राणैंकदीक्षास्तदनुगुणगुणक्षत्रनिर्माणदक्षाः\nकर्तारो दुर्निरूपस्फुटगुणयशसां कर्मणामद्भुतानाम्।\nशार्ङ्गं बाणं कृपाणं फलकमरिगदे पद्मशङ्खौ सहस्रं\nबिभ्राणाः शस्त्रजालं मम दधतु हरेर्बाहवो मोहहानिम्।।33।।",
    "viśva-trāṇaiṅka-dīkṣās tad-anuguṇa-guṇa-kṣatra-nirmāṇa-dakṣāḥ\nkartāro durnirūpa-sphuṭa-guṇa-yaśasāṁ karmaṇām adbhutānām |\nśārṅgaṁ bāṇaṁ kṛpāṇaṁ phalakam ari-gade padma-śaṅkhau sahasraṁ\nbibhrāṇāḥ śastra-jālaṁ mama dadhatu harer bāhavo moha-hānim || 33 ||",
    "Solemnly consecrated to protecting the universe, skilled in establishing dharma, performers of wondrous deeds beyond measure, wielding bow, arrow, sword, shield, discus, mace, lotus, conch, and a thousand weapons—may the arms of Hari destroy all my delusion!",
    "विवरणम्: अष्टबाहुरूपादिविश्वरक्षादीक्षितानां हरिबाहूनां ध्यानं मोहविनाशकम्।",
    "Recalls Viṣṇu's eight-armed cosmic form holding all classic emblems for the eradication of 'moha'. Preserves printed 'विश्वत्राणैंक' (standard: 'विश्वत्राणैक')."
  ),
  mkVp(
    34,
    "३४",
    "कण्ठः — The Conch-Like Throat Marked by Lakṣmī's Bangles",
    "कण्ठाकल्पोद्गतैर्यः कनकमयलसत्कुण्डलोत्थैरूदारै-\nरूद्योतैः कौस्तुभस्याप्युरूभिरूपचितश्चित्रवर्णो विभाति।\nकण्ठाश्लेषे रमायाः करवलयपदैर्मुद्रिते भद्ररूपे\nवैकुण्ठीयेऽत्र कण्ठे वसतु मम मतिः कुण्ठभावं विहाय।।34।।",
    "kaṇṭhākalpodgatair yaḥ kanakamaya-lasat-kuṇḍalotthair ūdārai-\nrūdyotaiḥ kaustubhasyāpy urūbhir ūpacitaś citra-varṇo vibhāti |\nkaṇṭhāśleṣe ramāyāḥ kara-valaya-padair mudrite bhadra-rūpe\nvaikuṇṭhīye 'tra kaṇṭhe vasatu mama matiḥ kuṇṭha-bhāvaṁ vihāya || 34 ||",
    "Shining in myriad hues blended from neck-ornaments, gleaming golden earrings, and the radiance of Kaustubha, auspiciously imprinted by the bangles of Lakṣmī's embrace—may my mind shed all dullness and rest steadily upon this throat of Vaikuṇṭha's Lord!",
    "विवरणम्: 'कुण्ठभावं विहाय वैकुण्ठीये कण्ठे' इति श्लेषसौन्दर्येण बुद्धिप्रखरताप्रार्थना।",
    "Playful wordplay connecting 'kuṇṭha' (dullness) with 'Vaikuṇṭha' and 'kaṇṭha' (throat). Preserves printed 'रूह/रू' long-ū variants (standard: short 'उ')."
  ),
  mkVp(
    35,
    "३५",
    "अधरः (दन्तवासः) — The Crimson Lower Lip, Sun Destroying Darkness of Sin",
    "पद्मानन्दप्रदाता परिलसदरुणश्रीपरीताग्रभागः\nकाले काले च कम्बुप्रवरशशधरापूरणे यः प्रवीणः।\nवक्त्राकाशान्तरस्थस्तिरयति नितरां दन्ततारौघशोभां\nश्रीभर्तुर्दन्तवासोद्युमणिरघतमोनाशनायास्त्वसौ नः।।35।।",
    "padmānanda-pradātā parilasad-aruṇa-śrī-parītāgra-bhāgaḥ\nkāle kāle ca kambu-pravara-śaśadharāpūraṇe yaḥ pravīṇaḥ |\nvaktrākāśāntarasthas tirayati nitarāṁ danta-tāraugha-śobhāṁ\nśrī-bhartur dantavāso-dyumaṇir agha-tamo-nāśanāyāstv asau naḥ || 35 ||",
    "Giving joy to Padmā (Lakṣmī) as the dawn sun gladdens the lotus, glowing rosy at its rim, ever skilled at filling the moon-white conch Pāñcajanya, outshining the starry gleam of His teeth in the sky of His face—may that sun-like lip of Śrī's Lord dispel the darkness of our sins!",
    "विवरणम्: भगवतोऽधरमण्डलस्य सूर्यरूपत्वेन उपवर्णनं—पद्मानन्दप्रदं, दन्ततारकातिरस्कर्तृ।",
    "Double pun on 'padmā' (Goddess Lakṣmī / lotus) and 'kambu' (conch / moon)."
  ),
  mkVp(
    36,
    "३६",
    "दन्ताली — The Gleaming Teeth Like Stars Within the Moon-Face",
    "नित्यं स्नेहातिरेकान्निजकमितुरलं विप्रयोगाक्षमा या\nवक्त्रेन्दोरन्तराले कृतवसतिरिवाभाति नक्षत्रराजिः।\nलक्ष्मीकान्तस्य कान्ताकृतिरतिविलसन्मुग्धमुक्त्तावलिश्री-\nर्दन्ताली संततं सा नतिनुतिनिरतानक्षतान्रक्षतान्नः।।36।।",
    "nityaṁ snehātirekān nija-kamitur alaṁ viprayogākṣamā yā\nvaktrendor antarāle kṛta-vasatir ivābhāti nakṣatra-rājiḥ |\nlakṣmī-kāntasya kāntākṛtir ativilasan-mugdha-mukttāvali-śrīr\ndantālī saṁtataṁ sā nati-nuti-niratān akṣatān rakṣatān naḥ || 36 ||",
    "Gleaming like a cluster of stars unable to bear parting from their beloved Moon and therefore dwelling right inside His moon-face—lovely as a sparkling string of pearls, may that row of teeth of Lakṣmī's Lord protect unharmed all of us who bow and sing His praise!",
    "विवरणम्: मुखचन्द्रे नक्षत्रमालैव शोभमानायाः दन्तपङ्क्तेः स्तुतिः।",
    "Preserves printed 'मुक्त्तावलि' (standard: 'मुक्तावलि')."
  ),
  mkVp(
    37,
    "३७",
    "वरवचनसुधा (स्मितम्) — The Gracious Nectar-Words Welcoming Gods & Sages",
    "ब्रह्मन्ब्रह्मण्यजिह्मां मतिमपि कुरुषे देव संभावये त्वां\nशंभो शक्त्र त्रिलोकीमवसि किममरैर्नारदाद्याः सुखं वः।\nइत्थं सेवावनम्रं सुरमुनिनिकरं वीक्ष्य विष्णोः प्रसन्न-\nस्यास्येन्दोरस्रवन्ती वरवचनसुधाह्लादयेंन्मानसं नः।।37।।",
    "brahman brahmaṇy ajihmāṁ matim api kuruṣe deva saṁbhāvaye tvāṁ\nśaṁbho śaktra trilokīm avasi kim amarair nāradādyāḥ sukhaṁ vaḥ |\nitthaṁ sevāvanamraṁ sura-muni-nikaraṁ vīkṣya viṣṇoḥ prasanna-\nsyāsyendor asravantī vara-vacana-sudhāhlādayen mānasaṁ naḥ || 37 ||",
    "'O Brahmā, keep your mind straight upon the Vedas! O Śambhu, I honor you! O Indra, are you guarding the three worlds well with the gods? O Nārada and sages, are you at peace?'—may the nectar of gracious words flowing from the smiling moon-face of Viṣṇu as He greets the bowing gods and sages gladden our minds!",
    "विवरणम्: भगवतः करुणायुक्तमधुरसंवादस्य सजीवचित्रणम्।",
    "Utterly endearing dramatic vignette imagining Viṣṇu personally checking in on Brahmā, Śiva, Indra, and Nārada! Preserves printed 'शक्त्र' and 'आह्लादयेंन्मानसं' (standard: 'शक्र', 'आह्लादयेन्मानसं')."
  ),
  mkVp(
    38,
    "३८",
    "गण्डमण्डलम् — Cheeks Shining Like Emerald Mirrors Lit by Ruby Earrings",
    "कर्णस्थस्वर्णकम्रोज्ज्वलमकरमहाकुण्डलप्रोतदीप्य-\nन्माणिक्यश्रीप्रतानैः परिमिलितमलिश्यामलं कोमलं यत्।\nप्रोद्यत्सूर्याशुराजन्मरकतमुकुराकारचोरं मुरारे-\nर्गाढामागामिनीं नः शमयतु विपदं गण्डयोर्मण्डलं तत्।।38।।",
    "karṇastha-svarṇa-kamrojjvala-makara-mahā-kuṇḍala-prota-dīpya-\nnmāṇikya-śrī-pratānaiḥ parimilitam ali-śyāmalaṁ komalaṁ yat |\nprodyat-sūryāśu-rājan-marakata-mukurākāra-coraṁ murārer\ngāḍhām āgāminīṁ naḥ śamayatu vipadaṁ gaṇḍayor maṇḍalaṁ tat || 38 ||",
    "Soft and bee-dark, touched with ruby light from the grand golden makara-shaped earrings, stealing the beauty of emerald mirrors bathed in rising sunlight—may the pair of cheeks of Murāri avert every deep impending calamity from us!",
    "विवरणम्: मकरकुण्डलमाणिक्यरश्मिरञ्जितं, मरकतदर्पणसमं गण्डस्थलम्।",
    "Lush visual interplay of dark emerald skin and warm ruby earring reflections."
  ),
  mkVp(
    39,
    "३९",
    "घोणः (नासिका) — The Gracefully Arched Nose, Path of the Cosmic Breath",
    "वक्त्राम्भोजे लसन्तं मुहुरधरमणिं पक्कबिम्बाभिरामं\nदृष्ट्वा द्रष्टुं शुकस्य स्फुटमवतरतस्तुण्डदण्डायते यः।\nघोणः शोणीकृतात्मा श्रवणयुगलसत्कुण्डलोस्रैर्मुरारेः\nप्राणाख्यस्यानिलस्य प्रसरणसरणिः प्राणदानाथ नः स्यात्।।39।।",
    "vaktrāmbhoje lasantaṁ muhur adhara-maṇiṁ pakka-bimbābhirāmaṁ\ndṛṣṭvā draṣṭuṁ śukasya sphuṭam avataratas tuṇḍa-daṇḍāyate yaḥ |\nghoṇaḥ śoṇīkṛtātmā śravaṇa-yuga-lasat-kuṇḍalosrair murāreḥ\nprāṇākhyasyānilasya prasaraṇa-saraṇiḥ prāṇadānātha naḥ syāt || 39 ||",
    "Reddened by the glow of earrings as if a parrot were swooping down to taste the ripe bimba-fruit lip shining in the lotus face, pathway of the vital breath called Prāṇa—may the nose of Murāri protect and sustain our very life-breath!",
    "विवरणम्: नासिकायः शुकतुण्डोपमा, प्राणवायुसञ्चारमार्गत्वेन जीवनरक्षकत्वम्।",
    "Witty classical kavya conceit: a parrot mistaking the red lip for a bimba fruit! Preserves printed 'पक्कबिम्बाभिरामं' (standard: 'पक्वबिम्बाभिरामं')."
  ),
  mkVp(
    40,
    "४०",
    "नेत्रद्वयम् — Lotus Eyes Whose Light Are Sun and Moon",
    "दिक्कालौ वेदयन्तौ जगति मुहुरिमौ संचरन्तौ रवीन्दू\nत्रैलोक्यालोकदीपावभिदधति ययोरेव रूपं मुनीन्द्राः।\nअस्मानब्जप्रभे ते प्रचुरतरकृपानिर्भरं प्रेक्षमाणे\nपातामाताम्रशुक्लासितरूचिरूचिरे पद्मनेत्रस्य नेत्रे।।40।।",
    "dik-kālau vedayantau jagati muhur imau saṁcarantau ravīndū\ntrailokyāloka-dīpāv abhidadhati yayor eva rūpaṁ munīndrāḥ |\nasmān abja-prabhe te pracuratara-kṛpā-nirbharaṁ prekṣamāṇe\npātām ātāmra-śuklāsita-rūci-rūcire padma-netrasya netre || 40 ||",
    "Whose form great sages declare to be the very sun and moon moving through the sky to reveal space and time as lamps of the three worlds—lovely in rosy corners, pure white, and dark iris, gazing upon us filled with boundless compassion—may those lotus eyes of Lotus-eyed Viṣṇu protect us!",
    "विवरणम्: 'चक्षोः सूर्यो अजायत' इति श्रुत्यनुसारं रवीन्दुस्वरूपयोः कृपापूर्णयोः नेत्रयोः ध्यानम्।",
    "Echoes Puruṣasūkta's cosmic equation of the Divine eyes with sun and moon. Preserves printed 'रूचिरूचिरे' (standard: 'रुचिरुचिरे')."
  ),
  mkVp(
    41,
    "४१",
    "भ्रूयुगम् — The Brows Whose Slightest Flick Rules Gods & Demons",
    "पातात्पातालपातात्पतगपतिगतेर्भ्रूयुगं भुग्नममध्यं\nयेनेषञ्चालितेन स्वपदनियमिताः सासुरा देवसंधाः।\nनृत्यल्लाटरङ्गे रजनिकरतनोरर्धखण्डावदाते\nकालव्यालद्वयं वा विलसति समया वालिकामातरं नः।।41।।",
    "pātāt pātāla-pātāt pataga-pati-gater bhrū-yugaṁ bhugna-madhyaṁ\nyeneṣañ-cālitena sva-pada-niyamitāḥ sāsurā deva-saṁdhāḥ |\nnṛtyal-lāṭa-raṅge rajanikara-tanor ardha-khaṇḍāvadāte\nkāla-vyāla-dvayaṁ vā vilasati samayā vālikāmātaraṁ naḥ || 41 ||",
    "By whose slightest movement gods and demons alike stay firmly in their appointed places, gracefully arched like twin dark serpents sporting across the half-moon stage of the Lord's bright forehead—may the twin brows of Garuḍa-borne Viṣṇu save us from falling into lower worlds!",
    "विवरणम्: ईश्वरस्य लेशभ्रूभङ्गेनैव देवदानवानां नियमनं; ललाटरङ्गे तयोर्विलासः।",
    "Preserves printed 'येनेषञ्चालितेन' and 'वालिकामातरं' (standard: 'येनेषच्चालितेन', variant reading 'ललिका-/कालिका-' / printed form retained verbatim)."
  ),
  mkVp(
    42,
    "४२",
    "भ्रूलते — The Twin Brow-Creepers, Bows of Compassion",
    "लक्ष्माकारालकालिस्फुरदलिकशशाङ्कार्धसंदर्शसील-\nन्नेत्राम्भोजप्रबोधोत्सुकनिभृततरालीनभृङ्गच्छटाभे।\nलक्ष्मीनाथस्य लक्ष्यीकृतविबुधगणापाङ्गबाणासनार्ध-\nच्छाये नो भूरिभूतिप्रसवकुशलते भ्रूलते पालयेताम्।।42।।",
    "lakṣmākārālakāli-sphurad-alika-śaśāṅkārdha-saṁdarśa-sīla-\nnnetrāmbhoja-prabodhotsuka-nibhṛta-tarālīna-bhṛṅga-cchaṭābhe |\nlakṣmīnāthasya lakṣyīkṛta-vibudha-gaṇāpāṅga-bāṇāsanārdha-\ncchāye no bhūri-bhūti-prasava-kuśalate bhrūlate pālayetām || 42 ||",
    "Dark as a row of bees hovering eagerly to awaken the lotus eyes beneath the crescent-moon brow kissed by curly locks, curved like bows aiming sidelong arrows of grace at the gods—may the twin brow-creepers of Lakṣmī's Lord, adept at yielding vast prosperity, protect us!",
    "विवरणम्: नेत्रकमलप्रबोधोत्सुकभृङ्गसदृशं भ्रूलतायुगलम्, अपाङ्गबाणासनरूपेण भक्तरक्षकम्।",
    "Lush double simile combining hovering bees and Cupid's bow turned into an instrument of divine grace."
  ),
  mkVp(
    43,
    "४३",
    "ऊर्ध्वपुण्ड्रम् — The Vertical Forehead Mark, Crystal Śivaliṅga Between the Brows",
    "रूक्षस्मारेक्षुचापच्युतशरनिकरक्षीणलक्ष्मीकटाक्ष-\nप्रोत्फुल्लत्पद्ममालाविलसितमहितस्फाटिकैशानलिङ्गम्।\nभूयाद्भूयो विभूत्यै मम भुवनपतेर्भ्रूलताद्वन्द्वमध्या-\nदुत्थं तत्पुण्ड्रमूर्ध्वं जनिमरणतमःखण्डनं मण्डनं च।।43।।",
    "rūkṣa-smārekṣu-cāpa-cyuta-śara-nikara-kṣīṇa-lakṣmī-kaṭākṣa-\nprotphullat-padma-mālā-vilasita-mahita-sphāṭikaiśāna-liṅgam |\nbhūyād bhūyo vibhūtyai mama bhuvana-pater bhrūlatā-dvandva-madhyā-\nd utthaṁ tat puṇḍram ūrdhvaṁ jani-maraṇa-tamaḥ-khaṇḍanaṁ maṇḍanaṁ ca || 43 ||",
    "Rising between the twin brow-creepers of the Universe's Lord like a worshipped crystal Śivaliṅga garlanded with blooming lotuses of Lakṣmī's glances—may that sacred ūrdhvapuṇḍra, ornament and shatterer of the darkness of birth and death, ever grant me supreme glory!",
    "विवरणम्: श्रीविष्णोः ललाटे शोभमानम् ऊर्ध्वपुण्ड्रं स्फटिकशिवलिङ्गवद् वर्णितम्—अद्वैते हरिहरयोरभेदस्य पराकाष्ठा।",
    "One of the most famous Advaita verses unifying Hari and Hara: Viṣṇu's vertical tilaka is literally hailed as a crystal Śivaliṅga ('sphāṭikaiśāna-liṅgam')!"
  ),
  mkVp(
    44,
    "४४",
    "ललाटनाट्यरङ्गः — The Forehead Stage Where Bhāvanā Dances",
    "पीठीभूतालकान्तं कृतमकुटमहादेवलिङ्गप्रतिष्ठे\nलालाटे नाट्यरङ्गे विकटतरतटे कैटभारेश्चिराय।\nप्रोद्धाट्यैवात्मतन्द्रीप्रकटपटकुटीं प्रस्फुरन्ती स्फुटाङ्गं\nपट्वीयं भावनाख्यां चटुलमतिनटी नाटिकां नाटयेन्नः।।44।।",
    "pīṭhī-bhūtālakāntaṁ kṛta-makuṭa-mahādeva-liṅga-pratiṣṭhe\nlālāṭe nāṭya-raṅge vikaṭatara-taṭe kaiṭabhāreś cirāya |\nproddhāṭyaivātma-tandrī-prakaṭa-paṭa-kuṭīṁ prasphurantī sphuṭāṅgaṁ\npaṭvīyaṁ bhāvanākhyāṁ caṭula-mati-naṭī nāṭikāṁ nāṭayen naḥ || 44 ||",
    "Upon the broad theatrical stage of Kaiṭabha-slayer Viṣṇu's forehead—framed by dark curls like a pedestal and crowned by the Śivaliṅga tilaka—pushing aside the curtain of spiritual drowsiness, may our nimble actress-mind long enact the vivid play of deep contemplation (bhāvanā)!",
    "विवरणम्: आध्यात्मिकरूपकम्—आलस्यपट्टिकामपसार्य भगवल्ललाटरङ्गे भावनावृत्तेः नर्तनम्।",
    "Extraordinarily inventive theatrical metaphor turning the forehead into a temple-stage for meditative contemplation ('bhāvanā-nāṭikā')."
  ),
  mkVp(
    45,
    "४५",
    "कुन्तलाली — Dark Curls Like Yamunā Cascading Over the Crown",
    "मालालीवालिधाम्नः कुवलयकलिता श्रीपतेः कुन्तलाली\nकालिन्द्यारूह्य मूर्ध्नो गलति हरशिरःस्वर्धुनीस्पर्धया नु।\nराहुर्वा याति वक्त्रं सकलशशिकलाभ्रान्तिलोलान्तरात्मा\nलोकैरालोक्यते या प्रदिशतु सततं साखिलं मङ्गलं नः।।45।।",
    "mālālī-vāli-dhāmnaḥ kuvalaya-kalitā śrīpateḥ kuntalālī\nkālindyārūhya mūrdhno galati hara-śiraḥ-svardhunī-spardhayā nu |\nrāhur vā yāti vaktraṁ sakala-śaśikalā-bhrānti-lolāntarātmā\nlokair ālokyate yā pradiśatu satataṁ sākhilaṁ maṅgalaṁ naḥ || 45 ||",
    "Dark as blue lotuses and swarms of bees—is it the Yamunā climbing the Lord's crown to rival the Gaṅgā on Śiva's head, or Rāhu approaching His full-moon face in mistake?—may that wavy crown of hair of Śrī's Lord forever grant us all auspiciousness!",
    "विवरणम्: हरशिरोगङ्गायाः स्पर्धया विष्णोर्मूर्ध्नि कालिन्दीप्रवाहवत् केशकलापस्य ध्यानम्।",
    "Charming sandeha-alaṅkāra imagining Yamunā competing playfully with Śiva's Gaṅgā."
  ),
  mkVp(
    46,
    "४६",
    "केशाः — The Boundless Hair Spreading Across Cosmic Space",
    "सुप्तकाराः प्रसुप्ते भगवति विबुधैरप्यदृष्टस्वरूपा\nव्याप्तव्योमान्तरालास्तरलमणिरुचा रञ्जिताः स्पष्टभासः।\nदेहच्छायोद्गमाभा रिपुवपुरगरूप्लोषरोषाग्निधूम्याः\nकेशाः केशिद्विषो नो विदधतु विपुलक्लेशपाशप्रणाशम्।।46।।",
    "suptakārāḥ prasupte bhagavati vibudhair apy adṛṣṭa-svarūpā\nvyāpta-vyomāntarālās tarala-maṇi-rucā rañjitāḥ spaṣṭa-bhāsaḥ |\ndeha-cchāyodgamābhā ripu-vapu-ragarū-ploṣa-roṣāgni-dhūmyāḥ\nkeśāḥ keśi-dviṣo no vidadhatu vipula-kleśa-pāśa-praṇāśam || 46 ||",
    "Unseen even by the gods when the Lord slumbers in cosmic rest, filling the vast vault of sky, tinted with glittering crown-jewels, dark like fragrant smoke rising from the fire of His wrath consuming foes—may the locks of Keśi-slayer Viṣṇu sever the vast snares of our afflictions!",
    "विवरणम्: प्रलयकालेऽव्याकृतव्योमव्यापिनः श्रीकृष्णस्य केशकलापस्य स्तुतिः।",
    "Preserves printed 'अगरूप्लोष' (standard: 'अगुरुप्लोष')."
  ),
  mkVp(
    47,
    "४७",
    "किरीटम् — The Blazing Crown Like a Hundred Suns",
    "यत्र प्रत्युप्तरत्नप्रवरपरिलसद्भूरिरोचिष्प्रतान-\nस्फूर्त्यां मूर्तिर्मुरारेर्द्युमणिशतचितव्योमवद्दुर्निरीक्ष्या।\nकुर्वत्पारेपयोधि ज्वलदकृशशिखाभास्वदौर्वाग्निशङ्कां\nशश्वन्नः शर्म दिश्यात्कलिकलुषतमःपाटनं तत्किरीटम्।।47।।",
    "yatra pratyupta-ratna-pravara-parilasad-bhūri-rociṣ-pratāna-\nsphūrtyāṁ mūrtir murārer dyumaṇi-śata-cita-vyomavad durnirīkṣyā |\nkurvat pāre-payodhi jvalad-akṛśa-śikhā-bhāsvad-aurvāgni-śaṅkāṁ\nśaśvan naḥ śarma diśyāt kali-kaluṣa-tamaḥ-pāṭanaṁ tat kirīṭam || 47 ||",
    "Before the blazing radiance of whose inlaid priceless gems even Murāri's form grows hard to gaze upon, like a sky filled with a hundred suns, gleaming across the cosmic ocean like leaping submarine fire—may that crown tearing apart the darkness of Kali's sins ever grant us peace!",
    "विवरणम्: पादादिकेशान्तध्यानस्य मूर्ध्नि किरीटवर्णनेन सगुणध्यानान्तः।",
    "Crowns the head-to-foot saguṇa contemplation with dazzling solar fire."
  ),
  mkVp(
    48,
    "४८",
    "देहाम्भोधिः — The Limitless Ocean of the Lord's Body",
    "भ्रान्त्वा भ्रान्त्वा यदन्तस्त्रिभुवनगुरुरप्यब्दकोटीरनेकाः\nगन्तुं नान्तं समर्थो भ्रमर इव पुनर्नाभिनालीकनालात्।\nउन्मज्जन्नूर्जितश्रीस्त्रिभुवनमपरं निर्ममे तत्सदृक्षं\nदेहाम्भोधिः स देयान्निरवधिरमृतं दैत्यविद्वेषिणो नः।।48।।",
    "bhrāntvā bhrāntvā yad antas tribhuvana-gurur apy abda-koṭīr anekāḥ\ngantuṁ nāntaṁ samartho bhramara iva punar nābhi-nālīka-nālāt |\nunmajjann ūrjita-śrīs tribhuvanam aparaṁ nirmame tat-sadṛkṣaṁ\ndehāmbhodhiḥ sa deyān niravadhir amṛtaṁ daitya-vidveṣiṇo naḥ || 48 ||",
    "Wandering inside which for countless tens of millions of years, even Brahmā (preceptor of the three worlds) could find no boundary, and emerging back up the navel-lotus stalk like a bee fashioned a whole new universe—may that boundless ocean of Viṣṇu's body grant us immortality!",
    "विवरणम्: 'अनन्तो वै भगवान्'—ब्रह्मणोऽप्यपारं भगवद्देहमाहात्म्यम्।",
    "Classic Bhāgavata episode of Brahmā exploring inside the Lord's cosmic body and discovering boundless infinity."
  ),
  mkVp(
    49,
    "४९",
    "दशावताराः — Reverence to All Ten Incarnations",
    "मत्स्यः कूर्मो वराहो नरहरिणपतिर्वामनो जामदग्न्यः\nकाकुत्स्थः कंसघाती मनसिजविजयी यश्च कल्किर्भविष्यन्।\nविष्णोरंशावतारा भुवनहितकरा धर्मसंस्थापनार्थाः\nपायासुर्मां त एते गुरुतरकरुणाभारखिन्नाशया ये।।49।।",
    "matsyaḥ kūrmo varāho nara-hariṇa-patir vāmano jāmadagnyaḥ\nkākutsthaḥ kaṁsa-ghātī manasija-vijayī yaś ca kalkir bhaviṣyan |\nviṣṇor aṁśāvatārā bhuvana-hita-karā dharma-saṁsthāpanārthāḥ\npāyāsur māṁ ta ete gurutara-karuṇā-bhāra-khinnāśayā ye || 49 ||",
    "Matsya, Kūrma, Varāha, Narasiṁha, Vāmana, Paraśurāma (Jāmadagnya), Rāma (Kākutstha), Kṛṣṇa (slayer of Kaṁsa), Buddha (conqueror of desire), and the future Kalki—may all these compassionate incarnations of Viṣṇu, descending for the world's good and to restore dharma, protect me!",
    "विवरणम्: 'मनसिजविजयी' इति बुद्धसहितं दशावतारस्मरणम्, करुणाभरावनतानामवताराणां स्तवनम्।",
    "Complete Daśāvatāra roll-call naming the Buddha as 'manasija-vijayī' (conqueror of desire/Māra)."
  ),
  mkVp(
    50,
    "५०",
    "निर्गुणपरब्रह्म — Beyond Speech & Mind, Pure Self-Luminous Bliss",
    "यस्माद्वाचो निवृत्ताः सममपि मनसा लक्षणामीक्षमाणाः\nस्वार्थालाभात्परार्थव्यपगमकथनश्लाघिनो वेदवादाः।\nनित्यानन्दं स्वसंविन्निरवधिविमलस्वान्तसंक्त्रान्तबिम्ब-\nच्छायापत्यापि नित्यं सुखयति यमिनो यत्तदव्यान्महो नः।।50।।",
    "yasmād vāco nivṛttāḥ samam api manasā lakṣaṇām īkṣamāṇāḥ\nsvārthālābhāt parārtha-vyapagama-kathana-ślāghino veda-vādāḥ |\nnityānandaṁ sva-saṁvin niravadhi-vimala-svānta-saṁktrānta-bimba-\ncchāyāpatyāpi nityaṁ sukhayati yamino yat tad avyān maho naḥ || 50 ||",
    "From which words turn back together with the mind—even the noble Vedic texts praising it only indirectly by negating all else—that Eternal Bliss, Self-luminous Awareness, whose mere reflection cast upon a boundless, spotless mind gladdens yogins forever—may that Supreme Radiance protect us!",
    "विवरणम्: सगुणध्यानान्ते 'यतो वाचो निवर्तन्ते' (तै. उ. 2.4.1) इति निर्गुणपरब्रह्मानुभवः—संपूर्णस्तोत्रस्य अद्वैतशिखरम्।",
    "The unmistakable Advaita summit of the entire hymn! Directly quotes Taittirīya Upaniṣad 2.4.1 ('yato vāco nivartante') and Vedāntic 'lakṣaṇā' (secondary implication). Preserves printed 'संक्त्रान्त' (standard: 'संक्रान्त')."
  ),
  mkVp(
    51,
    "५१",
    "आपादादा च शीर्षात् — Offering This Hymn in the Fire of the Tongue",
    "आपादादा च शीर्षाद्वपुरिदमनघं वैष्णवं यः स्वचित्ते\nधत्ते नित्यं निरस्ताखिलकलिकलुषे संततान्तःप्रमोदम्।\nजुह्वज्जिह्वाकृशानौ हरिचरितहविःस्तोत्रमत्रानुपाठै-\nस्तत्पादाम्भोरुहाभ्यां सततमपि नमस्कुर्महे निर्मलाभ्याम्।।51।।",
    "āpādād ā ca śīrṣād vapur idam anaghaṁ vaiṣṇavaṁ yaḥ svacitte\ndhatte nityaṁ nirastākhila-kali-kaluṣe saṁtatāntaḥ-pramodam |\njuhvaj jihvā-kṛśānau hari-carita-haviḥ stotram atrānupāṭhais\ntat-pādāmbhoruhābhyāṁ satatam api namaskurmahe nirmalābhyām || 51 ||",
    "Whoever holds daily in a mind cleansed of all Kali impurities this spotless form of Viṣṇu from feet to crown—rejoicing within and offering the oblation of Hari's deeds into the sacred fire of the tongue through reciting this hymn—to those pure lotus feet we bow ceaselessly!",
    "विवरणम्: स्तोत्रपाठस्य जपयज्ञरूपता—जिह्वाग्नौ हरिचरितहविःसमर्पणम्।",
    "Reinterprets recitation as an inner Vedic fire sacrifice (stotra-homa) where the tongue is the altar fire and Hari's glories are the ghee."
  ),
  mkVp(
    52,
    "५२",
    "फलश्रुतिः — Entering the Supreme Bliss of One's Own Self",
    "मोदात्पादादिकेशस्तुतिमितिरचितां कीर्तयित्वा त्रिधाम्नः\nपादाब्जद्वन्द्वसेवासमयनतमतिर्मस्तकेनानमेद्यः।\nउन्मुच्यैवात्मनैनोनिचयकवचकं पञ्चतामेत्य भानो-\nर्बिम्बान्तर्गोचरं स प्रविशति परमानन्दमात्मस्वरूपम्।।52।।",
    "modāt pādādikeśa-stutim iti racitāṁ kīrtayitvā tridhāmnaḥ\npādābja-dvandva-sevā-samaya-nata-matir mastakenānamed yaḥ |\nunmucyaivātmanaino-nicaya-kavacakaṁ pañcatām etya bhānor\nbimbāntar-gocaraṁ sa praviśati paramānandam ātma-svarūpam || 52 ||",
    "Whoever joyfully chants this Pādādikeśa hymn to the Lord of three realms and bows head and heart in service to His twin lotus feet—casting off the heavy armor of sins, passing beyond death through the gateway of the solar orb, enters Supreme Bliss, his own true Self (ātma-svarūpam)!",
    "विवरणम्: 'भानोर्बिम्बान्तर्गोचरं परमानन्दमात्मस्वरूपम्' इति ईशावास्य-छान्दोग्योपनिषत्प्रतिपादिते सूर्यमण्डलस्थे परमात्मनि स्वात्मैक्यम्।",
    "Glorious Upaniṣadic close echoing Īśāvāsya 16 & Chāndogya 1.6.6 ('yo 'sāv āditye puruṣaḥ'): crossing through the sun's orb into one's very own non-dual Ātman!"
  ),
];
