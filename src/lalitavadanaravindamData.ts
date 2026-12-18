import { TextEntry, GranthaVerse } from "./types";

export const LALITAVADANARAVINDAM_COLOPHON =
  "इति श्रीमत्परमहंसपरिव्राजकाचार्यस्य श्रीगोविन्दभगवत्पूज्यपादशिष्यस्य श्रीमच्छङ्करभगवतः कृतौ श्रीललितावदनारविन्दम् (ललितापञ्चरत्नम्) सम्पूर्णम् ॥";

const L_BH = (id: string, mulaExtract: string, englishExplanation: string) => [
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

export const LALITAVADANARAVINDAM_VERSES: GranthaVerse[] = [
  {
    id: "lvdr-1",
    number: "श्लोक १",
    title: "प्रातः स्मरामि ललितावदनारविन्दम् — Dawn Remembrance of Her Lotus Face",
    mulaSanskrit:
      "प्रातः स्मरामि ललितावदनारविन्दं\nबिम्बाधरं पृथुलमौक्तिकशोभिनासम्।\nआकर्णदीर्घनयनं मणिकुण्डलाढ्यं\nमन्दस्मितं मृगमदोज्ज्वलफालदेशम्॥1॥",
    mulaIast:
      "prātaḥ smarāmi lalitā-vadanāravindaṁ\nbimbādharaṁ pṛthula-mauktika-śobhi-nāsam |\nākarṇa-dīrgha-nayanaṁ maṇi-kuṇḍalāḍhyaṁ\nmanda-smitaṁ mṛgamadojjvala-phāla-deśam || 1 ||",
    padaccheda:
      "प्रातः, स्मरामि, ललिता-वदन-अरविन्दम्, बिम्ब-अधरम्, पृथुल-मौक्तिक-शोभि-नासम्, आ-कर्ण-दीर्घ-नयनम्, मणि-कुण्डल-आढ्यम्, मन्द-स्मितम्, मृगमद-उज्ज्वल-फाल-देशम्",
    anvaya:
      "बिम्बाधरं, पृथुलमौक्तिकशोभिनासम्, आकर्णदीर्घनयनं, मणिकुण्डलाढ्यं, मन्दस्मितं, मृगमदोज्ज्वलफालदेशं ललितावदनारविन्दं प्रातः स्मरामि ।",
    bhashyaExtract:
      "विवरणम्: बिम्बफलारुणाधरं, स्थूलमुक्ताशोभितनासिकम्, आकर्णविशालनेत्रं, मणिकुण्डलभूषितं, मन्दस्मितं, कस्तूरीतिलकोज्ज्वलललाटं श्रीललिताम्बिकायाः मुखकमलं प्रभाते स्मरामि ।",
    englishTranslation:
      "At dawn I remember the lotus face of Śrī Lalitā—with bimba-crimson lips, nose graced by a large lustrous pearl, eyes stretching long to the ears, rich with jeweled earrings, gently smiling, and brow gleaming bright with a musk tilaka!",
    commentaryNotes:
      "Opens the beloved five-verse dawn liturgy (Prātaḥ-smaraṇa, Vasantatilakā metre) known both as Lalitāvadanāravindam and Lalitāpañcaratnam.",
    bhashyas: L_BH(
      "lvdr-bh-1",
      "प्रातःस्मरणं चित्तशुद्ध्या दिनारम्भे परमात्मनि मनःसमाधानं स्थापयति।",
      "Dawn contemplation anchors the mind in serene luminosity at the threshold of each day."
    ),
  },
  {
    id: "lvdr-2",
    number: "श्लोक २",
    title: "प्रातर्भजामि ललिताभुजकल्पवल्लीम् — Worship of Her Wish-Granting Arms",
    mulaSanskrit:
      "प्रातर्भजामि ललिताभुजकल्पवल्लीं\nरक्ताङ्गुलीयलसदङ्गुलिपल्लवाढ्याम्।\nमाणिक्यहेमवलयाङ्गदशोभमानां\nपुण्ड्रेक्षुचापकुसुमेषुसृणीर्दधानाम्॥2॥",
    mulaIast:
      "prātar bhajāmi lalitā-bhuja-kalpavallīṁ\nraktāṅgulīya-lasad-aṅguli-pallavāḍhyām |\nmāṇikya-hema-valayāṅgada-śobhamānāṁ\npuṇḍrekṣu-cāpa-kusumeṣu-sṛṇīr dadhānām || 2 ||",
    padaccheda:
      "प्रातः, भजामि, ललिता-भुज-कल्प-वल्लीम्, रक्त-अङ्गुलीय-लसत्-अङ्गुलि-पल्लव-आढ्याम्, माणिक्य-हेम-वलय-अङ्गद-शोभमानाम्, पुण्ड्र-इक्षु-चाप-कुसुम-इषु-सृणीः, दधानाम्",
    anvaya:
      "रक्ताङ्गुलीयलसदङ्गुलिपल्लवाढ्यां, माणिक्यहेमवलयाङ्गदशोभमानां, पुण्ड्रेक्षुचापकुसुमेषुसृणीः दधानां ललिताभुजकल्पवल्लीं प्रातः भजामि ।",
    bhashyaExtract:
      "विवरणम्: लोहिताङ्गुलीयदीप्तपल्लवसदृशाङ्गुलियुक्तां, माणिक्यसुवर्णकङ्कणकेयूरशोभितां, पुण्ड्रेक्षुधनुःपुष्पबाणाङ्कुशपाशधारिणीं ललितादेव्याः कल्पलतासदृशभुजवल्लीं प्रातः भजामि ।",
    englishTranslation:
      "At dawn I adore the wish-granting creeper-arms of Śrī Lalitā—rich with tender sprout-fingers glittering with red-gem rings, adorned with ruby-and-gold bangles and armlets, and bearing the puṇḍra sugarcane bow, flower-arrows, and goad (along with the noose)!",
    commentaryNotes:
      "Classic Śrīvidyā iconography: sugarcane bow (manas), five flower-arrows (pañcatanmātras), goad (krodha/discernment), and noose (rāga).",
    bhashyas: L_BH(
      "lvdr-bh-2",
      "इक्षुचापादीनि आयुधानि मनःपञ्चतन्मात्ररागक्रोधविजयस्य प्रतीकानि।",
      "Her emblems symbolize sovereign mastery over mind, subtle senses, attachment, and aversion."
    ),
  },
  {
    id: "lvdr-3",
    number: "श्लोक ३",
    title: "प्रातर्नमामि ललिताचरणारविन्दम् — Salutation to Her Boat Across Saṁsāra",
    mulaSanskrit:
      "प्रातर्नमामि ललिताचरणारविन्दं\nभक्तेष्टदाननिरंत भवसिन्धुपोतम्।\nपद्मासनादिसुरनायकपूजनीयं\nपद्माङ्कुशध्वजसुदर्शनलाञ्छनाढ्यम्॥3॥",
    mulaIast:
      "prātar namāmi lalitā-caraṇāravindaṁ\nbhakteṣṭa-dāna-nirataṁ bhava-sindhu-potam |\npadmāsanādi-sura-nāyaka-pūjanīyaṁ\npadmāṅkuśa-dhvaja-sudarśana-lāñchanāḍhyam || 3 ||",
    padaccheda:
      "प्रातः, नमामि, ललिता-चरण-अरविन्दम्, भक्त-इष्ट-दान-निरतम्, भव-सिन्धु-पोतम्, पद्मासन-आदि-सुर-नायक-पूजनीयं, पद्म-अङ्कुश-ध्वज-सुदर्शन-लाञ्छन-आढ्यम्",
    anvaya:
      "भक्तेष्टदाननिरतं, भवसिन्धुपोतं, पद्मासनादिसुरनायकपूजनीयं, पद्माङ्कुशध्वजसुदर्शनलाञ्छनाढ्यं ललिताचरणारविन्दं प्रातः नमामि ।",
    bhashyaExtract:
      "विवरणम्: भक्ताभीष्टदाने सतततत्परं, संसारसागरतरणनौकारूपं, ब्रह्मादिसुरश्रेष्ठपूजितं, पद्म-अङ्कुश-ध्वज-सुदर्शनचक्रचिह्नयुक्तं ललितायाः पादारविन्दं प्रभाते नमामि ।",
    englishTranslation:
      "At dawn I bow to the lotus feet of Śrī Lalitā—ever intent on granting devotees' prayers, the boat across the ocean of saṁsāra, worshipped by Brahmā and the lords of the gods, and adorned with the auspicious marks of lotus, goad, banner, and discus!",
    commentaryNotes:
      "Note user-supplied printed form 'निरंत' preserved verbatim alongside standard 'निरतं'.",
    bhashyas: L_BH(
      "lvdr-bh-3",
      "भवसिन्धुतरणपोतत्वम् अद्वैतशरणागत्या अविद्यासमुद्रलङ्घनम्।",
      "Taking shelter at Her feet serves as the unfailing vessel crossing the ocean of cyclical becoming."
    ),
  },
  {
    id: "lvdr-4",
    number: "श्लोक ४",
    title: "प्रातः स्तुवे परशिवां ललितां भवानीम् — Praise of Her Known Only Through Vedānta",
    mulaSanskrit:
      "प्रातः स्तुवे परशिवां ललितां भवानीं\nत्रय्यन्तवेद्यविभवां करूणानवद्याम्।\nविश्वस्य सृष्टिविलयस्थितिहेतुभूतां\nविद्येश्वरीं निगमवाङ्मनसातिदूराम्॥4॥",
    mulaIast:
      "prātaḥ stuve para-śivāṁ lalitāṁ bhavānīṁ\ntrayyanta-vedya-vibhavāṁ karuṇānavadyām |\nviśvasya sṛṣṭi-vilaya-sthiti-hetu-bhūtāṁ\nvidyeśvarīṁ nigama-vāṅ-manasāti-dūrām || 4 ||",
    padaccheda:
      "प्रातः, स्तुवे, पर-शिवाम्, ललिताम्, भवानीम्, त्रय्यन्त-वेद्य-विभवाम्, करुणा-अनवद्याम्, विश्वस्य, सृष्टि-विलय-स्थिति-हेतु-भूताम्, विद्या-ईश्वरीम्, निगम-वाक्-मनस-अति-दूराम्",
    anvaya:
      "त्रय्यन्तवेद्यविभवां, करुणानवद्यां, विश्वस्य सृष्टिविलयस्थितिहेतुभूतां, निगमवाङ्मनसातिदूरां विद्येश्वरीं परशिवां ललितां भवानीं प्रातः स्तुवे ।",
    bhashyaExtract:
      "विवरणम्: वेदान्तैकवेद्यमहिमानं, निष्कलङ्ककरुणामयीं, जगदुत्पत्तिस्थितिप्रलयकारणभूतां, वेदानां वाङ्मनसयोश्च अतीतां विद्येश्वरीं परमशिवां ललितां भवानीं प्रभाते स्तौमि ।",
    englishTranslation:
      "At dawn I praise Supreme Śivā, Lalitā Bhavānī—whose majesty is known solely through Vedānta (trayyanta-vedya-vibhavām), faultless in compassion, the cause of creation, dissolution, and sustenance of the universe, Mistress of all Knowledge, and far beyond even Vedic speech and mind!",
    commentaryNotes:
      "Directly fuses Taittirīya 2.9 ('yato vāco nivartante aprāpya manasā saha') and Upaniṣad-vedya Brahman with Śrī Lalitā (preserves printed 'करूणानवद्याम्' verbatim).",
    bhashyas: L_BH(
      "lvdr-bh-4",
      "‘त्रय्यन्तवेद्यविभवा’ तथा ‘निगमवाङ्मनसातिदूरा’ इति सगुणनिगुणब्रह्मस्वरूपस्य एकत्वबोधः।",
      "Declares Lalitā to be the very Brahman of the Upaniṣads—revealed by Vedānta yet exceeding speech and thought."
    ),
  },
  {
    id: "lvdr-5",
    number: "श्लोक ५",
    title: "प्रातर्वदामि ललिते तव पुण्यनाम — Dawn Recitation of Her Sacred Names",
    mulaSanskrit:
      "प्रातर्वदामि ललिते तव पुण्यनाम\nकामेश्वरीति कमलेति महेश्वरीति।\nश्रीशाम्भवीति जगतां जननी परेति।\nवाग्देवतेति वचसा त्रिपुरेश्वरीति॥5॥",
    mulaIast:
      "prātar vadāmi lalite tava puṇya-nāma\nkāmeśvarīti kamaleti maheśvarīti |\nśrī-śāmbhavīti jagatāṁ jananī pareti |\nvāgdevateti vacasā tripureśvarīti || 5 ||",
    padaccheda:
      "प्रातः, वदामि, ललिते, तव, पुण्य-नाम, काम-ईश्वरी, इति, कमला, इति, महा-ईश्वरी, इति, श्री-शाम्भवी, इति, जगताम्, जननी, परा, इति, वाक्-देवता, इति, वचसा, त्रिपुर-ईश्वरी, इति",
    anvaya:
      "हे ललिते! कामेश्वरीति, कमलेति, महेश्वरीति, श्रीशाम्भवीति, जगतां जननी परेति, वाग्देवतेति, त्रिपुरेश्वरीति तव पुण्यनाम प्रातः वचसा वदामि ।",
    bhashyaExtract:
      "विवरणम्: हे ललिते, 'कामेश्वरी', 'कमला' (लक्ष्मीः), 'महेश्वरी', 'श्रीशाम्भवी', 'जगन्माता परा', 'वाग्देवता' (सरस्वती), 'त्रिपुरेश्वरी' इति तव पवित्रनामानि प्रभाते वाण्या उच्चारयामि ।",
    englishTranslation:
      "At dawn, O Lalitā, I utter Thy holy names aloud with my voice: 'Kāmeśvarī!' 'Kamalā!' 'Maheśvarī!' 'Śrī Śāmbhavī!' 'Mother of the Worlds!' 'Supreme One!' 'Goddess of Speech!' 'Tripureśvarī!'",
    commentaryNotes:
      "Unites the powers of Desire, Wealth, Sovereignty, Śiva-unity, Cosmic Motherhood, Wisdom, and Speech in one supreme Name.",
    bhashyas: L_BH(
      "lvdr-bh-5",
      "सरस्वती-लक्ष्मी-पार्वत्यादीनां सर्वनाम्नाम् एकस्यामेव चिच्छक्तौ पर्यवसानम्।",
      "All divine names converge into the single non-dual Mother of Consciousness."
    ),
  },
  {
    id: "lvdr-6",
    number: "श्लोक ६",
    title: "यः श्लोकपञ्चकमिदं ललिताम्बिकायाः — Phalaśruti of the Five-Verse Dawn Hymn",
    mulaSanskrit:
      "यः श्लोकपञ्चकमिदं ललिताम्बिकायाः\nसौभाग्यदं सुललितं पठति प्रभाते।\nतस्मै ददाति ललिता झटिति प्रसन्ना\nविद्यां श्रियं विमलसौख्यमनन्तकीर्तिम्॥6॥",
    mulaIast:
      "yaḥ śloka-pañcakam idaṁ lalitāmbikāyāḥ\nsaubhāgyadaṁ sulalitaṁ paṭhati prabhāte |\ntasmai dadāti lalitā jhaṭiti prasannā\nvidyāṁ śriyaṁ vimala-saukhyam ananta-kīrtim || 6 ||",
    padaccheda:
      "यः, श्लोक-पञ्चकम्, इदम्, ललिता-अम्बिकायाः, सौभाग्य-दम्, सु-ललितम्, पठति, प्रभाते, तस्मै, ददाति, ललिता, झटिति, प्रसन्ना, विद्याम्, श्रियम्, विमल-सौख्यम्, अनन्त-कीर्तिम्",
    anvaya:
      "यः सौभाग्यदं सुललितम् इदं ललिताम्बिकायाः श्लोकपञ्चकं प्रभाते पठति, तस्मै झटिति प्रसन्ना ललिता विद्यां श्रियं विमलसौख्यम् अनन्तकीर्तिं च ददाति ।",
    bhashyaExtract:
      "विवरणम्: यः इदं मङ्गलप्रदं मनोहरं श्रीललिताम्बिकायाः श्लोकपञ्चकं प्रातःकाले पठति, तस्मै शीघ्रं प्रसन्ना सती ललिता विद्यां, सम्पदं, निर्मलसुखम्, अनन्तकीर्तिं च प्रददाति ॥\n\n" +
      LALITAVADANARAVINDAM_COLOPHON,
    englishTranslation:
      "To whoever recites at dawn this auspicious, graceful five-verse hymn to Mother Lalitā, Lalitā—swiftly pleased—bestows knowledge, prosperity, spotless bliss, and endless renown!",
    commentaryNotes:
      "Concluding phalaśruti summarizing the five-fold rhythm: smaraṇa, bhajana, namana, stavana, and nāma-kīrtana.",
    bhashyas: L_BH(
      "lvdr-bh-6",
      "स्मरण-भजन-नमन-स्तवन-नामकीर्तनरूपपञ्चभक्तिसाधनेन विद्याश्रीमोक्षसौख्यप्राप्तिः।",
      "The five stanzas harmonize remembrance, worship, bowing, praise, and name-chanting at the start of every day."
    ),
  },
];

export const LALITAVADANARAVINDAM_GRANTHA: TextEntry = {
  id: "lalitavadanaravindam",
  title: "Lalitāvadanāravindam",
  transliteratedTitle:
    "Lalitāvadanāravindam / Lalitāpañcaratnam (ललितावदनारविन्दम् — श्रीमच्छङ्करभगवत्पूज्यपादविरचितम्)",
  author: "Śrīmad Ādi Śaṅkarācārya (श्रीमच्छङ्करभगवत्पूज्यपादः)",
  century: "8th Century CE",
  school: "Advaita Vedānta (Kevalādvaita — Śaṅkara Paramparā)",
  paramparaId: "advaita",
  schoolTag: "Stotra / Pañcaratnam",
  foundationalText:
    "Dawn Five-Verse Hymn to Śrī Lalitā Tripurasundarī with Phalaśruti (6 Verses)",
  totalVersesOrSutras: "6 Classical Metrical Ślokas (Vasantatilakā)",
  language: "Classical Philosophical Sanskrit (संस्कृतम्)",
  scriptStyle: "Vasantatilakā Metre (वसन्ततिलका)",
  description:
    "Lalitāvadanāravindam (celebrated widely as Śrī Lalitāpañcaratnam) is a cherished five-verse dawn liturgy with phalaśruti attributed to Śrīmad Ādi Śaṅkarācārya. Each stanza opens with a distinct practice at daybreak—remembering Her lotus face (prātaḥ smarāmi), adoring Her wish-granting arms (prātar bhajāmi), bowing to Her saving lotus feet (prātar namāmi), praising Her as known solely through Vedānta (prātaḥ stuve), and uttering Her unifying sacred names (prātar vadāmi).",
  refutationsDet:
    "Dispels morning inertia, separative views of divine names, and bondage in the ocean of saṁsāra.",
  supportsDet:
    "Vedāntic recognition of the Goddess ('trayyanta-vedya-vibhavā'), daily prātaḥ-smaraṇa discipline, and unity of Sarasvatī, Lakṣmī, and Pārvatī.",
  chapters: [
    {
      id: "lvdr-main",
      chapterTitle: "Lalitāvadanāravindam (Complete — Verses 1–6)",
      chapterTitleSanskrit: "ललितावदनारविन्दम् (सम्पूर्णम् — श्लोकाः १–६)",
      summary:
        "Complete five-verse dawn contemplation (smarāmi, bhajāmi, namāmi, stuve, vadāmi) plus phalaśruti in Vasantatilakā metre.",
      verses: LALITAVADANARAVINDAM_VERSES,
    },
  ],
};
