import { TextEntry, GranthaVerse } from "./types";

export const DEVIBHUJANGASTOTRAM_COLOPHON =
  "इति श्रीमत्परमहंसपरिव्राजकाचार्यस्य श्रीगोविन्दभगवत्पूज्यपादशिष्यस्य श्रीमच्छङ्करभगवतः कृतौ श्रीदेवीभुजङ्गस्तोत्रं सम्पूर्णम् ॥";

const S_BH = (id: string, mulaExtract: string, englishExplanation: string) => [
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

export const DEVIBHUJANGASTOTRAM_VERSES: GranthaVerse[] = [
  {
    id: "dbhu-1",
    number: "श्लोक १",
    title: "विरिञ्च्यादिभिः पञ्चभिर्लोकपालैः — Non-Dual Tripurā Splendor on the Throne of Bliss",
    mulaSanskrit:
      "विरिञ्च्यादिभिः पञ्चभिर्लोकपालैः\nसमूढे महानन्दपीठे निषण्णम्।\nधनुर्बाणपाशाङ्कुशप्रोतहस्तं\nमहस्त्रैपुरं शंकराद्वैतमव्यात्॥1॥",
    mulaIast:
      "viriñcyādibhiḥ pañcabhir lokapālaiḥ\nsamūḍhe mahānanda-pīṭhe niṣaṇṇam |\ndhanur-bāṇa-pāśāṅkuśa-prota-hastaṁ\nmahas traipuraṁ śaṅkarādvaitam avyāt || 1 ||",
    padaccheda:
      "विरिञ्चि-आदिभिः, पञ्चभिः, लोक-पालैः, समूढे, महा-आनन्द-पीठे, निषण्णम्, धनुः-बाण-पाश-अङ्कुश-प्रोत-हस्तम्, महः, त्रैपुरम्, शंकर-अद्वैतम्, अव्यात्",
    anvaya:
      "विरिञ्च्यादिभिः पञ्चभिः लोकपालैः समूढे महानन्दपीठे निषण्णं, धनुर्बाणपाशाङ्कुशप्रोतहस्तं, शंकराद्वैतं त्रैपुरं महः (अस्मान्) अव्यात् ।",
    bhashyaExtract:
      "विवरणम्: ब्रह्मा-विष्णु-रुद्र-ईश्वर-सदाशिवाख्यैः पञ्चब्रह्मभिः धृते महानन्दपीठे (मञ्चे) उपविष्टं, धनुर्बाणपाशाङ्कुशधारणयुक्तकरं, शंकराभिन्नम् अद्वैतस्वरूपं त्रिपुरादेव्याः परं तेजः अस्मान् पातु ।",
    englishTranslation:
      "May the non-dual, auspicious effulgence of Tripurā (mahas traipuraṁ śaṅkarādvaitam)—enthroned upon the Seat of Supreme Bliss borne by the five Cosmic Regents beginning with Brahmā (Pañcabrahma), and bearing the bow, arrows, noose, and goad in Her hands—protect us!",
    commentaryNotes:
      "Opening Bhujaṅgaprayāta invocation (28 verses) identifying Śrī Tripurasundarī directly with non-dual Śaṅkara-Advaita Brahman (mahas traipuram). The five lokapālas are the Pañcapreta/Pañcabrahmas: Brahmā, Viṣṇu, Rudra, Īśvara, and Sadāśiva.",
    bhashyas: S_BH(
      "dbhu-bh-1",
      "पञ्चभिर्लोकपालैः समूढं महानन्दपीठं पञ्चकृत्याधिष्ठातृचैतन्यस्य उपरि स्थितं तुरीयमद्वैतं ब्रह्म।",
      "The five cosmic rulers supporting the throne signify the five cosmic functions (creation to grace) resting upon the fourth, non-dual Consciousness."
    ),
  },
  {
    id: "dbhu-2",
    number: "श्लोक २",
    title: "यदन्नादिभिः पञ्चभिः कोशजालैः — Inner Sanctum Hidden Beyond the Five Sheaths",
    mulaSanskrit:
      "यदन्नादिभिः पञ्चभिः कोशजालैः\nशिरःपक्षपुच्छात्मकैरन्तरन्तः।\nनिगूढे महायोगपीठे निषण्णं\nपुरारेरथान्तःपुरं नौमि नित्यम्॥2॥",
    mulaIast:
      "yad annādibhiḥ pañcabhiḥ kośa-jālaiḥ\nśiraḥ-pakṣa-pucchātmakair antar-antaḥ |\nnigūḍhe mahā-yoga-pīṭhe niṣaṇṇaṁ\npurārer athāntaḥpuraṁ naumi nityam || 2 ||",
    padaccheda:
      "यत्, अन्न-आदिभिः, पञ्चभिः, कोश-जालैः, शिरः-पक्ष-पुच्छ-आत्मकैः, अन्तः-अन्तः, निगूढे, महा-योग-पीठे, निषण्णम्, पुरारेः, अथ, अन्तःपुरम्, नौमि, नित्यम्",
    anvaya:
      "अथ शिरःपक्षपुच्छात्मकैः अन्नादिभिः पञ्चभिः कोशजालैः यत् अन्तः अन्तः निगूढे महायोगपीठे निषण्णं (तत्) पुरारेः अन्तःपुरं नित्यं नौमि ।",
    bhashyaExtract:
      "विवरणम्: तैत्तिरीयोपनिषदुक्तैः शिरः-पक्ष-पुच्छ-रूपावयवयुक्तैः अन्नमयप्राणमयमनोमयविज्ञानमयानन्दमयाख्यैः पञ्चकोशैः उत्तरोत्तरम् अन्तर्गूढे महायोगपीठे प्रतिष्ठितं शिवस्यान्तःपुरं (परां शक्तिं) सततं नमस्करोमि ।",
    englishTranslation:
      "I perpetually bow to the inner sanctum (antaḥpura) of Śiva, the Destroyer of the Three Cities—who abides upon the supreme seat of Yoga concealed deep within, layer beyond layer, the network of the five sheaths beginning with food (annamaya etc.), each pictured with head, wings, and tail.",
    commentaryNotes:
      "Directly invokes Taittirīya Upaniṣad 2.1–5 (pañcakośa-viveka with śiraḥ, pakṣa, puccha metaphors), locating the Devī as the witnessing core deeper than all five sheaths.",
    bhashyas: S_BH(
      "dbhu-bh-2",
      "अन्नादिपञ्चकोशविवेकात् लभ्यं प्रत्यगात्मचैतन्यमेव पुरारेरन्तःपुररूपा त्रिपुरा।",
      "Through Vedāntic discrimination of the five sheaths (kośa-viveka), the innermost Witness is discovered as the Devī, Śiva's inseparable heart."
    ),
  },
  {
    id: "dbhu-3",
    number: "श्लोक ३",
    title: "विरिञ्चादिरूपैः प्रपञ्चे विहृत्य — Supreme Bliss Transcending Knower, Knowing, and Known",
    mulaSanskrit:
      "विरिञ्चादिरूपैः प्रपञ्चे विहृत्य\nस्वतन्त्रा यदा स्वात्मविश्रान्तिरेषा।\nतदा मानमातृप्रमेयातिरिक्तं\nपरानन्दमीडे भवानि त्वदीयम्॥3॥",
    mulaIast:
      "viriñcādi-rūpaiḥ prapañce vihṛtya\nsvatantrā yadā svātma-viśrāntir eṣā |\ntadā māna-mātṛ-prameyātiriktaṁ\nparānandam īḍe bhavāni tvadīyam || 3 ||",
    padaccheda:
      "विरिञ्च-आदि-रूपैः, प्रपञ्चे, विहृत्य, स्वतन्त्रा, यदा, स्व-आत्म-विश्रान्तिः, एषा, तदा, मान-मातृ-प्रमेय-अतिरिक्तम्, पर-आनन्दम्, ईडे, भवानि, त्वदीयम्",
    anvaya:
      "हे भवानि! एषा स्वतन्त्रा (त्वम्) यदा विरिञ्चादिरूपैः प्रपञ्चे विहृत्य स्वात्मविश्रान्तिः (भवसि), तदा मानमातृप्रमेयातिरिक्तं त्वदीयं परानन्दम् ईडे ।",
    bhashyaExtract:
      "विवरणम्: हे भवानि, यदा स्वतन्त्रा त्वं ब्रह्मादिरूपैः विश्वस्मिन् क्रीडित्वा पुनः स्वस्मिन्नात्मनि विश्रान्तिं भजसे, तदा प्रमाण-प्रमातृ-प्रमेयरूपत्रिपुटीरहितं तव परानन्दस्वरूपं स्तौमि ।",
    englishTranslation:
      "O Bhavānī! When Thou, utterly sovereign, having sported across the universe in the forms of Brahmā and the other gods, restest back in Thine own Self—then I praise that supreme Bliss of Thine which transcends the triad of means of knowledge (māna), knower (mātṛ), and object known (prameya).",
    commentaryNotes:
      "Points to tripuṭī-vilaya (dissolution of knower, knowing, and known), the classical Advaitic description of turīya / nirvikalpa samādhi.",
    bhashyas: S_BH(
      "dbhu-bh-3",
      "मान-मातृ-प्रमेयातिरिक्तता त्रिपुटीशून्यं निर्विकल्पमद्वैतं ब्रह्मस्वरूपमेव द्योतयति।",
      "Transcending the epistemic triad (pramāṇa, pramātṛ, prameya) defines non-dual self-luminous bliss beyond subject-object duality."
    ),
  },
  {
    id: "dbhu-4",
    number: "श्लोक ४",
    title: "विनोदाय चैतन्यमेकं विभज्य — Playful Division of One Consciousness into Jīva and Śiva",
    mulaSanskrit:
      "विनोदाय चैतन्यमेकं विभज्य\nद्विधा देवि जीवः शिवश्चेति नाम्ना।\nशिवस्यापि जीवत्वमापादयन्ती\nपुनर्जीवमेनं शिवं वा करोषि॥4॥",
    mulaIast:
      "vinodāya caitanyam ekaṁ vibhajya\ndvidhā devi jīvaḥ śivaś ceti nāmnā |\nśivasyāpi jīvatvam āpādayantī\npunar jīvam enaṁ śivaṁ vā karoṣi || 4 ||",
    padaccheda:
      "विनोदाय, चैतन्यम्, एकम्, विभज्य, द्विधा, देवि, जीवः, शिवः, च, इति, नाम्ना, शिवस्य, अपि, जीवत्वम्, आपादयन्ती, पुनः, जीवम्, एनम्, शिवम्, वा, करोषि",
    anvaya:
      "हे देवि! (त्वं) विनोदाय एकं चैतन्यं जीवः शिवश्च इति नाम्ना द्विधा विभज्य, शिवस्यापि जीवत्वम् आपादयन्ती, पुनः एनं जीवं शिवं वा करोषि ।",
    bhashyaExtract:
      "विवरणम्: हे देवि, क्रीडार्थमेकमद्वितीयं चैतन्यं जीवेश्वरनाम्ना द्विधा विभज्य, शिवमपि जीवरूपं कल्पयन्ती पुनः तमेव जीवं ज्ञानोदयेन शिवरूपतां नयसि ।",
    englishTranslation:
      "O Goddess, in sheer play (vinodāya) Thou dividest the one single Consciousness in name into two—Jīva (individual soul) and Śiva (Supreme Lord)—bringing even Śiva into the guise of Jīva, and then restoring this very Jīva to Śiva-hood!",
    commentaryNotes:
      "A succinct statement of māyā-vivarta: there is only one caitanya; the distinction between jīva and śiva/īśvara is purely nominal (nāmnā).",
    bhashyas: S_BH(
      "dbhu-bh-4",
      "‘एकमेव चैतन्यं नाममात्रेण द्विधा विभज्यते’ इति स्पष्टो विवर्तवादः।",
      "Explicitly teaches Vivartavāda: Jīva and Śiva are merely functional names superimposed on one indivisible Consciousness."
    ),
  },
  {
    id: "dbhu-5",
    number: "श्लोक ५",
    title: "समाकुञ्च्य मूलं हृदि न्यस्य वायुम् — Yogic Ascent to the State of Saccidānanda",
    mulaSanskrit:
      "समाकुञ्च्य मूलं हृदि न्यस्य वायुं\nमनो भ्रूबिलं प्रापयित्वा निवृत्ताः।\nततः सच्चिदानन्दरूपे पदे ते\nभवन्त्यम्ब जीवाः शिवत्वेन केचित्॥5॥",
    mulaIast:
      "samākuñcya mūlaṁ hṛdi nyasya vāyuṁ\nmano bhrū-bilaṁ prāpayitvā nivṛttāḥ |\ntataḥ sac-cid-ānanda-rūpe pade te\nbhavanty amba jīvāḥ śivatvena kecit || 5 ||",
    padaccheda:
      "समाकुञ्च्य, मूलम्, हृदि, न्यस्य, वायुम्, मनः, भ्रू-बिलम्, प्रापयित्वा, निवृत्ताः, ततः, सत्-चित्-आनन्द-रूपे, पदे, ते, भवन्ति, अम्ब, जीवाः, शिवत्वेन, केचित्",
    anvaya:
      "हे अम्ब! केचित् जीवाः मूलं समाकुञ्च्य, वायुं हृदि न्यस्य, मनः भ्रूबिलं प्रापयित्वा निवृत्ताः, ततः सच्चिदानन्दरूपे ते पदे शिवत्वेन भवन्ति ।",
    bhashyaExtract:
      "विवरणम्: हे मातः, केचन योगिनः मूलाधारम् आकुञ्च्य प्राणं हृदये संस्थाप्य मनः भ्रूमध्यगते आज्ञाचक्रे निवेश्य बाह्यवृत्तेर्निवर्तन्ते; ततस्ते त्वदीये सच्चिदानन्दपदे शिवभावेन प्रतिष्ठिता भवन्ति ।",
    englishTranslation:
      "O Mother, some rare souls, contracting the root center (mūlādhāra), placing the vital breath in the heart, and leading the mind to the space between the eyebrows (bhrūbila), withdraw from outwardness—and thence abide as Śiva in Thy state of Existence-Consciousness-Bliss (saccidānanda).",
    commentaryNotes:
      "Describes the classical yoga-krama (mūlabandha, prāṇāyāma in hṛdaya, dhāraṇā at ājñā-cakra) culminating in abidance as Saccidānanda.",
    bhashyas: S_BH(
      "dbhu-bh-5",
      "मनोलये सति जीवभावस्य निवृत्त्या स्वस्वरूपभूतं सच्चिदानन्दशिवत्वमेव अवशिष्यते।",
      "When outward mental agitation ceases through yogic interiorization, only innate Saccidānanda Śiva-nature remains."
    ),
  },
  {
    id: "dbhu-6",
    number: "श्लोक ६",
    title: "शरीरेऽतिकष्टे रिपौ पुत्रवर्गे — Necessity of Her Grace for Dispassion and Truth",
    mulaSanskrit:
      "शरीरेऽतिकष्टे रिपौ पुत्रवर्गे\nसदाभीतिमूले कलत्रे धने वा।\nन कश्चिद्विरज्यत्यहो देवि चित्रं\nकथं त्वत्कटाक्षं विना तत्त्वबोधः॥6॥",
    mulaIast:
      "śarīre 'tikaṣṭe ripau putra-varge\nsadā-bhīti-mūle kalatre dhane vā |\nna kaścid virajyaty aho devi citraṁ\nkathaṁ tvat-kaṭākṣaṁ vinā tattva-bodhaḥ || 6 ||",
    padaccheda:
      "शरीरे, अति-कष्टे, रिपौ, पुत्र-वर्गे, सदा-भीति-मूले, कलत्रे, धने, वा, न, कश्चित्, विरज्यति, अहो, देवि, चित्रम्, कथम्, त्वत्-कटाक्षम्, विना, तत्त्व-बोधः",
    anvaya:
      "हे देवि! अहो चित्रम्, अतिकष्टे शरीरे, रिपौ पुत्रवर्गे, सदाभीतिमूले कलत्रे वा धने कश्चित् न विरज्यति; त्वत्कटाक्षं विना तत्त्वबोधः कथम् (भवेत्)?",
    bhashyaExtract:
      "विवरणम्: अहो आश्चर्यम्! दुःखमयशरीरे, शत्रुसदृशपुत्रादौ, सदैव भयकारणभूतकलत्रधनादिषु च जनः वैराग्यं न प्राप्नोति। हे देवि, तव कृपाकटाक्षं विना तत्त्वज्ञानं कथं सम्भवेत्?",
    englishTranslation:
      "Oh, how astonishing it is, Goddess! Not a single soul grows dispassionate toward this pain-ridden body, children that turn rivalrous, or spouse and wealth that are ever roots of fear! Without Thy gracious sidelong glance, how could realization of Truth ever dawn?",
    commentaryNotes:
      "Links viveka and vairāgya directly to īśvarānugraha / devī-kaṭākṣa, echoing the Advaita dictum that desire for non-duality itself arises by Divine grace.",
    bhashyas: S_BH(
      "dbhu-bh-6",
      "ईश्वरानुग्रहादेव वैराग्यविवेकौ जायते—तदेव ‘त्वत्कटाक्षं विना’ इति दर्शितम्।",
      "Without divine grace awakening dispassion (vairāgya), inquiry into truth cannot take firm root."
    ),
  },
  {
    id: "dbhu-7",
    number: "श्लोक ७",
    title: "शरीरे धनेऽपत्यवर्गे कलत्रे — Sudden Blissful Radiance in Samādhi",
    mulaSanskrit:
      "शरीरे धनेऽपत्यवर्गे कलत्रे\nविरक्तस्य सद्देशिकादिष्टबुद्धेः।\nयदाकस्मिकं ज्योतिरानन्दरूपं\nसमाधौ भवेत्तत्त्वमस्यम्ब सत्यम्॥7॥",
    mulaIast:
      "śarīre dhane 'patya-varge kalatre\nviraktasya sad-deśikādiṣṭa-buddheḥ |\nyad ākasmikaṁ jyotir ānanda-rūpaṁ\nsamādhau bhavet tat tvam asy amba satyam || 7 ||",
    padaccheda:
      "शरीरे, धने, अपत्य-वर्गे, कलत्रे, विरक्तस्य, सत्-देशिक-आदिष्ट-बुद्धेः, यत्, आकस्मिकम्, ज्योतिः, आनन्द-रूपम्, समाधौ, भवेत्, तत्, त्वम्, असि, अम्ब, सत्यम्",
    anvaya:
      "हे अम्ब! शरीरे धने अपत्यवर्गे कलत्रे विरक्तस्य सद्देशिकादिष्टबुद्धेः समाधौ यत् आकस्मिकम् आनन्दरूपं ज्योतिः भवेत्, सत्यं तत् त्वम् असि ।",
    bhashyaExtract:
      "विवरणम्: देह-धन-पुत्र-कलत्रेषु विरक्तस्य सद्गुरुपदिष्टबुद्धेः साधकस्य समाधिकाले यद् अकस्मात् प्रकाशमानम् आनन्दमयं परं ज्योतिः उदेति, तत् सत्यमेव त्वं भवसि ।",
    englishTranslation:
      "O Mother! Truly, Thou art that spontaneous, blissful Light which flashes forth in samādhi to one who has grown dispassionate toward body, wealth, progeny, and spouse, and whose intellect has been instructed by a true preceptor (sad-deśika)!",
    commentaryNotes:
      "Weaves the Mahāvākya 'tat tvam asi' into direct Devī-realization arising through vairāgya, sadguru-upadeśa, and samādhi.",
    bhashyas: S_BH(
      "dbhu-bh-7",
      "‘विरक्तस्य सद्देशिकादिष्टबुद्धेः’ इति साधनचतुष्टयगुरूपदेशपूर्वकं तत्त्वमसिवाक्यार्थसाक्षात्कारः प्रतिपादितः।",
      "Combines the prerequisite dispassion and instruction from a genuine guru with the direct illumination signified by 'Tat Tvam Asi'."
    ),
  },
  {
    id: "dbhu-8",
    number: "श्लोक ८",
    title: "मृषान्यो मृषान्यः परो मिश्रमेनम् — All World-Theories Resolve in Thee Alone",
    mulaSanskrit:
      "मृषान्यो मृषान्यः परो मिश्रमेनं\nपरः प्राकृतं चापरो बुद्धिमात्रम्।\nप्रपञ्चं मिमीते मुनीनां गणोऽयं\nतदेतत्त्वमेवेति न त्वां जहीमः॥8॥",
    mulaIast:
      "mṛṣānyo mṛṣānyaḥ paro miśram enaṁ\nparaḥ prākṛtaṁ cāparo buddhi-mātram |\nprapañcaṁ mimīte munīnāṁ gaṇo 'yaṁ\ntad etat tvam eveti na tvāṁ jahīmaḥ || 8 ||",
    padaccheda:
      "मृषा, अन्यः, मृषा, अन्यः, परः, मिश्रम्, एनम्, परः, प्राकृतम्, च, अपरः, बुद्धि-मात्रम्, प्रपञ्चम्, मिमीते, मुनीनाम्, गणः, अयम्, तत्, एतत्, त्वम्, एव, इति, न, त्वाम्, जहीमः",
    anvaya:
      "अयं मुनीनां गणः एनं प्रपञ्चम् अन्यः मृषा, अन्यः मृषा (इति), परः मिश्रं, परः प्राकृतं, अपरश्च बुद्धिमात्रं मिमीते; तत् एतत् त्वमेव इति (मत्वा वयं) त्वां न जहीमः ।",
    bhashyaExtract:
      "विवरणम्: मुनिजनाः इमं प्रपञ्चं विविधथा वर्णयन्ति—केचित् मिथ्या, केचित् सत्यानृतम्, अन्ये प्रकृतिपरिणामम्, अपरे विज्ञानमात्रम् (बौद्धाः)। वयं तु 'सर्वमेतत् त्वमेव' इति जानन्तः त्वां कदापि न त्यजामः ।",
    englishTranslation:
      "This throng of sages measures the universe diversely—one deems it illusory, another mixed (real and unreal), another a product of Prakṛti, and yet another mere cognition! Knowing that all this is Thyself alone (tad etat tvam eva), we never abandon Thee.",
    commentaryNotes:
      "Surveys classical Indian darśana accounts of jagat (mṛṣā/mithyā, miśra, prākṛta/Sāṅkhya, buddhi-mātra/Vijñānavāda) and transcends sterile debate through direct devotion and sarvātmabhāva.",
    bhashyas: S_BH(
      "dbhu-bh-8",
      "नानादर्शनविवादेषु अनभिनिविश्य ‘सर्वं खल्विदं ब्रह्म’ इति दृष्ट्या देव्यामेव अवस्थानम्।",
      "Resolves divergent cosmological theories in the unitive vision of Sarvātmabhāva—whatever appears is non-separate from the Goddess."
    ),
  },
  {
    id: "dbhu-9",
    number: "श्लोक ९",
    title: "निवृत्तिः प्रतिष्ठा च विद्या च शान्तिः — Sole Worship Through the Five Kalās",
    mulaSanskrit:
      "निवृत्तिः प्रतिष्ठा च विद्या च शान्ति-\nस्तथा शान्त्यतीतेति पञ्चीकृताभिः।\nकलाभिः परे पञ्चविंशात्मिकाभि-\nस्त्वमेकैव सेव्या शिवाभिन्नरूपा॥9॥",
    mulaIast:
      "nivṛttiḥ pratiṣṭhā ca vidyā ca śānti-\nstathā śānty-atīteti pañcīkṛtābhiḥ |\nkalābhiḥ pare pañcaviṁśātmikābhi-\ns tvam ekaiva sevyā śivābhinna-rūpā || 9 ||",
    padaccheda:
      "निवृत्तिः, प्रतिष्ठा, च, विद्या, च, शान्तिः, तथा, शान्ति-अतीता, इति, पञ्चीकृताभिः, कलाभिः, परे, पञ्चविंश-आत्मिकाभिः, त्वम्, एका, एव, सेव्या, शिव-अभिन्न-रूपा",
    anvaya:
      "हे परे! निवृत्तिः प्रतिष्ठा विद्या शान्तिः तथा शान्त्यतीता इति पञ्चीकृताभिः पञ्चविंशात्मिकाभिः कलाभिः शिवाभिन्नरूपा त्वमेकैव सेव्या (असि) ।",
    bhashyaExtract:
      "विवरणम्: हे परादेवि, निवृत्ति-प्रतिष्ठा-विद्या-शान्ति-शान्त्यतीताख्याभिः पञ्चकलाभिः (तासां पञ्चविंशतिभेदैः) सदा शिवेनाभिन्ना त्वमेका एव उपास्यासि ।",
    englishTranslation:
      "O Supreme One! Through the fivefold kalās—Nivṛtti, Pratiṣṭhā, Vidyā, Śānti, and Śāntyatītā—compounded into twenty-five aspects, Thou alone, indivisible from Śiva, art worthy to be served!",
    commentaryNotes:
      "Refers to the classical five cosmic energies (pañcakalās) of Āgama and Śaṅkara-tantra traditions, here seen as twenty-five-fold (5 × 5 = 25 tattvas/pañcīkaraṇa).",
    bhashyas: S_BH(
      "dbhu-bh-9",
      "शिवाभिन्नरूपाया देव्याः पञ्चकलात्मकजगद्रूपेण उपासनं शक्तिशक्तिमतोरद्वैतं बोधयति।",
      "Worshipping the Devī as inseparable from Śiva across the five kalās affirms the non-duality of Śakti and Śaktimān."
    ),
  },
  {
    id: "dbhu-10",
    number: "श्लोक १०",
    title: "अगाधेऽत्र संसारपङ्के निमग्नम् — Appeal to Be Lifted from the Mire of Saṁsāra",
    mulaSanskrit:
      "अगाधेऽत्र संसारपङ्के निमग्नं\nकलत्रादिभारेण खिन्नं नितान्तम्।\nमहामोहपाशौघबद्धं चिरान्मां\nसमुद्धर्तुमम्ब त्वमेकैव शक्ता॥10॥",
    mulaIast:
      "agādhe 'tra saṁsāra-paṅke nimagnaṁ\nkalatrādi-bhāreṇa khinnaṁ nitāntam |\nmahā-moha-pāśaugha-baddhaṁ cirān māṁ\nsamuddhartum amba tvam ekaiva śaktā || 10 ||",
    padaccheda:
      "अगाधे, अत्र, संसार-पङ्के, निमग्नम्, कलत्र-आदि-भारेण, खिन्नम्, नितान्तम्, महा-मोह-पाश-ओघ-बद्धम्, चिरात्, माम्, समुद्धर्तुम्, अम्ब, त्वम्, एका, एव, शक्ता",
    anvaya:
      "हे अम्ब! अत्र अगाधे संसारपङ्के निमग्नं, कलत्रादिभारेण नितान्तं खिन्नं, चिरात् महामोहपाशौघबद्धं मां समुद्धर्तुं त्वमेकैव शक्ता (असि) ।",
    bhashyaExtract:
      "विवरणम्: हे जननि, अस्मिन् अपारे संसारपङ्के मज्जन्तं, कुटुम्बभारेण अतीव दुःखितं, चिरकालात् महामोहरूपपाशसमूहेन बद्धं माम् उद्धर्तुं त्वमेका एव समर्थासि ।",
    englishTranslation:
      "O Mother, Thou alone art able to lift me up—me who am sunk deep in this bottomless mire of saṁsāra, utterly weary beneath the burden of spouse and household, and bound since long by swarms of fetters of great delusion!",
    commentaryNotes:
      "Marks the transition from lofty metaphysical vision (vv. 1–9) to heartfelt śaraṇāgati (surrender) in bhakti-advaita.",
    bhashyas: S_BH(
      "dbhu-bh-10",
      "अनाद्यविद्याजनितसंसारपाशच्छेदे देव्याः परमा करुणैव आश्रयणीया।",
      "The snare of beginningless avidyā and attachment yields uniquely to the Mother's liberating compassion."
    ),
  },
  {
    id: "dbhu-11",
    number: "श्लोक ११",
    title: "समारभ्य मूलं गतो ब्रह्मचक्रम् — Yogic Contemplation of the Divine Nāda",
    mulaSanskrit:
      "समारभ्य मूलं गतो ब्रह्मचक्रं\nभवद्दिव्यचक्रेश्वरीधामभाजः।\nमहासिद्धिसंघातकल्पद्रुमाभा-\nनवाप्याम्ब नादानुपास्ते च योगी॥11॥",
    mulaIast:
      "samārabhya mūlaṁ gato brahma-cakraṁ\nbhavad-divya-cakreśvarī-dhāma-bhājaḥ |\nmahā-siddhi-saṅghāta-kalpadrumābhān\navāpyāmba nādān upāste ca yogī || 11 ||",
    padaccheda:
      "समारभ्य, मूलम्, गतः, ब्रह्म-चक्रम्, भवत्-दिव्य-चक्र-ईश्वरी-धाम-भाजः, महा-सिद्धि-संघात-कल्प-द्रुम-आभान्, अवाप्य, अम्ब, नादान्, उपास्ते, च, योगी",
    anvaya:
      "हे अम्ब! मूलं समारभ्य ब्रह्मचक्रं गतः योगी भवद्दिव्यचक्रेश्वरीधामभाजः, महासिद्धिसंघातकल्पद्रुमाभान् नादान् अवाप्य उपास्ते च ।",
    bhashyaExtract:
      "विवरणम्: हे मातः, मूलाधारादारभ्य सहस्रारब्रह्मचक्रं प्राप्तः योगी तव दिव्यचक्रेश्वर्याः धाम संश्रितान् महासिद्धिप्रदान् अनहतादिनादान् प्राप्य तान्युपास्ते ।",
    englishTranslation:
      "O Mother, the yogin who journeys upward starting from the root center (mūlādhāra) to the crown Brahmacakra attains and meditates upon the subtle sounds (nādas) dwelling in Thy divine abode as Mistress of the Cakra—sounds radiant like wish-fulfilling trees yielding assemblies of great siddhis!",
    commentaryNotes:
      "Describes Nādopāsanā ascending from Mūlādhāra to Sahasrāra (Brahmacakra), encountering the subtle acoustic vibrations of Śrī Cakra.",
    bhashyas: S_BH(
      "dbhu-bh-11",
      "सूक्ष्मनादस्योपासनया चित्तं निर्विषयं भूत्वा परमात्मनि लयं गच्छति।",
      "Upāsanā of the inner nāda stills discursive thought, drawing awareness gently toward non-dual silence."
    ),
  },
  {
    id: "dbhu-12",
    number: "श्लोक १२",
    title: "गणेशैर्ग्रहैरम्ब नक्षत्रपङ्क्त्या — Sovereign Action Through Time and Cosmic Order",
    mulaSanskrit:
      "गणेशैर्ग्रहैरम्ब नक्षत्रपङ्क्त्या\nतथा योगिनीराशिपीठैरभिन्नम्।\nमहाकालमात्मानमामृश्य लोकं\nविधत्से कृतिं वा स्थितिं वा महेशि॥12॥",
    mulaIast:
      "gaṇeśair grahair amba nakṣatra-paṅktyā\ntathā yoginī-rāśi-pīṭhair abhinnam |\nmahākālam ātmānam āmṛśya lokaṁ\nvidhatse kṛtiṁ vā sthitiṁ vā maheśi || 12 ||",
    padaccheda:
      "गण-ईशैः, ग्रहैः, अम्ब, नक्षत्र-पङ्क्त्या, तथा, योगिनी-राशि-पीठैः, अभिन्नम्, महा-कालम्, आत्मानम्, आमृश्य, लोकम्, विधत्से, कृतिम्, वा, स्थितिम्, वा, महा-ईशि",
    anvaya:
      "हे अम्ब! हे महेशि! (त्वं) गणेशैः ग्रहैः नक्षत्रपङ्क्त्या तथा योगिनीराशिपीठैः अभिन्नं महाकालम् आत्मानम् आमृश्य लोकं (तस्य) कृतिं वा स्थितिं वा विधत्से ।",
    bhashyaExtract:
      "विवरणम्: हे महेशि मातः, गणेश-नवग्रह-नक्षत्र-योगिनी-राशि-पीठैः अभिन्नं महाकालस्वरूपम् आत्मानम् आलोक्य त्वमेव जगतः सृष्टिं स्थितिं च विदधासि ।",
    englishTranslation:
      "O Mother, O Great Sovereign! Reflecting upon Thyself as Mahākāla—indivisible from Gaṇeśa and the hosts, the planets, the rows of constellations, the yoginīs, the zodiacal signs, and the sacred pīṭhas—Thou ordainest the universe, whether its creation or its maintenance!",
    commentaryNotes:
      "Echoes the Śrīcakra / Kālacakra synthesis where temporal cycles (grahas, nakṣatras, rāśis) and yoginī-pīṭhas are manifestations of the Goddess's own non-dual Self.",
    bhashyas: S_BH(
      "dbhu-bh-12",
      "कालचक्रमपि चिन्मयात्मन एव स्फुरणमिति अद्वैतपरामर्शः।",
      "Even cosmic time (Mahākāla) with its planetary and astral cycles is a playful radiance of the single Self."
    ),
  },
  {
    id: "dbhu-13",
    number: "श्लोक १३",
    title: "लसत्तारहारामतिस्वच्छचेलाम् — White-Clad Sarasvatī Form Bestowing Eloquence",
    mulaSanskrit:
      "लसत्तारहारामतिस्वच्छचेलां\nवहन्तीं करे पुस्तकं चाक्षमालाम्।\nशरच्चन्द्रकोटिप्रभाभासुरां त्वां\nसकृद्भावयन्भारतीवल्लभः स्यात्॥13॥",
    mulaIast:
      "lasat-tāra-hārām atisvaccha-celāṁ\nvahantīṁ kare pustakaṁ cākṣamālām |\nśarac-candra-koṭi-prabhā-bhāsurāṁ tvāṁ\nsakṛd bhāvayan bhāratī-vallabhaḥ syāt || 13 ||",
    padaccheda:
      "लसत्-तार-हाराम्, अति-स्वच्छ-चेलाम्, वहन्तीम्, करे, पुस्तकम्, च, अक्ष-मालाम्, शरत्-चन्द्र-कोटि-प्रभा-भासुराम्, त्वाम्, सकृत्, भावयन्, भारती-वल्लभः, स्यात्",
    anvaya:
      "लसत्तारहाराम्, अतिस्वच्छचेलां, करे पुस्तकं चाक्षमालां वहन्तीं, शरच्चन्द्रकोटिप्रभाभासुरां त्वां सकृद्भावयन् (नरः) भारतीवल्लभः स्यात् ।",
    bhashyaExtract:
      "विवरणम्: दीप्तमुक्ताहारां, निर्मलश्वेतवस्त्रां, हस्ते पुस्तकं जपमालां च धारयन्तीं, कोटिशरच्चन्द्रप्रभां त्वाम् एकवारमपि ध्यायन् साधकः सरस्वतीवल्लभः (वागीशः) भवति ।",
    englishTranslation:
      "He who meditates even once upon Thee—adorned with gleaming pearl necklaces, clad in spotless white raiment, holding book and rosary in Thy hands, and blazing with the splendor of ten million autumn moons—becomes the beloved master of Eloquence (bhāratī-vallabhaḥ)!",
    commentaryNotes:
      "First of a triad of chromatic dhyānas (vv. 13–15): sāttvika white (Vāgbhava/Sarasvatī), rājasika crimson (Kāmarāja/Tripurā), and golden/green (Lakṣmī).",
    bhashyas: S_BH(
      "dbhu-bh-13",
      "शुक्लवर्णा वाग्देवी उपासनायाः प्रथमं सात्त्विकज्ञानरूपं द्योतयति।",
      "The luminous white Sarasvatī meditation awakens sāttvic clarity and mastery of sacred speech."
    ),
  },
  {
    id: "dbhu-14",
    number: "श्लोक १४",
    title: "समुद्यत्सहस्रार्कबिम्बाभवक्त्राम् — Crimson Dawn-Radiant Tripurā Form",
    mulaSanskrit:
      "समुद्यत्सहस्रार्कबिम्बाभवक्त्रां\nस्वभासैव सिन्दूरिताजाण्डकोटिम्।\nधनुर्बाणपाशाङ्कुशान्धारयन्तीं\nस्मरन्तः स्मरं वापि संमोहयेयुः॥14॥",
    mulaIast:
      "samudyat-sahasrārka-bimbābha-vaktrāṁ\nsva-bhāsaiva sindūritājāṇḍa-koṭim |\ndhanur-bāṇa-pāśāṅkuśān dhārayantīṁ\nsmarantaḥ smaraṁ vāpi saṁmohayeyuḥ || 14 ||",
    padaccheda:
      "समुद्यत्-सहस्र-अर्क-बिम्ब-आभ-वक्त्राम्, स्व-भासा, एव, सिन्दूरित-अज-अण्ड-कोटिम्, धनुः-बाण-पाश-अङ्कुशान्, धारयन्तीम्, स्मरन्तः, स्मरम्, वा, अपि, संमोहयेयुः",
    anvaya:
      "समुद्यत्सहस्रार्कबिम्बाभवक्त्रां, स्वभासैव सिन्दूरिताजाण्डकोटिं, धनुर्बाणपाशाङ्कुशान् धारयन्तीं (त्वां) स्मरन्तः स्मरं वापि संमोहयेयुः ।",
    bhashyaExtract:
      "विवरणम्: उदितसहस्रसूर्यसमवदनां, स्वकीयारुणप्रभया एव कोटिब्रह्माण्डानि सिन्दूरवर्णीकुर्वतीं, धनुर्बाणपाशाङ्कुशधारिणीं त्वां ध्यायन्तः कामदेवमपि मोहयेयुः ।",
    englishTranslation:
      "Those who contemplate Thee—with face glowing like a thousand rising suns, tinting ten million universes vermilion by Thine own radiance, and wielding bow, arrows, noose, and goad—could enchant even Kāmadeva, the god of love himself!",
    commentaryNotes:
      "Second chromatic dhyāna (crimson Lalitā/Tripurā), corresponding to the Kāmarāja aspect of Śrīvidyā.",
    bhashyas: S_BH(
      "dbhu-bh-14",
      "स्वभासया विश्वसिन्दूरणं ब्रह्मणः स्वप्रकाशतामनुसंदधाति।",
      "Tinging crores of universes by Her own luster expresses self-effulgence illuminating the entire cosmos."
    ),
  },
  {
    id: "dbhu-15",
    number: "श्लोक १५",
    title: "मणिस्यूतताटङ्कशोणास्यबिम्बाम् — Emerald-Clad Golden Śrī Form",
    mulaSanskrit:
      "मणिस्यूतताटङ्कशोणास्यबिम्बां\nहरित्पट्टवस्त्रां त्वगुल्लासिभूषाम्।\nहृदा भावयंस्तप्तहेमप्रभां त्वां\nश्रियो नाशयत्यम्ब चाञ्चल्यभावम्॥15॥",
    mulaIast:
      "maṇi-syūta-tāṭaṅka-śoṇāsya-bimbāṁ\nharit-paṭṭa-vastrāṁ tvag-ullāsi-bhūṣām |\nhṛdā bhāvayaṁs tapta-hema-prabhāṁ tvāṁ\nśriyo nāśayaty amba cāñcalya-bhāvam || 15 ||",
    padaccheda:
      "मणि-स्यूत-ताटङ्क-शोण-आस्य-बिम्बाम्, हरित्-पट्ट-वस्त्राम्, त्वक्-उल्लासि-भूषाम्, हृदा, भावयन्, तप्त-हेम-प्रभाम्, त्वाम्, श्रियः, नाशयति, अम्ब, चाञ्चल्य-भावम्",
    anvaya:
      "हे अम्ब! मणिस्यूतताटङ्कशोणास्यबिम्बां, हरित्पट्टवस्त्रां, त्वगुल्लासिभूषां, तप्तहेमप्रभां त्वां हृदा भावयन् (साधकः) श्रियः चाञ्चल्यभावं नाशयति ।",
    bhashyaExtract:
      "विवरणम्: हे मातः, मणिजटितकुण्डलैः रक्तीभूतकपोलमुखीं, हरितरेशमवस्त्रधारिणीं, त्वच्युल्लासिभूषणां, तप्तसुवर्णप्रभां त्वां हृदये ध्यायन् साधकः लक्ष्म्याः चञ्चलत्वं नाशयति (स्थिरश्रियमाप्नोति) ।",
    englishTranslation:
      "O Mother, he who cherishes in his heart Thee—whose face glows crimson from Thy gem-set ear-ornaments, clad in emerald silk, Thy ornaments gleaming upon Thy skin, radiant like molten gold—destroys the very fickleness of Fortune (making Śrī steadfast)!",
    commentaryNotes:
      "Third chromatic dhyāna (golden Śyāmalā/Lakṣmī in emerald silk), harmonizing wealth and inner steadiness.",
    bhashyas: S_BH(
      "dbhu-bh-15",
      "आन्तरिकपूर्णतायां प्राप्तायां बाह्यश्रियश्चाञ्चल्यं निवर्तते।",
      "When inner fullness in the Goddess is secured, external fortune loses its restless fickleness."
    ),
  },
  {
    id: "dbhu-16",
    number: "श्लोक १६",
    title: "महामन्त्रराजान्तबीजं पराख्यम् — Identity with the Supreme Bīja of Pañcadaśī",
    mulaSanskrit:
      "महामन्त्रराजान्तबीजं पराख्यं\nस्वतो न्यस्तबिन्दु स्वयं न्यस्तहार्दम्।\nभवद्वक्त्रवक्षोजगुह्याभिधानं\nस्वरूपं सकृद्भावयेत्स त्वमेव॥16॥",
    mulaIast:
      "mahā-mantra-rājānta-bījaṁ parākhyaṁ\nsvato nyasta-bindu svayaṁ nyasta-hārdam |\nbhavad-vaktra-vakṣoja-guhyābhidhānaṁ\nsvarūpaṁ sakṛd bhāvayet sa tvam eva || 16 ||",
    padaccheda:
      "महा-मन्त्र-राज-अन्त-बीजम्, परा-आख्यम्, स्वतः, न्यस्त-बिन्दु, स्वयम्, न्यस्त-हार्दम्, भवत्-वक्त्र-वक्षोज-गुह्य-अभिधानम्, स्वरूपम्, सकृत्, भावयेत्, सः, त्वम्, एव",
    anvaya:
      "महामन्त्रराजान्तबीजं, पराख्यं, स्वतः न्यस्तबिन्दु, स्वयं न्यस्तहार्दं, भवद्वक्त्रवक्षोजगुह्याभिधानं स्वरूपं (यः) सकृत् भावयेत्, सः त्वमेव (भवति) ।",
    bhashyaExtract:
      "विवरणम्: श्रीविद्यामहामन्त्रराजस्य अन्तिमे स्थितं पराख्यं बीजं (ह्रीं-क्लीं-सौः-स्वरूपी परबीजम्), स्वतः स्थापितबिन्दु-हार्दकलात्मकं, तव मुख-कुच-गुह्यावयवसङ्केतरूपं स्वरूपं यः सकृदपि भावयेत्, स साक्षात् त्वमेव भवति ।",
    englishTranslation:
      "Whoever contemplates even once Thy supreme Essence called Parā—the concluding seed-syllable (bīja) of the King of Great Mantras, self-endowed with Bindu and Hārda, symbolized as Thy face, breasts, and secret center—becomes Thyself alone (sa tvam eva)!",
    commentaryNotes:
      "Esoteric Śrīvidyā reference to the Kāmakalā triangle and the concluding bīja of the Pañcadaśī/Ṣoḍaśī mahāmantra.",
    bhashyas: S_BH(
      "dbhu-bh-16",
      "‘स त्वमेव’ इति उपासक-उपास्ययोः आत्यन्तिकम् अद्वैतमेकत्वम्।",
      "'He is Thyself alone' seals the absolute Advaita identity between the meditator and the supreme Mantra-reality."
    ),
  },
  {
    id: "dbhu-17",
    number: "श्लोक १७",
    title: "तथान्ये विकल्पेषु निर्विण्णचित्ताः — Freedom from Rebirth via the Three Bindus",
    mulaSanskrit:
      "तथान्ये विकल्पेषु निर्विण्णचित्ता-\nस्तदेकं समाधाय बिन्दुत्रयं ते।\nपरानन्दसंधानसिन्धौ निमग्नाः\nपुनर्गर्भरन्ध्रं न पश्यन्ति धीराः॥17॥",
    mulaIast:
      "tathānye vikalpeṣu nirviṇṇa-cittā-\ns tad ekaṁ samādhāya bindu-trayaṁ te |\nparānanda-sandhāna-sindhau nimagnaḥ\npunar garbha-randhraṁ na paśyanti dhīrāḥ || 17 ||",
    padaccheda:
      "तथा, अन्ये, विकल्पेषु, निर्विण्ण-चित्ताः, तत्, एकम्, समाधाय, बिन्दु-त्रयम्, ते, पर-आनन्द-संधान-सिन्धौ, निमग्नाः, पुनः, गर्भ-रन्ध्रम्, न, पश्यन्ति, धीराः",
    anvaya:
      "तथा विकल्पेषु निर्विण्णचित्ताः अन्ये धीराः ते तत् एकं बिन्दुत्रयं समाधाय, परानन्दसंधानसिन्धौ निमग्नाः, पुनः गर्भरन्ध्रं न पश्यन्ति ।",
    bhashyaExtract:
      "विवरणम्: एवं भेदरूपविकल्पेषु खिन्नचित्ताः अन्ये धीराः साधकाः तव एकीभूतं कामकलात्मकं बिन्दुत्रयं समाहितचित्तेन ध्यात्वा, परानन्दसागरे निमग्नाः सन्तः पुनर्जन्म (गर्भवासं) न प्राप्नुवन्ति ।",
    englishTranslation:
      "Likewise, other resolute souls, grown weary of mental conceptualizations (vikalpas), fix their minds on Thy single triad of bindus (bindutrayam); immersed in the ocean of union with Supreme Bliss, they never again behold the portal of a womb!",
    commentaryNotes:
      "Contrasts mental vikalpa proliferation with resting in the unified bindu-traya (Fire, Sun, Moon / Kāmakalā), yielding apunarāvṛtti (liberation from rebirth).",
    bhashyas: S_BH(
      "dbhu-bh-17",
      "विकल्पक्षये सति अखण्डानन्दसिन्धुनिरवशेषत्वेन पुनरावृत्तिनिवृत्तिर्भवति।",
      "With the exhaustion of conceptual splitting (vikalpa), immersion in undivided Bliss puts an end to rebirth."
    ),
  },
  {
    id: "dbhu-18",
    number: "श्लोक १८",
    title: "त्वदुन्मेषलीलानुबन्धाधिकारात् — Brahmā and Others as Drops in Her Ocean",
    mulaSanskrit:
      "त्वदुन्मेषलीलानुबन्धाधिकारा-\nन्विरिञ्च्यादिकांस्त्वद्गुणाम्भोधिबिन्दून्।\nभजन्तस्तितीर्षन्ति संसारसिन्धुं\nशिवे तावकीना सुसंभावनेयम्॥18॥",
    mulaIast:
      "tvad-unmeṣa-līlānubandhādhikārān\nviriñcyādikāṁs tvad-guṇāmbhodhi-bindūn |\nbhajantas titīrṣanti saṁsāra-sindhuṁ\nśive tāvakīnā susaṁbhāvaneyam || 18 ||",
    padaccheda:
      "त्वत्-उन्मेष-लीला-अनुबन्ध-अधिकारान्, विरिञ्चि-आदिकान्, त्वत्-गुण-अम्भोधि-बिन्दून्, भजन्तः, तितीर्षन्ति, संसार-सिन्धुम्, शिवे, तावकीना, सु-संभावना, इयम्",
    anvaya:
      "हे शिवे! त्वदुन्मेषलीलानुबन्धाधिकारान्, त्वद्गुणाम्भोधिबिन्दून् विरिञ्च्यादिकान् भजन्तः (जनाः) संसारसिन्धुं तितीर्षन्ति—इयं तावकीना सुसंभावना ।",
    bhashyaExtract:
      "विवरणम्: हे शिवे, तव सृष्टिप्रसवरूपोन्मेषलीलया प्राप्तस्वस्वधिकारान्, तव गुणसागरस्य बिन्दुसमानान् ब्रह्मादीन् देवान् भजन्तोऽपि जनाः संसारसागरं तरन्ति—इयं तवैव महती अनुग्रहशक्तिः ।",
    englishTranslation:
      "O Śivā! Even those who worship Brahmā and the other deities—mere drops in the ocean of Thy qualities, holding their offices solely by the ripple of Thy playful opening of the eyes—still seek to cross the ocean of saṁsāra! Such is Thy gracious glory!",
    commentaryNotes:
      "Celebrates cosmic inclusivity: worshipping any deity honors a spark of the one supreme Mother.",
    bhashyas: S_BH(
      "dbhu-bh-18",
      "सर्वे देवाः एकस्या एव पराशक्तेर्गुणबिन्दवः—तदुपासना अपि परम्परया तामेव प्रपद्यते।",
      "All deities are drops in the ocean of the single Reality; devotion to any aspect ultimately reaches Her."
    ),
  },
  {
    id: "dbhu-19",
    number: "श्लोक १९",
    title: "कदा वा भवत्पादपोतेन तूर्णम् — Yearning to Cross the Poison Sea of Vain Hope",
    mulaSanskrit:
      "कदा वा भवत्पादपोतेन तूर्णं\nभवाम्भोधिमुत्तीर्य पूर्णान्तरङ्गः।\nनिमज्जन्तमेनं दुराशाविषाब्धौ\nसमालोक्य लोकं कथं पर्युदास्से॥19॥",
    mulaIast:
      "kadā vā bhavat-pāda-potena tūrṇaṁ\nbhavāmbhodhim uttīrya pūrṇāntaraṅgaḥ |\nnimajjantam enaṁ durāśā-viṣābdhau\nsamālokya lokaṁ kathaṁ paryudāsse || 19 ||",
    padaccheda:
      "कदा, वा, भवत्-पाद-पोतेन, तूर्णम्, भव-अम्भोधिम्, उत्तीर्य, पूर्ण-अन्तरङ्गः, निमज्जन्तम्, एनम्, दुराशा-विष-अब्धौ, समालोक्य, लोकम्, कथम्, पर्युदास्से",
    anvaya:
      "कदा वा भवत्पादपोतेन तूर्णं भवाम्भोधिम् उत्तीर्य (अहं) पूर्णान्तरङ्गः (भविष्यामि)? दुराशाविषाब्धौ निमज्जन्तम् एनं लोकं समालोक्य कथं पर्युदास्से?",
    bhashyaExtract:
      "विवरणम्: तव चरणारविन्दरूपनौकया शीघ्रं संसारसागरं तीर्त्वा कदाहं पूर्णहृदयः स्याम्? हे मातः, दुराशारूपविषसमुद्रे मज्जन्तमिमं लोकं दृष्ट्वा त्वं कथम् उदासीना तिष्ठसि?",
    englishTranslation:
      "When, oh when, swiftly crossing the ocean of rebirth aboard the boat of Thy feet, shall I become fulfilled within? Seeing this world sinking in the poisonous sea of vain hopes, how canst Thou remain indifferent?",
    commentaryNotes:
      "Tender devotional remonstrance (vyājastuti/ākṣepa-bhakti) addressing the Mother as the sole boat across bhavāmbhodhi.",
    bhashyas: S_BH(
      "dbhu-bh-19",
      "दुराशानिवृत्त्या पूर्णान्तरङ्गत्वं मोक्षस्य प्रत्यक्षं लक्षणम्।",
      "Inner fullness (pūrṇāntaraṅgatva) following the end of restless craving is the hallmark of liberation."
    ),
  },
  {
    id: "dbhu-20",
    number: "श्लोक २०",
    title: "कदा वा हृषीकाणि साम्यं भजेयुः — Prayer for Equanimity and Destruction of Mind",
    mulaSanskrit:
      "कदा वा हृषीकाणि साम्यं भजेयुः\nकदा वा न शत्रुर्न मित्रं भवानि।\nकदा वा दुराशाविषूचीविलोपः\nकदा वा मनो मे समूलं विनश्येत्॥20॥",
    mulaIast:
      "kadā vā hṛṣīkāṇi sāmyaṁ bhajeyuḥ\nkadā vā na śatrur na mitraṁ bhavāni |\nkadā vā durāśā-viṣūcī-vilopaḥ\nkadā vā mano me samūlaṁ vinaśyet || 20 ||",
    padaccheda:
      "कदा, वा, हृषीकाणि, साम्यम्, भजेयुः, कदा, वा, न, शत्रुः, न, मित्रम्, भवानि, कदा, वा, दुराशा-विषूची-विलोपः, कदा, वा, मनः, मे, समूलम्, विनश्येत्",
    anvaya:
      "हे भवानि! कदा वा हृषीकाणि साम्यं भजेयुः? कदा वा (मे) न शत्रुः न मित्रं (स्यात्)? कदा वा दुराशाविषूचीविलोपः? कदा वा मे मनः समूलं विनश्येत्?",
    bhashyaExtract:
      "विवरणम्: हे भवानि, कदा मम इन्द्रियाणि समतां यास्यन्ति? कदा मे शत्रुमित्रभेदो नशिष्यति? कदा दुराशारूपविषूची (महारोगः) विलयं गमिष्यति? कदा च मम मनः वासनासमेतम् अविद्यामूलतः विनशिष्यति?",
    englishTranslation:
      "When, O Bhavānī, shall my senses attain equanimity? When shall there be for me neither foe nor friend? When shall the plague of vain craving vanish? And when shall my mind perish down to its very root (manonāśa)?",
    commentaryNotes:
      "Pure jīvanmukti aspiration: indriya-sāmya, samadarśana (Gītā 6.9), tṛṣṇākṣaya, and manonāśa.",
    bhashyas: S_BH(
      "dbhu-bh-20",
      "मनसः समूलविनाशः वासनाक्षयपूर्वकं तत्त्वज्ञाननिष्ठया सिद्ध्यति।",
      "Uprooting the mind means dissolving latent vāsanās and ego-identification through Self-knowledge."
    ),
  },
  {
    id: "dbhu-21",
    number: "श्लोक २१",
    title: "नमोवाकमाशास्महे देवि युष्मत् — Salutation to Her Crown-Illuminating Lotus Feet",
    mulaSanskrit:
      "नमोवाकमाशास्महे देवि युष्म-\nत्पदाम्भोजयुग्माय तिग्माय गौरि।\nविरिञ्च्यादिभास्वत्किरीटप्रतोली-\nप्रदीपायमानप्रभाभास्वराय॥21॥",
    mulaIast:
      "namovākam āśāsmahe devi yuṣma-\nt-padāmbhoja-yugmāya tigmāya gauri |\nviriñcyādi-bhāsvat-kirīṭa-pratolī-\npradīpāyamāna-prabhā-bhāsvarāya || 21 ||",
    padaccheda:
      "नमः-वाकम्, आशास्महे, देवि, युष्मत्-पद-अम्भोज-युग्माय, तिग्माय, गौरि, विरिञ्चि-आदि-भास्वत्-किरीट-प्रतोली-प्रदीपायमान-प्रभा-भास्वराय",
    anvaya:
      "हे देवि! हे गौरि! विरिञ्च्यादिभास्वत्किरीटप्रतोलीप्रदीपायमानप्रभाभास्वराय तिग्माय युष्मत्पदाम्भोजयुग्माय नमोवाकम् आशास्महे ।",
    bhashyaExtract:
      "विवरणम्: हे गौरि देवि, ब्रह्मादीनां दीप्तकिरीटश्रेणीषु प्रदीपवत् प्रकाशमानया प्रभया भास्वराय तेजस्विने तव चरणकमलयुगलाय वयं नमोवाकं (नमस्कारं) समर्पयामः ।",
    englishTranslation:
      "O Goddess, O Gaurī! We offer our spoken salutation (namovāka) to Thy radiant pair of lotus feet, whose splendor glows like bright lamps along the rows of glittering crowns of Brahmā and the gods!",
    commentaryNotes:
      "Uses the archaic Vedic liturgical word 'namovāka' (cf. Bhavabhūti's 'idam kavibhyaḥ pūrvebhyaḥ namovākaṁ praśāsmahe').",
    bhashyas: S_BH(
      "dbhu-bh-21",
      "वेदोक्तनमोवाकेन गुरुपरम्परामय्याः परायाः शक्तेः पादारविन्दयोः प्रपत्तिः।",
      "Echoes Vedic namovāka reverence, acknowledging the Devī's feet as the source of radiance behind all cosmic rulers."
    ),
  },
  {
    id: "dbhu-22",
    number: "श्लोक २२",
    title: "कचे चन्द्ररेखं कुचे तारहारम् — Contemplating Her as Śiva's One Beloved Treasure",
    mulaSanskrit:
      "कचे चन्द्ररेखं कुचे तारहारं\nकरे स्वादुचापं शरे षट्पदौघम्।\nस्मरामि स्मरारेरभिप्रायमेकं\nमदाघूर्णनेत्रं मदीयं निधानम्॥22॥",
    mulaIast:
      "kace candra-rekhaṁ kuce tāra-hāraṁ\nkare svādu-cāpaṁ śare ṣaṭ-padaugham |\nsmarāmi smarārer abhiprāyam ekaṁ\nmadāghūrṇa-netraṁ madīyaṁ nidhānam || 22 ||",
    padaccheda:
      "कचे, चन्द्र-रेखम्, कुचे, तार-हारम्, करे, स्वादु-चापम्, शरे, षट्-पद-ओघम्, स्मरामि, स्मर-अरेः, अभिप्रायम्, एकम्, मद-आघूर्ण-नेत्रम्, मदीयम्, निधानम्",
    anvaya:
      "कचे चन्द्ररेखं, कुचे तारहारं, करे स्वादुचापं, शरे षट्पदौघं, मदाघूर्णनेत्रं, स्मरारेः एकम् अभिप्रायं मदीयं निधानं स्मरामि ।",
    bhashyaExtract:
      "विवरणम्: केशेषु चन्द्रकलायुतं, वक्षसि मुक्ताहारं, करे मधुरेक्षुचापं, पुष्पशरेषु भ्रमरसमूहं, आनन्दमदघूर्णमाननेत्रं, कामशत्रोः शिवस्य एकमेव परमं तात्पर्यं, मम निधिस्वरूपं तत्त्वं स्मरामि ।",
    englishTranslation:
      "I remember my supreme Treasure—with crescent moon in Her tresses, radiant pearl necklace on Her bosom, sweet sugarcane bow in Her hand, a swarm of bees humming around Her flower-arrows, eyes gently rolling with bliss—the sole cherished intent of Śiva, the vanquisher of Kāma!",
    commentaryNotes:
      "Notice the exquisite neuter gender throughout (smarārer abhiprāyam ekam madīyaṁ nidhānam), hinting subtly at Brahman behind the beloved personal form.",
    bhashyas: S_BH(
      "dbhu-bh-22",
      "नपुंसकलिङ्गप्रयोगः ('निधानम्') सगुणोपासनायां निर्गुणब्रह्मणोऽवभासं सूचयति।",
      "The neuter phrasing ('my treasure') gracefully blends intimate personal imagery with the attributeless Absolute."
    ),
  },
  {
    id: "dbhu-23",
    number: "श्लोक २३",
    title: "शरेष्वेव नासा धनुष्वेव जिह्वा — All Five Senses and Mind Absorbed in Her",
    mulaSanskrit:
      "शरेष्वेव नासा धनुष्वेव जिह्वा\nजपापाटले लोचने ते स्वरूपे।\nत्वगेषा भवच्चन्द्रखण्डे श्रवो में\nगुणे ते मनोवृत्तिरम्ब त्वयि स्यात्॥23॥",
    mulaIast:
      "śareṣv eva nāsā dhanuṣv eva jihvā\njapā-pāṭale locane te svarūpe |\ntvag eṣā bhavac-candra-khaṇḍe śravo me\nguṇe te mano-vṛttir amba tvayi syāt || 23 ||",
    padaccheda:
      "शरेषु, एव, नासा, धनुषु, एव, जिह्वा, जपा-पाटले, लोचने, ते, स्वरूपे, त्वक्, एषा, भवत्-चन्द्र-खण्डे, श्रवः, मे, गुणे, ते, मनः-वृत्तिः, अम्ब, त्वयि, स्यात्",
    anvaya:
      "हे अम्ब! (मे) नासा (तव पुष्प)शरेष्वेव, जिह्वा धनुष्वेव, लोचने जपापाटले ते स्वरूपे, एषा त्वक् भवच्चन्द्रखण्डे, मे श्रवः ते गुणे, मनोवृत्तिः त्वयि स्यात् ।",
    bhashyaExtract:
      "विवरणम्: हे मातः, मम नासिका तव सुगन्धिपुष्पबाणेषु, जिह्वा मधुरा इक्षुधनुषि, नयने जपाकुसुमारुणे तव रूपे, त्वक् शीतलचन्द्रकलायां, श्रोत्रं तव गुणकीर्तने, मनोवृत्तिश्च साक्षात् त्वयि रमताम् ।",
    englishTranslation:
      "O Mother! May my nose dwell solely in Thy fragrant flower-arrows, my tongue in Thy sweet sugarcane bow, my eyes in Thy hibiscus-rose form, this touch in Thy cool crescent moon, my hearing in Thy virtues, and every movement of my mind in Thee alone!",
    commentaryNotes:
      "Consecrates all five senses (gandha, rasa, rūpa, sparśa, śabda) plus manas to the Devī (note printed spelling 'में' preserved verbatim for 'मे').",
    bhashyas: S_BH(
      "dbhu-bh-23",
      "पञ्चज्ञानेन्द्रियमनसां भगवत्येव विनियोगः प्रत्याहारस्योत्तमा पराकाष्ठा।",
      "Redirecting every sense faculty and the mind toward the Divine transforms sensory life into effortless contemplation."
    ),
  },
  {
    id: "dbhu-24",
    number: "श्लोक २४",
    title: "जगत्कर्मधीरान्वचोधूतकीरान् — Adoration of the Beloved Consort of Śiva",
    mulaSanskrit:
      "जगत्कर्मधीरान्वचोधूतकीरान्\nकुचन्यस्तहारान्कृपासिन्धुपूरान्।\nभवाम्भोधिपारान्महापापदूरान्\nभजे वेदसाराञ्शिवप्रेमदारान्॥24॥",
    mulaIast:
      "jagat-karma-dhīrān vaco-dhūta-kīrān\nkuca-nyasta-hārān kṛpā-sindhu-pūrān |\nbhavāmbhodhi-pārān mahā-pāpa-dūrān\nbhaje veda-sārāñ śiva-prema-dārān || 24 ||",
    padaccheda:
      "जगत्-कर्म-धीरान्, वचः-धूत-कीरान्, कुच-न्यस्त-हारान्, कृपा-सिन्धु-पूरान्, भव-अम्भोधि-पारान्, महा-पाप-दूरान्, भजे, वेद-सारान्, शिव-प्रेम-दारान्",
    anvaya:
      "जगत्कर्मधीरान्, वचोधूतकीरान्, कुचन्यस्तहारान्, कृपासिन्धुपूरान्, भवाम्भोधिपारान्, महापापदूरान्, वेदसारान्, शिवप्रेमदारान् (परदेवतां) भजे ।",
    bhashyaExtract:
      "विवरणम्: जगत्सृष्ट्यादिकर्मसु धीरान्, स्वमधुरवचनैः शुकादीन् तिरस्कुर्वतः, उरोजनिहितहारान्, करुणासमुद्रप्रवाहान्, संसारसागरस्य परं पारं, महापापेभ्यो दूरान्, वेदानां सारभूतान्, शिवस्य प्रियतमपत्नीभूतान् (शक्तीन्/देवीं) भजामि ।",
    englishTranslation:
      "I adore Her—ever-plural in royal honorific as 'the beloved Consort of Śiva' (śiva-prema-dārān)—steadfast in cosmic governance, outshining parrots in sweetness of speech, wearing pearl garlands, brimming oceans of compassion, the far shore of saṁsāra, far from all great sin, and the very essence of the Vedas!",
    commentaryNotes:
      "Grammatically uses masculine plural agreement matching 'dārāḥ' (wife/consort, always plural in Sanskrit), a celebrated poetic touch of Śaṅkara's verse craft.",
    bhashyas: S_BH(
      "dbhu-bh-24",
      "‘दार’शब्दस्य नित्यबहुवचनत्वेन अत्र श्लोके वेदान्तसारभूतदेवीमहिम्नः काव्यसौन्दर्यम्।",
      "The honorific plural 'dārān' gives the verse a resonant cadence while naming Her the essence of the Vedas (vedasāra)."
    ),
  },
  {
    id: "dbhu-25",
    number: "श्लोक २५",
    title: "सुधासिन्धुसारे चिदानन्दनीरे — Mind Seated in Maṇidvīpa at Śiva's Left",
    mulaSanskrit:
      "सुधासिन्धुसारे चिदानन्दनीरे\nसमुत्फुल्लनीपे सुरत्नान्तरीपे।\nमणिव्यूहसाले स्थिते हैमशाले\nमनोजारिवामे निषण्णं मनो मे॥25॥",
    mulaIast:
      "sudhā-sindhu-sāre cidānanda-nīre\nsamutphulla-nīpe suratnāntarīpe |\nmaṇi-vyūha-sāle sthite haima-śāle\nmanojāri-vāme niṣaṇṇaṁ mano me || 25 ||",
    padaccheda:
      "सुधा-सिन्धु-सारे, चित्-आनन्द-नीरे, समुत्फुल्ल-नीपे, सु-रत्न-अन्तरीपे, मणि-व्यूह-साले, स्थिते, हैम-शाले, मनोज-अरि-वामे, निषण्णम्, मनः, मे",
    anvaya:
      "मे मनः सुधासिन्धुसारे चिदानन्दनीरे समुत्फुल्लनीपे मणिव्यूहसाले सुरत्नान्तरीपे स्थिते हैमशाले मनोजारिवामे निषण्णम् (अस्तु/अस्ति) ।",
    bhashyaExtract:
      "विवरणम्: मम मनः अमृतसागरसारभूते, चिदानन्दमयजले, विकसत्कदम्बवृक्षयुते, मणिप्राकारशोभिते रत्नद्वीपे (मणिद्वीपे) स्थिते सुवर्णगृहे कामशत्रोः शिवस्य वामभागे (विराजमाने त्वयि) निषण्णं भवति ।",
    englishTranslation:
      "My mind rests gently at the left side of Śiva, the foe of desire—inside the golden hall on the Isle of Gems (Maṇidvīpa), ringed by ramparts of stacked jewels and blossoming kadamba groves, set amidst waters of Consciousness-Bliss at the very heart of the Ocean of Nectar!",
    commentaryNotes:
      "Classic Maṇidvīpa dhyāna in musical internal rhymes (sāre/nīre, nīpe/antarīpe, sāle/śāle, vāme), invoking the Devī's inner celestial abode.",
    bhashyas: S_BH(
      "dbhu-bh-25",
      "मणिद्वीपो हृदयगुहायां स्थितं चिदानन्दमयं परं धामैव।",
      "Maṇidvīpa is contemplated inwardly as the heart's luminous ocean of Consciousness-Bliss."
    ),
  },
  {
    id: "dbhu-26",
    number: "श्लोक २६",
    title: "दृगन्ते विलोला सुगन्धीषुमाला — String of Epigrammatic Praises of the Goddess",
    mulaSanskrit:
      "दृगन्ते विलोला सुगन्धीषुमाला\nप्रपञ्चेन्द्रजाला विपत्सिन्धुकूला।\nमुनिस्वान्तशाला नमल्लोकपाला\nहृदि प्रेमलोलामृतस्वादुलीला॥26॥",
    mulaIast:
      "dṛg-ante vilolā sugandhīṣu-mālā\nprapañcendra-jālā vipat-sindhu-kūlā |\nmuni-svānta-śālā namal-lokapālā\nhṛdi prema-lolāmṛta-svādu-līlā || 26 ||",
    padaccheda:
      "दृक्-अन्ते, विलोला, सुगन्धि-इषु-माला, प्रपञ्च-इन्द्र-जाला, विपत्-सिन्धु-कूला, मुनि-स्वान्त-शाला, नमत्-लोक-पाला, हृदि, प्रेम-लोला, अमृत-स्वादु-लीला",
    anvaya:
      "दृगन्ते विलोला, सुगन्धीषुमाला, प्रपञ्चेन्द्रजाला, विपत्सिन्धुकूला, मुनिस्वान्तशाला, नमल्लोकपाला, प्रेमलोला, अमृतस्वादुलीला (एषा भगवती मे) हृदि (विराजते) ।",
    bhashyaExtract:
      "विवरणम्: नयनकोणे चञ्चला, सुगन्धिपुष्पबाणमालायुक्ता, जगतः इन्द्रजालमयी (मायारूपा), विपत्तिसागरस्य तीरभूता, मुनीनां हृदयनिवासशाला, नतलोकपाला, प्रेमरसे लीलया रता, अमृतवत् आस्वादनीया लीलावती सा भगवती हृदये स्फुरति ।",
    englishTranslation:
      "Playful in the corners of Her eyes, garlanded with fragrant flower-arrows, weaving the grand illusion of the universe, the safe shore beyond the ocean of calamity, the dwelling-hall in the minds of sages, bowed to by the guardians of the worlds, eager in love, whose sport tastes sweeter than nectar—may She shine in the heart!",
    commentaryNotes:
      "A rhythmic litany of eight -lā rhyming epithets capturing both cosmic māyā ('prapañcendrajālā') and intimate shelter ('vipat-sindhu-kūlā').",
    bhashyas: S_BH(
      "dbhu-bh-26",
      "‘प्रपञ्चेन्द्रजाला’ इति विवर्तमहामायात्वम्, ‘मुनिस्वान्तशाला’ इति साक्षिप्रत्यगात्मत्वम्।",
      "Balances cosmic illusion-weaving with quiet residence within the contemplative hearts of sages."
    ),
  },
  {
    id: "dbhu-27",
    number: "श्लोक २७",
    title: "जगज्जालमेतत्त्वयैवाम्ब सृष्टम् — Thou Alone Art Doer and Enjoyer; Beyond Bondage",
    mulaSanskrit:
      "जगज्जालमेतत्त्वयैवाम्ब सृष्टं\nत्वमेवाद्य यासीन्द्रियैरर्थजालम्।\nत्वमेकैव कर्त्री त्वमेकैव भोक्त्री\nन मे पुण्यपापे न मे बन्धमोक्षौ॥27॥",
    mulaIast:
      "jagaj-jālam etat tvayaivāmba sṛṣṭaṁ\ntvam evādya yāsīndriyair artha-jālam |\ntvam ekaiva kartrī tvam ekaiva bhoktrī\nna me puṇya-pāpe na me bandha-mokṣau || 27 ||",
    padaccheda:
      "जगत्-जालम्, एतत्, त्वया, एव, अम्ब, सृष्टम्, त्वम्, एव, अद्य, यासि, इन्द्रियैः, अर्थ-जालम्, त्वम्, एका, एव, कर्त्री, त्वम्, एका, एव, भोक्त्री, न, मे, पुण्य-पापे, न, मे, बन्ध-मोक्षौ",
    anvaya:
      "हे अम्ब! एतत् जगज्जालं त्वयैव सृष्टं; त्वमेव अद्य इन्द्रियैः अर्थजालं यासि; त्वमेकैव कर्त्री, त्वमेकैव भोक्त्री; मे पुण्यपापे न, मे बन्धमोक्षौ न (स्तः) ।",
    bhashyaExtract:
      "विवरणम्: हे मातः, इदं समस्तं जगज्जालं त्वयैव निर्मितं, त्वमेव अद्य इन्द्रियद्वारा विषयानुभवं करोषि। त्वमेका एव कर्त्री भोक्त्री चासि; अतः मम पुण्यपापलेपो नास्ति, न वा मे बन्धमोक्षौ ।",
    englishTranslation:
      "O Mother, Thou alone hast projected this entire web of the universe! Thou alone today movest through the senses to experience the web of objects! Thou alone art the doer, Thou alone art the enjoyer—I have neither merit nor sin, neither bondage nor liberation!",
    commentaryNotes:
      "High Advaitic crest-jewel of the hymn: echoes Nirvāṇaṣaṭkam ('na me puṇyapāpe') and complete surrender of kartṛtva and bhoktṛtva.",
    bhashyas: S_BH(
      "dbhu-bh-27",
      "कर्तृत्वभोक्तृत्वाभिमानत्यागेन असङ्गसाक्षिणि आत्मनि पुण्यपापबन्धमोक्षविकल्पा निवर्तन्ते।",
      "Surrendering doership and enjoyership dissolves the superimposition of merit, sin, bondage, and liberation on the non-dual Self."
    ),
  },
  {
    id: "dbhu-28",
    number: "श्लोक २८",
    title: "इति प्रेमभारेण किञ्चिन्मयोक्तम् — Humble Offering of Loving Childlike Praise",
    mulaSanskrit:
      "इति प्रेमभारेण किञ्चिन्मयोक्तं\nन बुध्वैव तत्त्वं मदीयं त्वदीयम्।\nविनोदाय बालस्य मौर्ख्यं हि मात-\nस्तदेतत्प्रलापस्तुतिं मे गृहाण॥28॥",
    mulaIast:
      "iti prema-bhāreṇa kiñcin mayoktaṁ\nna budhvaiva tattvaṁ madīyaṁ tvadīyam |\nvinodāya bālasya maurkhyaṁ hi māta-\ns tad etat pralāpa-stutiṁ me gṛhāṇa || 28 ||",
    padaccheda:
      "इति, प्रेम-भारेण, किञ्चित्, मया, उक्तम्, न, बुध्वा, एव, तत्त्वम्, मदीयम्, त्वदीयम्, विनोदाय, बालस्य, मौर्ख्यम्, हि, मातः, तत्, एतत्, प्रलाप-स्तुतिम्, मे, गृहाण",
    anvaya:
      "हे मातः! मदीयं त्वदीयं तत्त्वं न बुध्वैव इति प्रेमभारेण मया किञ्चिद् उक्तं; बालस्य मौर्ख्यं विनोदाय हि (भवति); तत् एतां मे प्रलापस्तुतिं गृहाण ।",
    bhashyaExtract:
      "विवरणम्: हे जननि, मम तव च वास्तविकं तत्त्वम् अविज्ञायैव केवलं प्रेमभरेण मया किञ्चित् कथितम्। बालकस्य मूढवचनमपि मातुः आनन्दायैव भवति—अतः मदीयाम् इमां प्रलापस्तुतिं कृपया स्वीकुरु ॥\n\n" +
      DEVIBHUJANGASTOTRAM_COLOPHON,
    englishTranslation:
      "Thus, overcome by the weight of love, I have uttered these few words without truly knowing either Thine essence or mine! Surely a child's foolish babble is only for a mother's delight—therefore, O Mother, accept this prattling praise of mine!",
    commentaryNotes:
      "Concluding humility verse (vinayokti) echoing the tradition of Śaṅkara's stotras (note printed form 'बुध्वैव' preserved verbatim alongside standard 'बुद्ध्वैव').",
    bhashyas: S_BH(
      "dbhu-bh-28",
      "‘मदीयं त्वदीयं तत्त्वम्’ इत्यस्य एकत्वबोधस्य अभिव्यक्तिरेव प्रेमभारोक्त्या विनम्रतया उपसंह्रियते।",
      "Concludes with classic Advaita-bhakti humility: words falter before the undivided reality of Self and Goddess."
    ),
  },
];

export const DEVIBHUJANGASTOTRAM_GRANTHA: TextEntry = {
  id: "devibhujangastotram",
  title: "Devībhujaṅgastotram",
  transliteratedTitle:
    "Devībhujaṅgastotram (देवीभुजङ्गस्तोत्रम् — श्रीमच्छङ्करभगवत्पूज्यपादविरचितम्)",
  author: "Śrīmad Ādi Śaṅkarācārya (श्रीमच्छङ्करभगवत्पूज्यपादः)",
  century: "8th Century CE",
  school: "Advaita Vedānta (Kevalādvaita — Śaṅkara Paramparā)",
  paramparaId: "advaita",
  schoolTag: "Stotra / Bhujaṅgaprayāta",
  foundationalText:
    "Classical Bhujaṅgaprayāta Hymn to Śrī Devī / Tripurasundarī (28 Verses)",
  totalVersesOrSutras: "28 Classical Metrical Ślokas (भुजङ्गप्रयात-वृत्तम्)",
  language: "Classical Philosophical Sanskrit (संस्कृतम्)",
  scriptStyle: "Bhujaṅgaprayāta Metre (भुजङ्गप्रयातम्)",
  description:
    "Śrī Devībhujaṅgastotram is a profound twenty-eight-verse Bhujaṅgaprayāta hymn attributed to Śrīmad Ādi Śaṅkarācārya uniting Śrīvidyā mysticism with pure Kevalādvaita Vedānta. Beginning with the non-dual Tripurā radiance seated above the five cosmic regents and inside the five sheaths (vv. 1–2), it expounds nominal division into Jīva and Śiva (v. 4), yogic attainment of Saccidānanda (vv. 5–7), resolution of all philosophical world-views in the Goddess (v. 8), the five kalās and chromatic dhyānas (vv. 9, 13–15), esoteric Kāmakalā realization (vv. 16–17), Maṇidvīpa meditation (v. 25), absolute surrender of doership beyond merit, sin, bondage, and liberation (v. 27), and a tender closing plea of childlike love (v. 28).",
  refutationsDet:
    "Dissolves dualistic notions of Jīva vs. Śiva, endless philosophical disputation over world-reality, restless craving, merit/sin, and bondage/liberation.",
  supportsDet:
    "Non-dual Śaṅkara-Advaita identity ('tvam ekaiva kartrī, sa tvam eva'), pañcakośa-viveka, tripuṭī-vilaya, Śrīvidyā dhyāna, and bhakti-śaraṇāgati.",
  chapters: [
    {
      id: "dbhu-main",
      chapterTitle: "Devībhujaṅgastotram (Complete — Verses 1–28)",
      chapterTitleSanskrit: "देवीभुजङ्गस्तोत्रम् (सम्पूर्णम् — श्लोकाः १–२८)",
      summary:
        "All 28 Bhujaṅgaprayāta verses harmonizing Advaita Vedānta, pañcakośa inquiry, Śrīvidyā dhyāna, and loving surrender to Tripurasundarī.",
      verses: DEVIBHUJANGASTOTRAM_VERSES,
    },
  ],
};
