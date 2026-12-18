import { TextEntry, GranthaVerse } from "./types";

export const GAURIDASAKAM_COLOPHON =
  "इति श्रीमत्परमहंसपरिव्राजकाचार्यस्य श्रीगोविन्दभगवत्पूज्यपादशिष्यस्य श्रीमच्छङ्करभगवतः कृतौ श्रीगौरीदशकं सम्पूर्णम् ॥";

const G_BH = (id: string, mulaExtract: string, englishExplanation: string) => [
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

export const GAURIDASAKAM_VERSES: GranthaVerse[] = [
  {
    id: "gdsk-1",
    number: "श्लोक १",
    title: "लीलालब्धस्थापितलुप्ताखिललोकाम् — Playful Creator, Sustainer & Dissolver of Worlds",
    mulaSanskrit:
      "लीलालब्धस्थापितलुप्ताखिललोकां\nलोकातीतैर्योगिभिरन्तश्चिरमृग्याम्।\nबालादित्यश्रेणिसमानद्युतिपुञ्जां\nगौरीमम्बामम्बुरुहाक्षीमहमीडे॥1॥",
    mulaIast:
      "līlā-labdha-sthāpita-luptākhila-lokāṁ\nlokātītair yogibhir antaś cira-mṛgyām |\nbālāditya-śreṇi-samāna-dyuti-puñjāṁ\ngaurīm ambām amburuhākṣīm aham īḍe || 1 ||",
    padaccheda:
      "लीला-लब्ध-स्थापित-लुप्त-अखिल-लोकाम्, लोक-अतीतैः, योगिभिः, अन्तः, चिर-मृग्याम्, बाल-आदित्य-श्रेणि-समान-द्युति-पुञ्जाम्, गौरीम्, अम्बाम्, अम्बुरुह-अक्षीम्, अहम्, ईडे",
    anvaya:
      "लीलालब्धस्थापितलुप्ताखिललोकां, लोकातीतैः योगिभिः अन्तः चिरमृग्यां, बालादित्यश्रेणिसमानद्युतिपुञ्जाम् अम्बुरुहाक्षीम् अम्बां गौरीम् अहम् ईडे ।",
    bhashyaExtract:
      "विवरणम्: केवललीलया समस्तानां लोकानां सृष्टिस्थितिलयकर्त्रीं, लोकातीतेन ज्ञानमार्गेण गताभिः योगिभिः हृदयान्तरे चिरकालमन्विष्यमाणां, बालसूर्यश्रेणीसमानतेजःपुञ्जां, कमलनेत्रां गौरीं मातरं स्तौमि ।",
    englishTranslation:
      "I praise Mother Gaurī of lotus eyes—who in effortless play brings forth, sustains, and dissolves all worlds; who is long sought within by world-transcending yogins; and who is a radiant mass of luster like a row of rising suns!",
    commentaryNotes:
      "Opening stanza of Gaurīdaśakam (10 hymn verses + 1 phalaśruti in Śālinī/Bhujaṅgaprayāta-like 12-syllable rhythm, refrain 'gaurīm ambām amburuhākṣīm aham īḍe').",
    bhashyas: G_BH(
      "gdsk-bh-1",
      "‘जन्माद्यस्य यतः’ इति ब्रह्मलक्षणमेव लीलालब्धस्थापितलुप्ताखिललोकत्वेन गौर्यां प्रतिपादितम्।",
      "Applies the Brahma Sūtra 1.1.2 definition (origin, sustenance, dissolution) directly to Mother Gaurī."
    ),
  },
  {
    id: "gdsk-2",
    number: "श्लोक २",
    title: "प्रत्याहारध्यानसमाधिस्थितिभाजाम् — Embodiment of Sat, Cit, and Ānanda",
    mulaSanskrit:
      "प्रत्याहारध्यानसमाधिस्थितिभाजां\nनित्यं चित्ते निर्वृतिकाष्ठां कलयन्तीम्।\nसत्यज्ञानानन्दमयीं तां तनुरूपां\nगौरीमम्बामम्बुरुहाक्षीमहमीडे॥2॥",
    mulaIast:
      "pratyāhāra-dhyāna-samādhi-sthiti-bhājāṁ\nnityaṁ citte nirvṛti-kāṣṭhāṁ kalayantīm |\nsatya-jñānānandamayīṁ tāṁ tanurūpāṁ\ngaurīm ambām amburuhākṣīm aham īḍe || 2 ||",
    padaccheda:
      "प्रत्याहार-ध्यान-समाधि-स्थिति-भाजाम्, नित्यम्, चित्ते, निर्वृति-काष्ठाम्, कलयन्तीम्, सत्य-ज्ञान-आनन्द-मयीम्, ताम्, तनु-रूपाम्, गौरीम्, अम्बाम्, अम्बुरुह-अक्षीम्, अहम्, ईडे",
    anvaya:
      "प्रत्याहारध्यानसमाधिस्थितिभाजां चित्ते नित्यं निर्वृतिकाष्ठां कलयन्तीं, सत्यज्ञानानन्दमयीं, तनुरूपां ताम् अम्बुरुहाक्षीम् अम्बां गौरीम् अहम् ईडे ।",
    bhashyaExtract:
      "विवरणम्: प्रत्याहारध्यानसमाधिनिष्ठानां साधकानां चित्ते नित्यं परमशान्तिकाष्ठाम् उत्पादयन्तीं, वेदोक्तसत्यज्ञानानन्दस्वरूपां (सगुणरूपेण च विलसन्तीं) तां गौरीम् ईडे ।",
    englishTranslation:
      "I praise Mother Gaurī of lotus eyes—who ever bestows the pinnacle of serene bliss in the minds of those established in withdrawal, meditation, and samādhi, and who is the embodied essence of Truth, Knowledge, and Bliss (satya-jñānānandamayī)!",
    commentaryNotes:
      "Echoes Taittirīya Upaniṣad 2.1 ('satyaṁ jñānam anantaṁ brahma') and nirvṛti-kāṣṭhā (highest beatitude).",
    bhashyas: G_BH(
      "gdsk-bh-2",
      "‘सत्यज्ञानानन्दमयी’ इति उपनिषत्प्रतिपादितब्रह्मस्वरूपस्य प्रत्यक्षं ध्यानम्।",
      "Names Gaurī with the quintessential Upaniṣadic triad Satya-Jñāna-Ānanda."
    ),
  },
  {
    id: "gdsk-3",
    number: "श्लोक ३",
    title: "चन्द्रापीडानन्दितमन्दस्मितवक्त्राम् — Adored by Indra, Viṣṇu, and the Gods",
    mulaSanskrit:
      "चन्द्रापीडानन्दितमन्दस्मितवक्त्रां\nचन्द्रापीडालंकृतनीलालकभाराम्।\nइन्द्रोपेन्द्राद्यर्चितपादाम्बुजयुग्मां\nगौरीमम्बामम्बुरुहाक्षीमहमीडे॥3॥",
    mulaIast:
      "candrāpīḍānandita-manda-smita-vaktrāṁ\ncandrāpīḍālaṅkṛta-nīlālaka-bhārām |\nindropendrādy-arcita-pādāmbuja-yugmāṁ\ngaurīm ambām amburuhākṣīm aham īḍe || 3 ||",
    padaccheda:
      "चन्द्र-आपीड-आनन्दित-मन्द-स्मित-वक्त्राम्, चन्द्र-आपीड-अलंकृत-नील-अलक-भाराम्, इन्द्र-उपेन्द्र-आदि-अर्चित-पाद-अम्बुज-युग्माम्, गौरीम्, अम्बाम्, अम्बुरुह-अक्षीम्, अहम्, ईडे",
    anvaya:
      "चन्द्रापीडानन्दितमन्दस्मितवक्त्रां, चन्द्रापीडालंकृतनीलालकभारां, इन्द्रोपेन्द्राद्यर्चितपादाम्बुजयुग्माम् अम्बुरुहाक्षीम् अम्बां गौरीम् अहम् ईडे ।",
    bhashyaExtract:
      "विवरणम्: चन्द्रशेखरशिवम् आनन्दयद् मन्दस्मितमुखीं, चन्द्रकलाभूषितनीलकेशभाराम्, इन्द्र-विष्ण्वादिभिः पूजितचरणकमलयुगलां गौरीं स्तौमि ।",
    englishTranslation:
      "I praise Mother Gaurī of lotus eyes—whose gently smiling face delights Śiva the moon-crested, whose mass of dark tresses is adorned with a crescent moon-crest, and whose lotus feet are worshipped by Indra, Viṣṇu (Upendra), and all the gods!",
    commentaryNotes:
      "Employs elegant yamaka wordplay on 'candrāpīḍa' (first denoting Śiva; second denoting the crescent moon crest).",
    bhashyas: G_BH(
      "gdsk-bh-3",
      "चन्द्रापीडशिवेन सह समरसानन्दमयी देवी समस्तानां देवतानामपि उपास्या।",
      "Her delight with Śiva reflects the effortless harmony of Śiva and Śakti worshipped by all cosmic powers."
    ),
  },
  {
    id: "gdsk-4",
    number: "श्लोक ४",
    title: "आदिक्षान्तामक्षरमूर्त्या विलसन्तीम् — Shining as the Garland of Letters and Śabdabrahman",
    mulaSanskrit:
      "आदिक्षान्तामक्षरमूर्त्या विलसन्तीं\nभूते भूते भूतकदम्बप्रसवित्रीम्।\nशब्दब्रह्मानन्दमयीं तां तटिदाभां\nगौरीमम्बामम्बुरुहाक्षीमहमीडे॥4॥",
    mulaIast:
      "ādi-kṣāntām akṣara-mūrtyā vilasantīṁ\nbhūte bhūte bhūta-kadamba-prasavitrīm |\nśabda-brahmānandamayīṁ tāṁ taṭid-ābhāṁ\ngaurīm ambām amburuhākṣīm aham īḍe || 4 ||",
    padaccheda:
      "आदि-क्ष-अन्ताम्, अक्षर-मूर्त्या, विलसन्तीम्, भूते, भूते, भूत-कदम्ब-प्रसवित्रीम्, शब्द-ब्रह्म-आनन्द-मयीम्, ताम्, तटिद्-आभाम्, गौरीम्, अम्बाम्, अम्बुरुह-अक्षीम्, अहम्, ईडे",
    anvaya:
      "अक्षरमूर्त्या आदिक्षान्तां विलसन्तीं, भूते भूते भूतकदम्बप्रसवित्रीं, शब्दब्रह्मानन्दमयीं, तटिदाभां ताम् अम्बुरुहाक्षीम् अम्बां गौरीम् अहम् ईडे ।",
    bhashyaExtract:
      "विवरणम्: अकारात् क्षकारपर्यन्तं मातृकाक्षररूपेण विलसन्तीं, प्राणिमात्रे स्थितां भूतसमूहस्य जननीं, नादशब्दब्रह्मानन्दस्वरूपां विद्युदाभां गौरीं भजामि ।",
    englishTranslation:
      "I praise Mother Gaurī of lotus eyes—gleaming in the form of the imperishable alphabet from 'a' to 'kṣa' (Mātṛkā), bringing forth multitudes of beings within every creature, radiant like lightning, and embodying the bliss of Śabdabrahman!",
    commentaryNotes:
      "Identifies Gaurī with both Mātṛkā-śakti ('a' through 'kṣa') and Śabdabrahman / lightning-like inner Awareness (cf. Kena Upaniṣad 4.4).",
    bhashyas: G_BH(
      "gdsk-bh-4",
      "अक्षरमूर्तिता शब्दब्रह्मणः अविनाशित्वं तथा समस्तजगतः तद्विवर्तत्वं बोधयति।",
      "The imperishable garland of letters reveals how all speech and manifested forms unfold from Śabdabrahman."
    ),
  },
  {
    id: "gdsk-5",
    number: "श्लोक ५",
    title: "मूलाधारादुत्थितवीथ्या विधिरन्ध्रम् — Ascent Along Suṣumnā to Brahmarandhra",
    mulaSanskrit:
      "मूलाधारादुत्थितवीथ्या विधिरन्ध्रं\nसौरं चान्द्रं व्याप्य विहारज्वलिताङ्गीम्।\nयेयं सूक्ष्मात्सूक्ष्मतनुस्तां सुखरूपां\nगौरीमम्बामम्बुरुहाक्षीमहमीडे॥5॥",
    mulaIast:
      "mūlādhārād utthita-vīthyā vidhi-randhraṁ\nsauraṁ cāndraṁ vyāpya vihāra-jvalitāṅgīm |\nyeyaṁ sūkṣmāt sūkṣma-tanus tāṁ sukha-rūpāṁ\ngaurīm ambām amburuhākṣīm aham īḍe || 5 ||",
    padaccheda:
      "मूलाधारात्, उत्थित-वीथ्या, विधि-रन्ध्रम्, सौरम्, चान्द्रम्, व्याप्य, विहार-ज्वलित-अङ्गीम्, या, इयम्, सूक्ष्मात्, सूक्ष्म-तनुः, ताम्, सुख-रूपाम्, गौरीम्, अम्बाम्, अम्बुरुह-अक्षीम्, अहम्, ईडे",
    anvaya:
      "मूलाधारात् उत्थितवीथ्या सौरं चान्द्रं (च मण्डलं) व्याप्य विधिरन्ध्रं विहारज्वलिताङ्गीं, या इयं सूक्ष्मात् सूक्ष्मतनुः, तां सुखरूपां अम्बुरुहाक्षीम् अम्बां गौरीम् अहम् ईडे ।",
    bhashyaExtract:
      "विवरणम्: मूलाधारादारभ्य सुषुम्नामार्गेण सूर्यचन्द्रमण्डले (इडापिङ्गले/अनाहत-आज्ञे) व्याप्य ब्रह्मरन्ध्रपर्यन्तं विहरन्तीम् अतिदीप्तदेहां, सूक्ष्मादपि सूक्ष्मस्वरूपां सुखरूपां गौरीं स्तौमि ।",
    englishTranslation:
      "I praise Mother Gaurī of lotus eyes—whose blazing form sports upward from Mūlādhāra along the rising channel (Suṣumnā), pervading solar and lunar orbs all the way to the Brahmarandhra, subtler than the subtle (sūkṣmāt sūkṣma-tanuḥ), and pure Bliss itself!",
    commentaryNotes:
      "Combines Kuṇḍalinī ascent with the Upaniṣadic phrase 'sūkṣmāt sūkṣmataram' (Kaṭha 1.2.20 / Muṇḍaka 3.1.7).",
    bhashyas: G_BH(
      "gdsk-bh-5",
      "सूक्ष्मात् सूक्ष्मतरत्वं देव्याः सर्वव्यापकसाक्षिचैतन्यत्वं निर्दिशति।",
      "Being subtler than the subtlest signifies witnessing Consciousness pervading every physical and subtle sheath."
    ),
  },
  {
    id: "gdsk-6",
    number: "श्लोक ६",
    title: "नित्यः शुद्धो निष्कल एको जगदीशः — The Unstained Lord Is Witness to Her Play",
    mulaSanskrit:
      "नित्यः शुद्धो निष्कल एको जगदीशः\nसाक्षी यस्याः सर्गविधौ संहरणे च।\nविश्वत्राणक्रीडनलोलां शिवपत्नीं\nगौरीमम्बामम्बुरुहाक्षीमहमीडे॥6॥",
    mulaIast:
      "nityaḥ śuddho niṣkala eko jagad-īśaḥ\nsākṣī yasyāḥ sarga-vidhau saṁharaṇe ca |\nviśva-trāṇa-krīḍana-lolāṁ śiva-patnīṁ\ngaurīm ambām amburuhākṣīm aham īḍe || 6 ||",
    padaccheda:
      "नित्यः, शुद्धः, निष्कलः, एकः, जगत्-ईशः, साक्षी, यस्याः, सर्ग-विधौ, संहरणे, च, विश्व-त्राण-क्रीडन-लोलाम्, शिव-पत्नीम्, गौरीम्, अम्बाम्, अम्बुरुह-अक्षीम्, अहम्, ईडे",
    anvaya:
      "नित्यः शुद्धः निष्कलः एकः जगदीशः यस्याः सर्गविधौ संहरणे च साक्षी (भवति), तां विश्वत्राणक्रीडनलोलां शिवपत्नीम् अम्बुरुहाक्षीम् अम्बां गौरीम् अहम् ईडे ।",
    bhashyaExtract:
      "विवरणम्: नित्यः शुद्धः निर्गुणः निष्कलः अद्वितीयः जगदीश्वरः (परमशिवः) यस्याः सृष्टिसंहारलीलायां केवलं साक्षी भवति, तां विश्वरक्षणक्रीडारतां शिवपत्नीं गौरीम् ईडे ।",
    englishTranslation:
      "I praise Mother Gaurī of lotus eyes, Consort of Śiva—eager in the joyful play of protecting the universe, to whose creating and dissolving the eternal, pure, partless, one Lord of the Universe stands as Witness (sākṣī)!",
    commentaryNotes:
      "Classic Advaita-Śākta polarity: niṣkala sākṣin (Śiva) alongside dynamic creative play (Māyā/Śakti/Gaurī).",
    bhashyas: G_BH(
      "gdsk-bh-6",
      "असङ्गसाक्षी शिवः, तदाश्रिता सृष्टिस्थितिलयशक्तिश्च गौरीति वेदान्तसमन्वयः।",
      "Harmonizes the unattached Witness (sākṣī) with creative dynamism (Śakti) as a single non-dual reality."
    ),
  },
  {
    id: "gdsk-7",
    number: "श्लोक ७",
    title: "यस्याः कुक्षौ लीनमखण्डं जगदण्डम् — Sporting with Śiva on the Silver Mountain",
    mulaSanskrit:
      "यस्याः कुक्षौ लीनमखण्डं जगदण्डं\nभूयो भूयः प्रादुरभूदुत्थितमेव।\nपत्या सार्धं तां रजताद्रौ विहरन्तीं\nगौरीमम्बामम्बुरुहाक्षीमहमीडे॥7॥",
    mulaIast:
      "yasyāḥ kukṣau līnam akhaṇḍaṁ jagad-aṇḍaṁ\nbhūyo bhūyaḥ prādur abhūd utthitam eva |\npatyā sārdhaṁ tāṁ rajatādrau viharantīṁ\ngaurīm ambām amburuhākṣīm aham īḍe || 7 ||",
    padaccheda:
      "यस्याः, कुक्षौ, लीनम्, अखण्डम्, जगत्-अण्डम्, भूयः, भूयः, प्रादुः, अभूत्, उत्थितम्, एव, पत्या, सार्धम्, ताम्, रजत-अद्रौ, विहरन्तीम्, गौरीम्, अम्बाम्, अम्बुरुह-अक्षीम्, अहम्, ईडे",
    anvaya:
      "यस्याः कुक्षौ अखण्डं जगदण्डं लीनं (सत्) भूयो भूयः उत्थितमेव प्रादुरभूत्, पत्या सार्धं रजताद्रौ विहरन्तीं ताम् अम्बुरुहाक्षीम् अम्बां गौरीम् अहम् ईडे ।",
    bhashyaExtract:
      "विवरणम्: यस्याः उदरे समग्रमखण्डं ब्रह्माण्डं लयं गत्वा पुनः पुनः आविर्भवति, तां पत्या शिवेन सह कैलासे (रजताद्रौ) विहरन्तीं गौरीं भजामि ।",
    englishTranslation:
      "I praise Mother Gaurī of lotus eyes—within whose womb the entire cosmos dissolves only to rise forth again and again, and who sports with Her Lord upon the Silver Mountain (Kailāsa)!",
    commentaryNotes:
      "Presents cyclic projection (prādurabhūt) and absorption (līnam) of the universe as effortless rhythms within the Mother.",
    bhashyas: G_BH(
      "gdsk-bh-7",
      "आविर्भावतिरोभावौ नित्यसत्यचिदात्मनि अध्यस्तस्य जगतः कल्पचक्रम्।",
      "Cosmic appearance and dissolution resemble recurring waves rising from and subsiding into the calm ocean."
    ),
  },
  {
    id: "gdsk-8",
    number: "श्लोक ८",
    title: "यस्यामोतं प्रोतमशेषं मणिमाला — All Beings Strung Like Gems Upon a Thread",
    mulaSanskrit:
      "यस्यामोतं प्रोतमशेषं मणिमाला-\nसूत्रे यद्वत्क्वापि चरं चाप्यचरं च।\nतामध्यात्मज्ञानपदव्या गमनीयां\nगौरीमम्बामम्बुरुहाक्षीमहमीडे॥8॥",
    mulaIast:
      "yasyām otaṁ protam aśeṣaṁ maṇi-mālā-\nsūtre yadvat kvāpi caraṁ cāpy acaraṁ ca |\ntām adhyātma-jñāna-padavyā gamanīyāṁ\ngaurīm ambām amburuhākṣīm aham īḍe || 8 ||",
    padaccheda:
      "यस्याम्, ओतम्, प्रोतम्, अशेषम्, मणि-माला-सूत्रे, यद्वत्, क्वापि, चरम्, च, अपि, अचरम्, च, ताम्, अध्यात्म-ज्ञान-पदव्या, गमनीयाम्, गौरीम्, अम्बाम्, अम्बुरुह-अक्षीम्, अहम्, ईडे",
    anvaya:
      "मणिमालासूत्रे यद्वत् (तद्वत्) यस्याम् अशेषं चरं चाप्यचरं च ओतं प्रोतम् (अस्ति), अध्यात्मज्ञानपदव्या गमनीयां ताम् अम्बुरुहाक्षीम् अम्बां गौरीम् अहम् ईडे ।",
    bhashyaExtract:
      "विवरणम्: यथा सूत्रे मणयः ओतप्रोताः भवन्ति, तथा यस्यामखिलं चराचरं जगत् अनुगतं प्रतिष्ठितं च, ताम् अध्यात्मज्ञानमार्गेणैव लभ्यां गौरीं स्तौमि ।",
    englishTranslation:
      "I praise Mother Gaurī of lotus eyes—upon whom all moving and unmoving things are woven warp and woof like gems strung on a garland-thread, and who is attainable along the path of Self-knowledge (adhyātma-jñāna-padavī)!",
    commentaryNotes:
      "Directly echoes Bhagavad Gītā 7.7 ('mayi sarvam idaṁ protaṁ sūtre maṇigaṇā iva') and Bṛhadāraṇyaka 3.8 ('otaṁ ca protaṁ ca').",
    bhashyas: G_BH(
      "gdsk-bh-8",
      "गीतोक्तसूत्रमणिदृष्टान्तेन सर्वान्तरतमब्रह्मत्वम् अध्यात्मज्ञानेनैव साक्षात्क्रियते।",
      "Uses the celebrated string-and-jewels metaphor of Gītā 7.7, affirming Self-knowledge as the direct way."
    ),
  },
  {
    id: "gdsk-9",
    number: "श्लोक ९",
    title: "नानाकारैः शक्तिकदम्बैर्भुवनानि — One Alone Sporting as Multitudes of Śaktis",
    mulaSanskrit:
      "नानाकारैः शक्तिकदम्बैर्भुवनानि\nव्याप्य स्वैरं क्रीडति येयं स्वयमेका।\nकल्याणीं तां कल्पलतामानतिभाजां\nगौरीमम्बामम्बुरुहाक्षीमहमीडे॥9॥",
    mulaIast:
      "nānākāraiḥ śakti-kadambair bhuvanāni\nvyāpya svairaṁ krīḍati yeyaṁ svayam ekā |\nkalyāṇīṁ tāṁ kalpalatām ānati-bhājāṁ\ngaurīm ambām amburuhākṣīm aham īḍe || 9 ||",
    padaccheda:
      "नाना-आकारैः, शक्ति-कदम्बैः, भुवनानि, व्याप्य, स्वैरम्, क्रीडति, या, इयम्, स्वयम्, एका, कल्याणीम्, ताम्, कल्प-लताम्, आनति-भाजाम्, गौरीम्, अम्बाम्, अम्बुरुह-अक्षीम्, अहम्, ईडे",
    anvaya:
      "या इयं स्वयम् एका नानाकारैः शक्तिकदम्बैः भुवनानि व्याप्य स्वैरं क्रीडति, आनतिभाजां कल्पलतां कल्याणीं ताम् अम्बुरुहाक्षीम् अम्बां गौरीम् अहम् ईडे ।",
    bhashyaExtract:
      "विवरणम्: स्वयमेका एव सती नानाविधशक्तिसमूहैः सर्वलोकान् व्याप्य स्वच्छन्दं क्रीडन्तीं, नतानां भक्तानां कल्पलतासदृशीं मङ्गलमयीं गौरीं भजामि ।",
    englishTranslation:
      "I praise Mother Gaurī of lotus eyes—who, being Herself the One alone, pervades all worlds with hosts of varied powers and plays freely; the auspicious wish-granting creeper (kalpalatā) for all who bow in humility!",
    commentaryNotes:
      "Reaffirms 'svayam ekā' despite manifold manifestations (nānākāraiḥ śakti-kadambaiḥ).",
    bhashyas: G_BH(
      "gdsk-bh-9",
      "‘एकैव शक्तिः नानाकारेण विलसति’ इति उपाधिवैविध्यं न तु वस्तुभेदः।",
      "Multiplicity belongs to functional powers (upādhis), not to the undivided singular Reality."
    ),
  },
  {
    id: "gdsk-10",
    number: "श्लोक १०",
    title: "आशापाशक्लेशविनाशं विदधानाम् — Destroyer of the Noose of Desire and Affliction",
    mulaSanskrit:
      "आशापाशक्लेशविनाशं विदधानां\nपादाम्भोजध्यानपराणां पुरुषाणाम्।\nईशामीशार्धाङ्गहरां तामभिरामां\nगौरीमम्बामम्बुरुहाक्षीमहमीडे॥10॥",
    mulaIast:
      "āśā-pāśa-kleśa-vināśaṁ vidadhānāṁ\npādāmbhoja-dhyāna-parāṇāṁ puruṣāṇām |\nīśām īśārdhāṅga-harāṁ tām abhirāmāṁ\ngaurīm ambām amburuhākṣīm aham īḍe || 10 ||",
    padaccheda:
      "आशा-पाश-क्लेश-विनाशम्, विदधानाम्, पाद-अम्भोज-ध्यान-पराणाम्, पुरुषाणाम्, ईशाम्, ईश-अर्ध-अङ्ग-हराम्, ताम्, अभिरामाम्, गौरीम्, अम्बाम्, अम्बुरुह-अक्षीम्, अहम्, ईडे",
    anvaya:
      "पादाम्भोजध्यानपराणां पुरुषाणाम् आशापाशक्लेशविनाशं विदधानाम्, ईशार्धाङ्गहरां, ताम् अभिरामाम् ईशाम् अम्बुरुहाक्षीम् अम्बां गौरीम् अहम् ईडे ।",
    bhashyaExtract:
      "विवरणम्: स्वचरणकमलध्यानपराणां साधकानां तृष्णापाशक्लेशान् नाशयन्तीम्, अर्धनारीश्वररूपेण शिवस्यार्धाङ्गं धारयन्तीं मनोहरां परमेश्वरीं गौरीम् ईडे ।",
    englishTranslation:
      "I praise Mother Gaurī of lotus eyes—the Sovereign Lady who shares half the body of the Lord (Ardhanārīśvara), altogether enchanting, who shatters the noose of desire and suffering for those devoted to meditating upon Her lotus feet!",
    commentaryNotes:
      "Concludes the ten-verse hymn (daśaka) with the image of Ardhanārīśvara (īśārdhāṅga-harā) — absolute inseparability of Śiva and Śakti.",
    bhashyas: G_BH(
      "gdsk-bh-10",
      "ईशार्धाङ्गहरणं शिवशक्त्योरविभागाद्वैतं दर्शयति; आशापाशविनाशश्च मोक्षहेतुः।",
      "Ardhanārīśvara symbolizes inseparable non-duality, while breaking the snare of desire clears the path to freedom."
    ),
  },
  {
    id: "gdsk-11",
    number: "श्लोक ११",
    title: "प्रातःकाले भावविशुद्धः प्रणिधानात् — Phalaśruti: Mastery of Speech and Devotion",
    mulaSanskrit:
      "प्रातःकाले भावविशुद्धः प्रणिधाना-\nद्भक्त्या नित्यं जल्पति गौरीदशकं यः।\nवाचां सिद्धिं संपदमग्र्यां शिवभक्तिं\nतस्यावश्यं पर्वतपुत्री विदधाति॥11॥",
    mulaIast:
      "prātaḥ-kāle bhāva-viśuddhaḥ praṇidhānā-\nd bhaktyā nityaṁ jalpati gaurī-daśakaṁ yaḥ |\nvācāṁ siddhiṁ sampadam agryāṁ śiva-bhaktiṁ\ntasyāvaśyaṁ parvataputrī vidadhāti || 11 ||",
    padaccheda:
      "प्रातः-काले, भाव-विशुद्धः, प्रणिधानात्, भक्त्या, नित्यम्, जल्पति, गौरी-दशकम्, यः, वाचाम्, सिद्धिम्, संपदम्, अग्र्याम्, शिव-भक्तिम्, तस्य, अवश्यम्, पर्वत-पुत्री, विदधाति",
    anvaya:
      "यः भावविशुद्धः प्रातःकाले प्रणिधानाद् भक्त्या नित्यं गौरीदशकं जल्पति, तस्य पर्वतपुत्री वाचां सिद्धिम् अग्र्यां संपदं शिवभक्तिं च अवश्यं विदधाति ।",
    bhashyaExtract:
      "विवरणम्: यः शुद्धहृदयः प्रभाते एकाग्रताभक्तिपूर्वकं नित्यमिदं गौरीदशकं पठति, तस्मै हिमवत्पुत्री पार्वती वाक्सिद्धिं श्रेष्ठाः सम्पदः शिवभक्तिं च निश्चयेन ददाति ॥\n\n" +
      GAURIDASAKAM_COLOPHON,
    englishTranslation:
      "To whoever, pure in heart, recites this Gaurīdaśakam daily at dawn with focused absorption and devotion, the Daughter of the Mountain (Pārvatī) surely grants mastery of speech, foremost prosperity, and devotion to Śiva!",
    commentaryNotes:
      "Traditional phalaśruti stanza crowning the ten-verse hymn.",
    bhashyas: G_BH(
      "gdsk-bh-11",
      "भावशुद्धिपूर्वकजपात् वाक्सिद्धिसम्पत्परमशिवभक्तयः उत्तरोत्तरमुदयन्ति।",
      "Pure-hearted daily recitation fosters clarity of speech, well-being, and deep steadfast devotion."
    ),
  },
];

export const GAURIDASAKAM_GRANTHA: TextEntry = {
  id: "gauridasakam",
  title: "Gaurīdaśakam",
  transliteratedTitle:
    "Gaurīdaśakam (गौरीदशकम् — श्रीमच्छङ्करभगवत्पूज्यपादविरचितम्)",
  author: "Śrīmad Ādi Śaṅkarācārya (श्रीमच्छङ्करभगवत्पूज्यपादः)",
  century: "8th Century CE",
  school: "Advaita Vedānta (Kevalādvaita — Śaṅkara Paramparā)",
  paramparaId: "advaita",
  schoolTag: "Stotra / Daśakam",
  foundationalText:
    "Classical Ten-Verse Hymn to Mother Gaurī with Phalaśruti (11 Verses)",
  totalVersesOrSutras: "11 Classical Metrical Ślokas (10 Hymn + 1 Phalaśruti)",
  language: "Classical Philosophical Sanskrit (संस्कृतम्)",
  scriptStyle: "12-Syllable Lyrical Metre (गौरीदशकम्)",
  description:
    "Śrī Gaurīdaśakam is a radiant ten-stanza hymn (with closing phalaśruti) attributed to Śrīmad Ādi Śaṅkarācārya, bearing the haunting refrain 'gaurīm ambām amburuhākṣīm aham īḍe'. It contemplates Mother Gaurī as the effortless origin, sustenance, and dissolution of worlds (v. 1), Satya-Jñāna-Ānanda (v. 2), Śabdabrahman and Mātṛkā from 'a' to 'kṣa' (v. 4), the subtle Kuṇḍalinī radiance (v. 5), the creative power witnessed by the partless Lord (v. 6), the thread upon which all beings are strung like gems (v. 8), and the compassionate half of Ardhanārīśvara who severs the noose of desire (v. 10).",
  refutationsDet:
    "Dispels the noose of desire and suffering (āśā-pāśa-kleśa) and perceived duality between Śiva (Witness) and Śakti (creative manifestation).",
  supportsDet:
    "Upaniṣadic Satya-Jñāna-Ānanda, Śabdabrahman, Bhagavad Gītā's sūtra-maṇigaṇa vision, Adhyātma-jñāna, and Ardhanārīśvara non-duality.",
  chapters: [
    {
      id: "gdsk-main",
      chapterTitle: "Gaurīdaśakam (Complete — Verses 1–11)",
      chapterTitleSanskrit: "गौरीदशकम् (सम्पूर्णम् — श्लोकाः १–११)",
      summary:
        "Complete hymn of ten contemplative stanzas with dawn phalaśruti celebrating Mother Gaurī as non-dual Consciousness and Grace.",
      verses: GAURIDASAKAM_VERSES,
    },
  ],
};
