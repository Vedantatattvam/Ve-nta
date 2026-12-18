import { TextEntry, GranthaVerse } from "./types";

export const KALYANAVRSTISTAVA_COLOPHON =
  "इति श्रीमत्परमहंसपरिव्राजकाचार्यस्य श्रीगोविन्दभगवत्पूज्यपादशिष्यस्य श्रीमच्छङ्करभगवतः कृतौ श्रीकल्याणवृष्टिस्तवः सम्पूर्णः ॥";

const K_BH = (id: string, mulaExtract: string, englishExplanation: string) => [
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

export const KALYANAVRSTISTAVA_VERSES: GranthaVerse[] = [
  {
    id: "kvst-1",
    number: "श्लोक १",
    title: "कल्याणवृष्टिभिरिवामृतपूरिताभिः — Showers of Nectar-Filled Auspiciousness",
    mulaSanskrit:
      "कल्याणवृष्टिभिरिवामृतपूरिताभि-\nर्लक्ष्मीस्वयंवरणमङ्गलदीपिकाभिः।\nसेवाभिरम्ब तव पादसरोजमूले\nनाकारि किं मनसि भाग्यवतां जनानाम्॥1॥",
    mulaIast:
      "kalyāṇa-vṛṣṭibhir ivāmṛta-pūritābhi-\nr lakṣmī-svayaṁvaraṇa-maṅgala-dīpikābhiḥ |\nsevābhir amba tava pāda-saroja-mūle\nnākāri kiṁ manasi bhāgyavatāṁ janānām || 1 ||",
    padaccheda:
      "कल्याण-वृष्टिभिः, इव, अमृत-पूरिताभिः, लक्ष्मी-स्वयंवरण-मङ्गल-दीपिकाभिः, सेवाभिः, अम्ब, तव, पाद-सरोज-मूले, न, अकारि, किम्, मनसि, भाग्यवताम्, जनानाम्",
    anvaya:
      "हे अम्ब! अमृतपूरिताभिः कल्याणवृष्टिभिरिव, लक्ष्मीस्वयंवरणमङ्गलदीपिकाभिः (च) तव पादसरोजमूले सेवाभिः भाग्यवतां जनानां मनसि किं न अकारि?",
    bhashyaExtract:
      "विवरणम्: हे मातः, अमृतपूर्णमङ्गलवृष्टिसदृशीभिः, लक्ष्म्याः स्वयंवरस्य मङ्गलदीपिकारूपाभिः तव चरणकमलसेवाभिः पुण्यशालिनां जनानां मनसि किं नासादितम् (सर्वमेवासादितम्)!",
    englishTranslation:
      "O Mother, what has not been accomplished in the minds of fortunate souls by service at the root of Thy lotus feet—service like showers of auspiciousness brimming with nectar, like auspicious lamps lit for the svayaṁvara-wedding of Lakṣmī Herself!",
    commentaryNotes:
      "Opens the Pañcadaśī-encoded Kalyāṇavṛṣṭistava (15 Vasantatilakā stanzas beginning with the letters क-ए-ई-ल-ह्रीं | ह-स-क-ह-ल-ह्रीं | स-क-ल-ह्रीं + 1 Śārdūlavikrīḍita phalaśruti).",
    bhashyas: K_BH(
      "kvst-bh-1",
      "‘क-ए-ई-ल-ह्रीं’ इति पञ्चदशाक्षरीविद्यायाः प्रथमकूटबीजैः आरभ्यते स्तवः।",
      "Begins the celebrated Pañcadaśī acrostic: this verse starts with 'Ka' (Vāgbhava-kūṭa)."
    ),
  },
  {
    id: "kvst-2",
    number: "श्लोक २",
    title: "एतावदेव जननि स्पृहणीयमास्ते — Eyes Filled with Tears in Her Presence",
    mulaSanskrit:
      "एतावदेव जननि स्पृहणीयमास्ते\nत्वद्वन्दनेषु सलिलस्थगिते च नेत्रे।\nसांनिध्यमुद्यदरुणायुतसोदरस्य\nत्वद्विग्रहस्य परया सुधयाप्लुतस्य॥2॥",
    mulaIast:
      "etāvad eva janani spṛhaṇīyam āste\ntvad-vandaneṣu salila-sthagite ca netre |\nsānnidhyam udyad-aruṇāyuta-sodarasya\ntvad-vigrahasya parayā sudhayāplutasya || 2 ||",
    padaccheda:
      "एतावत्, एव, जननि, स्पृहणीयम्, आस्ते, त्वत्-वन्दनेषु, सलिल-स्थगिते, च, नेत्रे, सांनिध्यम्, उद्यत्-अरुण-अयुत-सोदरस्य, त्वत्-विग्रहस्य, परया, सुधया, आप्लुतस्य",
    anvaya:
      "हे जननि! एतावदेव स्पृहणीयम् आस्ते—त्वद्वन्दनेषु सलिलस्थगिते नेत्रे, परया सुधया आप्लुतस्य उद्यदरुणायुतसोदरस्य त्वद्विग्रहस्य सांनिध्यं च ।",
    bhashyaExtract:
      "विवरणम्: हे मातः, एतावदेव मम प्रार्थ्यमस्ति—तव स्तुतिकाले अश्रुपूर्णे नयने, तथा उदितदशसहस्रसूर्यतुल्यायाः परमसुधाप्लुतायाः तव मूर्तेः सांनिध्यम् ।",
    englishTranslation:
      "O Mother, this much alone is worth yearning for: eyes veiled with tears of love while bowing to Thee, and the living presence of Thy Form—brother to ten thousand rising suns and drenched in supreme nectar!",
    commentaryNotes:
      "Second syllable of the Vāgbhava-kūṭa ('E' — एतावत्).",
    bhashyas: K_BH(
      "kvst-bh-2",
      "‘ए’-कारबीजकः श्लोकः प्रेमाश्रुसहितं सगुणसांनिध्यं परमपुरुषार्थत्वेन स्तौति।",
      "Encodes 'E'; holds loving tears and felt divine presence as the dearest treasure."
    ),
  },
  {
    id: "kvst-3",
    number: "श्लोक ३",
    title: "ईशत्वनामकलुषाः कवि वा न सन्ति — Steadfast Attainment Through One Prostration",
    mulaSanskrit:
      "ईशत्वनामकलुषाः कवि वा न सन्ति\nब्रह्मादयः प्रतिभवं प्रलयाभिभूताः।\nएकः स एव जननि स्थिरसिद्धिरास्ते\nयः पादयोस्तव सकृत्प्रणतिं करोति॥3॥",
    mulaIast:
      "īśatva-nāma-kaluṣāḥ kavi vā na santi\nbrahmādayaḥ pratibhavaṁ pralayābhibhūtāḥ |\nekaḥ sa eva janani sthira-siddhir āste\nyaḥ pādayos tava sakṛt praṇatiṁ karoti || 3 ||",
    padaccheda:
      "ईशत्व-नाम-कलुषाः, कवि/क्व, वा, न, सन्ति, ब्रह्म-आदयः, प्रति-भवम्, प्रलय-अभिभूताः, एकः, सः, एव, जननि, स्थिर-सिद्धिः, आस्ते, यः, पादयोः, तव, सकृत्, प्रणतिम्, करोति",
    anvaya:
      "हे जननि! ईशत्वनामकलुषाः प्रतिभवं प्रलयाभिभूताः ब्रह्मादयः क्व (कवि) वा न सन्ति? यः तव पादयोः सकृत् प्रणतिं करोति, स एक एव स्थिरसिद्धिः आस्ते ।",
    bhashyaExtract:
      "विवरणम्: हे मातः, ईश्वरपदाभिमानमलिनाः प्रतिसृष्टि प्रलयग्रस्ताः ब्रह्मादयः कुत्र न सन्ति? परन्तु यः तव चरणयोः एकवारमपि नमति स एक एव अचलां सिद्धिं (मोक्षं) प्राप्नोति ।",
    englishTranslation:
      "O Mother, where are Brahmā and the other gods not found—tainted by the label of lordship and swept away at every cosmic dissolution? He alone holds unshakeable attainment (sthira-siddhi) who bows even once at Thy feet!",
    commentaryNotes:
      "Third syllable ('Ī' — ईशत्व). Note the user-provided printed reading 'कवि वा' is preserved verbatim alongside the standard critical reading 'क्व वा' ('where indeed?').",
    bhashyas: K_BH(
      "kvst-bh-3",
      "‘ई’-कारबीजकः श्लोकः ब्रह्मादिपदानामनित्यत्वं पराशक्तेरनुग्रहेण च नित्यसिद्धिं व्यनक्ति।",
      "Encodes 'Ī'; contrasts impermanent cosmic offices with the steady perfection won through surrender."
    ),
  },
  {
    id: "kvst-4",
    number: "श्लोक ४",
    title: "लब्ध्वा सकृत्त्रिपुरसुन्दरि तावकीनं — Enchantment Through Her Compassionate Glance",
    mulaSanskrit:
      "लब्ध्वा सकृत्त्रिपुरसुन्दरि तावकीनं\nकारुण्यकन्दलितकान्तिभरं कटाक्षम्।\nकंदर्पकोटिसुभगास्त्वयि भक्तिभाजः\nसंमोहयन्ति तरुणीर्भुवनत्रयेऽपि॥4॥",
    mulaIast:
      "labdhvā sakṛt tripurasundari tāvakīnaṁ\nkāruṇya-kandalita-kānti-bharaṁ kaṭākṣam |\nkandarpa-koṭi-subhagās tvayi bhakti-bhājaḥ\nsaṁmohayanti taruṇīr bhuvana-traye 'pi || 4 ||",
    padaccheda:
      "लब्ध्वा, सकृत्, त्रिपुर-सुन्दरि, तावकीनम्, कारुण्य-कन्दलित-कान्ति-भरम्, कटाक्षम्, कंदर्प-कोटि-सुभगाः, त्वयि, भक्ति-भाजः, संमोहयन्ति, तरुणीः, भुवन-त्रये, अपि",
    anvaya:
      "हे त्रिपुरसुन्दरि! कारुण्यकन्दलितकान्तिभरं तावकीनं कटाक्षं सकृत् लब्ध्वा, त्वयि भक्तिभाजः कंदर्पकोटिसुभगाः (सन्तः) भुवनत्रयेऽपि तरुणीः संमोहयन्ति ।",
    bhashyaExtract:
      "विवरणम्: हे त्रिपुरसुन्दरि, करुणया अङ्कुरितकान्तिभरं तव कटाक्षमेकवारं प्राप्य भक्ताः कोटिकामदेवसमाः सौन्दर्यवन्तः सन्तः त्रिलोकेऽप्यनायासं सर्वान् वशीकुर्वन्ति ।",
    englishTranslation:
      "O Tripurasundarī! Having received even once Thy sidelong glance overflowing with luster sprouted from compassion, Thy devotees become charming as ten million Kāmas, captivating fair maidens across all three worlds!",
    commentaryNotes:
      "Fourth syllable ('La' — लब्ध्वा) of the Vāgbhava-kūṭa.",
    bhashyas: K_BH(
      "kvst-bh-4",
      "‘ल’-कारबीजकः श्लोकः भगवत्याः कृपाकटाक्षजनितं दिव्यं लावण्यं वर्णयति।",
      "Encodes 'La'; celebrates the effortless grace radiated by one touched by Her mercy."
    ),
  },
  {
    id: "kvst-5",
    number: "श्लोक ५",
    title: "ह्रींकारमेव तव नाम गृणन्ति वेदाः — Hrīṁkāra, Her Vedic Name Beyond Yama's Fear",
    mulaSanskrit:
      "ह्रींकारमेव तव नाम गृणन्ति वेदा\nमातस्त्रिकोणनिलये त्रिपुरे त्रिनेत्रे।\nत्वत्संस्मृतौ यमभटाभिभवं विहाय\nदीव्यन्ति नन्दनवने सह लोकपालैः॥5॥",
    mulaIast:
      "hrīṅkāram eva tava nāma gṛṇanti vedā\nmātas trikoṇa-nilaye tripure trinetre |\ntvat-saṁsmṛtau yama-bhaṭābhibhavaṁ vihāya\ndīvyanti nandana-vane saha lokapālaiḥ || 5 ||",
    padaccheda:
      "ह्रींकारम्, एव, तव, नाम, गृणन्ति, वेदाः, मातः, त्रिकोण-निलये, त्रिपुरे, त्रिनेत्रे, त्वत्-संस्मृतौ, यम-भट-अभिभवम्, विहाय, दीव्यन्ति, नन्दन-वने, सह, लोक-पालैः",
    anvaya:
      "हे मातः! त्रिकोणनिलये त्रिपुरे त्रिनेत्रे! वेदाः ह्रींकारमेव तव नाम गृणन्ति; त्वत्संस्मृतौ (भक्ताः) यमभटाभिभवं विहाय लोकपालैः सह नन्दनवने दीव्यन्ति ।",
    bhashyaExtract:
      "विवरणम्: हे त्रिकोणवासिनि त्रिपुरे त्रिनेत्रे मातः, वेदाः 'ह्रींकार'मेव तव परमं नाम कीर्तयन्ति। तव स्मरणमात्रेण साधकाः यमदूतभयं त्यक्त्वा लोकपालैः सह नन्दनवने रमन्ते ।",
    englishTranslation:
      "O Mother residing in the Triangle, three-eyed Tripurā! The Vedas proclaim 'Hrīṁkāra' alone to be Thy Name! At the mere remembrance of Thee, devotees cast off all terror of Yama's messengers and revel in the Nandana garden alongside the cosmic guardians!",
    commentaryNotes:
      "Fifth syllable ('Hrīṁ' — ह्रींकार), completing the first Pañcadaśī kūṭa (Vāgbhava: Ka-E-Ī-La-Hrīṁ).",
    bhashyas: K_BH(
      "kvst-bh-5",
      "‘ह्रीं’-कारबीजेन वाग्भवकूटं समाप्तम्; ह्रीं मायाबीजं परब्रह्मवाचकमिति श्रुतितात्पर्यम्।",
      "Completes the first kūṭa with 'Hrīṁ', identifying the Vedic essence with Māyā-bīja."
    ),
  },
  {
    id: "kvst-6",
    number: "श्लोक ६",
    title: "हन्तुः पुरामधिगलं परिपीयमानः — Half Her Body Cools Śiva's Deadly Poison",
    mulaSanskrit:
      "हन्तुः पुरामधिगलं परिपीयमानः\nक्रूरः कथं न भविता गरलस्य वेगः।\nनाश्वासनाय यदि मातरिदं तवार्धं\nदेहस्य शश्वदमृताप्लुतशीतलस्य॥6॥",
    mulaIast:
      "hantuḥ purām adhigalaṁ paripīyamānaḥ\nkrūraḥ kathaṁ na bhavitā garalasya vegaḥ |\nnāśvāsanāya yadi mātar idaṁ tavārdhaṁ\ndehasya śaśvad-amṛtāpluta-śītalasya || 6 ||",
    padaccheda:
      "हन्तुः, पुराम्, अधि-गलम्, परिपीयमानः, क्रूरः, कथम्, न, भविता, गरलस्य, वेगः, न, आश्वासनाय, यदि, मातः, इदम्, तव, अर्धम्, देहस्य, शश्वत्-अमृत-आप्लुत-शीतलस्य",
    anvaya:
      "हे मातः! शश्वदमृताप्लुतशीतलस्य तव देहस्य इदम् अर्धम् आश्वासनाय यदि न (स्यात्), तर्हि पुरां हन्तुः अधिगलं परिपीयमानः क्रूरः गरलस्य वेगः कथं न भविता?",
    bhashyaExtract:
      "विवरणम्: हे जननि, सदैव अमृतसिक्तशीतलस्य तव शरीरस्यार्धभागः (वामार्धम्) यदि शीतलत्वाय न स्यात्, तर्हि त्रिपुरारिशिवस्य कण्ठे पीयमानस्य घोरहालाहलविषस्य वेगः कथं न प्रबलः स्यात्?",
    englishTranslation:
      "O Mother, if this half of Thy body—ever drenched and cooled in nectar—were not there to soothe Him, how could the fierce surge of the deadly Halāhala poison drunk upon the throat of Śiva, slayer of the Three Cities, fail to consume Him?",
    commentaryNotes:
      "First syllable ('Ha' — हन्तुः) of the second Pañcadaśī kūṭa (Kāmarāja: Ha-Sa-Ka-Ha-La-Hrīṁ).",
    bhashyas: K_BH(
      "kvst-bh-6",
      "‘ह’-कारबीजकः श्लोकः कामराजकूटस्य आरम्भः—जगदुत्थविषं देव्याः करुणामृतेनैव शाम्यति।",
      "Opens the Kāmarāja-kūṭa with 'Ha': the fiery venom of saṁsāra is quenched by Her cooling grace."
    ),
  },
  {
    id: "kvst-7",
    number: "श्लोक ७",
    title: "सर्वज्ञतां सदसि वाक्पटुतां प्रसूते — Fruits of Bowing to Her Lotus Feet",
    mulaSanskrit:
      "सर्वज्ञतां सदसि वाक्पटुतां प्रसूते\nदेवि त्वदड्घ्रिसरसीरुहयोः प्रणामः।\nकिं च स्फुरन्मकुटमुज्ज्वलमातपत्रं\nद्वे चामरे च महतीं वसुधां ददाति॥7॥",
    mulaIast:
      "sarvajñatāṁ sadasi vāk-paṭutāṁ prasūte\ndevi tvad-aṅghri-sarasīruhayoḥ praṇāmaḥ |\nkiṁ ca sphuran-makuṭam ujjvalam ātapatraṁ\ndve cāmare ca mahatīṁ vasudhāṁ dadāti || 7 ||",
    padaccheda:
      "सर्वज्ञताम्, सदसि, वाक्-पटुताम्, प्रसूते, देवि, त्वत्-अङ्घ्रि-सरसीरुहयोः, प्रणामः, किम्, च, स्फुरत्-मकुटम्, उज्ज्वलम्, आतपत्रम्, द्वे, चामरे, च, महतीम्, वसुधाम्, ददाति",
    anvaya:
      "हे देवि! त्वदङ्घ्रिसरसीरुहयोः प्रणामः सर्वज्ञतां सदसि वाक्पटुतां प्रसूते; किंच स्फुरन्मकुटम्, उज्ज्वलम् आतपत्रं, द्वे चामरे, महतीं वसुधां च ददाति ।",
    bhashyaExtract:
      "विवरणम्: हे देवि, तव चरणकमलयोः नमस्कारः सर्वज्ञताम्, सभायां वाक्पटुतां च जनयति; अपि च दीप्तमुकुटं, शुक्लच्छत्रं, चामरद्वयं, विशालां साम्राज्यसम्पदं च ददाति ।",
    englishTranslation:
      "O Goddess, a single bow to Thy lotus feet gives birth to omniscience and eloquence in assembly! Moreover, it bestows a glittering crown, a radiant parasol, twin fly-whisks, and a vast dominion over the earth!",
    commentaryNotes:
      "Second syllable ('Sa' — सर्वज्ञताम्). Preserves user-supplied printed glyph 'त्वदड्घ्रि' verbatim alongside standard 'त्वदङ्घ्रि'.",
    bhashyas: K_BH(
      "kvst-bh-7",
      "‘स’-कारबीजकः श्लोकः ज्ञानवाक्सिद्ध्या सह ऐहिकसाम्राज्यमपि पादप्रणामादेव फलति इति दर्शयति।",
      "Encodes 'Sa'; shows wisdom, eloquence, and royal dignity alike flowing from humility before Her."
    ),
  },
  {
    id: "kvst-8",
    number: "श्लोक ८",
    title: "कल्पद्रुमैरभिमतप्रतिपादनेषु — Plea for Her Ocean-of-Mercy Glance",
    mulaSanskrit:
      "कल्पद्रुमैरभिमतप्रतिपादनेषु\nकारूण्यवारिधिभिरम्ब भवत्कटाक्षैः।\nआलोकय त्रिपुरसुन्दरि मामनाथं\nत्वय्येव भक्तिभरितं त्वयि बद्धतृष्णम्॥8॥",
    mulaIast:
      "kalpadrumair abhimata-pratipādaneṣu\nkāruṇya-vāridhibhir amba bhavat-kaṭākṣaiḥ |\nālokaya tripurasundari mām anāthaṁ\ntvayy eva bhakti-bharitaṁ tvayi baddha-tṛṣṇam || 8 ||",
    padaccheda:
      "कल्पद्रुमैः, अभिमत-प्रतिपादनेषु, कारुण्य-वारिधिभिः, अम्ब, भवत्-कटाक्षैः, आलोकय, त्रिपुर-सुन्दरि, माम्, अनाथम्, त्वयि, एव, भक्ति-भरितम्, त्वयि, बद्ध-तृष्णम्",
    anvaya:
      "हे अम्ब! हे त्रिपुरसुन्दरि! अनाथं, त्वय्येव भक्तिभरितं, त्वयि बद्धतृष्णं माम् अभिमतप्रतिपादनेषु कल्पद्रुमैः कारुण्यवारिधिभिः भवत्कटाक्षैः आलोकय ।",
    bhashyaExtract:
      "विवरणम्: हे त्रिपुरसुन्दरि मातः, अभीष्टदाने कल्पवृक्षसदृशैः, करुणासागरैः स्वकटाक्षैः अनाथं त्वय्येव भक्तिपूर्णं त्वय्येव कृततृष्णं मामवलोकय ।",
    englishTranslation:
      "O Mother, O Tripurasundarī! Look upon me—helpless, brimming with devotion to Thee alone, and thirsting solely for Thee—with Thy sidelong glances, which are wish-granting trees in fulfilling desires and boundless oceans of compassion!",
    commentaryNotes:
      "Third syllable ('Ka' — कल्पद्रुमैः) of the Kāmarāja-kūṭa (preserves printed 'कारूण्य' verbatim).",
    bhashyas: K_BH(
      "kvst-bh-8",
      "‘क’-कारबीजकः श्लोकः अनन्यभक्त्या भगवत्याः कृपादृष्टियाचनम्।",
      "Encodes 'Ka'; models whole-hearted single-pointed longing (tvayi baddha-tṛṣṇam)."
    ),
  },
  {
    id: "kvst-9",
    number: "श्लोक ९",
    title: "हन्तेतरेष्वपि मनांसि निधाय चान्ये — Exclusive Refuge in the Mother Alone",
    mulaSanskrit:
      "हन्तेतरेष्वपि मनांसि निधाय चान्ये\nभक्तिं वहन्ति किल पामरदैवतेषु।\nत्वामेव देवि मनसा समनुस्मरामि\nत्वामेव नौमि शरणं जननि त्वमेव॥9॥",
    mulaIast:
      "hantetareṣv api manāṁsi nidhāya cānye\nbhaktiṁ vahanti kila pāmara-daivateṣu |\ntvām eva devi manasā samanusmarāmi\ntvām eva naumi śaraṇaṁ janani tvam eva || 9 ||",
    padaccheda:
      "हन्त, इतरेषु, अपि, मनांसि, निधाय, च, अन्ये, भक्तिम्, वहन्ति, किल, पामर-दैवतेषु, त्वाम्, एव, देवि, मनसा, समनुस्मरामि, त्वाम्, एव, नौमि, शरणम्, जननि, त्वम्, एव",
    anvaya:
      "हन्त! अन्ये इतरेष्वपि पामरदैवतेषु मनांसि निधाय भक्तिं वहन्ति किल! हे देवि, (अहं तु) त्वामेव मनसा समनुस्मरामि, त्वामेव नौमि; हे जननि, त्वमेव शरणम् ।",
    bhashyaExtract:
      "विवरणम्: अहो कष्टम्, अन्ये जनाः क्षुद्रेषु देवतान्तरेषु मनः निधाय भक्तिं कुर्वन्ति। हे देवि, अहं तु त्वामेव हृदा स्मरामि, त्वामेव नमामि, हे जननि, त्वमेव मम शरणम् ।",
    englishTranslation:
      "Alas, others fix their minds and offer devotion even to petty minor deities! But I, O Goddess, remember Thee alone with my mind, I bow to Thee alone—O Mother, Thou alone art my refuge!",
    commentaryNotes:
      "Fourth syllable ('Ha' — हन्त) of the Kāmarāja-kūṭa; classic ananyabhakti proclamation.",
    bhashyas: K_BH(
      "kvst-bh-9",
      "‘ह’-कारबीजकः श्लोकः परमात्मनि अनन्यशरणतायाः दृढां निष्ठां स्थापयति।",
      "Encodes 'Ha'; affirms unwavering single-pointed refuge in the supreme Self."
    ),
  },
  {
    id: "kvst-10",
    number: "श्लोक १०",
    title: "लक्ष्येषु सत्स्वपि कटाक्षनिरीक्षणानाम् — Unrivaled Vessel of Her Mercy",
    mulaSanskrit:
      "लक्ष्येषु सत्स्वपि कटाक्षनिरीक्षणाना-\nमालोकय त्रिपुरसुन्दरि मां कदाचित्।\nनूनं मया तु सदृशः करुणैकपात्रं\nजातो जनिष्यति जनो न च जायते वा॥10॥",
    mulaIast:
      "lakṣyeṣu satsv api kaṭākṣa-nirīkṣaṇānā-\nm ālokaya tripurasundari māṁ kadācit |\nnūnaṁ mayā tu sadṛśaḥ karuṇaika-pātraṁ\njāto janiṣyati jano na ca jāyate vā || 10 ||",
    padaccheda:
      "लक्ष्येषु, सत्सु, अपि, कटाक्ष-निरीक्षणानाम्, आलोकय, त्रिपुर-सुन्दरि, माम्, कदाचित्, नूनम्, मया, तु, सदृशः, करुणा-एक-पात्रम्, जातः, जनिष्यति, जनः, न, च, जायते, वा",
    anvaya:
      "हे त्रिपुरसुन्दरि! कटाक्षनिरीक्षणानां लक्ष्येषु सत्स्वपि माम् (एकदा) कदाचित् आलोकय; मया सदृशः करुणैकपात्रं जनः नूनं न जातः, न जायते, न वा जनिष्यति ।",
    bhashyaExtract:
      "विवरणम्: हे त्रिपुरसुन्दरि, तव कृपाकटाक्षस्य बहुषु लक्ष्येषु सत्स्वपि कदाचित् मामपि पश्य। मया तुल्यं करुणापात्रं न भूतं न वर्तमानं न च भविष्यति ।",
    englishTranslation:
      "O Tripurasundarī, even though there are countless other targets for Thy sidelong glances, look upon me sometime! Surely no soul more fitting to be the sole vessel of Thy compassion was ever born, is being born, or ever will be born!",
    commentaryNotes:
      "Fifth syllable ('La' — लक्ष्येषु) of the Kāmarāja-kūṭa; classic humble śaraṇāgati argument.",
    bhashyas: K_BH(
      "kvst-bh-10",
      "‘ल’-कारबीजकः श्लोकः दीनवत्मसलकरुणापात्रत्वप्रार्थनया अहङ्कारगलनं साधयति।",
      "Encodes 'La'; dissolves ego-pride by standing entirely on Her compassion."
    ),
  },
  {
    id: "kvst-11",
    number: "श्लोक ११",
    title: "ह्रींह्रीमिति प्रतिदिनं जपतां तवाख्याम् — Fruits of Daily Japa of Hrīṁ",
    mulaSanskrit:
      "ह्रींह्रीमिति प्रतिदिनं जपतां तवाख्यां\nकिं नाम दुर्लभमिह त्रिपुराधिवासे।\nमालाकिरीटमदवारणमाननीया\nतान्सेवते वसुमती स्वयमेव लक्ष्मीः॥11॥",
    mulaIast:
      "hrīṁ hrīm iti pratidinaṁ japatāṁ tavākhāṁ\nkiṁ nāma durlabham iha tripurādhivāse |\nmālā-kirīṭa-mada-vāraṇa-mānanīyā\ntān sevate vasumatī svayam eva lakṣmīḥ || 11 ||",
    padaccheda:
      "ह्रीम्, ह्रीम्, इति, प्रति-दिनम्, जपताम्, तव, आख्याम्, किम्, नाम, दुर्लभम्, इह, त्रिपुर-अधिवासे, माला-किरीट-मद-वारण-माननीया, तान्, सेवते, वसुमती, स्वयम्, एव, लक्ष्मीः",
    anvaya:
      "हे त्रिपुराधिवासे! तवाख्यां 'ह्रीं ह्रीम्' इति प्रतिदिनं जपतां किं नाम इह दुर्लभम्? मालाकिरीटमदवारणमाननीया वसुमती लक्ष्मीश्च स्वयमेव तान् सेवते ।",
    bhashyaExtract:
      "विवरणम्: हे त्रिपुरावासिनि, प्रतिदिनं 'ह्रीं ह्रीम्' इति तव नाम जपतां किमिह दुर्लभमस्ति? मालाकिरीटगजादिचिह्नैः मान्या पृथ्वी लक्ष्मीश्च स्वयमेव तान् सेवेते ।",
    englishTranslation:
      "O Dweller in Tripura, what indeed is unattainable here for those who daily repeat Thy Name 'Hrīṁ, Hrīṁ'? Earth and Fortune (Lakṣmī) Herself—honored with garlands, crowns, and majestic elephants—serve them of their own accord!",
    commentaryNotes:
      "Sixth syllable ('Hrīṁ' — ह्रींह्रीम्), completing the second Pañcadaśī kūṭa (Kāmarāja: Ha-Sa-Ka-Ha-La-Hrīṁ).",
    bhashyas: K_BH(
      "kvst-bh-11",
      "‘ह्रीं’-कारबीजेन कामराजकूटं पूर्णम्; निष्कामह्रींकारजपात् सकलसमृद्धयः स्वयमागच्छन्ति।",
      "Completes the Kāmarāja-kūṭa with 'Hrīṁ', highlighting the quiet power of daily mantra-japa."
    ),
  },
  {
    id: "kvst-12",
    number: "श्लोक १२",
    title: "संपत्कराणि सकलेन्द्रियनन्दनानि — Obeisances That Remove All Sin",
    mulaSanskrit:
      "संपत्कराणि सकलेन्द्रियनन्दनानि\nसाम्राज्यदाननिरतानि सरोरुहाक्षि।\nत्वद्वन्दनानि दुरिताहरणोद्यतानि\nमामेव मातरनिशं कलयन्तु नान्यम्॥12॥",
    mulaIast:
      "sampat-karāṇi sakalendriya-nandanāni\nsāmrājya-dāna-niratāni saroruhākṣi |\ntvad-vandanāni duritāharaṇodyatāni\nmām eva mātar aniśaṁ kalayantu nānyam || 12 ||",
    padaccheda:
      "संपत्-कराणि, सकल-इन्द्रिय-नन्दनानि, साम्राज्य-दान-निरतानि, सरोरुह-अक्षि, त्वत्-वन्दनानि, दुरित-आहरण-उद्यतानि, माम्, एव, मातः, अनिशम्, कलयन्तु, न, अन्यम्",
    anvaya:
      "हे सरोरुहाक्षि मातः! संपत्कराणि, सकलेन्द्रियनन्दनानि, साम्राज्यदाननिरतानि, दुरिताहरणोद्यतानि त्वद्वन्दनानि अनिशं मामेव कलयन्तु, न अन्यम् ।",
    bhashyaExtract:
      "विवरणम्: हे कमलनयने मातः, ऐश्वर्यप्रदानि, सर्वेन्द्रियानन्दकराणि, साम्राज्यदायिनीनि, पापनाशनतत्पराणि तव वन्दनानि निरन्तरं मामेव भजन्तु (मत्तोऽन्यं न गच्छन्तु) ।",
    englishTranslation:
      "O lotus-eyed Mother! May acts of bowing to Thee—bringing wealth, delighting every sense, eager to bestow sovereignty, and ever ready to wipe away all sins—rest incessantly upon me alone, and none other!",
    commentaryNotes:
      "First syllable ('Sa' — संपत्कराणि) of the third and final Pañcadaśī kūṭa (Śakti-kūṭa: Sa-Ka-La-Hrīṁ).",
    bhashyas: K_BH(
      "kvst-bh-12",
      "‘स’-कारबीजेन शक्तिकूटस्यारम्भः—वन्दनरूपसेवा एव परमं पापनाशनम्।",
      "Opens the Śakti-kūṭa with 'Sa', extolling uninterrupted reverence as sin-destroying wealth."
    ),
  },
  {
    id: "kvst-13",
    number: "श्लोक १३",
    title: "कल्पोपसंहृतिषु कल्पितताण्डवस्य — Sole Witness of Śiva's Cosmic Dissolution Dance",
    mulaSanskrit:
      "कल्पोपसंहृतिषु कल्पितताण्डवस्य\nदेवस्य खण्डपरशोः परभैरवस्य।\nपाशाङ्कुशैक्षवशरासनपुष्पबाणा\nसा साक्षिणी विजयते तव मूर्तिरेका॥13॥",
    mulaIast:
      "kalpopasaṁhṛtiṣu kalpita-tāṇḍavasya\ndevasya khaṇḍa-paraśoḥ para-bhairavasya |\npāśāṅkuśaikṣava-śarāsana-puṣpa-bāṇā\nsā sākṣiṇī vijayate tava mūrtir ekā || 13 ||",
    padaccheda:
      "कल्प-उपसंहृतिषु, कल्पित-ताण्डवस्य, देवस्य, खण्ड-परशोः, पर-भैरवस्य, पाश-अङ्कुश-ऐक्षव-शरासन-पुष्प-बाणा, सा, साक्षिणी, विजयते, तव, मूर्तिः, एका",
    anvaya:
      "कल्पोपसंहृतिषु कल्पितताण्डवस्य खण्डपरशोः परभैरवस्य देवस्य साक्षिणी, पाशाङ्कुशैक्षवशरासनपुष्पबाणा सा तव एका मूर्तिः विजयते ।",
    bhashyaExtract:
      "विवरणम्: महाप्रलयकाले ताण्डवनृत्यकर्तुः परशुधरस्य परमभैरवस्य साक्षिणी, पाशाङ्कुशेक्षुचापपुष्पबाणधारिणी सा तव अद्वितीया मूर्तिः सर्वत्र विजयते ।",
    englishTranslation:
      "Victorious shines that one Form of Thine—holding noose, goad, sugarcane bow, and flower-arrows—the sole Witness (sākṣiṇī) to the cosmic dissolution dance (tāṇḍava) of the axe-bearing Supreme Bhairava at the close of aeons!",
    commentaryNotes:
      "Second syllable ('Ka' — कल्पोपसंहृतिषु). Powerfully positions the Devī as the serene eternal Witness (sākṣiṇī) even over Mahāpralaya!",
    bhashyas: K_BH(
      "kvst-bh-13",
      "‘क’-कारबीजकः श्लोकः महाप्रलयसाक्षिणीं तुरीयातीतां चित्शक्तिं प्रकाशयति।",
      "Encodes 'Ka'; honors Her as the unmoved Witness beyond even the dissolution of entire cosmic cycles."
    ),
  },
  {
    id: "kvst-14",
    number: "श्लोक १४",
    title: "लग्नं सदा भवतु मातरिदं तवार्धम् — Crimson Supreme Light Within the Triangle",
    mulaSanskrit:
      "लग्नं सदा भवतु मातरिदं तवार्धं\nतेजः परं बहुलकुङ्कुमपङ्कशोणम्।\nभास्वत्किरीटममृतांशुकलावतंसं\nमध्ये त्रिकोणनिलयं परमामृतार्द्रम्॥14॥",
    mulaIast:
      "lagnaṁ sadā bhavatu mātar idaṁ tavārdhaṁ\ntejaḥ paraṁ bahula-kuṅkuma-paṅka-śoṇam |\nbhāsvat-kirīṭam amṛtāṁśu-kalāvataṁsaṁ\nmadhye trikoṇa-nilayaṁ paramāmṛtārdram || 14 ||",
    padaccheda:
      "लग्नम्, सदा, भवतु, मातः, इदम्, तव, अर्धम्, तेजः, परम्, बहुल-कुङ्कुम-पङ्क-शोणम्, भास्वत्-किरीटम्, अमृत-अंशु-कला-अवतंसम्, मध्ये, त्रिकोण-निलयम्, परम-अमृत-आर्द्रम्",
    anvaya:
      "हे मातः! बहुलकुङ्कुमपङ्कशोणं, भास्वत्किरीटम्, अमृतांशुकलावतंसं, मध्ये त्रिकोणनिलयं, परमामृतार्द्रम् इदं तव परं तेजः अर्धं सदा (मे मनसि) लग्नं भवतु ।",
    bhashyaExtract:
      "विवरणम्: हे मातः, घनीभूतकुङ्कुमपङ्कवत् अरुणं, दीप्तकिरीटं, चन्द्रकलाभूषितं, त्रिकोणमध्यवासिनं, परमसुधार्द्रं तवेदं परं तेजः (तवार्धरूपं) सदा मम चित्ते लग्नं भवतु ।",
    englishTranslation:
      "O Mother, may this supreme crimson Effulgence—Thy half-form, red like rich vermilion-saffron paste, crowned with a blazing diadem, crested with the nectar-moon digit, dwelling in the central triangle, and moist with supreme ambrosia—remain ever fixed in my heart!",
    commentaryNotes:
      "Third syllable ('La' — लग्नम्) of the Śakti-kūṭa.",
    bhashyas: K_BH(
      "kvst-bh-14",
      "‘ल’-कारबीजकः श्लोकः त्रिकोणमध्यस्थे परमामृतार्द्रे तेजसि अविच्छिन्नं ध्यानं प्रार्थयते।",
      "Encodes 'La'; prays for unbroken inward absorption in the crimson nectar-radiance of the center."
    ),
  },
  {
    id: "kvst-15",
    number: "श्लोक १५",
    title: "ह्रींकारमेव तव नाम तदेव रूपम् — Hrīṁkāra Is Both Her Name and Form",
    mulaSanskrit:
      "ह्रींकारमेव तव नाम तदेव रूपं\nत्वन्नाम दुर्लभमिह त्रिपुरे गृणन्ति।\nत्वत्तेजसा परिणतं वियदादिभूतं\nसौख्यं तनोति सरसीरुहसंभवादेः॥15॥",
    mulaIast:
      "hrīṅkāram eva tava nāma tad eva rūpaṁ\ntvan-nāma durlabham iha tripure gṛṇanti |\ntvat-tejasā pariṇataṁ viyad-ādi-bhūtaṁ\nsaukhyaṁ tanoti sarasīruha-saṁbhavādeḥ || 15 ||",
    padaccheda:
      "ह्रींकारम्, एव, तव, नाम, तत्, एव, रूपम्, त्वत्-नाम, दुर्लभम्, इह, त्रिपुरे, गृणन्ति, त्वत्-तेजसा, परिणतम्, वियत्-आदि-भूतम्, सौख्यम्, तनोति, सरसीरुह-संभव-आदेः",
    anvaya:
      "हे त्रिपुरे! ह्रींकारमेव तव नाम, तदेव (तव) रूपं; इह त्वन्नाम दुर्लभं गृणन्ति; त्वत्तेजसा परिणतं वियदादिभूतं सरसीरुहसंभवादेः सौख्यं तनोति ।",
    bhashyaExtract:
      "विवरणम्: हे त्रिपुरे, 'ह्रींकार'मेव तव नाम, तदेव च तव स्वरूपम्। इह लोके तव नाम दुर्लभमिति कीर्तयन्ति; तव तेजसैव परिणतानि आकाशादिपञ्चमहाभूतानि ब्रह्मादीनां सुखं विस्तारयन्ति ।",
    englishTranslation:
      "O Tripurā! 'Hrīṁkāra' alone is Thy Name, and that very syllable is Thy Form! Wise ones proclaim Thy Name rare and precious in this world; even the five elements starting with ether, evolved from Thy radiance, bring joy to Brahmā (lotus-born) and all beings!",
    commentaryNotes:
      "Fourth syllable ('Hrīṁ' — ह्रींकार), sealing the complete 15-syllable Pañcadaśī mantra (Ka-E-Ī-La-Hrīṁ | Ha-Sa-Ka-Ha-La-Hrīṁ | Sa-Ka-La-Hrīṁ)!",
    bhashyas: K_BH(
      "kvst-bh-15",
      "पञ्चदशाक्षर्याः शक्तिकूटस्य च पूर्तिः—नामरूपयोरभेदं प्रपञ्चस्य च चिद्रूपपरिणामं घोषयति।",
      "Completes the Pañcadaśī acrostic, declaring non-difference of Name, Form, and cosmic elements in Her radiance."
    ),
  },
  {
    id: "kvst-16",
    number: "श्लोक १६",
    title: "हींकारत्रयसंपुटेन महता मन्त्रेण संदीपितम् — Phalaśruti of Kalyāṇavṛṣṭistava",
    mulaSanskrit:
      "हींकारत्रयसंपुटेन महता मन्त्रेण संदीपितं\nस्तोत्रं यः प्रतिवासरं तव पुरो मातर्जपेन्मन्त्रवित्।\nतस्य क्षोणिभुजो भवन्ति वशगा लक्ष्मीश्चिरस्थायिनी\nवाणी निर्मलसूक्तिभारभरिता जागर्ति दीर्घं वयः॥16॥",
    mulaIast:
      "hīṅkāra-traya-saṁpuṭena mahatā mantreṇa saṁdīpitaṁ\nstotraṁ yaḥ prativāsaraṁ tava puro mātar japen mantravit |\ntasya kṣoṇibhujo bhavanti vaśagā lakṣmīś cira-sthāyinī\nvāṇī nirmala-sūkti-bhāra-bharitā jāgarti dīrghaṁ vayaḥ || 16 ||",
    padaccheda:
      "हींकार-त्रय-संपुटेन, महता, मन्त्रेण, संदीपितम्, स्तोत्रम्, यः, प्रति-वासरम्, तव, पुरः, मातः, जपेत्, मन्त्र-वित्, तस्य, क्षोणिभुजः, भवन्ति, वशगाः, लक्ष्मीः, चिर-स्थायिनी, वाणी, निर्मल-सूक्ति-भार-भरिता, जागर्ति, दीर्घम्, वयः",
    anvaya:
      "हे मातः! हींकारत्रयसंपुटेन महता मन्त्रेण संदीपितम् (इदं) स्तोत्रं यः मन्त्रवित् प्रतिवासरं तव पुरः जपेत्, तस्य क्षोणिभुजः वशगाः भवन्ति, चिरस्थायिनी लक्ष्मीः, निर्मलसूक्तिभारभरिता वाणी, दीर्घं वयश्च जागर्ति ।",
    bhashyaExtract:
      "विवरणम्: हे मातः, ह्रींकारत्रयसंपुटितमहामन्त्रेण (पञ्चदश्या) दीप्तमिदं स्तोत्रं यः मन्त्रज्ञः प्रतिदिनं तव सन्निधौ जपति, तस्य राजानो वशवर्तिनः भवन्ति, अचला लक्ष्मीः, निर्मलसूक्तिभरिता वाणी, दीर्घायुश्च नित्यं वर्धन्ते ॥\n\n" +
      KALYANAVRSTISTAVA_COLOPHON,
    englishTranslation:
      "O Mother, the knower of mantra who daily recites before Thee this hymn kindled by the great mantra sealed with three Hrīṁkāras—rulers become favorable to him, steadfast Fortune attends him, speech brimming with stainless noble sayings awakens within him, and long life flourishes!",
    commentaryNotes:
      "Śārdūlavikrīḍita phalaśruti summarizing the three-fold 'Hrīṁ' Pañcadaśī structure (note user-provided 'हींकार' preserved verbatim alongside standard 'ह्रींकार').",
    bhashyas: K_BH(
      "kvst-bh-16",
      "त्रिकूटात्मकमन्त्रबीजैर्ग्रथितं स्तोत्रं भक्तिसंपदः वाग्वैभवस्य च अक्षयकोशः।",
      "Seals the three-kūṭa Pañcadaśī hymn with the promise of steadfast grace, eloquence, and longevity."
    ),
  },
];

export const KALYANAVRSTISTAVA_GRANTHA: TextEntry = {
  id: "kalyanavrstistava",
  title: "Kalyāṇavṛṣṭistavaḥ",
  transliteratedTitle:
    "Kalyāṇavṛṣṭistavaḥ (कल्याणवृष्टिस्तवः — श्रीमच्छङ्करभगवत्पूज्यपादविरचितम्)",
  author: "Śrīmad Ādi Śaṅkarācārya (श्रीमच्छङ्करभगवत्पूज्यपादः)",
  century: "8th Century CE",
  school: "Advaita Vedānta (Kevalādvaita — Śaṅkara Paramparā)",
  paramparaId: "advaita",
  schoolTag: "Stotra / Pañcadaśī Acrostic",
  foundationalText:
    "Pañcadaśī-Encoded Hymn to Śrī Tripurasundarī (16 Verses)",
  totalVersesOrSutras: "16 Classical Metrical Ślokas (15 Vasantatilakā + 1 Śārdūlavikrīḍita)",
  language: "Classical Philosophical Sanskrit (संस्कृतम्)",
  scriptStyle: "Vasantatilakā & Śārdūlavikrīḍita Metre",
  description:
    "Śrī Kalyāṇavṛṣṭistavaḥ is a jewel of Śrīvidyā-Advaita hymnody attributed to Śrīmad Ādi Śaṅkarācārya. The opening syllables of its first fifteen Vasantatilakā stanzas spell out the sacred fifteen-syllabled Pañcadaśī mahāmantra (Ka-E-Ī-La-Hrīṁ | Ha-Sa-Ka-Ha-La-Hrīṁ | Sa-Ka-La-Hrīṁ). Showering auspicious nectar upon devotees, it celebrates Hrīṁkāra as both Name and Form of Tripurā (vv. 5, 15), praises Her as the sole Witness to Śiva's cosmic dissolution dance (v. 13), and concludes with a Śārdūlavikrīḍita phalaśruti promising steadfast Fortune, stainless eloquence, and longevity (v. 16).",
  refutationsDet:
    "Transcends pride of fleeting cosmic lordship (īśatva-nāma-kaluṣa), devotion to petty ends, fear of death/Yama, and sin.",
  supportsDet:
    "Pañcadaśī mahāmantra-vidyā, Hrīṁkāra identity of Name and Form, exclusive devotion (ananyabhakti), and the Devī as eternal sākṣiṇī.",
  chapters: [
    {
      id: "kvst-main",
      chapterTitle: "Kalyāṇavṛṣṭistavaḥ (Complete — Verses 1–16)",
      chapterTitleSanskrit: "कल्याणवृष्टिस्तवः (सम्पूर्णः — श्लोकाः १–१६)",
      summary:
        "Complete sixteen-verse Pañcadaśī-acrostic hymn with Vasantatilakā verses encoding all three kūṭas plus closing Śārdūlavikrīḍita phalaśruti.",
      verses: KALYANAVRSTISTAVA_VERSES,
    },
  ],
};
