import { TextEntry, GranthaVerse } from "./types";

export const PANDURANGASTAKAM_COLOPHON =
  "इति श्रीमत्परमहंसपरिव्राजकाचार्यस्य श्रीगोविन्दभगवत्पूज्यपादशिष्यस्य श्रीमच्छङ्करभगवतः कृतौ श्रीपाण्डुरङ्गाष्टकं सम्पूर्णम् ॥";

const PA_BH = (id: string, mulaExtract: string, englishExplanation: string) => [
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

const mkPa = (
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
  id: `pndr-${n}`,
  number: `श्लोक ${devNum}`,
  title,
  mulaSanskrit,
  mulaIast,
  padaccheda,
  anvaya,
  bhashyaExtract,
  englishTranslation,
  commentaryNotes,
  bhashyas: PA_BH(`pndr-bh-${n}`, bhashyaExtract, commentaryNotes),
});

const rawVerses: GranthaVerse[] = [
  mkPa(
    1,
    "१",
    "महायोगपीठे तटे भीमरथ्या — Standing on the Bhīmā Bank for Puṇḍarīka",
    "महायोगपीठे तटे भीमरथ्या\nवरं पुण्डरीकाय दातुं मुनीन्द्रैः।\nसमागत्य तिष्ठन्तमानन्दकन्दं\nपरब्रह्मलिङ्गं भजे पाण्डुरङ्गम्।।1।।",
    "mahāyoga-pīṭhe taṭe bhīmarathyā\nvaraṁ puṇḍarīkāya dātuṁ munīndraiḥ |\nsamāgatya tiṣṭhantam ānanda-kandaṁ\nparabrahma-liṅgaṁ bhaje pāṇḍuraṅgam || 1 ||",
    "महा-योग-पीठे तटे भीमरथ्याः वरं पुण्डरीकाय दातुं मुनीन्द्रैः समागत्य तिष्ठन्तम् आनन्द-कन्दं पर-ब्रह्म-लिङ्गं भजे पाण्डुरङ्गम्",
    "भीमरथ्याः तटे महायोगपीठे मुनीन्द्रैः पुण्डरीकाय वरं दातुं समागत्य तिष्ठन्तम् आनन्दकन्दं परब्रह्मलिङ्गं पाण्डुरङ्गं भजे।",
    "On the great seat of yoga beside the banks of the Bhīmā (Bhīmarathī), arrived with the foremost sages to grant a boon to Puṇḍarīka and standing there as the very root of Bliss—I adore Pāṇḍuraṅga, the visible emblem of Supreme Brahman!",
    "विवरणम्: 'परब्रह्मलिङ्गम्' इति सगुणपाण्डुरङ्गमूर्तौ निर्गुणपरब्रह्मणः साक्षाद् अभिव्यक्तिः। भीमरथीतटे पुण्डरीकभक्तवत्सलतया स्थितः आनन्दकन्दो भगवान्।",
    "Opens in rippling Bhujaṅgaprayāta metre, immediately equating Viṭṭhala / Pāṇḍuraṅga of Paṇḍharpūr with Parabrahman ('parabrahma-liṅgaṁ'—visible sign/manifestation of Supreme Brahman). 'Bhīmarathī' is the sacred Bhīmā river."
  ),
  mkPa(
    2,
    "२",
    "तटिद्वाससं नीलमेघावभासम् — Radiant in Light, Standing Even-Footed on the Brick",
    "तटिद्वाससं नीलमेघावभासं\nरमामन्दिरं सुन्दरं चित्प्रकाशम्।\nवरं त्विष्टकायां समन्यस्तपादं\nपरब्रह्मलिङ्गं भजे पाण्डुरङ्गम्।।2।।",
    "taṭid-vāsasaṁ nīla-meghāvabhāsaṁ\nramā-mandiraṁ sundaraṁ cit-prakāśam |\nvaraṁ tv iṣṭakāyāṁ samanyasta-pādaṁ\nparabrahma-liṅgaṁ bhaje pāṇḍuraṅgam || 2 ||",
    "तटित्-वाससं नील-मेघ-अवभासं रमा-मन्दिरं सुन्दरं चित्-प्रकाशं वरं तु इष्टकायां समन्यस्त-पादं पर-ब्रह्म-लिङ्गं भजे पाण्डुरङ्गम्",
    "तटिद्वाससं नीलमेघावभासं रमामन्दिरं सुन्दरं चित्प्रकाशं वरं तु इष्टकायां समन्यस्तपादं परब्रह्मलिङ्गं पाण्डुरङ्गं भजे।",
    "Clad in lightning-bright yellow silk, gleaming like a dark rain-cloud, abode of Ramā (Lakṣmī), wondrously lovely, pure radiance of Consciousness (cit-prakāśa), standing with feet placed evenly upon the brick—I adore Pāṇḍuraṅga, the emblem of Supreme Brahman!",
    "विवरणम्: 'चित्प्रकाशम्' इति अद्वैतचिन्मात्रस्वरूपम्; पुण्डरीकदत्तायाम् इष्टकायां समपादेन स्थितं श्रीविट्ठलरूपम्।",
    "Captures the iconic Paṇḍharpūr posture: standing 'samanyasta-pāda' (feet even and together) upon the brick ('iṣṭakā') offered by Puṇḍarīka while he served his parents—yet glowing as 'cit-prakāśa', pure Consciousness."
  ),
  mkPa(
    3,
    "३",
    "प्रमाणं भवाब्धेरिदम् — Hands on Hips Measuring the Shallow Ocean of Saṁsāra",
    "प्रमाणं भवाब्धेरिदं मामकानां\nनितम्बः  कराभ्यां धृतो येन तस्मात्।\nविधातुर्वसत्यै धृतो नाभिकोशः\nपरब्रह्मलिङ्गं भजे पाण्डुरङ्गम्।।3।।",
    "pramāṇaṁ bhavābdher idaṁ māmakānāṁ\nnitambaḥ karābhyāṁ dhṛto yena tasmāt |\nvidhātur vasatyai dhṛto nābhi-kośaḥ\nparabrahma-liṅgaṁ bhaje pāṇḍuraṅgam || 3 ||",
    "प्रमाणं भव-अब्धेः इदं मामकानां नितम्बः कराभ्यां धृतः येन तस्मात् विधातुः वसत्यै धृतः नाभि-कोशः पर-ब्रह्म-लिङ्गं भजे पाण्डुरङ्गम्",
    "येन 'मामकानां भवाब्धेः इदं प्रमाणम्' इति तस्मात् कराभ्यां नितम्बः धृतः, विधातुः वसत्यै नाभिकोशः धृतः—तं परब्रह्मलिङ्गं पाण्डुरङ्गं भजे।",
    "Who holds His hips with both hands as if showing devotees, 'For those who are Mine, the ocean of saṁsāra is only waist-deep!'—and whose lotus navel holds the dwelling of Brahmā the Creator—I adore Pāṇḍuraṅga, the emblem of Supreme Brahman!",
    "विवरणम्: कटिबद्धहस्ततायाः अद्भुतं तात्पर्यम्—मद्भक्तानां भवसागरः केवलं कटिप्रमाण एव गम्भीरः इति अभयमुद्रा।",
    "One of the most beloved devotional interpretations in Indian poetry: Viṭṭhala's signature hands-on-hips pose silently reassures devotees that saṁsāra is only waist-deep for those who take refuge in Him! Preserves printed double space in 'नितम्बः  कराभ्यां'."
  ),
  mkPa(
    4,
    "४",
    "स्फुरत्कौस्तुभालंकृतम् — Kaustubha-Adorned, Auspicious & Peaceful",
    "स्फुरत्कौस्तुभालंकृतं कण्ठदेशे\nश्रिया जुष्टकेयूरकं श्रीनिवासम्।\nशिवं शन्तमीड्यं वरं लोकपालं\nपरब्रह्मलिङ्गं भजे पाण्डुरङ्गम्।।4।।",
    "sphurat-kaustubhālaṁkṛtaṁ kaṇṭha-deśe\nśriyā juṣṭa-keyūrakaṁ śrīnivāsam |\nśivaṁ śantam īḍyaṁ varaṁ lokapālaṁ\nparabrahma-liṅgaṁ bhaje pāṇḍuraṅgam || 4 ||",
    "स्फुरत्-कौस्तुभ-अलंकृतं कण्ठ-देशे श्रिया जुष्ट-केयूरकं श्री-निवासं शिवं शान्तम् ईड्यं वरं लोक-पालं पर-ब्रह्म-लिङ्गं भजे पाण्डुरङ्गम्",
    "कण्ठदेशे स्फुरत्कौस्तुभालंकृतं श्रिया जुष्टकेयूरकं श्रीनिवासं शिवं शान्तम् ईड्यं वरं लोकपालं परब्रह्मलिङ्गं पाण्डुरङ्गं भजे।",
    "Adorned at the throat with the gleaming Kaustubha gem, wearing armlets graced by Lakṣmī, the very abode of Śrī, auspicious (Śiva), serene, adorable, supreme Guardian of the worlds—I adore Pāṇḍuraṅga, the emblem of Supreme Brahman!",
    "विवरणम्: 'शिवं शान्तम्' इति माण्डूक्योपनिषत्पदस्मारकं निर्गुण-सगुणसमन्वयं दर्शयति।",
    "Subtly echoes Māṇḍūkya Upaniṣad's 'śāntaṁ śivam advaitam' alongside classical Viṣṇu ornamentation. Preserves printed 'शन्तमीड्यं' (standard: 'शान्तमीड्यं')."
  ),
  mkPa(
    5,
    "५",
    "शरच्चन्द्रबिम्बाननम् — Autumn-Moon Face & Gentle Smile",
    "शरञ्चन्द्रबिम्बाननं चारुहासं\nलसत्कुण्डलाक्रान्तगण्डस्थलान्तम्।\nजपारागबिम्बाधरं कञ्जनेत्रं\nपरब्रह्मलिङ्गं भजे पाण्डुरङ्गम्।।5।।",
    "śarañ-candra-bimbānanaṁ cāru-hāsaṁ\nlasat-kuṇḍalākrānta-gaṇḍa-sthalāntam |\njapārāga-bimbādharaṁ kañja-netraṁ\nparabrahma-liṅgaṁ bhaje pāṇḍuraṅgam || 5 ||",
    "शरत्-चन्द्र-बिम्ब-आननं चारु-हासं लसत्-कुण्डल-आक्रान्त-गण्ड-स्थल-अन्तं जपा-राग-बिम्ब-अधरं कञ्ज-नेत्रं पर-ब्रह्म-लिङ्गं भजे पाण्डुरङ्गम्",
    "शरच्चन्द्रबिम्बाननं चारुहासं लसत्कुण्डलाक्रान्तगण्डस्थलान्तं जपारागबिम्बाधरं कञ्जनेत्रं परब्रह्मलिङ्गं पाण्डुरङ्गं भजे।",
    "With face radiant as the full autumn moon, smiling gently, gleaming earrings framing the curving cheeks, lips glowing crimson like hibiscus and bimba fruit, and eyes like blooming lotuses—I adore Pāṇḍuraṅga, the emblem of Supreme Brahman!",
    "विवरणम्: शरदुपूर्णेन्दुवदाननस्य सौम्यप्रसन्नमुखस्य ध्यानेन चित्तप्रसादः जायते।",
    "Tender head-to-foot contemplation (keśādi-pāda / face-focus) soothing the mind into silent joy. Preserves printed 'शरञ्चन्द्रबिम्बाननं' (standard: 'शरच्चन्द्रबिम्बाननं')."
  ),
  mkPa(
    6,
    "६",
    "किरीटोज्ज्वलत्सर्वदिक् — Crown Illumining All Quarters & Peacock Crest",
    "किरीटोज्ज्वलत्सर्वदिक्प्रान्तभागं\nसुरैरर्चितं दिव्यरत्नैरनर्घैः।\nत्रिभङ्गाकृतिं बर्हमाल्यावतंसं\nपरब्रह्मलिङ्गं भजे पाण्डुरङ्गम्।।6।।",
    "kirīṭojjvalat-sarva-dik-prānta-bhāgaṁ\nsurair arcitaṁ divya-ratnair anarghaiḥ |\ntribhaṅgākṛtiṁ barha-mālyāvataṁsaṁ\nparabrahma-liṅgaṁ bhaje pāṇḍuraṅgam || 6 ||",
    "किरीट-उज्ज्वलत्-सर्व-दिक्-प्रान्त-भागं सुरैः अर्चितं दिव्य-रत्नैः अनर्घैः त्रि-भङ्ग-आकृतिं बर्ह-माल्य-अवतंसं पर-ब्रह्म-लिङ्गं भजे पाण्डुरङ्गम्",
    "किरीटोज्ज्वलत्सर्वदिक्प्रान्तभागं दिव्यरत्नैरनर्घैः सुरैरर्चितं त्रिभङ्गाकृतिं बर्हमाल्यावतंसं परब्रह्मलिङ्गं पाण्डुरङ्गं भजे।",
    "Whose glowing crown illumines every distant horizon, worshipped by the gods with priceless celestial gems, poised in graceful triple-bend charm (tribhaṅga) and crowned with garlands of peacock feathers—I adore Pāṇḍuraṅga, the emblem of Supreme Brahman!",
    "विवरणम्: सर्वा दिशः प्रद्योतयन्तं, देवपूजितं, मयूरपिञ्छावतंसं श्रीकृष्णस्वरूपं पाण्डुरङ्गं भजे।",
    "Links the majestic royal crown of Paṇḍharpūr Viṭṭhala (traditionally shaped like a Śivaliṅga-like crest) directly with Vṛndāvana's peacock-feathered Kṛṣṇa."
  ),
  mkPa(
    7,
    "७",
    "विभुं वेणुनादं चरन्तम् — The All-Pervading Flute-Player Among the Herds",
    "विभुं वेणुनादं चरन्तं दुरन्तं\nस्वयं लीलया गोपवेषं दधानम्।\nगवां बृन्दकानन्ददं चारुहासं\nपरब्रह्मलिङ्गं भजे पाण्डुरङ्गम्।।7।।",
    "vibhuṁ veṇu-nādaṁ carantaṁ durantaṁ\nsvayaṁ līlayā gopa-veṣaṁ dadhānam |\ngavāṁ bṛndakānandadaṁ cāru-hāsaṁ\nparabrahma-liṅgaṁ bhaje pāṇḍuraṅgam || 7 ||",
    "विभुं वेणु-नादं चरन्तं दुरन्तं स्वयं लीलया गोप-वेषं दधानं गवां वृन्दक-आनन्द-दं चारु-हासं पर-ब्रह्म-लिङ्गं भजे पाण्डुरङ्गम्",
    "वेणुनादं चरन्तं दुरन्तं स्वयं लीलया गोपवेषं दधानं गवां वृन्दकानन्ददं चारुहासं विभुं परब्रह्मलिङ्गं पाण्डुरङ्गं भजे।",
    "All-pervading yet limitless, roaming in sweet flute-melody, playfully assuming the guise of a cowherd of His own free will, bringing joy to the herds of cows with His gentle smile—I adore Pāṇḍuraṅga, the emblem of Supreme Brahman!",
    "विवरणम्: स्वतन्त्रमायया लीलया गोपवेषधारणं निर्गुणस्य विभोः सगुणसौन्दर्यम्।",
    "Celebrates divine freedom ('svayaṁ līlayā'): the Infinite chooses the humble dress of a cowherd to delight simple hearts. Preserves printed 'बृन्दकानन्ददं' (standard: 'वृन्दकानन्ददं')."
  ),
  mkPa(
    8,
    "८",
    "अजं रुक्मिणीप्राणसंजीवनम् — Supreme Abode, Kaivalya & Turīya",
    "अजं रुक्मिणीप्राणसंजीवनं तं\nपरं धाम कैवल्यमेकं तुरीयम्।\nप्रसन्नं प्रपन्नार्तिहं देवदेवं\nपरब्रह्मलिङ्गं भजे पाण्डुरङ्गम्।।8।।",
    "ajaṁ rukmiṇī-prāṇa-saṁjīvanaṁ taṁ\nparaṁ dhāma kaivalyam ekaṁ turīyam |\nprasannaṁ prapannārtihaṁ devadevaṁ\nparabrahma-liṅgaṁ bhaje pāṇḍuraṅgam || 8 ||",
    "अजं रुक्मिणी-प्राण-संजीवनं तं परं धाम कैवल्यम् एकं तुरीयं प्रसन्नं प्रपन्न-आर्ति-हं देव-देवं पर-ब्रह्म-लिङ्गं भजे पाण्डुरङ्गम्",
    "अजं रुक्मिणीप्राणसंजीवनं परं धाम कैवल्यम् एकं तुरीयं प्रसन्नं प्रपन्नार्तिहं देवदेवं तं परब्रह्मलिङ्गं पाण्डुरङ्गं भजे।",
    "Unborn, very life-breath of Rukmiṇī, Supreme Abode, the One absolute Kaivalya, the Fourth state (Turīya), ever gracious, remover of sorrow from those who surrender, God of gods—I adore Pāṇḍuraṅga, the emblem of Supreme Brahman!",
    "विवरणम्: 'कैवल्यमेकं तुरीयम्' इति माण्डूक्योपनिषत्प्रतिपादितं परमाद्वैततत्त्वं रुक्मिणीप्राणसंजीवने पाण्डुरङ्गे प्रतिष्ठितम्।",
    "Crowning metaphysical peak uniting 'rukmiṇī-prāṇa-saṁjīvanam' with Māṇḍūkya Upaniṣad's ultimate terms: 'paraṁ dhāma', 'kaivalyam', 'ekam', and 'turīyam'."
  ),
  mkPa(
    9,
    "९",
    "स्तवं पाण्डुरङ्गस्य — Phalaśruti: Crossing Saṁsāra to Hari's Eternal Abode",
    "स्तवं पाण्डुरङ्गस्य वै पुण्यदं ये\nपठन्त्येकचित्तेन भक्त्या च नित्यम्।\nभवाम्भोनिधिं ते वितीर्त्वान्तकाले\nहरेरालयं शाश्वतं प्राप्नुवन्ति।।9।।",
    "stavaṁ pāṇḍuraṅgasya vai puṇyadaṁ ye\npaṭhanty eka-cittena bhaktyā ca nityam |\nbhavāmbhonidhiṁ te vitīrtvānta-kāle\nharer ālayaṁ śāśvataṁ prāpnuvanti || 9 ||",
    "स्तवं पाण्डुरङ्गस्य वै पुण्य-दं ये पठन्ति एक-चित्तेन भक्त्या च नित्यं भव-अम्भोनिधिं ते वितीर्य अन्त-काले हरेः आलयं शाश्वतं प्राप्नुवन्ति",
    "ये नित्यम् एकचित्तेन भक्त्या च पुण्यदं पाण्डुरङ्गस्य स्तवं पठन्ति, ते भवाम्भोनिधिं वितीर्य अन्तकाले हरेः शाश्वतम् आलयं प्राप्नुवन्ति।",
    "Those who daily recite this merit-bestowing hymn to Pāṇḍuraṅga with single-pointed mind and devotion cross over the ocean of worldly existence and, at life's close, attain the eternal abode of Hari!",
    "विवरणम्: एकचित्तभक्त्या नित्यपाठे भवसागरतारणं शाश्वतहरिधामप्राप्तिश्च फलश्रुतिः।",
    "Warm phalaśruti emphasizing both single-pointedness ('eka-cittena') and devotion ('bhaktyā'). Preserves printed 'वितीर्त्वान्तकाले' (standard: 'वितीर्यान्तकाले')."
  ),
];

export const PANDURANGASTAKAM_VERSES: GranthaVerse[] = rawVerses.map((v, idx) =>
  idx === rawVerses.length - 1
    ? { ...v, bhashyaExtract: `${v.bhashyaExtract}\n\n${PANDURANGASTAKAM_COLOPHON}` }
    : v
);

export const PANDURANGASTAKAM_GRANTHA: TextEntry = {
  id: "pandurangastakam",
  title: "Pāṇḍuraṅgāṣṭakam",
  transliteratedTitle:
    "Pāṇḍuraṅgāṣṭakam (पाण्डुरङ्गाष्टकम् — श्रीमच्छङ्करभगवत्पूज्यपादविरचितम्)",
  author: "Śrīmad Ādi Śaṅkarācārya (श्रीमच्छङ्करभगवत्पूज्यपादः)",
  century: "8th Century CE",
  school: "Advaita Vedānta (Kevalādvaita — Śaṅkara Paramparā)",
  paramparaId: "advaita",
  schoolTag: "Stotra / Aṣṭakam",
  foundationalText:
    "Classic Eight-Verse Bhujaṅgaprayāta Hymn (+ Phalaśruti) Adoring Śrī Pāṇḍuraṅga / Viṭṭhala as 'Parabrahma-Liṅgam'",
  totalVersesOrSutras: "9 Classical Ślokas (8 + Phalaśruti, Bhujaṅgaprayāta)",
  language: "Classical Philosophical Sanskrit (संस्कृतम्)",
  scriptStyle: "Bhujaṅgaprayāta Metre (Refrain: 'parabrahma-liṅgaṁ bhaje pāṇḍuraṅgam')",
  description:
    "Śrī Pāṇḍuraṅgāṣṭakam is a radiant eight-verse hymn (+ phalaśruti) in the lilting Bhujaṅgaprayāta metre traditionally attributed to Śrīmad Ādi Śaṅkarācārya. Every stanza ends with the unforgettable refrain 'parabrahma-liṅgaṁ bhaje pāṇḍuraṅgam' ('I adore Pāṇḍuraṅga, the visible emblem of Supreme Brahman!'). Standing on Puṇḍarīka's brick beside the Bhīmā river (vv. 1–2), holding His hips to assure devotees that saṁsāra is only waist-deep (v. 3), serene and Kaustubha-adorned (vv. 4–6), playing the cowherd's flute (v. 7), and shining as the One Kaivalya and Turīya (v. 8), Pāṇḍuraṅga unites the devotional heart of Paṇḍharpūr with the highest peaks of Advaita Vedānta.",
  refutationsDet:
    "Dispels the fear that saṁsāra is impossibly deep, showing through the Lord's waist-deep gesture that grace overcomes worldly bondage.",
  supportsDet:
    "Advaita-bhakti synthesis identifying Śrī Pāṇḍuraṅga / Viṭṭhala with Parabrahman, cit-prakāśa, Kaivalya, and Turīya.",
  chapters: [
    {
      id: "pndr-ch1",
      chapterTitle: "Pāṇḍuraṅgāṣṭakam — Complete Hymn (Verses 1–9)",
      chapterTitleSanskrit: "पाण्डुरङ्गाष्टकम् — सम्पूर्णम् (श्लोकाः १–९)",
      summary:
        "Complete 8-verse hymn plus phalaśruti in Bhujaṅgaprayāta metre adoring Śrī Pāṇḍuraṅga of Paṇḍharpūr as the visible emblem of Supreme Brahman.",
      verses: PANDURANGASTAKAM_VERSES,
    },
  ],
};
