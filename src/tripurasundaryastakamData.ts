import { TextEntry, GranthaVerse } from "./types";

export const TRIPURASUNDARYASTAKAM_COLOPHON =
  "इति श्रीमत्परमहंसपरिव्राजकाचार्यस्य श्रीगोविन्दभगवत्पूज्यपादशिष्यस्य श्रीमच्छङ्करभगवतः कृतौ श्रीत्रिपुरसुन्दर्यष्टकं सम्पूर्णम् ॥";

const T_BH = (id: string, mulaExtract: string, englishExplanation: string) => [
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

export const TRIPURASUNDARYASTAKAM_VERSES: GranthaVerse[] = [
  {
    id: "tpsa-1",
    number: "श्लोक १",
    title: "कदम्बवनचारिणीं मुनिकदम्बकादम्बिनीम् — Moving in the Kadamba Forest",
    mulaSanskrit:
      "कदम्बवनचारिणीं मुनिकदम्बकादम्बिनीं\nनितम्बजितभूधरां सुरनितम्बिनीसेविताम्।\nनवाम्बुरुहलोचनामभिनवाम्बुदश्यामलां\nत्रिलोचनकुटुम्बिनीं त्रिपुरसुन्दरीमाश्रये।।1।।",
    mulaIast:
      "kadamba-vana-cāriṇīṁ muni-kadamba-kādambinīṁ\nnitamba-jita-bhūdharāṁ sura-nitambinī-sevitām |\nnavāmburuha-locanām abhinavāmbuda-śyāmalāṁ\ntrilocana-kuṭumbinīṁ tripurasundarīm āśraye || 1 ||",
    padaccheda:
      "कदम्ब-वन-चारिणीम्, मुनि-कदम्ब-कादम्बिनीम्, नितम्ब-जित-भूधराम्, सुर-नितम्बिनी-सेविताम्, नव-अम्बुरुह-लोचनाम्, अभिनव-अम्बुद-श्यामलाम्, त्रिलोचन-कुटुम्बिनीम्, त्रिपुर-सुन्दरीम्, आश्रये",
    anvaya:
      "कदम्बवनचारिणीं, मुनिकदम्बकादम्बिनीं, नितम्बजितभूधरां, सुरनितम्बिनीसेवितां, नवाम्बुरुहलोचनाम्, अभिनवाम्बुदश्यामलां, त्रिलोचनकुटुम्बिनीं त्रिपुरसुन्दरीम् आश्रये ।",
    bhashyaExtract:
      "विवरणम्: कदम्बवने विहरन्तीं, मुनिसमूहाय कृपावृष्टिकारिमेघमालेव स्थितां, देवस्त्रीभिः सेवितां, नवकमलनेत्रां, नूतनमेघश्यामलां, त्रिनेत्रशिवस्य सहधर्मिणीं श्रीत्रिपुरसुन्दरीं शरणं व्रजामि ।",
    englishTranslation:
      "I take refuge in Śrī Tripurasundarī, beloved consort of three-eyed Śiva—roaming in the kadamba forest, a refreshing rain-cloud to multitudes of sages, surpassing mountains in stately grace, served by celestial maidens, lotus-eyed and dark-hued like a fresh rain-cloud!",
    commentaryNotes:
      "Opening Pṛthvī stanza (ja-sa-ja-sa-ya-la-ga: 17 syllables per pāda) celebrating Śyāmalā-Tripurasundarī (Rājaśyāmalā/Mātaṅgī) with the beloved refrain 'trilocana-kuṭumbinīṁ tripurasundarīm āśraye'.",
    bhashyas: T_BH(
      "tpsa-bh-1",
      "‘मुनिकदम्बकादम्बिनी’ इति विवेकिनां हृदये आनन्दकृपावृष्टिकारिणी पराशक्तिः।",
      "Like a dark monsoon cloud to contemplatives, Her grace cools the thirst for liberation."
    ),
  },
  {
    id: "tpsa-2",
    number: "श्लोक २",
    title: "कदम्बवनवासिनीं कनकवल्लकीधारिणीम् — Dwelling in Kadamba Groves Holding the Golden Vīṇā",
    mulaSanskrit:
      "कदम्बवनवासिनीं कनकवल्लकीधारिणीं\nमहार्हमणिहारिणीं मुखसमुल्लसद्वारुणीम्।\nदयाविभवकारिणीं विशदरोचनाचारिणीं\nत्रिलोचनकुटुम्बिनीं त्रिपुरसुन्दरीमाश्रये।।2।।",
    mulaIast:
      "kadamba-vana-vāsinīṁ kanaka-vallakī-dhāriṇīṁ\nmahārha-maṇi-hāriṇīṁ mukha-samullasad-vāruṇīm |\ndayā-vibhava-kāriṇīṁ viśada-rocanā-cāriṇīṁ\ntrilocana-kuṭumbinīṁ tripurasundarīm āśraye || 2 ||",
    padaccheda:
      "कदम्ब-वन-वासिनीम्, कनक-वल्लकी-धारिणीम्, महार्ह-मणि-हारिणीम्, मुख-समुल्लसत्-वारुणीम्, दया-विभव-कारिणीम्, विशद-रोचना-चारिणीम्, त्रिलोचन-कुटुम्बिनीम्, त्रिपुर-सुन्दरीम्, आश्रये",
    anvaya:
      "कदम्बवनवासिनीं, कनकवल्लकीधारिणीं, महार्हमणिहारिणीं, मुखसमुल्लसद्वारुणीं, दयाविभवकारिणीं, विशदरोचनाचारिणीं, त्रिलोचनकुटुम्बिनीं त्रिपुरसुन्दरीम् आश्रये ।",
    bhashyaExtract:
      "विवरणम्: कदम्बवननिवासिनीं, सुवर्णवीणाधारिणीं, बहुमूल्यमणिहारशोभितां, मुखे आनन्दवारुणीतेजःयुक्तां, दयावैभवकारिणीं, निर्मलगोरोचनतिलकयुतां त्रिलोचनपत्नीं त्रिपुरसुन्दरीमाश्रये ।",
    englishTranslation:
      "I take refuge in Śrī Tripurasundarī, consort of three-eyed Śiva—dwelling in the kadamba grove, holding a golden vīṇā, adorned with priceless jeweled necklaces, Her face glowing with mystic bliss-nectar, bestowing the wealth of compassion, and graced with bright auspicious gorocanā markings!",
    commentaryNotes:
      "Honors Her as the musical embodiment of Śabdabrahman carrying the golden vallakī (vīṇā) and radiating compassion (dayā-vibhava).",
    bhashyas: T_BH(
      "tpsa-bh-2",
      "कनकवल्लकीधारणं नादब्रह्मणः परावाण्याश्च प्रत्यक्षं रूपम्।",
      "The golden vīṇā signifies Her sovereignty over sacred sound and inspired speech."
    ),
  },
  {
    id: "tpsa-3",
    number: "श्लोक ३",
    title: "कदम्बवनशालया कुचभरोल्लसन्मालया — Sheltered by Her Playful Grace",
    mulaSanskrit:
      "कदम्बवनशालया कुचभरोल्लसन्मालया\nकुचोपमितशैलया गुरुकृपालसद्वेलया।\nमदारुणकपोलया मधुरगीतवाचालया\nकयापि घननीलया कवचिता वयं लीलया।।3।।",
    mulaIast:
      "kadamba-vana-śālayā kuca-bharollasan-mālayā\nkucopamita-śailayā guru-kṛpā-lasad-velayā |\nmadāruṇa-kapolayā madhura-gīta-vācālayā\nkayāpi ghana-nīlayā kavacitā vayaṁ līlayā || 3 ||",
    padaccheda:
      "कदम्ब-वन-शालया, कुच-भर-उल्लसत्-मालया, कुच-उपमित-शैलया, गुरु-कृपा-लसत्-वेलया, मद-अरुण-कपोलया, मधुर-गीत-वाचालया, कया, अपि, घन-नीलया, कवचिताः, वयम्, लीलया",
    anvaya:
      "कदम्बवनशालया, कुचभरोल्लसन्मालया, कुचोपमितशैलया, गुरुकृपालसद्वेलया, मदारुणकपोलया, मधुरगीतवाचालया, घननीलया कयापि (देव्या) वयं लीलया कवचिताः ।",
    bhashyaExtract:
      "विवरणम्: कदम्बवनगृहया, वक्षोभारादुलसन्मालया, गम्भीरकृपामर्यादया, आनन्दमदारुणकपोलया, मधुरगीतरसिकया, मेघनीलया कयापि अनिर्वचनीयया देव्या वयं लीलया (अनायासेनैव) रक्षिताः स्मः ।",
    englishTranslation:
      "We are playfully shielded as if by armor by an ineffable cloud-dark Goddess—whose home is the kadamba forest, whose garland gleams over Her stately bosom, whose boundless grace shines like a great ocean-tide, whose cheeks flush rosy with bliss, and who speaks in sweetest song!",
    commentaryNotes:
      "Shifts into luminous instrumental-case cadence ('-layā ... līlayā'), declaring 'kavacitā vayaṁ' (we are effortlessly armored by Her grace).",
    bhashyas: T_BH(
      "tpsa-bh-3",
      "‘गुरुकृपालसद्वेलया’ तथा ‘कवचिता वयम्’ इति मातुः सर्वव्यापिनी अभयरक्षा।",
      "Pure devotion needs no anxious fortress: Her effortless play itself becomes unbreakable armor."
    ),
  },
  {
    id: "tpsa-4",
    number: "श्लोक ४",
    title: "कदम्बवनमध्यगां कनकमण्डलोपस्थिताम् — Lightning Shining in All Six Lotuses",
    mulaSanskrit:
      "कदम्बवनमध्यगां कनकमण्डलोपस्थितां\nषडम्बुरुहवासिनीं सततसिद्धसौदामिनीम्।\nविडम्बितजपारुचिं विकचचन्द्रचूडामणिं\nत्रिलोचनकुटुम्बिनीं त्रिपुरसुन्दरीमाश्रये।।4।।",
    mulaIast:
      "kadamba-vana-madhyagāṁ kanaka-maṇḍalopasthitāṁ\nṣaḍ-amburuha-vāsinīṁ satata-siddha-saudāminīm |\nviḍambita-japā-ruciṁ vikaca-candra-cūḍāmaṇiṁ\ntrilocana-kuṭumbinīṁ tripurasundarīm āśraye || 4 ||",
    padaccheda:
      "कदम्ब-वन-मध्यगाम्, कनक-मण्डल-उपस्थिताम्, षट्-अम्बुरुह-वासिनीम्, सतत-सिद्ध-सौदामिनीम्, विडम्बित-जपा-रुचिम्, विकच-चन्द्र-चूडामणिम्, त्रिलोचन-कुटुम्बिनीम्, त्रिपुर-सुन्दरीम्, आश्रये",
    anvaya:
      "कदम्बवनमध्यगां, कनकमण्डलोपस्थितां, षडम्बुरुहवासिनीं, सततसिद्धसौदामिनीं, विडम्बितजपारुचिं, विकचचन्द्रचूडामणिं, त्रिलोचनकुटुम्बिनीं त्रिपुरसुन्दरीम् आश्रये ।",
    bhashyaExtract:
      "विवरणम्: कदम्बवनमध्यस्थितां, स्वर्णश्रीचक्रमण्डलस्थां, षट्चक्रकमलवासिनीं, नित्यं सिद्धयोगिनां हृदि विद्युदिव स्फुरन्तीं, जपापुष्पसदृशारुणां, चन्द्रचूडामणिभूषितां त्रिपुरसुन्दरीमाश्रये ।",
    englishTranslation:
      "I take refuge in Śrī Tripurasundarī, consort of three-eyed Śiva—abiding in the heart of the kadamba grove, enthroned upon the golden orb (Śrīcakra), dwelling within the six lotus-cakras, shining forever like lightning to the perfected ones, outshining the crimson hibiscus, and crowned with the gleaming crescent moon!",
    commentaryNotes:
      "Unites outer Maṇidvīpa imagery (kadamba-vana) with inner yogic-Advaita realization (ṣaḍ-amburuha-vāsinī, satata-siddha-saudāminī).",
    bhashyas: T_BH(
      "tpsa-bh-4",
      "षडम्बुरुहवासिनी सततसिद्धसौदामिनी इति कुण्डलिनीचैतन्यस्य अद्वैतप्रकाशः।",
      "Identifies Her simultaneously as the radiance of the Śrīcakra and the unbroken inner lightning of Consciousness."
    ),
  },
  {
    id: "tpsa-5",
    number: "श्लोक ५",
    title: "कुचाञ्चितविपञ्चिकां कुटिलकुन्तलालंकृताम् — Daughter of Sage Mataṅga",
    mulaSanskrit:
      "कुचाञ्चितविपञ्चिकां कुटिलकुन्तलालंकृतां\nकुशेशयनिवासिनीं कुटिलचित्तविद्वेषिणीम्।\nमदारुणविलोचनां मनसिजारिसंमोहिनीं\nमतङ्गमुनिकन्यकां मधुरभाषिणीमाश्रये।।5।।",
    mulaIast:
      "kucāñcita-vipañcikāṁ kuṭila-kuntalālaṅkṛtāṁ\nkuśeśaya-nivāsinīṁ kuṭila-citta-vidveṣiṇīm |\nmadāruṇa-vilocanāṁ manasijāri-saṁmohinīm\nmataṅga-muni-kanyakāṁ madhura-bhāṣiṇīm āśraye || 5 ||",
    padaccheda:
      "कुच-अञ्चित-विपञ्चिकाम्, कुटिल-कुन्तल-अलंकृताम्, कुशेशय-निवासिनीम्, कुटिल-चित्त-विद्वेषिणीम्, मद-अरुण-विलोचनाम्, मनसिज-अरि-संमोहिनीम्, मतङ्ग-मुनि-कन्यकाम्, मधुर-भाषिणीम्, आश्रये",
    anvaya:
      "कुचाञ्चितविपञ्चिकां, कुटिलकुन्तलालंकृतां, कुशेशयनिवासिनीं, कुटिलचित्तविद्वेषिणीं, मदारुणविलोचनां, मनसिजारिसंमोहिनीं, मधुरभाषिणीं मतङ्गमुनिकन्यकाम् आश्रये ।",
    bhashyaExtract:
      "विवरणम्: वक्षसि वीणां धारयन्तीं, कुटिलकेशभूषितां, पद्मनिवासिनीं, कुटिलहृदयान् द्वेषयन्तीं (सरलभक्तिप्रियां), आनन्दारुणनेत्रां, शिवमनोमोहिनीं, मधुरवादिनीं मतङ्गमुनिकन्यकां (मातङ्गीं) शरणमाश्रये ।",
    englishTranslation:
      "I take refuge in the sweet-spoken Daughter of Sage Mataṅga (Śrī Mātaṅgī)—cradling the vīṇā against Her bosom, adorned with curling locks, dwelling within the lotus, averse to crooked hearts, Her eyes rosy with bliss, enchanting even Śiva the conqueror of Kāma!",
    commentaryNotes:
      "Delightful contrast between 'kuṭila-kuntala' (curling tresses) and 'kuṭila-citta-vidveṣiṇī' (disliking crookedness of heart, i.e. honoring straightforward sincerity).",
    bhashyas: T_BH(
      "tpsa-bh-5",
      "‘कुटिलचित्तविद्वेषिणी’ इति सरलनिष्कपटभक्त्यैव आत्मदर्शनसिद्धिः।",
      "Reminds seekers that crookedness of mind bars grace; simple, honest devotion welcomes Her."
    ),
  },
  {
    id: "tpsa-6",
    number: "श्लोक ६",
    title: "स्मरेत्प्रथमपुष्पिणीं रुधिरबिन्दुनीलाम्बराम् — Contemplating Śyāmalā in Crimson-Dotted Blue Silk",
    mulaSanskrit:
      "स्मरेत्प्रथमपुष्पिणीं रुधिरबिन्दुनीलाम्बरां\nगृहीतमधुपात्रिकां मदविघूर्णनेत्राञ्चलाम्।\nघनस्तनभरोन्नतां गलितचूलिकां श्यामलां\nत्रिलोचनकुटुम्बिनीं त्रिपुरसुन्दरीमाश्रये।।6।।",
    mulaIast:
      "smaret prathama-puṣpiṇīṁ rudhira-bindu-nīlāmbarāṁ\ngṛhīta-madhu-pātrikāṁ mada-vighūrṇa-netrāñcalām |\nghana-stana-bharonnatāṁ galita-cūlikāṁ śyāmalāṁ\ntrilocana-kuṭumbinīṁ tripurasundarīm āśraye || 6 ||",
    padaccheda:
      "स्मरेत्, प्रथम-पुष्पिणीम्, रुधिर-बिन्दु-नील-अम्बराम्, गृहीत-मधु-पात्रिकाम्, मद-विघूर्ण-नेत्र-अञ्चलाम्, घन-स्तन-भर-उन्नताम्, गलित-चूलिकाम्, श्यामलाम्, त्रिलोचन-कुटुम्बिनीम्, त्रिपुर-सुन्दरीम्, आश्रये",
    anvaya:
      "प्रथमपुष्पिणीं, रुधिरबिन्दुनीलाम्बरां, गृहीतमधुपात्रिकां, मदविघूर्णनेत्राञ्चलां, घनस्तनभरोन्नतां, गलितचूलिकां, श्यामलां स्मरेत्; त्रिलोचनकुटुम्बिनीं त्रिपुरसुन्दरीम् आश्रये ।",
    bhashyaExtract:
      "विवरणम्: प्रथमोदितपुष्परूपां, रक्तबिन्दुयुक्तनीलवस्त्रां, आनन्दमधुपात्रहस्ताम्, आनन्दविघूर्णनेत्राञ्चलाम्, प्रगलितकेशचूडां, श्यामवर्णा त्रिपुरसुन्दरीं स्मरेत् आश्रयेच्च ।",
    englishTranslation:
      "One should contemplate Śyāmalā—ever in first bloom, clad in deep-blue silk flecked with crimson dots, holding the goblet of mystic honey-bliss, the corners of Her eyes swaying with joy, Her braid softly loosening—and I take refuge in Śrī Tripurasundarī, consort of three-eyed Śiva!",
    commentaryNotes:
      "Preserves traditional esoteric Rājaśyāmalā iconography denoting the ever-new creative fecundity (prathama-puṣpiṇī) and bliss-inebriation (ānanda-madhu) of Awareness.",
    bhashyas: T_BH(
      "tpsa-bh-6",
      "‘मधुपात्रिका’ इति स्वानुभवब्रह्मानन्दरसस्य प्रतीकात्मकं ध्यानम्।",
      "The goblet of mystic nectar represents drinking directly from the wellspring of inner bliss."
    ),
  },
  {
    id: "tpsa-7",
    number: "श्लोक ७",
    title: "सकुङ्कुमविलेपनामलकचुम्बिकस्तूरिकाम् — Dhyāna of Ambikā During Japa",
    mulaSanskrit:
      "सकुङ्कुमविलेपनामलकचुम्बिकस्तूरिकां\nसमन्दहसितेक्षणां सशरचापपाशाङ्कुशाम्।\nअशेषजनमोहिनीमरुणमाल्यभूषाम्बरां\nजपाकुसुमभासुरां जपविधौ स्मराम्यम्बिकाम्।।7।।",
    mulaIast:
      "sakuṅkuma-vilepanām alaka-cumbi-kastūrikāṁ\nsamanda-hasitekṣaṇāṁ saśara-cāpa-pāśāṅkuśām |\naśeṣa-jana-mohinīm aruṇa-mālya-bhūṣāmbarāṁ\njapā-kusuma-bhāsurāṁ japavidhau smarāmy ambikām || 7 ||",
    padaccheda:
      "स-कुङ्कुम-विलेपनाम्, अलक-चुम्बि-कस्तूरिकाम्, स-मन्द-हसित-ईक्षणाम्, स-शर-चाप-पाश-अङ्कुशाम्, अशेष-जन-मोहिनीम्, अरुण-माल्य-भूष-अम्बराम्, जपा-कुसुम-भासुराम्, जप-विधौ, स्मरामि, अम्बिकाम्",
    anvaya:
      "सकुङ्कुमविलेपनाम्, अलकचुम्बिकस्तूरिकां, समन्दहसितेक्षणां, सशरचापपाशाङ्कुशाम्, अशेषजनमोहिनीम्, अरुणमाल्यभूषाम्बरां, जपाकुसुमभासुराम् अम्बिकां जपविधौ स्मरामि ।",
    bhashyaExtract:
      "विवरणम्: कुङ्कुमलेपनां, केशस्पर्शिकस्तूरीतिलकां, मन्दस्मितदृष्टिं, बाण-धनुः-पाश-अङ्कुशधारिणीं, सर्वजनमनोमोहिनीम्, अरुणमाल्यालङ्कारवस्त्रां, जपापुष्पसदृशतेजस्विनीं ललिताम्बिकां जपकाले ध्यायामि ।",
    englishTranslation:
      "During japa I meditate upon Mother Ambikā—anointed with saffron, musk touching Her curling locks, Her eyes lit with a gentle smile, holding arrows, bow, noose, and goad, captivating every heart, robed and garlanded in crimson ornaments, radiant like the hibiscus blossom!",
    commentaryNotes:
      "One of the most widely chanted dhyāna-ślokas of Śrī Lalitā Tripurasundarī prior to japa across India.",
    bhashyas: T_BH(
      "tpsa-bh-7",
      "प्रसिद्धमिदं ललिताध्यानं बाणधनुःपाशाङ्कुशसमेतां चिच्छक्तिं जपविधौ हृदि प्रतिष्ठापयति।",
      "Establishes the iconic crimson four-armed Lalitā vividly in the heart during sacred mantra repetition."
    ),
  },
  {
    id: "tpsa-8",
    number: "श्लोक ८",
    title: "पुरंदरपुरन्ध्रिकाचिकुरबन्धसैरन्ध्रिकाम् — Empress Served by the Consorts of All Gods",
    mulaSanskrit:
      "पुरंदरपुरन्ध्रिकाचिकुरबन्धसैरन्ध्रिकां\nपितामहपतिव्रतापटुपटीरचर्चारताम्।\nमुकुन्दरमणीमणीलसदलंक्रियाकारिणीं\nभजामि भुवनाम्बिकां सुरवधूटिकाचेटिकाम्।।8।।",
    mulaIast:
      "purandara-purandhrikā-cikura-bandha-sairandhrikāṁ\npitāmaha-pativratā-paṭu-paṭīra-carcā-ratām |\nmukunda-ramaṇī-maṇī-lasad-alaṅkriyā-kāriṇīṁ\nbhajāmi bhuvanāmbikāṁ sura-vadhūṭikā-ceṭikām || 8 ||",
    padaccheda:
      "पुरंदर-पुरन्ध्रिका-चिकुर-बन्ध-सैरन्ध्रिकाम्, पितामह-पतिव्रता-पटु-पटीर-चर्चा-रताम्, मुकुन्द-रमणी-मणी-लसत्-अलंक्रिया-कारिणीम्, भजामि, भुवन-अम्बिकाम्, सुर-वधूटिका-चेटिकाम्",
    anvaya:
      "पुरंदरपुरन्ध्रिकाचिकुरबन्धसैरन्ध्रिकां, पितामहपतिव्रतापटुपटीरचर्चारतां, मुकुन्दरमणीमणीलसदलंक्रियाकारिणीं, सुरवधूटिकाचेटिकां भुवनाम्बिकां भजामि ।",
    bhashyaExtract:
      "विवरणम्: इन्द्राणी यस्याः केशबन्धने सखी (सैरन्ध्री), ब्रह्माणी सरस्वती चन्दनलेपनसेवायां रता, लक्ष्मीः मणिभूषणसज्जायां व्यापृता, अन्ये च देवस्त्रियः दासीवद् उपस्थिताः—तां भुवनाम्बिकां भजामि ॥\n\n" +
      TRIPURASUNDARYASTAKAM_COLOPHON,
    englishTranslation:
      "I worship Bhuvanāmbikā, Mother of the Worlds—whose tresses are braided by Indra's queen (Śacī) as her attendant, whose sandalwood paste is deftly applied by Brahmā's faithful consort (Sarasvatī), whose gleaming jeweled ornaments are arranged by Viṣṇu's beloved (Lakṣmī), and whom all celestial maidens gladly serve!",
    commentaryNotes:
      "Note the poetic compound style ('sairandhrikāṁ', 'ratām', 'kāriṇīṁ', 'ceṭikām' expressing bahuvrīhi possession: 'She who has Śacī as her hairdresser, Sarasvatī as her anointer, Lakṣmī as her jeweler, and celestial women as her attendants'). Preserves exact user orthography.",
    bhashyas: T_BH(
      "tpsa-bh-8",
      "शची-सरस्वती-लक्ष्मीणां सेवया समस्ताधिदैवतशक्तीनां पराशक्तिनिष्ठत्वं प्रतिपादितम्।",
      "All cosmic powers of heaven, wisdom, and abundance gladly wait upon the single Supreme Mother."
    ),
  },
];

export const TRIPURASUNDARYASTAKAM_GRANTHA: TextEntry = {
  id: "tripurasundaryastakam",
  title: "Tripurasundaryaṣṭakam",
  transliteratedTitle:
    "Tripurasundaryaṣṭakam (त्रिपुरसुन्दर्यष्टकम् — श्रीमच्छङ्करभगवत्पूज्यपादविरचितम्)",
  author: "Śrīmad Ādi Śaṅkarācārya (श्रीमच्छङ्करभगवत्पूज्यपादः)",
  century: "8th Century CE",
  school: "Advaita Vedānta (Kevalādvaita — Śaṅkara Paramparā)",
  paramparaId: "advaita",
  schoolTag: "Stotra / Aṣṭakam",
  foundationalText:
    "Eight-Verse Hymn to Śrī Tripurasundarī-Śyāmalā (8 Verses)",
  totalVersesOrSutras: "8 Classical Pṛthvī Ślokas",
  language: "Classical Philosophical Sanskrit (संस्कृतम्)",
  scriptStyle: "Pṛthvī Metre (17 syllables per pāda)",
  description:
    "Śrī Tripurasundaryaṣṭakam is a jewel-like eight-verse hymn in Pṛthvī metre attributed to Śrīmad Ādi Śaṅkarācārya, praising Mother Tripurasundarī (in Her musical Śyāmalā/Mātaṅgī and crimson Lalitā aspects) with the hypnotic refrain 'trilocana-kuṭumbinīṁ tripurasundarīm āśraye'. From the kadamba grove and golden vīṇā (vv. 1–3) through the six lotus-cakras and Śrīcakra (v. 4), Sage Mataṅga's sweet-spoken daughter (v. 5), the celebrated Lalitā japa-dhyāna (v. 7), and Her royal service by Śacī, Sarasvatī, and Lakṣmī (v. 8), it blends lyrical devotion with luminous Śrīvidyā-Advaita contemplation.",
  refutationsDet:
    "Exposes crookedness of mind ('kuṭila-citta-vidveṣiṇī', v. 5) and sectarian fragmentation among divine powers (v. 8).",
  supportsDet:
    "Simple sincere devotion, Śabdabrahman/vīṇā contemplation, six-cakra awareness, and Lalitā japa-dhyāna.",
  chapters: [
    {
      id: "tpsa-main",
      chapterTitle: "Tripurasundaryaṣṭakam (Complete — Verses 1–8)",
      chapterTitleSanskrit: "त्रिपुरसुन्दर्यष्टकम् (सम्पूर्णम् — श्लोकाः १–८)",
      summary:
        "All eight Pṛthvī stanzas taking refuge in Śrī Tripurasundarī-Śyāmalā, including the beloved Lalitā japa-dhyāna (v. 7).",
      verses: TRIPURASUNDARYASTAKAM_VERSES,
    },
  ],
};
