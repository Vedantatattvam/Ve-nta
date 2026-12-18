import { TextEntry, GranthaVerse } from "./types";

export const NAVARATNAMALIKA_COLOPHON =
  "इति श्रीमत्परमहंसपरिव्राजकाचार्यस्य श्रीगोविन्दभगवत्पूज्यपादशिष्यस्य श्रीमच्छङ्करभगवतः कृतौ श्रीनवरत्नमालिका सम्पूर्णा ॥";

const N_BH = (id: string, mulaExtract: string, englishExplanation: string) => [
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

export const NAVARATNAMALIKA_VERSES: GranthaVerse[] = [
  {
    id: "nvrm-1",
    number: "श्लोक १",
    title: "हारनूपुरकिरीटकुण्डलविभूषितावयवशोभिनीम् — First Gem: Supreme Deity on the Crown-Seat",
    mulaSanskrit:
      "हारनूपुरकिरीटकुण्डलविभूषितावयवशोभिनीं\nकारणेशवरमौलिकोटिपरिकल्प्यमानपदपीठिकाम्।\nकालकालफणिपाशबाणधनुरङ्कुशामरुणमेखलां\nफालभूतिलकलोचनां मनसि भावयामि परदेवताम्॥1॥",
    mulaIast:
      "hāra-nūpura-kirīṭa-kuṇḍala-vibhūṣitāvayava-śobhinīṁ\nkāraṇeśvara-mauli-koṭi-parikalpyamāna-pada-pīṭhikām |\nkāla-kāla-phaṇi-pāśa-bāṇa-dhanur-aṅkuśām aruṇa-mekhalāṁ\nphāla-bhū-tilaka-locanāṁ manasi bhāvayāmi paradevatām || 1 ||",
    padaccheda:
      "हार-नूपुर-किरीट-कुण्डल-विभूषित-अवयव-शोभिनीम्, कारण-ईश्वर-मौलिकोटि-परिकल्प्यमान-पद-पीठिकाम्, काल-काल-फणि-पाश-बाण-धनुः-अङ्कुशाम्, अरुण-मेखलाम्, फाल-भू-तिलक-लोचनाम्, मनसि, भावयामि, पर-देवताम्",
    anvaya:
      "हारनूपुरकिरीटकुण्डलविभूषितावयवशोभिनीं, कारणेश्वरमौलिकोटिपरिकल्प्यमानपदपीठिकां, कालकालफणिपाशबाणधनुरङ्कुशाम्, अरुणमेखलां, फालभूतिलकलोचनां परदेवतां मनसि भावयामि ।",
    bhashyaExtract:
      "विवरणम्: हार-नूपुर-किरीट-कुण्डलादिभिः शोभमानाम्, अनेकब्रह्मादिकारणेश्वरकिरीटैर्निर्मितपादपीठां, पाश-बाण-धनुः-अङ्कुशधारिणीम्, अरुणमेखलां, ललाटनेत्रयुतां परदेवतां मनसि ध्यायामि ।",
    englishTranslation:
      "In my mind I contemplate the Supreme Deity (Paradevatā)—shining with limbs adorned by necklaces, anklets, crown, and earrings; whose footstool is formed by millions of crowns of cosmic lords; bearing noose, arrows, bow, and goad alongside the serpents of Kālakāla (Śiva); girdled in crimson; and bearing a tilaka-eye upon Her brow!",
    commentaryNotes:
      "First jewel of Navaratnamālikā (9 verses in resonant 18-syllable rhythmic metre with refrain 'manasi bhāvayāmi paradevatām' + 1 closing phalaśruti). Preserves printed 'कारणेशवर' verbatim alongside standard 'कारणेश्वर'.",
    bhashyas: N_BH(
      "nvrm-bh-1",
      "‘परदेवता’ इति सर्वदेवानामादिभूता अद्वितीया परा चित्शक्तिः।",
      "Addresses Her as Paradevatā, the single supreme Reality worshipped by all presiding lords of creation."
    ),
  },
  {
    id: "nvrm-2",
    number: "श्लोक २",
    title: "गन्धसारघनसारचारुनवनागवल्लिरसवासिनीम् — Second Gem: Moon-Crested Sister of Viṣṇu",
    mulaSanskrit:
      "गन्धसारघनसारचारुनवनागवल्लिरसवासिनीं\nसान्ध्यरागमधुराधराभरणसुन्दराननशुचिस्मिताम्।\nमन्धरायतविलोचनाममलबालचन्द्रकृतशेखरीं\nइन्दिरारमणसोदरीं मनसि भावयामि परदेवताम्॥2॥",
    mulaIast:
      "gandha-sāra-ghana-sāra-cāru-nava-nāgavalli-rasa-vāsinīṁ\nsāndhya-rāga-madhurādharābharaṇa-sundarānana-śuci-smitām |\nmandharāyata-vilocanām amala-bāla-candra-kṛta-śekharīṁ\nindirā-ramaṇa-sodarīṁ manasi bhāvayāmi paradevatām || 2 ||",
    padaccheda:
      "गन्धसार-घनसार-चारु-नव-नागवल्लि-रस-वासिनीम्, सान्ध्य-राग-मधुर-अधर-आभरण-सुन्दर-आनन-शुचि-स्मिताम्, मन्धर-आयत-विलोचनाम्, अमल-बाल-चन्द्र-कृत-शेखरीम्, इन्दिरा-रमण-सोदरीम्, मनसि, भावयामि, पर-देवताम्",
    anvaya:
      "गन्धसारघनसारचारुनवनागवल्लिरसवासिनीं, सान्ध्यरागमधुराधराभरणसुन्दराननशुचिस्मितां, मन्धरायतविलोचनाम्, अमलबालचन्द्रकृतशेखरीम्, इन्दिरारमणसोदरीं परदेवतां मनसि भावयामि ।",
    bhashyaExtract:
      "विवरणम्: चन्दन-कर्पूर-ताम्बूलरससुगन्धितां, सन्ध्यारागारुणाधरां, चारुमुखशुचिस्मितां, विशालमन्दनेत्रां, निर्मलबालचन्द्रशेखरां, लक्ष्मीरमणविष्णोः सहोदरीं (नारायणीं) परदेवतां ध्यायामि ।",
    englishTranslation:
      "In my mind I contemplate the Supreme Deity—fragrant with sandalwood, camphor, and fresh betel juice; whose pure smile lights Her lovely face adorned with twilight-red lips; with languid, wide eyes; crowned with a spotless crescent moon; and sister to Viṣṇu, the Beloved of Lakṣmī!",
    commentaryNotes:
      "Celebrates Hari-Hara-Ambikā unity through the epithet 'indirā-ramaṇa-sodarī' (sister of Nārāyaṇa).",
    bhashyas: N_BH(
      "nvrm-bh-2",
      "‘इन्दिरारमणसोदरी’ इति शैव-वैष्णव-शाक्तसमन्वयसूचकं परमं सम्बोधनम्।",
      "Unites Śaiva, Śākta, and Vaiṣṇava reverence within one non-dual Goddess."
    ),
  },
  {
    id: "nvrm-3",
    number: "श्लोक ३",
    title: "स्मेरचारुमुखमण्डलां विमलगण्डलम्बिमणिमण्डलाम् — Third Gem: Companion of Śiva",
    mulaSanskrit:
      "स्मेरचारुमुखमण्डलां विमलगण्डलम्बिमणिमण्डलां\nहारदामपरिशोभमानकुचभारभीरुतनुमध्यमाम्।\nवीरगर्वहरनूपुरां विविधकारणेशवरपीठिकां\nमारवैरिसहचारिणीं मनसि भावयामि परदेवताम्॥3॥",
    mulaIast:
      "smera-cāru-mukha-maṇḍalāṁ vimala-gaṇḍa-lambi-maṇi-maṇḍalām |\nhāra-dāma-pariśobhamāna-kuca-bhāra-bhīru-tanu-madhyamām |\nvīra-garva-hara-nūpurāṁ vividha-kāraṇeśvara-pīṭhikāṁ\nmāra-vairi-sahacāriṇīṁ manasi bhāvayāmi paradevatām || 3 ||",
    padaccheda:
      "स्मेर-चारु-मुख-मण्डलाम्, विमल-गण्ड-लम्बि-मणि-मण्डलाम्, हार-दाम-परिशोभमान-कुच-भार-भीरु-तनु-मध्यमाम्, वीर-गर्व-हर-नूपुराम्, विविध-कारण-ईश्वर-पीठिकाम्, मार-वैरि-सहचारिणीम्, मनसि, भावयामि, पर-देवताम्",
    anvaya:
      "स्मेरचारुमुखमण्डलां, विमलगण्डलम्बिमणिमण्डलां, हारदामपरिशोभमानकुचभारभीरुतनुमध्यमां, वीरगर्वहरनूपुरां, विविधकारणेश्वरपीठिकां, मारवैरिसहचारिणीं परदेवतां मनसि भावयामि ।",
    bhashyaExtract:
      "विवरणम्: स्मितमनोहरमुखीं, निर्मलकपोललम्बिमणिकुण्डलां, हारशोभिततनुमध्यमां, दैत्यवीरगर्वहराङ्घ्रियुगलां, नानाकारणेश्वरपीठस्थितां, कामशत्रुशिवसहचारिणीं परदेवतां मनसि ध्यायामि ।",
    englishTranslation:
      "In my mind I contemplate the Supreme Deity—with smiling, radiant face and jeweled rings swaying by Her spotless cheeks; slender-waisted beneath garlands of pearls; whose anklets humble the pride of heroes; enthroned upon the lords of causes; and companion of Śiva, foe of desire!",
    commentaryNotes:
      "Preserves printed 'कारणेशवर' verbatim.",
    bhashyas: N_BH(
      "nvrm-bh-3",
      "मारवैरिसहचारित्वम् अविचलवैराग्यसहितपरमशक्तेः सौम्यमूर्तिः।",
      "Companion of the conqueror of desire signifies serene spiritual power grounded in mastery over longing."
    ),
  },
  {
    id: "nvrm-4",
    number: "श्लोक ४",
    title: "भूरिभारधरकुण्डलीन्द्रमणिबद्धभूवलयपीठिकाम् — Fourth Gem: Sun and Moon as Her Eyes",
    mulaSanskrit:
      "भूरिभारधरकुण्डलीन्द्रमणिबद्धभूवलयपीठिकां\nवारिराशिमणिमेखलावलयवह्निमण्डलशरीरिणीम्।\nवारिसारवहकुण्डलां गगनशेखरीं च परमात्मिकां\nचारुचन्द्ररविलोचनां मनसि भावयामि परदेवताम्॥4॥",
    mulaIast:
      "bhūri-bhāra-dhara-kuṇḍalīndra-maṇi-baddha-bhūvalaya-pīṭhikāṁ\nvārirāśi-maṇi-mekhalā-valaya-vahni-maṇḍala-śarīriṇīm |\nvāri-sāra-vaha-kuṇḍalāṁ gagana-śekharīṁ ca paramātmikāṁ\ncāru-candra-ravi-locanāṁ manasi bhāvayāmi paradevatām || 4 ||",
    padaccheda:
      "भूरि-भार-धर-कुण्डलीन्द्र-मणि-बद्ध-भू-वलय-पीठिकाम्, वारि-राशि-मणि-मेखला-वलय-वह्नि-मण्डल-शरीरिणीम्, वारि-सार-वह-कुण्डलाम्, गगन-शेखरीम्, च, परम-आत्मिकाम्, चारु-चन्द्र-रवि-लोचनाम्, मनसि, भावयामि, पर-देवताम्",
    anvaya:
      "भूरिभारधरकुण्डलीन्द्रमणिबद्धभूवलयपीठिकां, वारिराशिमणिमेखलावलयवह्निमण्डलशरीरिणीं, वारिसारवहकुण्डलां, गगनशेखरीं, चारुचन्द्ररविलोचनां परमात्मिकां परदेवतां मनसि भावयामि ।",
    bhashyaExtract:
      "विवरणम्: शेषनागमणिधृतपृथिवीपीठां, समुद्रमेखलाम्, अग्निमण्डलशरीरां, जलसाराभरणां, आकाशमूर्धानाम्, सूर्यचन्द्रनयनां परमात्मस्वरूपां परदेवतां मनसि ध्यायामि ।",
    englishTranslation:
      "In my mind I contemplate the Supreme Deity, the Supreme Self (Paramātmikā)—whose seat is the circle of earth resting on the gems of mighty Śeṣa; girdled by the ocean, Her body the fiery orb, Her earrings essence of water, Her crown the sky, and the lovely moon and sun Her eyes!",
    commentaryNotes:
      "A cosmic Viśvarūpa meditation identifying the five elements (pṛthvī, ap, tejas, vāyu, ākāśa) and celestial luminaries with Her own body.",
    bhashyas: N_BH(
      "nvrm-bh-4",
      "पञ्चमहाभूतात्मकं जगत् तस्या एव विवर्तः—‘परमात्मिकाम्’ इति साक्षाद्वेदान्तोक्तिः।",
      "Visualizes the entire cosmos of five elements as Her body, explicitly naming Her Paramātmikā."
    ),
  },
  {
    id: "nvrm-5",
    number: "श्लोक ५",
    title: "कुण्डलत्रिविधकोणमण्डलविहारषड्दलसमुल्लसत् — Fifth Gem: Jewel-Lamp in the Heart Maṇḍala",
    mulaSanskrit:
      "कुण्डलत्रिविधकोणमण्डलविहारषड्दलसमुल्लस-\nत्पुण्डरीकमुखभेदिनीं च प्रचण्डभानुभासमुज्ज्वलाम्।\nमण्डलेन्दुपरिवाहितामृततरङ्गिणीमरुणरूपिणीं\nमण्डलान्तमणिदीपिकां मनसि भावयामि परदेवताम्॥5॥",
    mulaIast:
      "kuṇḍala-trividha-koṇa-maṇḍala-vihāra-ṣaḍ-dala-samullasa-\nt-puṇḍarīka-mukha-bhedinīṁ ca pracaṇḍa-bhānu-bhāsam ujjvalām |\nmaṇḍalendu-parivāhitāmṛta-taraṅgiṇīm aruṇa-rūpiṇīṁ\nmaṇḍalānta-maṇi-dīpikāṁ manasi bhāvayāmi paradevatām || 5 ||",
    padaccheda:
      "कुण्डल-त्रिविध-कोण-मण्डल-विहार-षड्दल-समुल्लसत्-पुण्डरीक-मुख-भेदिनीम्, च, प्रचण्ड-भानु-भासम्, उज्ज्वलाम्, मण्डल-इन्दु-परिवाहित-अमृत-तरङ्गिणीम्, अरुण-रूपिणीम्, मण्डल-अन्त-मणि-दीपिकाम्, मनसि, भावयामि, पर-देवताम्",
    anvaya:
      "कुण्डलत्रिविधकोणमण्डलविहारषड्दलसमुल्लसत्पुण्डरीकमुखभेदिनीं, प्रचण्डभानुभासम् उज्ज्वलां, मण्डलेन्दुपरिवाहितामृततरङ्गिणीम्, अरुणरूपिणीं, मण्डलान्तमणिदीपिकां परदेवतां मनसि भावयामि ।",
    bhashyaExtract:
      "विवरणम्: मूलाधारादित्रिकोणमण्डलेषु विहरन्तीं, षड्दलपद्मं (स्वाधिष्ठानादिं) भित्त्वा ऊर्ध्वं गच्छन्तीं, प्रचण्डसूर्यप्रभाम्, आज्ञासहस्रारचन्द्रामृतधारिणीम्, अरुणवर्णां मण्डलमध्यमणिदीपिकां परदेवतां ध्यायामि ।",
    englishTranslation:
      "In my mind I contemplate the Supreme Deity—sporting through coiled triangular maṇḍalas, piercing upward through the blossoming six-petaled lotus, blazing with the fierce brilliance of the sun, streaming rivers of nectar from the lunar orb, crimson-hued, the jewel-lamp burning within the inner maṇḍala!",
    commentaryNotes:
      "Kuṇḍalinī yogic meditation highlighting the jewel-lamp of consciousness (maṇidīpikā) illuminating all inner cakras.",
    bhashyas: N_BH(
      "nvrm-bh-5",
      "‘मण्डलान्तमणिदीपिका’ इति अविद्यान्धकारनाशिनी स्वप्रकाशचित्कला।",
      "The inner jewel-lamp shines self-luminously inside every level of inner awareness."
    ),
  },
  {
    id: "nvrm-6",
    number: "श्लोक ६",
    title: "वारणाननमयूरवाहमुखदाहवारणपयोधराम् — Sixth Gem: Mother of Gaṇeśa and Skanda",
    mulaSanskrit:
      "वारणाननमयूरवाहमुखदाहवारणपयोधरां\nचारणादिसुरसुन्दरीचिकुरशेखरीकृतपदाम्बुजाम्।\nकारणाधिपतिपञ्चकप्रकृतिकारणप्रथममातृकां\nवारणान्तमुखपारणां मनसि भावयामि परदेवताम्॥6॥",
    mulaIast:
      "vāraṇānana-mayūra-vāha-mukha-dāha-vāraṇa-payodharāṁ\ncāraṇādi-sura-sundarī-cikura-śekharīkṛta-padāmbujām |\nkāraṇādhipati-pañcaka-prakṛti-kāraṇa-prathama-mātṛkāṁ\nvāraṇānta-mukha-pāraṇāṁ manasi bhāvayāmi paradevatām || 6 ||",
    padaccheda:
      "वारण-आनन-मयूर-वाह-मुख-दाह-वारण-पयोधराम्, चारण-आदि-सुर-सुन्दरी-चिकुर-शेखरीकृत-पद-अम्बुजाम्, कारण-अधिपति-पञ्चक-प्रकृति-कारण-प्रथम-मातृकाम्, वारण-अन्त-मुख-पारणां, मनसि, भावयामि, पर-देवताम्",
    anvaya:
      "वारणाननमयूरवाहमुखदाहवारणपयोधरां, चारणादिसुरसुन्दरीचिकुरशेखरीकृतपदाम्बुजां, कारणाधिपतिपञ्चकप्रकृतिकारणप्रथममातृकां, वारणान्तमुखपारणाम् परदेवतां मनसि भावयामि ।",
    bhashyaExtract:
      "विवरणम्: श्रीगणेशस्य स्कन्दस्य च तृषानिवारणस्तन्ययुतां, देवस्त्रीकेशशेखरभूषितपादारविन्दां, पञ्चब्रह्मप्रकृतीनामपि आदिकारणभूतां प्रथममातृकां परदेवतां मनसि ध्यायामि ।",
    englishTranslation:
      "In my mind I contemplate the Supreme Deity—whose tender breasts quench the thirst of elephant-faced Gaṇeśa and peacock-riding Skanda; whose lotus feet crown the tresses of celestial maidens; and who is the Primal Mother (prathama-mātṛkā), cause even of Prakṛti and the five cosmic lords!",
    commentaryNotes:
      "Balances tender maternal compassion toward Gaṇeśa and Subrahmaṇya with supreme ontological primacy over the five Kāraṇeśvaras.",
    bhashyas: N_BH(
      "nvrm-bh-6",
      "‘प्रथममातृका’ इति सृष्ट्यादिकारणभूता आदिशक्तिः या जगत्पित्रादेरपि मूलम्।",
      "Names Her Primal Mother, source of both cosmic tenderness and the first principles of creation."
    ),
  },
  {
    id: "nvrm-7",
    number: "श्लोक ७",
    title: "पद्मकान्तिपदपाणिपल्लवपयोधराननसरोरुहाम् — Seventh Gem: Embodiment of the Sacred Praṇava",
    mulaSanskrit:
      "पद्मकान्तिपदपाणिपल्लवपयोधराननसरोरुहां\nपद्मरागमणिमेखलावलयनीविशोभितनितम्बिनीम्।\nपद्मसंभवसदाशिवान्तमयपञ्चरत्नपदपीठिकां\nपद्मिनीं प्रणवरूपिणीं मनसि भावयामि परदेवताम्॥7॥",
    mulaIast:
      "padma-kānti-pada-pāṇi-pallava-payodharānana-saroruhāṁ\npadmarāga-maṇi-mekhalā-valaya-nīvi-śobhita-nitambinīm |\npadma-sambhava-sadāśivāntamaya-pañca-ratna-pada-pīṭhikāṁ\npadminīṁ praṇava-rūpiṇīṁ manasi bhāvayāmi paradevatām || 7 ||",
    padaccheda:
      "पद्म-कान्ति-पद-पाणि-पल्लव-पयोधर-आनन-सरोरुहाम्, पद्मराग-मणि-मेखला-वलय-नीवि-शोभित-नितम्बिनीम्, पद्म-संभव-सदाशिव-अन्त-मय-पञ्च-रत्न-पद-पीठिकाम्, पद्मिनीम्, प्रणव-रूपिणीम्, मनसि, भावयामि, पर-देवताम्",
    anvaya:
      "पद्मकान्तिपदपाणिपल्लवपयोधराननसरोरुहां, पद्मरागमणिमेखलावलयनीविशोभितनितम्बिनीं, पद्मसंभवसदाशिवान्तमयपञ्चरत्नपदपीठिकां, पद्मिनीं, प्रणवरूपिणीं परदेवतां मनसि भावयामि ।",
    bhashyaExtract:
      "विवरणम्: कमलरमणीयचरण-कर-मुखीं, पद्मरागमेखलाशोभितां, ब्रह्मादि-सदाशिवान्तपञ्चब्रह्मरत्नपीठस्थां, पद्मवासिनीं, ओंकार (प्रणव)-स्वरूपां परदेवतां मनसि ध्यायामि ।",
    englishTranslation:
      "In my mind I contemplate the Supreme Deity—lotus-bright in feet, tender hands, bosom, and face; graceful with ruby girdle and robe-clasp; whose five-jeweled footstool comprises the five lords from lotus-born Brahmā to Sadāśiva; the Lotus Lady who embodies the sacred Oṁkāra (Praṇava-rūpiṇī)!",
    commentaryNotes:
      "Directly identifies the Devī with Oṁkāra (Praṇava), the supreme Upaniṣadic symbol of Brahman.",
    bhashyas: N_BH(
      "nvrm-bh-7",
      "‘प्रणवरूपिणी’ इति ओमित्येतदक्षरमिदं सर्वमिति श्रुतिसारानुसारः।",
      "Identifies Her directly with the imperishable syllable Oṁ (Māṇḍūkya Upaniṣad 1)."
    ),
  },
  {
    id: "nvrm-8",
    number: "श्लोक ८",
    title: "आगमप्रणवपीठिकाममलवर्णमङ्गलशरीरिणीम् — Eighth Gem: Essence of All Vedas & Āgamas",
    mulaSanskrit:
      "आगमप्रणवपीठिकाममलवर्णमङ्गलशरीरिणीं\nआगमावयवशोभिनीमखिलवेदसारकृतशेखरीम्।\nमूलमन्त्रमुखमण्डलां मुदितनादबिन्दुनवयौवनां\nमातृकां त्रिपुरसुन्दरीं मनसि भावयामि परदेवताम्॥8॥",
    mulaIast:
      "āgama-praṇava-pīṭhikām amala-varṇa-maṅgala-śarīriṇīṁ\nāgamāvayava-śobhinīm akhila-veda-sāra-kṛta-śekharīm |\nmūla-mantra-mukha-maṇḍalāṁ mudita-nāda-bindu-nava-yauvanāṁ\nmātṛkāṁ tripurasundarīṁ manasi bhāvayāmi paradevatām || 8 ||",
    padaccheda:
      "आगम-प्रणव-पीठिकाम्, अमल-वर्ण-मङ्गल-शरीरिणीम्, आगम-अवयव-शोभिनीम्, अखिल-वेद-सार-कृत-शेखरीम्, मूल-मन्त्र-मुख-मण्डलाम्, मुदित-नाद-बिन्दु-नव-यौवनाम्, मातृकाम्, त्रिपुर-सुन्दरीम्, मनसि, भावयामि, पर-देवताम्",
    anvaya:
      "आगमप्रणवपीठिकाम्, अमलवर्णमङ्गलशरीरिणीम्, आगमावयवशोभिनीम्, अखिलवेदसारकृतशेखरीं, मूलमन्त्रमुखमण्डलां, मुदितनादबिन्दुनवयौवनां, मातृकां त्रिपुरसुन्दरीं परदेवतां मनसि भावयामि ।",
    bhashyaExtract:
      "विवरणम्: आगमानां प्रणवस्य च अधिष्ठानपीठां, निर्मलाक्षरमयमङ्गलशरीरां, समस्तवैदिकसारमकुटां, मूलमन्त्रवदनां, नादबिन्दुयौवनयुक्तां, मातृकाक्षररूपां त्रिपुरसुन्दरीं मनसि ध्यायामि ।",
    englishTranslation:
      "In my mind I contemplate the Supreme Deity, Mother Tripurasundarī—enthroned upon the Āgamas and Praṇava; Her auspicious body woven of spotless syllables; adorned with Āgama limbs and crowned with the essence of all the Vedas; Her face the root-mantra; ever youthful in joyful Nāda and Bindu!",
    commentaryNotes:
      "Explicitly synthesizes Nigama (Veda) and Āgama (Tantra) inside Tripurasundarī.",
    bhashyas: N_BH(
      "nvrm-bh-8",
      "‘आगमावयवशोभिनी’ तथा ‘अखिलवेदसारकृतशेखरी’ इति निगमागमयोरविरोधसमन्वयः।",
      "Harmonizes Vedic revelation and Āgamic practice as crown and limbs of the same Reality."
    ),
  },
  {
    id: "nvrm-9",
    number: "श्लोक ९",
    title: "कालिकातिमिरकुन्तलान्तघनभृङ्गमङ्गलविराजिनीम् — Ninth Gem: Kālikā, Empress of All",
    mulaSanskrit:
      "कालिकातिमिरकुन्तलान्तघनभृङ्गमङ्गलविराजिनीं\nचूलिकाशिखरमालिकावलयमल्लिकासुरभिसौरभाम्।\nवालिकामधुरगण्डमण्डलमनोहराननसरोरुहां\nकालिकामखिलनायिकां मनसि भावयामि परदेवताम्॥9॥",
    mulaIast:
      "kālikā-timira-kuntalānta-ghana-bhṛṅga-maṅgala-virājinīṁ\ncūlikā-śikhara-mālikā-valaya-mallikā-surabhi-saurabhām |\nvālikā-madhura-gaṇḍa-maṇḍala-manoharānana-saroruhāṁ\nkālikām akhila-nāyikāṁ manasi bhāvayāmi paradevatām || 9 ||",
    padaccheda:
      "कालिका-तिमिर-कुन्तल-अन्त-घन-भृङ्ग-मङ्गल-विराजिनीम्, चूलिका-शिखर-मालिका-वलय-मल्लिका-सुरभि-सौरभाम्, वालिका-मधुर-गण्ड-मण्डल-मनोहर-आनन-सरोरुहाम्, कालिकाम्, अखिल-नायिकाम्, मनसि, भावयामि, पर-देवताम्",
    anvaya:
      "कालिकातिमिरकुन्तलान्तघनभृङ्गमङ्गलविराजिनीं, चूलिकाशिखरमालिकावलयमल्लिकासुरभिसौरभां, वालिकामधुरगण्डमण्डलमनोहराननसरोरुहां, अखिलनायिकां कालिकां परदेवतां मनसि भावयामि ।",
    bhashyaExtract:
      "विवरणम्: घनमेघतिमिरनीलकेशभारेषु भ्रमरपङ्क्तिविराजितां, शिखाग्रस्थमल्लिकामालासुरभितां, कर्णाभरणमनोहरकपोलवदनां, निखिलविश्वनायिकां कालिकां परदेवतां मनसि ध्यायामि ।",
    englishTranslation:
      "In my mind I contemplate the Supreme Deity, Kālikā, Empress of All—auspiciously gleaming with bees clustering in Her dark cloud-like tresses, fragrant with circles of jasmine garlands crowning Her braid, Her lotus face captivating with cheeks sweet with delicate earrings!",
    commentaryNotes:
      "Ninth gem of the garland: crowns the Navaratnamālikā with auspicious Kālikā as Akhila-nāyikā (Empress of the entire universe).",
    bhashyas: N_BH(
      "nvrm-bh-9",
      "त्रिपुरसुन्दरीकालिकयोरेव एकस्या अखिलनायिकाया नानारूपता।",
      "Reveals Tripurasundarī and Kālikā as radiant facets of the same universal Sovereign."
    ),
  },
  {
    id: "nvrm-10",
    number: "श्लोक १०",
    title: "नित्यमेव नियमेन जल्पताम् — Phalaśruti of Navaratnamālikā",
    mulaSanskrit:
      "नित्यमेव नियमेन जल्पतां\nभुक्तिमुक्तिफलदामभीष्टदाम्।\nशंकरेण रचितां सदा जपे-\nन्नामरत्ननवरत्नमालिकाम्॥10॥",
    mulaIast:
      "nityam eva niyamena jalpatāṁ\nbhukti-mukti-phaladām abhīṣṭadām |\nśaṅkareṇa racitāṁ sadā jape-\nn nāmaratna-navaratnamālikām || 10 ||",
    padaccheda:
      "नित्यम्, एव, नियमेन, जल्पताम्, भुक्ति-मुक्ति-फल-दाम्, अभीष्ट-दाम्, शंकरेण, रचिताम्, सदा, जपेत्, नाम-रत्न-नव-रत्न-मालिकाम्",
    anvaya:
      "नित्यमेव नियमेन जल्पतां भुक्तिमुक्तिफलदाम् अभीष्टदां, शंकरेण रचिताम् इमां नामरत्ननवरत्नमालिकां सदा जपेत् ।",
    bhashyaExtract:
      "विवरणम्: प्रतिदिनं नियमपूर्वकं जपतां जनानां भुक्ति-मुक्ति-अभीष्टफलदां, शंकराचार्यविरचिताम् इमां नामरत्नमयीं नवरत्नमालिकां सर्वदा जपेत् ॥\n\n" +
      NAVARATNAMALIKA_COLOPHON,
    englishTranslation:
      "One should ever recite this Navaratnamālikā—a nine-gem garland of sacred names composed by Śaṅkara—which grants worldly fulfillment (bhukti), liberation (mukti), and every cherished wish to those who chant it daily with discipline!",
    commentaryNotes:
      "Rathoddhatā phalaśruti explicitly bearing the author's signature 'śaṅkareṇa racitām' and promising both bhukti and mukti.",
    bhashyas: N_BH(
      "nvrm-bh-10",
      "अभ्युदयनिःश्रेयसयोः (भुक्तिमुक्त्योः) समप्राप्तिः नित्यनियमितजपफलम्।",
      "Steadfast daily contemplation grants both harmonious life (bhukti) and final freedom (mukti)."
    ),
  },
];

export const NAVARATNAMALIKA_GRANTHA: TextEntry = {
  id: "navaratnamalika",
  title: "Navaratnamālikā",
  transliteratedTitle:
    "Navaratnamālikā (नवरत्नमालिका — श्रीमच्छङ्करभगवत्पूज्यपादविरचितम्)",
  author: "Śrīmad Ādi Śaṅkarācārya (श्रीमच्छङ्करभगवत्पूज्यपादः)",
  century: "8th Century CE",
  school: "Advaita Vedānta (Kevalādvaita — Śaṅkara Paramparā)",
  paramparaId: "advaita",
  schoolTag: "Stotra / Navaratnamālikā",
  foundationalText:
    "Nine-Gem Garland of Contemplation Upon Paradevatā (10 Verses)",
  totalVersesOrSutras: "10 Classical Metrical Ślokas (9 Hymn + 1 Phalaśruti)",
  language: "Classical Philosophical Sanskrit (संस्कृतम्)",
  scriptStyle: "18-Syllable Lyrical Metre & Rathoddhatā",
  description:
    "Śrī Navaratnamālikā is a luminous nine-gem garland of meditative stanzas (with closing Rathoddhatā phalaśruti explicitly signed 'śaṅkareṇa racitām') attributed to Śrīmad Ādi Śaṅkarācārya. Bearing the melodic refrain 'manasi bhāvayāmi paradevatām', it unites Śākta, Śaiva, and Vaiṣṇava iconography—adoring Paradevatā as Viṣṇu's sister (v. 2), Śiva's companion (v. 3), the cosmic Paramātmikā with sun and moon as Her eyes (v. 4), the inner jewel-lamp (v. 5), Primal Mother of Gaṇeśa and Skanda (v. 6), Praṇava-rūpiṇī (v. 7), synthesis of Veda and Āgama (v. 8), and auspicious Kālikā (v. 9).",
  refutationsDet:
    "Dissolves sectarian divides between Śaiva, Vaiṣṇava, Śākta, and Vedic vs. Āgamic paths.",
  supportsDet:
    "Praṇava-vidyā, Nigama-Āgama unity, cosmic Paramātmikā meditation, and bhukti-mukti fulfillment.",
  chapters: [
    {
      id: "nvrm-main",
      chapterTitle: "Navaratnamālikā (Complete — Verses 1–10)",
      chapterTitleSanskrit: "नवरत्नमालिका (सम्पूर्णा — श्लोकाः १–१०)",
      summary:
        "All nine gem-like stanzas meditating upon Paradevatā plus the closing phalaśruti promising bhukti and mukti.",
      verses: NAVARATNAMALIKA_VERSES,
    },
  ],
};
