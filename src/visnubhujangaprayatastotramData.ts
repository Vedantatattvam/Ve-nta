import { TextEntry, GranthaVerse } from "./types";

export const VISNUBHUJANGAPRAYATA_COLOPHON =
  "इति श्रीमत्परमहंसपरिव्राजकाचार्यस्य श्रीगोविन्दभगवत्पूज्यपादशिष्यस्य श्रीमच्छङ्करभगवतः कृतौ श्रीविष्णुभुजङ्गप्रयातस्तोत्रं सम्पूर्णम् ॥";

const VB_BH = (id: string, mulaExtract: string, englishExplanation: string) => [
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

const mkVb = (
  n: number,
  devNum: string,
  title: string,
  mulaSanskrit: string,
  mulaIast: string,
  padaccheda: string,
  anvaya: string,
  englishTranslation: string,
  bhashyaExtract: string,
  commentaryNotes: string
): GranthaVerse => ({
  id: `vnbh-${n}`,
  number: `श्लोक ${devNum}`,
  title,
  mulaSanskrit,
  mulaIast,
  padaccheda,
  anvaya,
  bhashyaExtract,
  englishTranslation,
  commentaryNotes,
  bhashyas: VB_BH(`vnbh-bh-${n}`, bhashyaExtract, commentaryNotes),
});

const rawVerses: GranthaVerse[] = [
  mkVb(
    1,
    "१",
    "चिदंशं विभुं निर्मलम् — Salutations to Parabrahman Known Through Oṁkāra",
    "चिदंशं विभुं निर्मलं निर्विकल्पं\nनिरीहं निरागारमोंकारगम्यम्।\nगुणातीतमव्यक्तमेकं तुरीयं\nपरं ब्रह्म यं वेद तस्मै नमस्ते।।1।।",
    "cidaṁśaṁ vibhuṁ nirmalaṁ nirvikalpaṁ\nnirīhaṁ nirāgāram oṁkāra-gamyam |\nguṇātītam avyaktam ekaṁ turīyaṁ\nparaṁ brahma yaṁ veda tasmai namas te || 1 ||",
    "चित्-अंशं विभुं निर्मलं निर्विकल्पं निरीहं निराकारम् ओंकार-गम्यं गुण-अतीतम् अव्यक्तम् एकं तुरीयं परं ब्रह्म यं वेद तस्मै नमः ते",
    "चिदंशं विभुं निर्मलं निर्विकल्पं निरीहं निराकारम् ओंकारगम्यं गुणातीतम् अव्यक्तम् एकं तुरीयं यं परं ब्रह्म वेद, तस्मै ते नमः।",
    "Salutations to You, whom the Veda knows as the Supreme Brahman—pure Consciousness, all-pervading, spotless, changeless, desireless, formless, reached through Oṁkāra, beyond all guṇas, unmanifest, One, and the Fourth (Turīya)!",
    "विवरणम्: 'ओंकारगम्यम्' 'तुरीयम्' इति माण्डूक्योपनिषत्प्रतिपादितं निर्गुणपरब्रह्म श्रीविष्णुस्वरूपे नमस्क्रियते।",
    "Sweeping Advaita opening in Bhujaṅgaprayāta metre echoing Māṇḍūkya Upaniṣad's 'turīyam' and 'oṁkāra-gamyam'. Preserves printed 'निरागारमोंकार' (standard: 'निराकारमोंकार')."
  ),
  mkVb(
    2,
    "२",
    "विशुद्धं शिवं शान्तम् — Pure, Auspicious, Beyond Space & Time",
    "विशुद्धं शिवं शान्तमाद्यन्तशून्यं\nजगज्जीवनं ज्योतिरानन्दरूपम्।\nअदिग्देशकालव्यवच्छेदनीयं\nत्रयी वक्ति यं वेद तस्मै नमस्तै।।2।।",
    "viśuddhaṁ śivaṁ śāntam ādy-anta-śūnyaṁ\njagaj-jīvanaṁ jyotir ānanda-rūpam |\nadig-deśa-kāla-vyavacchedanīyaṁ\ntrayī vakti yaṁ veda tasmai namas tai || 2 ||",
    "विशुद्धं शिवं शान्तम् आदि-अन्त-शून्यं जगत्-जीवनं ज्योतिः आनन्द-रूपम् अ-दिक्-देश-काल-व्यवच्छेदनीयं त्रयी वक्ति यं वेद तस्मै नमः ते",
    "विशुद्धं शिवं शान्तम् आद्यन्तशून्यं जगज्जीवनं ज्योतिः आनन्दरूपम् अदिग्देशकालव्यवच्छेदनीयं यं त्रयी वक्ति, तस्मै ते नमः।",
    "Salutations to You, whom the threefold Veda proclaims as utterly pure, auspicious, serene, without beginning or end, the very life of the universe, Light and Bliss incarnate, unlimited by direction, space, or time!",
    "विवरणम्: दिग्देशकालापरिच्छिन्नं सच्चिदानन्दब्रह्म त्रयीवेद्यं श्रीविष्णुस्वरूपम्।",
    "Beautifully defines infinity as freedom from direction, space, and time ('adig-deśa-kāla-vyavacchedanīyam'). Preserves printed 'नमस्तै' (standard: 'नमस्ते')."
  ),
  mkVb(
    3,
    "३",
    "महायोगपीठे परिभ्राजमाने — Seated on the Eight-Syllable Lotus Throne",
    "महायोगपीठे परिभ्राजमाने\nधरण्यदितत्त्वात्मके शक्तियुक्ते।\nगुणाहस्करे वह्निबिम्बार्धमध्ये\nसमासीनमोंकर्णिकेऽष्टाक्षराब्जे।।3।।",
    "mahāyoga-pīṭhe paribhrājamāne\ndharaṇyadi-tattvātmake śakti-yukte |\nguṇāhaskare vahni-bimbārdha-madhye\nsamāsīnam oṁkarṇike 'ṣṭākṣarābje || 3 ||",
    "महा-योग-पीठे परिभ्राजमाने धरण्यादि-तत्त्व-आत्मके शक्ति-युक्ते गुणा-भास्करे वह्नि-बिम्ब-अर्ध-मध्ये समासीनम् ओं-कर्णिके अष्ट-अक्षर-अब्जे",
    "(ध्यायेत्) धरण्यादितत्त्वात्मके शक्तियुक्ते परिभ्राजमाने महायोगपीठे, वह्निबिम्बार्धमध्ये ओंकर्णिके अष्टाक्षराब्जे समासीनम्।",
    "(Meditate upon Him) seated within the blazing seat of Yoga formed of earth and the cosmic principles, joined with Śakti, radiant amid fire, sun, and moon, at the heart of the eight-petaled lotus of the eight-syllable mantra (oṁ namo nārāyaṇāya) whose pericarp is Oṁ!",
    "विवरणम्: अष्टाक्षरमन्त्रमये हृदयाब्जे प्रणवकर्णिकायां समासीनस्य श्रीविष्णोः तान्त्रिकवैदिकध्यानम्।",
    "Forms the opening of a continuous six-verse meditation sequence (vv. 3–8) uniting Śrīvidyā-like lotus-seat contemplation with the Vaiṣṇava Aṣṭākṣara mantra. Preserves printed 'धरण्यदि', 'गुणाहस्करे' (standard: 'धरण्यादि', 'गुणाभास्करे')."
  ),
  mkVb(
    4,
    "४",
    "समानोदितानेकसूर्येन्दुकोटि — Neither Cold Nor Hot, Serene Golden Radiance",
    "समानोदितानेकसूर्येन्दुकोटि-\nप्रभापूरतुल्यद्युतिं दुर्निरीक्षम्।\nन शीतं न चोष्णं सुवर्णावदात-\nप्रसन्नं सदानन्दसंवित्स्वरूपम्।।4।।",
    "samānoditāneka-sūryendu-koṭi-\nprabhā-pūra-tulya-dyutiṁ durnirīkṣam |\nna śītaṁ na coṣṇaṁ suvarṇāvadāta-\nprasannaṁ sadānanda-saṁvit-svarūpam || 4 ||",
    "समान-उदित-अनेक-सूर्य-इन्दु-कोटि-प्रभा-पूर-तुल्य-द्युतिं दुर्निरीक्षं न शीतं न च उष्णं सुवर्ण-अवदात-प्रसन्नं सदा-आनन्द-संवित्-स्वरूपम्",
    "समानोदितानेकसूर्येन्दुकोटिप्रभापूरतुल्यद्युतिं दुर्निरीक्षं न शीतं न च उष्णं सुवर्णावदातप्रसन्नं सदानन्दसंवित्स्वरूपं (तं भावयन्)।",
    "Dazzling like the flood of light from countless tens of millions of suns and moons risen together, hard to behold, neither cold nor scorching, serene as burnished gold, pure eternal Bliss and Consciousness—",
    "विवरणम्: सूर्येन्दुकोटिप्रभमपि शीततापातीतं, सुवर्णावदातं सच्चिदानन्दस्वरूपम्।",
    "Balances blinding transcendence ('durnirīkṣam') with gentle equanimity ('na śītaṁ na coṣṇam')."
  ),
  mkVb(
    5,
    "५",
    "सुनासापुटं सुन्दरभ्रूललाटम् — Nose, Brows, Locks & Wide Lotus Eyes",
    "सुनासापुटं सुन्दरभ्रूललाटं\nकिरीटोचिताकुञ्चितस्निग्धकेशम्।\nस्फुरत्पुण्डरीकाभिरामायताक्षं\nसमुत्फुल्लरत्नप्रसूनावतंसम्।।5।।",
    "sunāsāpuṭaṁ sundara-bhrū-lalāṭaṁ\nkirīṭocitākuñcita-snigdha-keśam |\nsphurat-puṇḍarīkābhirāmāyatākṣaṁ\nsamutphulla-ratna-prasūnāvataṁsam || 5 ||",
    "सु-नासा-पुटं सुन्दर-भ्रू-ललाटं किरीट-उचित-आकुञ्चित-स्निग्ध-केशं स्फुरत्-पुण्डरीक-अभिराम-आयत-अक्षं समुत्फुल्ल-रत्न-प्रसून-अवतंसम्",
    "सुनासापुटं सुन्दरभ्रूललाटं किरीटोचिताकुञ्चितस्निग्धकेशं स्फुरत्पुण्डरीकाभिरामायताक्षं समुत्फुल्लरत्नप्रसूनावतंसं (तं भावयन्)।",
    "With finely shaped nose, lovely brows and forehead, glossy curling locks framing His crown, wide eyes enchanting as blooming white lotuses, and ear-ornaments like blossoming jewel-flowers—",
    "विवरणम्: ध्येयस्य श्रीविष्णोः मुखकमलसौन्दर्यवर्णनम्।",
    "Crisp, tranquil iconography aiding steady visual concentration (dhāraṇā)."
  ),
  mkVb(
    6,
    "६",
    "लसत्कुण्डलामृष्टगण्डस्थलान्तम् — Smile, Mandāra Garland & Kaustubha",
    "लसत्कुण्डलामृष्टगण्डस्थलान्तं\nजपारागचोराधरं चारुहासम्।\nअलिव्याकुलामोदिमन्दारमालं\nमहोरस्फुरत्कौस्तुभोदारहारम्।।6।।",
    "lasat-kuṇḍalāmṛṣṭa-gaṇḍa-sthalāntaṁ\njapārāga-corādharaṁ cāru-hāsam |\nalivyākulāmodi-mandāra-mālaṁ\nmahora-sphurat-kaustubhodāra-hāram || 6 ||",
    "लसत्-कुण्डल-आमृष्ट-गण्ड-स्थल-अन्तं जपा-राग-चोर-अधरं चारु-हासं अलि-व्याकुल-आमोदि-मन्दार-मालं महा-उरः-स्फुरत्-कौस्तुभ-उदार-हारम्",
    "लसत्कुण्डलामृष्टगण्डस्थलान्तं जपारागचोराधरं चारुहासम् अलिव्याकुलामोदिमन्दारमालं महोरःस्फुरत्कौस्तुभोदारहारं (तं भावयन्)।",
    "Gleaming earrings brushing His curving cheeks, lips stealing the crimson hue of hibiscus, smiling sweetly, wearing a fragrant mandāra garland thronged with bees, and His broad chest ablaze with the Kaustubha jewel and noble necklaces—",
    "विवरणम्: जपारागाधरं चारुहासं कौस्तुभोदारहारं नारायणं ध्यायन्।",
    "Preserves printed 'महोरस्फुरत्' (standard: 'महोरःस्फुरत्')."
  ),
  mkVb(
    7,
    "७",
    "सुरत्नाङ्गदैरन्वितम् — Four Arms, Yellow Silk & Lotus-Surpassing Feet",
    "सुरत्नाङ्गदैरन्वितं बाहुदण्डै-\nश्चतुर्भिश्चलत्कङ्कणालंकृताग्रैः।\nउदारोदरालंकृतं पीतवस्रं\nपदद्वन्द्वनिर्धूपह्माभिरामम् ।।7।।",
    "suratnāṅgadair anvitaṁ bāhu-daṇḍaiś\ncaturbhiś calat-kaṅkaṇālaṁkṛtāgraiḥ |\nudārodarālaṁkṛtaṁ pīta-vasraṁ\npada-dvandva-nirdhū-pahmābhirāmam || 7 ||",
    "सु-रत्न-अङ्गदैः अन्वितं बाहु-दण्डैः चतुर्भिः चलत्-कङ्कण-अलंकृत-अग्रैः उदार-उदर-अलंकृतं पीत-वस्त्रं पद-द्वन्द्व-निर्धूत-पद्म-अभिरामम्",
    "सुरत्नाङ्गदैरन्वितैः चलत्कङ्कणालंकृताग्रैः चतुर्भिः बाहुदण्डैः (युक्तम्), उदारोदरालंकृतं, पीतवस्त्रं, पदद्वन्द्वनिर्धूतपद्माभिरामं (तं भावयन्)।",
    "Four mighty arms adorned with jeweled armlets and shimmering bracelets at the wrists, graceful waist clad in golden yellow silk, and twin feet surpassing even the beauty of fresh lotuses—",
    "विवरणम्: चतुर्भुजस्य पीताम्बरस्य चरणद्वन्द्वनिर्धूतपद्मशोभस्य श्रीहरेः रूपध्यानम्।",
    "Completes the four-verse dhyāna portrait leading into v. 8. Preserves printed 'पीतवस्रं' and 'निर्धूपह्माभिरामम्' (standard: 'पीतवस्त्रं', 'निर्धूतपद्माभिरामम्')."
  ),
  mkVb(
    8,
    "८",
    "स्वभक्तेषु संदर्शिताकारमेवं — Crossing Saṁsāra Through Steady Contemplation",
    "स्वभक्तेषु संदर्शिताकारमेवं\nसदा भावयन्संनिरूद्धेन्द्रियाश्वः।\nदुरापं नरो याति संसारपारं\nपरस्मै परेभ्योऽपि तस्मै नमस्ते।।8।।",
    "sva-bhakteṣu saṁdarśitākāram evaṁ\nsadā bhāvayan saṁnirūddhendriyāśvaḥ |\ndurāpaṁ naro yāti saṁsāra-pāraṁ\nparasmai parebhyo 'pi tasmai namas te || 8 ||",
    "स्व-भक्तेषु संदर्शिताकारम् एवं सदा भावयन् संनिरुद्ध-इन्द्रिय-अश्वः दुरापं नरः याति संसार-पारं परस्मै परेभ्यः अपि तस्मै नमः ते",
    "एवं स्वभक्तेषु संदर्शिताकारं सदा भावयन् संनिरुद्धेन्द्रियाश्वः नरः दुरापं संसारपारं याति; परेभ्यः अपि परस्मै तस्मै ते नमः।",
    "Ever contemplating this form graciously revealed to Your devotees, reining in the wild horses of the senses, a seeker reaches the hard-to-attain far shore of saṁsāra! Salutations to You, higher than the highest!",
    "विवरणम्: सगुणध्यानपरिपाकेण इन्द्रियनियमाच्च दुर्लभसंसारपारप्राप्तिः।",
    "Recalls Kaṭha Upaniṣad's famous chariot allegory of the senses as horses ('indriyāśvaḥ'). Preserves printed 'संनिरूद्धेन्द्रियाश्वः' (standard: 'संनिरुद्धेन्द्रियाश्वः')."
  ),
  mkVb(
    9,
    "९",
    "श्रिया शातकुम्भद्युति — Householder of the Three Worlds With Śrī & Bhū",
    "श्रिया शातकुम्भद्युतिस्निधकान्त्या\nधरण्या च दूर्वादलश्यामलाङ्गया।\nकलत्रद्वयेनामुना तोषिताय\nत्रिलोकीगृहस्थाय विष्णो नमस्ते।।9।।",
    "śriyā śātakumbha-dyuti-snidha-kāntyā\ndharaṇyā ca dūrvā-dala-śyāmalāṅgyā |\nkalatra-dvayenāmunā toṣitāya\ntrilokī-gṛhasthāya viṣṇo namas te || 9 ||",
    "श्रिया शातकुम्भ-द्युति-स्निग्ध-कान्त्या धरण्या च दूर्वा-दल-श्यामल-अङ्ग्या कलत्र-द्वयेन अमुना तोषिताय त्रिलोकी-गृहस्थाय विष्णो नमः ते",
    "शातकुम्भद्युतिस्निग्धकान्त्या श्रिया, दूर्वादलश्यामलाङ्ग्या धरण्या च—अमुना कलत्रद्वयेन तोषिताय त्रिलोकीगृहस्थाय विष्णो, ते नमः।",
    "O Viṣṇu, Householder of the three worlds, gladdened by Your two consorts—Śrī (golden-glowing like refined gold) and Bhūdevī (verdant-dark as fresh dūrvā grass)—salutations to You!",
    "विवरणम्: श्रीभूदेवीसहितस्य जगत्पालकस्य विष्णोः 'त्रिलोकीगृहस्थ' इति रम्यसम्बोधनम्।",
    "Endearing title 'trilokī-gṛhastha' (universal householder) embracing both prosperity (Śrī) and the living earth (Bhū). Preserves printed 'स्निधकान्त्या' (standard: 'स्निग्धकान्त्या')."
  ),
  mkVb(
    10,
    "१०",
    "शरीरं कलत्रं सुतं बन्धुवर्गम् — Leaving Everything Behind Alone at Death",
    "शरीरं कलत्रं सुतं बन्धुवर्गं\nवयस्यं धनं सह्म भृत्यं भुवं च।\nसमस्तं परित्यज्य हा कष्टमेको\nगमिष्यामि दुःखेन दूरं किलाहम्।।10।।",
    "śarīraṁ kalatraṁ sutaṁ bandhu-vargaṁ\nvayasyaṁ dhanaṁ sahma bhṛtyaṁ bhuvaṁ ca |\nsamastaṁ parityajya hā kaṣṭam eko\ngamiṣyāmi duḥkhena dūraṁ kilāham || 10 ||",
    "शरीरं कलत्रं सुतं बन्धु-वर्गं वयस्यं धनं सद्म भृत्यं भुवं च समस्तं परित्यज्य हा कष्टम् एकः गमिष्यामि दुःखेन दूरं किल अहम्",
    "हा कष्टम्! अहं शरीरं कलत्रं सुतं बन्धुवर्गं वयस्यं धनं सद्म भृत्यं भुवं च समस्तं परित्यज्य एकः दुःखेन दूरं गमिष्यामि किल।",
    "Alas, how painful! Abandoning body, spouse, children, kinsfolk, friends, wealth, home, servants, and land—all of it—I must surely depart alone in sorrow on that distant journey!",
    "विवरणम्: मृत्युसमये सर्वपरित्यागजन्यं वैराग्यं करुणा च अत्र उद्बोधिते।",
    "Sharp shift into existential vairāgya preparing the heart for total surrender. Preserves printed 'सह्म' (standard: 'सद्म' / 'वेश्म', home)."
  ),
  mkVb(
    11,
    "११",
    "जरेयं पिशाचीव — Old Age Devours Strength; Do Not Remain Indifferent!",
    "जरेयं पिशाचीव हा जीवितो मे\nवसामत्ति रक्तं च मांसं बलं च।\nअहो देव सीदामि दीनानुकम्पि-\nन्किमद्यापि हन्त त्वयोदासितव्यम्।।11।।",
    "jareyaṁ piśācīva hā jīvito me\nvasām atti raktaṁ ca māṁsaṁ balaṁ ca |\naho deva sīdāmi dīnānukampin\nkim adyāpi hanta tvayodāsitavyam || 11 ||",
    "जरा इयं पिशाची इव हा जीवितः मे वसाम् अत्ति रक्तं च मांसं बलं च अहो देव सीदामि दीन-अनुकम्पिन् किम् अद्य अपि हन्त त्वया उदासितव्यम्",
    "हा! इयं जरा पिशाची इव मे जीवितः वसां रक्तं मांसं बलं च अत्ति। अहो दीन-अनुकम्पिन् देव! सीदामि; हन्त! किम् अद्यापि त्वया उदासितव्यम्?",
    "Alas! Like a hungry phantom, old age devours my very marrow, blood, flesh, and strength while I still live! O Compassionate Friend of the helpless, I am sinking—alas, will You remain indifferent even today?",
    "विवरणम्: जरापीडितस्य भक्तस्य करुणार्द्रे भगवति आर्तप्रलापः।",
    "Raw, disarming human honesty typical of Ādi Śaṅkarācārya's devotional stotras."
  ),
  mkVb(
    12,
    "१२",
    "कफव्याहतोष्णोल्बणश्वासवेग — Fear of the Final Hour: Be Gracious, O Lord!",
    "कफव्याहतोष्णोल्बणश्वासवेग-\nव्यथाविष्फुरत्सर्वमर्मास्थिबन्धाम्।\nविचिन्त्याहमन्त्यामसंख्यामवस्थां\nबिभेमि प्रभो किं करोमि प्रसीद।।12।।",
    "kapha-vyāhatoṣṇolbaṇa-śvāsa-vega-\nvyathā-viṣphurat-sarva-marmāsthi-bandhām |\nvicintyāham antyām asaṁkhyām avasthāṁ\nbibhemi prabho kiṁ karomi prasīda || 12 ||",
    "कफ-व्याहत-उष्ण-उल्बण-श्वास-वेग-व्यथा-विष्फुरत्-सर्व-मर्म-अस्थि-बन्धां विचिन्त्य अहम् अन्त्याम् असंख्याम् अवस्थां बिभेमि प्रभो किं करोमि प्रसीद",
    "कफव्याहतोष्णोल्बणश्वासवेगव्यथाविष्फुरत्सर्वमर्मास्थिबन्धाम् अन्त्याम् असंख्याम् अवस्थां विचिन्त्य अहं बिभेमि; प्रभो, किं करोमि? प्रसीद।",
    "Thinking of that final, indescribable state when breath struggles fiercely through phlegm and fever while every joint and vital point aches—I tremble with fear! O Lord, what can I do? Be gracious!",
    "विवरणम्: अन्त्यकालावस्थां स्मृत्वा अभयप्रदायके प्रभौ पूर्णशरणागतिः।",
    "Strips away every illusion of control, leaving pure 'kiṁ karomi prasīda' surrender."
  ),
  mkVb(
    13,
    "१३",
    "लपन्नच्युतानन्त — Grant That I Remember Your Names at the End",
    "लपन्नच्युतानन्त गोविन्द विष्णो\nमुरारे हरे नाथ नारायणेति।\nयथानुस्मरिष्यामि भक्त्या भवन्तं\nतथा मे दयाशील देव प्रसीद।।13।।",
    "lapann acyutānanta govinda viṣṇo\nmurāre hare nātha nārāyaṇeti |\nyathānusmariṣyāmi bhaktyā bhavantaṁ\ntathā me dayāśīla deva prasīda || 13 ||",
    "लपन् अच्युत अनन्त गोविन्द विष्णो मुरारे हरे नाथ नारायण इति यथा अनुस्मरिष्यामि भक्त्या भवन्तं तथा मे दया-शील देव प्रसीद",
    "हे दयाशील देव! 'अच्युत, अनन्त, गोविन्द, विष्णो, मुरारे, हरे, नाथ, नारायण' इति लपन् यथा अहं भक्त्या भवन्तम् अनुस्मरिष्यामि, तथा मे प्रसीद।",
    "O Merciful Lord, be gracious to me so that I may ever remember You with devotion, murmuring 'O Acyuta, Ananta, Govinda, Viṣṇu, Murāri, Hari, Nātha, Nārāyaṇa!'",
    "विवरणम्: 'प्रयाणकाले मनसाचलेन...' (गीता 8.10) इति अन्त्यस्मरणप्रार्थना।",
    "Echoes Bhagavad Gītā 8.5–10 and Kulaśekhara's Mukundamālā, offering a joyful eight-name mantra garland."
  ),
  mkVb(
    14,
    "१४",
    "भुजंगप्रयातं पठेद्यस्तु — Phalaśruti: Shedding Delusion to Attain the Imperishable",
    "भुजंगप्रयातं पठेद्यस्तु भक्त्या\nसमाधाय चित्ते भवन्तं मुरारे।\nस मोहं विहायाशु युष्मत्प्रसादा-\nत्समाश्रित्य योगं व्रजत्यच्युतं त्वाम्।।14।।",
    "bhujaṅga-prayātaṁ paṭhed yas tu bhaktyā\nsamādhāya citte bhavantaṁ murāre |\nsa mohaṁ vihāyāśu yuṣmat-prasādāt\nsamāśritya yogaṁ vrajaty acyutaṁ tvām || 14 ||",
    "भुजंग-प्रयातं पठेत् यः तु भक्त्या समाधाय चित्ते भवन्तं मुरारे सः मोहं विहाय आशु युष्मत्-प्रसादात् समाश्रित्य योगं व्रजति अच्युतं त्वाम्",
    "हे मुरारे! यः तु भवन्तं चित्ते समाधाय भक्त्या इदं भुजंगप्रयातं पठेत्, सः युष्मत्प्रसादात् योगं समाश्रित्य आशु मोहं विहाय अच्युतं त्वां व्रजति।",
    "Whoever recites this Bhujaṅgaprayāta hymn with devotion, holding You steadily in the heart, O Murāri—taking refuge in Yoga through Your grace, swiftly casts off delusion and attains You, the Imperishable (Acyuta)!",
    "विवरणम्: भक्ति-योग-प्रसादैः मोहक्षयं कृत्वा अच्युतपरब्रह्मप्राप्तिः।",
    "Unites bhakti, yoga, and divine grace ('yuṣmat-prasādāt') in one seamless final promise."
  ),
];

export const VISNUBHUJANGAPRAYATA_VERSES: GranthaVerse[] = rawVerses.map((v, idx) =>
  idx === rawVerses.length - 1
    ? { ...v, bhashyaExtract: `${v.bhashyaExtract}\n\n${VISNUBHUJANGAPRAYATA_COLOPHON}` }
    : v
);

export const VISNUBHUJANGAPRAYATA_GRANTHA: TextEntry = {
  id: "visnubhujangaprayatastotram",
  title: "Śrī Viṣṇubhujaṅgaprayātastotram",
  transliteratedTitle:
    "Śrī Viṣṇubhujaṅgaprayātastotram (श्रीविष्णुभुजङ्गप्रयातस्तोत्रम् — श्रीमच्छङ्करभगवत्पूज्यपादविरचितम्)",
  author: "Śrīmad Ādi Śaṅkarācārya (श्रीमच्छङ्करभगवत्पूज्यपादः)",
  century: "8th Century CE",
  school: "Advaita Vedānta (Kevalādvaita — Śaṅkara Paramparā)",
  paramparaId: "advaita",
  schoolTag: "Stotra / Bhujaṅgaprayāta",
  foundationalText:
    "Compact Fourteen-Verse Bhujaṅgaprayāta Hymn Uniting Turīya-Brahman, Aṣṭākṣara Lotus Dhyāna & Heartfelt Final-Hour Surrender",
  totalVersesOrSutras: "14 Classical Ślokas (Bhujaṅgaprayāta Metre)",
  language: "Classical Philosophical Sanskrit (संस्कृतम्)",
  scriptStyle: "Bhujaṅgaprayāta Metre (12 syllables per pāda)",
  description:
    "Śrī Viṣṇubhujaṅgaprayātastotram is a deeply moving fourteen-verse hymn attributed to Śrīmad Ādi Śaṅkarācārya. Opening with pure Advaita grandeur—hailing Viṣṇu as Turīya Brahman beyond direction, space, and time (vv. 1–2)—it flows into a jewel-like meditation upon the eight-syllable lotus throne and four-armed Lord (vv. 3–8), affectionately bows to the 'Householder of the three worlds' with Śrī and Bhū (v. 9), turns into candid, disarming prayers facing aging, solitude, and death (vv. 10–12), murmurs eight sacred names of refuge (v. 13), and concludes with attaining the Imperishable through devotion, yoga, and grace (v. 14).",
  refutationsDet:
    "Dissolves both limiting Brahman to space-time and clinging to worldly possessions or bodily youth in the face of mortality.",
  supportsDet:
    "Turīya-Brahman meditation, Aṣṭākṣara lotus dhyāna, sensory restraint (indriyāśva), nāma-smaraṇa at death, and union with Acyuta.",
  chapters: [
    {
      id: "vnbh-ch1",
      chapterTitle: "Śrī Viṣṇubhujaṅgaprayātastotram — Complete Hymn (Verses 1–14)",
      chapterTitleSanskrit: "श्रीविष्णुभुजङ्गप्रयातस्तोत्रम् — सम्पूर्णम् (श्लोकाः १–१४)",
      summary:
        "Complete 14-verse Bhujaṅgaprayāta hymn moving from Turīya Brahman and Aṣṭākṣara lotus contemplation to poignant surrender and remembrance of Viṣṇu's sacred names.",
      verses: VISNUBHUJANGAPRAYATA_VERSES,
    },
  ],
};
