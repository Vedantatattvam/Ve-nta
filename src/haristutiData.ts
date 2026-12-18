import { TextEntry, GranthaVerse } from "./types";

export const HARISTUTI_COLOPHON =
  "इति श्रीमत्परमहंसपरिव्राजकाचार्यस्य श्रीगोविन्दभगवत्पूज्यपादशिष्यस्य श्रीमच्छङ्करभगवतः कृतौ श्रीहरिस्तुतिः (हरिमीडेस्तोत्रम्) सम्पूर्णा ॥";

const HS_BH = (id: string, mulaExtract: string, englishExplanation: string) => [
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

const mkHs = (
  n: number,
  devNum: string,
  title: string,
  mulaSanskrit: string,
  mulaIast: string,
  englishTranslation: string,
  bhashyaExtract: string,
  commentaryNotes: string
): GranthaVerse => ({
  id: `hrst-${n}`,
  number: `श्लोक ${devNum}`,
  title,
  mulaSanskrit,
  mulaIast,
  padaccheda: mulaSanskrit.replace(/\n/g, " ").replace(/।।\d+।?।?/g, "").replace(/[।,]/g, "").trim(),
  anvaya: mulaSanskrit.replace(/\n/g, " ").replace(/।।\d+।?।?/g, "।").trim(),
  bhashyaExtract,
  englishTranslation,
  commentaryNotes,
  bhashyas: HS_BH(`hrst-bh-${n}`, bhashyaExtract, commentaryNotes),
});

const rawVerses: GranthaVerse[] = [
  mkHs(1, "१", "स्तोष्ये भक्त्या विष्णुम् — Praising Hari, Destroyer of Saṁsāra's Darkness",
    "स्तोष्ये भक्त्या विष्णुमनादिं जगदादिं\nयस्मिन्नेतत्संसृतिचक्त्रं भ्रमतीत्थम्।\nयस्मिन्दृष्टे नश्यति तत्संसृतिचक्रं\nतं संसारध्वान्तविनाशं हरिमीडे।।1।।",
    "stoṣye bhaktyā viṣṇum anādiṁ jagad-ādiṁ\nyasminn etat saṁsṛti-cakraṁ bhramatīttham |\nyasmin dṛṣṭe naśyati tat saṁsṛti-cakraṁ\ntaṁ saṁsāra-dhvānta-vināśaṁ harim īḍe || 1 ||",
    "With devotion I praise Viṣṇu, beginningless yet origin of the universe—in whom this wheel of saṁsāra revolves, and upon seeing whom that very wheel vanishes! I praise that Hari, destroyer of the darkness of worldly existence!",
    "विवरणम्: यस्मिन् भ्रमत् संसारचक्रं यस्य साक्षात्कारात् नश्यति, तं अज्ञानध्वान्तनाशकं हरिं स्तौमि।",
    "Celebrated opening of Haristuti (Harimīḍe stotram) in Praharṣiṇī-like/Mattamayūra cadence. Preserves printed 'संसृतिचक्त्रं' (standard: 'संसृतिचक्रं')."
  ),
  mkHs(2, "२", "यस्यैकांशात् — From a Single Fraction Arises the Cosmos",
    "यस्यैकांशादित्थमशेषं जगदेत-\nत्प्रादुर्भूतं येन पिनद्धं पुनरित्थम्।\nयेन व्याप्तं येन विबुद्धं सुखदुःखै-\nस्तं संसारध्वान्तविनाशं हरिमीडे।।2।।",
    "yasyaikāṁśād ittham aśeṣaṁ jagad eta-\nt prādurbhūtaṁ yena pinaddhaṁ punar ittham |\nyena vyāptaṁ yena vibuddhaṁ sukha-duḥkhai-\ns taṁ saṁsāra-dhvānta-vināśaṁ harim īḍe || 2 ||",
    "From a single fraction of whom this entire universe emerged, by whom it is held together, pervaded, and awakened to experience joy and sorrow—I praise that Hari, destroyer of saṁsāra's darkness!",
    "विवरणम्: एकांशात् सृष्टं व्याप्तं सुखदुःखविबुद्धं च जगत् यस्य लीला, तं हरिमीडे।",
    "Echoes Bhagavad Gītā 10.42 ('viṣṭabhyāham idaṁ kṛtsnam ekāṁśena sthito jagat') and Puruṣasūkta."
  ),
  mkHs(3, "३", "सर्वज्ञो यो यश्च हि सर्वः — All-Knowing, All-Being & Unmanifest",
    "सर्वज्ञो यो यश्च हि सर्वः सकलो यो\nयश्चानन्दोऽनन्तगुणो यो गुणधामा।\nयश्चाव्यक्तो व्यस्तसमस्तः सदसद्य-\nस्तं संसारध्वान्तविनाशं हरिमीडे।।3।।",
    "sarvajño yo yaś ca hi sarvaḥ sakalo yo\nyaś cānando 'nanta-guṇo yo guṇa-dhāmā |\nyaś cāvyakto vyasta-samastaḥ sad-asad ya-\ns taṁ saṁsāra-dhvānta-vināśaṁ harim īḍe || 3 ||",
    "Who is all-knowing, all-being, whole and blissful, infinite in auspicious qualities and their very abode; unmanifest yet manifested in part and whole, both being and non-being—I praise that Hari, destroyer of saṁsāra's darkness!",
    "विवरणम्: सर्वज्ञ-सर्व-आनन्द-अनन्तगुण-अव्यक्त-सदसदात्मकं हरिमीडे।",
    "Encompasses both saguṇa fullness ('ananta-guṇa') and nirguṇa transcendence ('avyakta')."
  ),
  mkHs(4, "४", "यस्मादन्यन्नास्ति — Beyond Knower, Knowledge & Known",
    "यस्मादन्यन्नास्त्यपि नैवं परमार्थं\nदृश्यादन्यो निर्विषयज्ञानमयत्वात्।\nज्ञातृज्ञानज्ञेयविहीनोऽपि सदा ज्ञ-\nस्तं संसारध्वान्तविनाशं हरिमीडे।।4।।",
    "yasmād anyan nāsty api naivaṁ paramārthaṁ\ndṛśyād anyo nirviṣaya-jñānamayatvāt |\njñātṛ-jñāna-jñeya-vihīno 'pi sadā jña-\ns taṁ saṁsāra-dhvānta-vināśaṁ harim īḍe || 4 ||",
    "In ultimate reality nothing exists apart from whom; distinct from every object because He is pure objectless Awareness; free of the triad of knower, knowing, and known, yet ever the Knower—I praise that Hari, destroyer of saṁsāra's darkness!",
    "विवरणम्: त्रिपुटीरहितोऽपि नित्यचैतन्यरूपः निर्विषयज्ञानमयः यः, तं हरिमीडे।",
    "Core Advaita epistemology distinguishing pure awareness ('nirviṣaya-jñāna') from empirical tripuṭī."
  ),
  mkHs(5, "५", "आचार्येभ्यो लब्धसुसूक्ष्म — Known Through Guru, Dispassion & Devotion",
    "आचार्येभ्यो लब्धसुसूक्ष्माच्युततत्त्वा\nवैराग्येणाभ्यासबलाञ्चैव द्रढिम्ना।\nभक्त्यैकाग्र्यध्यानपरा यं विदुरीशं\nतं संसारध्वान्तविनाशं हरिमीडे।।5।।",
    "ācāryebhyo labdha-susūkṣmācyuta-tattvā\nvairāgyeṇābhyāsa-balāc caiva draḍhimnā |\nbhaktyaikāgrya-dhyāna-parā yaṁ vidur īśaṁ\ntaṁ saṁsāra-dhvānta-vināśaṁ harim īḍe || 5 ||",
    "Whom seekers know as the Supreme Lord after receiving the subtlest truth of the Imperishable from their teachers, standing firm through dispassion and steady practice, absorbed in devotion and one-pointed meditation—I praise that Hari!",
    "विवरणम्: गुरुमुखात् तत्त्वं लब्ध्वा वैराग्याभ्यासभक्तिध्यानैः विदितम् ईशं हरिमीडे।",
    "Unites the Gītā's twin pillars (abhyāsa-vairāgya, BG 6.35) with guru-kṛpā and bhakti. Preserves printed 'अभ्यासबलाञ्चैव'."
  ),
  mkHs(6, "६", "प्राणानायम्योमिति — Dissolving the Mind Into Oṁ",
    "प्राणानायम्योमिति चित्तं हृदि रुध्वा\nनान्यत्स्मृत्वा तत्पुनरत्रैव विलाप्य।\nक्षीणे चित्ते भादृशिरस्मीति विदुर्यं\nतं संसारध्वान्तविनाशं हरिमीडे।।6।।",
    "prāṇān āyamyom iti cittaṁ hṛdi ruddhvā\nnānyat smṛtvā tat punar atraiva vilāpya |\nkṣīṇe citte bhādṛśir asmīti vidur yaṁ\ntaṁ saṁsāra-dhvānta-vināśaṁ harim īḍe || 6 ||",
    "Restraining the breath, holding the mind in the heart with 'Oṁ', thinking of nothing else, and dissolving even that thought therein—when the mind subsides, they realize 'I am pure light-awareness!' I praise that Hari!",
    "विवरणम्: प्राणायामेन चित्तं प्रणवे निरुध्य लये सति 'भादृशिरस्मि' इति विदितं हरिमीडे।",
    "Concise blueprint of praṇava-dhyāna culminating in mano-laya ('kṣīṇe citte'). Preserves printed 'रुध्वा' (standard: 'रुद्ध्वा')."
  ),
  mkHs(7, "७", "यं ब्रह्माख्यं देवमनन्यं — The Non-Dual Brahman in the Heart",
    "यं ब्रह्माख्यं देवमनन्यं परिपूर्णं\nहृत्स्थं भक्तैर्लभ्यमजं सूक्ष्ममतर्क्यम्।\nध्यात्वात्मस्थं ब्रह्मविदो यं विदुरीशं\nतं संसारध्वान्तविनाशं हरिमीडे।।7।।",
    "yaṁ brahmākhyaṁ devam ananyaṁ paripūrṇaṁ\nhṛtsthaṁ bhaktair labhyam ajaṁ sūkṣmam atarkyam |\ndhyātvātmasthaṁ brahmavido yaṁ vidur īśaṁ\ntaṁ saṁsāra-dhvānta-vināśaṁ harim īḍe || 7 ||",
    "Whom knowers of Brahman realize as the Lord abiding in the Self—called Brahman, peerless, full, dwelling in the heart, reached by devotees, unborn, subtle, and beyond logic—I praise that Hari!",
    "विवरणम्: परिपूर्णं सूक्ष्ममतर्क्यं भक्तलभ्यं हृत्स्थं ब्रह्माख्यमीशं हरिमीडे।",
    "Identifies Lord Hari directly with Paripūrṇa Brahman abiding in the heart-cave."
  ),
  mkHs(8, "८", "मात्रातीतं स्वात्मविकास — Beyond Measure & Known Objects",
    "मात्रातीतं स्वात्मविकासात्मविबोधं\nज्ञेयातीतं ज्ञानमयं हृद्युपलभ्य।\nभावग्राह्यानन्दमनन्यं च विदुर्यं\nतं संसारध्वान्तविनाशं हरिमीडे।।8।।",
    "mātrātītaṁ svātma-vikāsātma-vibodhaṁ\njñeyātītaṁ jñānamayaṁ hṛdy upalabhya |\nbhāva-grāhyānandam ananyaṁ ca vidur yaṁ\ntaṁ saṁsāra-dhvānta-vināśaṁ harim īḍe || 8 ||",
    "Realizing in the heart that peerless Bliss grasped by pure inner stillness—beyond measure and beyond all known objects, pure knowledge blossoming as Self-awakening—I praise that Hari!",
    "विवरणम्: मात्राज्ञेयातीतं स्वात्मविबोधरूपं भावग्राह्यानन्दं हरिमीडे।",
    "'Bhāva-grāhya' echoes BG 8.22/Śruti: realized solely through pure undivided bhāva (devotion/being)."
  ),
  mkHs(9, "९", "यद्यद्वेद्यं वस्तुसतत्त्वं — Positive Vedānta: All Is Brahman",
    "यद्यद्वेद्यं वस्तुसतत्त्वं विषयाख्यं\nतत्तद्ब्रह्मैवेति विदित्वा तदहं च।\nध्यायन्त्येवं यं सनकाद्या मुनयोऽजं\nतं संसारध्वान्तविनाशं हरिमीडे।।9।।",
    "yadyad vedyaṁ vastu-satattvaṁ viṣayākhyaṁ\ntat tad brahmaiveti viditvā tad ahaṁ ca |\ndhyāyanty evaṁ yaṁ sanakādyā munayo 'jaṁ\ntaṁ saṁsāra-dhvānta-vināśaṁ harim īḍe || 9 ||",
    "Knowing that every perceived reality called an object is Brahman alone—and 'I am That'—sages like Sanaka meditate thus upon the Unborn! I praise that Hari, destroyer of saṁsāra's darkness!",
    "विवरणम्: सर्वं खल्विदं ब्रह्म अहं च तदस्मि इति अन्वयविचारेण सनकादिभिर्ध्यातं हरिमीडे।",
    "Complements v. 10: here the positive (anvaya) method—'all that exists is Brahman and I am That'."
  ),
  mkHs(10, "१०", "यद्यद्वेद्यं तत्तदहं नेति — Neti Neti: Via Negativa",
    "यद्यद्वेद्यं तत्तदहं नेति विहाय\nस्वात्मज्योतिर्ज्ञानमानन्दमवाप्य।\nतस्मिन्नस्मीत्यात्मविदो यं विदुरीशं\nतं संसारध्वान्तविनाशं हरिमीडे।।10।।",
    "yadyad vedyaṁ tat tad ahaṁ neti vihāya\nsvātma-jyotir jñānam ānandam avāpya |\ntasminn asmīty ātmavido yaṁ vidur īśaṁ\ntaṁ saṁsāra-dhvānta-vināśaṁ harim īḍe || 10 ||",
    "Rejecting every knowable object with 'I am not that', attaining the self-luminous Knowledge-Bliss of the Self, and knowing 'I abide in Him'—I praise that Hari, destroyer of saṁsāra's darkness!",
    "विवरणम्: दृश्यं 'नाहम्' इति व्यतिरेकमुखेन त्यक्त्वा स्वात्मज्योतिः प्राप्तम् ईशं हरिमीडे।",
    "The negative (vyatireka / neti-neti) method paired immediately with v. 9's positive realization."
  ),
  mkHs(11, "११", "हित्वाहित्वा दृश्यमशेषं — Entering Pure Sky-Like Awareness",
    "हित्वाहित्वा दृश्यमशेषं सविकल्पं\nमत्वा शिष्टं भादृशिमात्रं गगनाभम्।\nत्यक्त्वा देहं यं प्रविशन्त्यच्युतभक्ता-\nस्तं संसारध्वान्तिविनाशं हरिमीडे।।11।।",
    "hitvā hitvā dṛśyam aśeṣaṁ savikalpaṁ\nmatvā śiṣṭaṁ bhā-dṛśi-mātraṁ gaganābham |\ntyaktvā dehaṁ yaṁ praviśanty acyuta-bhaktā-\ns taṁ saṁsāra-dhvānta-vināśaṁ harim īḍe || 11 ||",
    "Discarding again and again every conceptual object, recognizing the remainder as pure sky-like Light-Witness alone, devotees of Acyuta enter Him upon leaving the body—I praise that Hari!",
    "विवरणम्: सविकल्पं दृश्यं हित्वा गगनाभं दृशिमात्रमवशिष्टं प्राप्य अच्युतभक्ताः यं प्रविशन्ति तं हरिमीडे।",
    "Distills dṛg-dṛśya-viveka into a single stanza. Preserves printed 'संसारध्वान्तिविनाशं' (refrain standard: 'संसारध्वान्तविनाशं')."
  ),
  mkHs(12, "१२", "सर्वत्रास्ते सर्वशरीरी — The Inner Controller (Antaryāmin)",
    "सर्वत्रास्ते सर्वशरीरी न च सर्वः\nसर्वं वेत्त्येवेह न यं वेत्ति च सर्वः।\nसर्वत्रान्तर्यामितयेत्थं यमयन्य-\nस्तं संसारध्वान्तविनाशं हरिमीडे।।12।।",
    "sarvatrāste sarva-śarīrī na ca sarvaḥ\nsarvaṁ vetty eveha na yaṁ vetti ca sarvaḥ |\nsarvatrāntaryāmitayetthaṁ yamayan ya-\ns taṁ saṁsāra-dhvānta-vināśaṁ harim īḍe || 12 ||",
    "Dwelling everywhere with all beings as His body yet distinct from all; knowing all yet unknown to all; governing from within as the Antaryāmin—I praise that Hari, destroyer of saṁsāra's darkness!",
    "विवरणम्: बृहदारण्यकोक्तमन्तर्यामिब्राह्मणम् (3.7) संक्षिपन् हरिमीडे।",
    "Classic condensation of the Antaryāmi-brāhmaṇa (Bṛhadāraṇyaka Upaniṣad 3.7)."
  ),
  mkHs(13, "१३", "सर्वं दृष्ट्वा स्वात्मनि — Seeing All in the Self & Self in All",
    "सर्वं दृष्ट्वा स्वात्मनि युक्त्या जगदेत-\nद्दृष्ट्वात्मानं चैवमजं सर्वजनेषु।\nसर्वात्मैकोऽस्मीति विदुर्यं जनहृत्स्थं\nतं संसारध्वान्तविनाशं हरिमीडे।।13।।",
    "sarvaṁ dṛṣṭvā svātmani yuktyā jagad eta-\nd dṛṣṭvātmānaṁ caivam ajaṁ sarva-janeṣu |\nsarvātmaiko 'smīti vidur yaṁ jana-hṛtsthaṁ\ntaṁ saṁsāra-dhvānta-vināśaṁ harim īḍe || 13 ||",
    "Seeing this entire world within the Self through inquiry, and seeing the unborn Self within all beings, the wise know 'I am the one Self of all'—I praise that Hari dwelling in every heart!",
    "विवरणम्: ईशावास्योक्तं (6) सर्वभूतेषु आत्मदर्शनम् आह।",
    "Echoes Īśāvāsya Upaniṣad 6 and Bhagavad Gītā 6.29 ('sarva-bhūta-stham ātmānam')."
  ),
  mkHs(14, "१४", "सर्वत्रैकः पश्यति — The One Witness Behind All Senses",
    "सर्वत्रैकः पश्यति जिघ्रत्यथ भुङ्क्ते\nस्प्रष्टा श्रोता बुध्यति चेत्याहुरिमं यम्।\nसाक्षी चास्ते कर्तुषु पश्यन्निति चान्ये\nतं संसारध्वान्तविनाशं हरिमीडे।।14।।",
    "sarvatraikaḥ paśyati jighraty atha bhuṅkte\nspraṣṭā śrotā budhyati cety āhur imaṁ yam |\nsākṣī cāste kartuṣu paśyann iti cānye\ntaṁ saṁsāra-dhvānta-vināśaṁ harim īḍe || 14 ||",
    "Some call Him the one Seer, Smeller, Taster, Toucher, Hearer, and Knower everywhere; others describe Him as the serene Witness observing all doers—I praise that Hari, destroyer of saṁsāra's darkness!",
    "विवरणम्: इन्द्रियव्यापारेषु एकं सन्तं, कर्मसु साक्षिभूतं च हरिमीडे।",
    "Bridges empirical perception with detached sākṣī-caitanya."
  ),
  mkHs(15, "१५", "पश्यञ्श्रृण्वन्नत्र — Animating the Body as the Knower",
    "पश्यञ्श्रृण्वन्नत्र विजानन्रसयन्सं-\nजिघ्रद्बिभ्रद्देहमिमं जीवतयेत्थम्।\nइत्यात्मानं यं विदुरीशं विषयज्ञं\nतं संसारध्वान्तविनाशं हरिमीडे।।15।।",
    "paśyañ śṛṇvann atra vijānan rasayan sa-\nñjighrad bibhrad deham imaṁ jīvatayettham |\nity ātmānaṁ yaṁ vidur īśaṁ viṣayajñaṁ\ntaṁ saṁsāra-dhvānta-vināśaṁ harim īḍe || 15 ||",
    "Seeing, hearing, knowing, tasting, smelling, and sustaining this body under the guise of the jīva—the wise recognize that very Self as the Supreme Lord knowing all objects! I praise that Hari!",
    "विवरणम्: जीवत्वेन देहं बिभ्राणं परमात्मानमेव विषयज्ञमीशं विदुः।",
    "Echoes Kena and Bṛhadāraṇyaka teachings on the Self animating all sense-faculties. Preserves printed 'पश्यञ्श्रृण्वन्नत्र'."
  ),
  mkHs(16, "१६", "जाग्रद्दृष्ट्वा स्थूल — Witness of Waking, Dream, Sleep & Turīya",
    "जाग्रद्दृष्ट्वा स्थूलपदार्थानथ मायां\nदृष्ट्वा स्वप्नेऽथापि सुषुप्तौ सुखनिद्राम्।\nइत्यात्मानं वीक्ष्य मुदास्ते च तुरीये\nतं संसारध्वान्तविनाशं हरिमीडे।।16।।",
    "jāgrad dṛṣṭvā sthūla-padārthān atha māyāṁ\ndṛṣṭvā svapne 'thāpi suṣuptau sukha-nidrām |\nity ātmānaṁ vīkṣya mudāste ca turīye\ntaṁ saṁsāra-dhvānta-vināśaṁ harim īḍe || 16 ||",
    "Beholding gross objects in waking, dream-māyā in sleep, and peaceful bliss in deep slumber—recognizing the Self thus, the sage abides joyfully in the Fourth (Turīya)! I praise that Hari!",
    "विवरणम्: अवस्थात्रयसाक्षित्वेन माण्डूक्योक्तं तुरीयं पश्यन्तं हरिमीडे।",
    "Compact summary of Māṇḍūkya Upaniṣad's four states (jāgrat, svapna, suṣupti, turīya)."
  ),
  mkHs(17, "१७", "पश्यञ्शुद्धोऽप्यक्षर — The Pure Crystal Appearing Varied",
    "पश्यञ्शुद्धोऽप्यक्षर एको गुणभेदो-\nन्नानाकारान्स्फाटिकवद्भाति विचित्रः।\nभिन्नश्छिन्नश्चायमजः कर्मफलैर्य-\nस्तं संसारध्वान्तविनाशं हरिमीडे।।17।।",
    "paśyañ śuddho 'py akṣara eko guṇa-bhedā-\nn nānākārān sphāṭikavad bhāti vicitraḥ |\nbhinnaś chinnaś cāyam ajaḥ karma-phalair ya-\ns taṁ saṁsāra-dhvānta-vināśaṁ harim īḍe || 17 ||",
    "Though one, pure, and imperishable, like a clear crystal He appears variously colored through differences of guṇas—seeming divided and bound by the fruits of karma though ever unborn! I praise that Hari!",
    "विवरणम्: स्फटिकमणिन्यायेन उपाधिभेदात् नानाकारो भासमानः शुद्धः अक्षरः हरिः।",
    "Classic Advaita crystal analogy (sphaṭika-nyāya) illustrating upādhi-based appearance. Preserves printed 'गुणभेदो-न्नानाकारान्' (standard: 'गुणभेदा-न्नानाकारान्')."
  ),
  mkHs(18, "१८", "ब्रह्मा विष्णू रूद्रहुताशौ — One Reality Called by Many Names",
    "ब्रह्मा विष्णू रूद्रहुताशौ रविचन्द्रा-\nविन्द्रो वायुर्यज्ञ इतीत्थं परिकल्प्य।\nएकं सन्तं यं बहुधाहुर्मतिभेदा-\nत्तं संसारध्वान्तविनाशं हरिमीडे।।18।।",
    "brahmā viṣṇū rudra-hutāśau ravi-candrā-\nv indro vāyur yajña itītthaṁ parikalpya |\nekaṁ santaṁ yaṁ bahudhāhur mati-bhedā-\nt taṁ saṁsāra-dhvānta-vināśaṁ harim īḍe || 18 ||",
    "Imagining Him as Brahmā, Viṣṇu, Rudra, Fire, Sun, Moon, Indra, Wind, or Sacrifice, minds differ and call the One Reality by many names—I praise that Hari, destroyer of saṁsāra's darkness!",
    "विवरणम्: 'एकं सद् विप्रा बहुधा वदन्ति' (ऋ. 1.164.46) इति श्रुतिसारं प्रतिपादयति।",
    "Directly echoes Ṛgveda 1.164.46 ('ekaṁ sad viprā bahudhā vadanti'). Preserves printed 'रूद्रहुताशौ' (standard: 'रुद्रहुताशौ')."
  ),
  mkHs(19, "१९", "सत्यं ज्ञानं शुद्धमनन्तं — Varuṇa's Teaching to Bhṛgu",
    "सत्यं ज्ञानं शुद्धमनन्तं व्यतिरिक्तं\nशान्तं गूढं निष्कलमानन्दमनन्यम्।\nइत्याहादौ यं वरुणोऽसौ भृगवेऽजं\nतं संसारध्वान्तविनाशं हरिमीडे।।19।।",
    "satyaṁ jñānaṁ śuddham anantaṁ vyatiriktaṁ\nśāntaṁ gūḍhaṁ niṣkalam ānandam ananyam |\nity āhādau yaṁ varuṇo 'sau bhṛgave 'jaṁ\ntaṁ saṁsāra-dhvānta-vināśaṁ harim īḍe || 19 ||",
    "Truth, Knowledge, Pure, Infinite, Transcendent, Peaceful, Hidden, Partless, Peerless Bliss—thus Varuṇa of old taught the Unborn to Bhṛgu! I praise that Hari, destroyer of saṁsāra's darkness!",
    "विवरणम्: तैत्तिरीयोपनिषदीय-भृगुवल्लीप्रतिपादितं ब्रह्मस्वरूपम् आह।",
    "Summarizes the Bhṛgu-vallī opening of Taittirīya Upaniṣad (3.1)."
  ),
  mkHs(20, "२०", "कोशानेतान्पञ्च रसादीन् — Transcending the Five Sheaths",
    "कोशानेतान्पञ्च रसादीनतिहाय\nब्रह्मास्मीति स्वात्मनि निश्चित्य दृशिस्थम्।\nपित्रा शिष्टो वेद भृगुर्यं यजुरन्ते\nतं संसारध्वान्तविनाशं हरिमीडे।।20।।",
    "kośān etān pañca rasādīn atihāya\nbrahmāsmīti svātmani niścitya dṛśistham |\npitrā śiṣṭo veda bhṛgur yaṁ yajur-ante\ntaṁ saṁsāra-dhvānta-vināśaṁ harim īḍe || 20 ||",
    "Passing beyond all five sheaths beginning with food, ascertaining in his own Self 'I am Brahman, the Witness', Bhṛgu—taught by his father—realized Him at the close of the Yajurveda! I praise that Hari!",
    "विवरणम्: अन्नमयादिपञ्चकोशान् अतिक्रम्य भृगुणा विदितं तं हरिमीडे।",
    "Continues the Taittirīya Upaniṣad Bhṛgu-vallī journey (pañcakośa-viveka)."
  ),
  mkHs(21, "२१", "येनाविष्टो यस्य च शक्त्या — Empowered by Whom the Kṣetrajña Acts",
    "येनाविष्टो यस्य च शक्त्या यदधीनः\nक्षेत्रज्ञोऽयं कारयिता जन्तुषु कर्तुः।\nकर्ता भोक्त्तात्मात्र हि यच्छक्त्यधिरूढ-\nस्तं संसारध्वान्तविनाशं हरिमीडे।।21।।",
    "yenāviṣṭo yasya ca śaktyā yad-adhīnaḥ\nkṣetrajño 'yaṁ kārayitā jantuṣu kartuḥ |\nkartā bhoktātmātra hi yac-chakty-adhirūḍha-\ns taṁ saṁsāra-dhvānta-vināśaṁ harim īḍe || 21 ||",
    "Indwelt by whom, powered by whose energy, and dependent on whom the field-knower moves beings and acts as doer and enjoyer—I praise that Hari, destroyer of saṁsāra's darkness!",
    "विवरणम्: यस्य शक्त्यधीनः क्षेत्रज्ञः कर्तृत्वभोक्तृत्वे लभते तं हरिमीडे।",
    "Echoes Bhagavad Gītā Ch. 13 (kṣetra-kṣetrajña). Preserves printed 'भोक्त्तात्मात्र'."
  ),
  mkHs(22, "२२", "सृष्ट्वा सर्वं स्वात्मतयैव — Entering His Own Creation",
    "सृष्ट्वा सर्वं स्वात्मतयैवेत्थमतर्क्यं\nव्याप्याथान्तः कृत्स्नमिदं सृष्टमशेषम्।\nसञ्च त्यञ्चाभूत्परमात्मा स य एक-\nस्तं संसारध्वान्तविनाशं हरिमीडे।।22।।",
    "sṛṣṭvā sarvaṁ svātmatayaivettham atarkyaṁ\nvyāpyāthāntaḥ kṛtsnam idaṁ sṛṣṭam aśeṣam |\nsac ca tyac cābhūt paramātmā sa ya eka-\ns taṁ saṁsāra-dhvānta-vināśaṁ harim īḍe || 22 ||",
    "Having created all this unthinkable cosmos as His own Self and entered wholly into it, that one Supreme Self became both the manifest and the beyond—I praise that Hari!",
    "विवरणम्: 'तत्सृष्ट्वा तदेवानुप्राविशत्... सच्च त्यच्चाभवत्' (तै. उ. 2.6) इति श्रुतिमनुसरति।",
    "Quotes Taittirīya Upaniṣad 2.6.1 ('sac ca tyac cābhavat'). Preserves printed 'सञ्च त्यञ्चाभूत्'."
  ),
  mkHs(23, "२३", "वेदान्तैश्चाध्यात्मिकशास्त्रैः — Attested by Vedānta, Purāṇas & Tantras",
    "वेदान्तैश्चाध्यात्मिकशास्त्रैश्च पुराणैः\nशास्त्रैश्चान्यैः सात्त्वततन्त्रैश्च यमीशम्।\nदृष्ट्वाथान्तश्चेतसि बुद्ध्वा विविशुर्यं\nतं संसारध्वान्तविनासं हरिमीडे।।23।।",
    "vedāntaiś cādhyātmika-śāstraiś ca purāṇaiḥ\nśāstraiś cānyaiḥ sāttvata-tantraiś ca yam īśam |\ndṛṣṭvāthāntaś cetasi buddhvā viviśur yaṁ\ntaṁ saṁsāra-dhvānta-vināśaṁ harim īḍe || 23 ||",
    "Whom seekers discover and enter within the heart through Vedānta, spiritual treatises, Purāṇas, and other scriptures including the Sāttvata Tantras—I praise that Hari!",
    "विवरणम्: वेदान्त-पुराण-सात्त्वततन्त्रैः अन्तः साक्षात्कृतं हरिमीडे।",
    "Notable catholicity embracing Upaniṣads, Purāṇas, and Pāñcarātra/Sāttvata Tantras. Preserves printed 'विनासं' (refrain standard: 'विनाशं')."
  ),
  mkHs(24, "२४", "श्रद्धाभक्तिध्यानशमाद्यैः — Faith & Calmness Unlock Him Swiftly",
    "श्रद्धाभक्तिध्यानशमाद्यैर्यतमानै-\nर्ज्ञातुं शक्यो देव इहैवाशु य ईशः।\nदुर्विज्ञेयो जन्मशतैश्चापि विना तै-\nस्तं संसारध्वान्तविनाशं हरिमीडे।।24।।",
    "śraddhā-bhakti-dhyāna-śamādyair yatamānai-\nr jñātuṁ śakyo deva ihaivāśu ya īśaḥ |\ndurvijñeyo janma-śataiś cāpi vinā tai-\ns taṁ saṁsāra-dhvānta-vināśaṁ harim īḍe || 24 ||",
    "Swiftly knowable right here by strivers armed with faith, devotion, meditation, and serenity—yet impossible to know even in a hundred births without them! I praise that Hari!",
    "विवरणम्: श्रद्धाभक्तिध्यानशमादिसाधनैः इहैव लभ्यं, तद्विना जन्मशतैरपि दुर्लभं हरिमीडे।",
    "Practical Advaita guidance echoing Kaivalya Up. 1.2."
  ),
  mkHs(25, "२५", "यस्यातर्क्यं स्वात्मविभूतेः — Like Waves Non-Different From the Ocean",
    "यस्यातर्क्यं स्वात्मविभूतेः परमार्थं\nसर्वं खल्वित्यत्र निरुक्तं श्रुतिविद्भिः।\nतज्जातित्वादब्धितरङ्गाभमभिन्नं\nतं संसारध्वान्तविनाशं हरिमीडे।।25।।",
    "yasyātarkyaṁ svātma-vibhūteḥ paramārthaṁ\nsarvaṁ khalv ity atra niruktaṁ śruti-vidbhiḥ |\ntaj-jātitvād abdhi-taraṅgābham abhinnaṁ\ntaṁ saṁsāra-dhvānta-vināśaṁ harim īḍe || 25 ||",
    "Whose unthinkable supreme glory the knowers of Śruti proclaim as 'All this is indeed Brahman'—non-different from Him as waves are from the ocean! I praise that Hari!",
    "विवरणम्: 'सर्वं खल्विदं ब्रह्म' (छा. उ. 3.14.1) इति श्रुतिमब्धितरङ्गन्यायेन दर्शयति।",
    "Combines Chāndogya 3.14.1 with the beloved ocean-wave simile (samudra-taraṅga-nyāya)."
  ),
  mkHs(26, "२६", "दृष्ट्वा गीतास्वक्षरतत्त्वं — Realized Through the Bhagavad Gītā",
    "दृष्ट्वा गीतास्वक्षरतत्त्वं विधिनाजं\nभक्त्या गुर्व्या लभ्य हृदिस्थं दृशिमात्रम्।\nध्यात्वा तस्मिन्नस्म्यहमित्यत्र विदुर्यं\nतं संसारध्वान्तविनाशं हरिमीडे।।26।।",
    "dṛṣṭvā gītāsv akṣara-tattvaṁ vidhinājaṁ\nbhaktyā gurvyā labhya hṛdisthaṁ dṛśi-mātram |\ndhyātvā tasminn asmy aham ity atra vidur yaṁ\ntaṁ saṁsāra-dhvānta-vināśaṁ harim īḍe || 26 ||",
    "Seeing the unborn imperishable Truth properly in the Gītā, finding the pure Witness inside the heart through deep devotion, and meditating 'I am in Him'—I praise that Hari!",
    "विवरणम्: गीतोक्तम् अक्षरतत्त्वं हृदिस्थं दृशिमात्रं भक्त्या विदितं हरिमीडे।",
    "Directly celebrates the Bhagavad Gītā's akṣara-tattva (BG Ch. 8 & 15)."
  ),
  mkHs(27, "२७", "क्षेत्रज्ञत्वं प्राप्य विभुः — One Moon Reflected in Many Waters",
    "क्षेत्रज्ञत्वं प्राप्य विभुः पञ्चमुखैर्यो\nभुङ्क्तेऽजस्रं भोग्यपदार्थान्प्रकृतिस्थः।\nक्षेत्रे क्षेत्रेऽप्स्विन्दुवदेको बहुधास्ते\nतं संसारध्वान्तविनाशं हरिमीडे।।27।।",
    "kṣetrajñatvaṁ prāpya vibhuḥ pañca-mukhair yo\nbhuṅkte 'jasraṁ bhogya-padārthān prakṛtisthaḥ |\nkṣetre kṣetre 'psv induvad eko bahudhāste\ntaṁ saṁsāra-dhvānta-vināśaṁ harim īḍe || 27 ||",
    "Assuming the role of knower-of-the-field, abiding in nature and tasting sense-objects through five channels, yet one appearing manifold in each body like the single moon in many pools—I praise that Hari!",
    "विवरणम्: जलाशयेषु एकचन्द्रप्रतिबिम्बन्यायेन बहुक्षेत्रेष्वाभासमानं हरिमीडे।",
    "Classic pratibimba-vāda simile (one moon reflected in many vessels of water)."
  ),
  mkHs(28, "२८", "युक्त्यालोड्य व्यासवचांसि — Churning Vyāsa's Words: 'I Am He'",
    "युक्त्यालोड्य व्यासवचांस्यत्र हि लभ्यः\nक्षेत्रक्षेत्रज्ञान्तरविद्भिः पुरुषाख्यः।\nयोऽहं सोऽसौ सोऽस्म्यहमेवेति विदुर्यं\nतं संसारध्वान्तविनाशं हरिमीडे।।28।।",
    "yuktyāloḍya vyāsa-vacāṁsy atra hi labhyaḥ\nkṣetra-kṣetrajñāntara-vidbhiḥ puruṣākhyaḥ |\nyo 'haṁ so 'sau so 'smy aham eveti vidur yaṁ\ntaṁ saṁsāra-dhvānta-vināśaṁ harim īḍe || 28 ||",
    "Churning Vyāsa's words with reasoned inquiry, knowers of the distinction between field and field-knower realize Him called Puruṣa: 'What I am, He is; He indeed am I!' I praise that Hari!",
    "विवरणम्: व्यासवाक्यानि आलोच्य 'योऽहं सोऽसौ सोऽस्म्यहम्' इति विदितं हरिमीडे।",
    "Echoes the non-dual identity mantra 'so 'ham' distilled from the Brahmasūtras & Mahābhārata."
  ),
  mkHs(29, "२९", "एकीकृत्यानेकशरीरस्थम् — Merged in Him, No More Rebirth",
    "एकीकृत्यानेकशरीरस्थमिमं ज्ञं\nयं विज्ञायेहैव स एवाशु भवन्ति।\nयस्मल्ँलीना नेह पुनर्जन्म लभन्ते\nतं संसारध्वान्तविनाशं हरिमीडे।।29।।",
    "ekīkṛtyāneka-śarīrastham imaṁ jñaṁ\nyaṁ vijñāyehaiva sa evāśu bhavanti |\nyasmal līnā neha punar janma labhante\ntaṁ saṁsāra-dhvānta-vināśaṁ harim īḍe || 29 ||",
    "Unifying this Knower present across countless bodies, realizing whom seekers swiftly become Him even here, and dissolved in whom they are never reborn—I praise that Hari!",
    "विवरणम्: नानादेहस्थं ज्ञं एकीकृत्य विज्ञाय पुनर्जन्मरहितानां गन्तव्यं हरिमीडे।",
    "Preserves exact printed anunāsika sandhi 'यस्मल्ँलीना' (standard: 'यस्मिल् लीनाः' / 'यस्माल्लीनाः')."
  ),
  mkHs(30, "३०", "द्वन्द्वैकत्वं यञ्च मधुब्राह्मण — The Madhu-Brāhmaṇa Synthesis",
    "द्वन्द्वैकत्वं यञ्च मधुब्राह्मणवाक्यैः\nकृत्वा शक्रोपासनमासाद्य विभूत्या।\nयोऽस्रौ सोऽहं सोऽस्म्यहमेवेति विदुर्यं\nतं संसारध्वान्तविनाशं हरिमीडे।।30।।",
    "dvandvaikatvaṁ yañ ca madhu-brāhmaṇa-vākyaiḥ\nkṛtvā śakropāsanam āsādya vibhūtyā |\nyo 'sau so 'haṁ so 'smy aham eveti vidur yaṁ\ntaṁ saṁsāra-dhvānta-vināśaṁ harim īḍe || 30 ||",
    "Uniting all pairs by the Madhu-Brāhmaṇa teachings (Bṛhadāraṇyaka 2.5) and realizing 'He who is there is I; He indeed am I!'—I praise that Hari, destroyer of saṁsāra's darkness!",
    "विवरणम्: मधुब्राह्मणवाक्यैः द्वन्द्वैकत्वं कृत्वा 'योऽसौ सोऽहम्' इति विदितं हरिमीडे।",
    "Summarizes the cosmic interdependence teachings of Bṛhadāraṇyaka's Madhu-Brāhmaṇa. Preserves printed 'योऽस्रौ' (standard: 'योऽसौ')."
  ),
  mkHs(31, "३१", "योऽयं देहे चेष्टयिता — One Power in the Body and in the Sun",
    "योऽयं देहे चेष्टयितान्तःकरणस्थः\nसूर्ये चासौ तापयिता सोऽस्म्यहमेव।\nइत्यात्मैक्योपासनया यं विदुरीशं\nतं संसारध्वान्तविनाशं हरिमीडे।।31।।",
    "yo 'yaṁ dehe ceṣṭayitāntaḥkaraṇasthaḥ\nsūrye cāsau tāpayitā so 'smy aham eva |\nity ātmaikyopāsanayā yaṁ vidur īśaṁ\ntaṁ saṁsāra-dhvānta-vināśaṁ harim īḍe || 31 ||",
    "'He who moves this body from within the inner organ, and He who shines and warms in the sun—that very one am I!' Knowing thus through oneness-meditation—I praise that Hari!",
    "विवरणम्: 'स यश्चायं पुरुषे यश्चासावादित्ये स एकः' (तै. उ. 2.8) इति ऐक्यध्यानम् आह।",
    "Directly echoes Taittirīya 2.8.1 and Īśāvāsya 16 ('yo 'sāv asau puruṣaḥ so 'ham asmi')."
  ),
  mkHs(32, "३२", "विज्ञानांशो यस्य सतः — The Light Illumining the Intellect",
    "विज्ञानांशो यस्य सतः शक्त्यधिरूढो\nबुद्धिर्बुध्यत्यत्र बहिर्बोध्यपदार्थान्।\nनैवान्तःस्थं बुध्यति यं बोधयितारं\nतं संसारध्वान्तविनाशं हरिमीडे।।32।।",
    "vijñānāṁśo yasya sataḥ śakty-adhirūḍho\nbuddhir budhyaty atra bahir bodhya-padārthān |\nnaivāntaḥsthaṁ budhyati yaṁ bodhayitāraṁ\ntaṁ saṁsāra-dhvānta-vināśaṁ harim īḍe || 32 ||",
    "Mounted on whose power the intellect knows external objects—yet cannot grasp the inner Illuminator who makes it know! I praise that Hari, destroyer of saṁsāra's darkness!",
    "विवरणम्: केनोपनिषदुक्तं 'यन्मनसा न मनुते येनाहुर्मनो मतम्' इति बोधयितारं हरिमीडे।",
    "Classic Kena Upaniṣad 1.5–6 & Bṛhadāraṇyaka 3.4.2 epistemology (the knower cannot be objectified)."
  ),
  mkHs(33, "३३", "कोऽयं देहे देव इतीत्थं — Who Is This Shining Being in the Body?",
    "कोऽयं देहे देव इतीत्थं सुविचार्य\nज्ञाता श्रोता मन्तयिता चैष हि देवः।\nइत्यालोच्य ज्ञाशं इहास्मीति विदुर्यं\nतं संसारध्वान्तविनाशं हरिमीडे।।33।।",
    "ko 'yaṁ dehe deva itītthaṁ suvicārya\njñātā śrotā mantayitā caiṣa hi devaḥ |\nity ālocya jñāṁśa ihāsmīti vidur yaṁ\ntaṁ saṁsāra-dhvānta-vināśaṁ harim īḍe || 33 ||",
    "Inquiring carefully 'Who is this shining one inside the body?' and realizing 'He is the Knower, Hearer, and Thinker—I am that ray of Consciousness here!'—I praise that Hari!",
    "विवरणम्: देहस्थं ज्ञाताश्रोतामन्तयितारं देवं विचार्य 'ज्ञांशोऽस्मि' इति विदितं हरिमीडे।",
    "Clear ātmavicāra inquiry. Preserves printed 'ज्ञाशं' (standard: 'ज्ञांशः')."
  ),
  mkHs(34, "३४", "को ह्येवान्यादात्मनि न स्यात् — Who Could Live Without This Bliss?",
    "को ह्येवान्यादात्मनि न स्यादयमेष\nह्येवानन्दः प्राणिति चापानिति चेति।\nइत्यस्तित्वं वक्त्युपपत्त्या श्रुतिरेषा\nतं संसारध्वान्तविनाशं हरिमीडे।।34।।",
    "ko hy evānyād ātmani na syād ayam eṣa\nhy evānandaḥ prāṇiti cāpāniti ceti |\nity astitvaṁ vakty upapattyā śrutir eṣā\ntaṁ saṁsāra-dhvānta-vināśaṁ harim īḍe || 34 ||",
    "'Who indeed could breathe in or out if this Bliss were not present in the Self?'—thus Śruti proves His reality by living experience! I praise that Hari, destroyer of saṁsāra's darkness!",
    "विवरणम्: 'को ह्येवान्यात् कः प्राण्यात् यदेष आकाश आनन्दो न स्यात्' (तै. उ. 2.7.1) इति श्रुतिप्रमाणमाह।",
    "Direct echo of Taittirīya Upaniṣad 2.7.1 proving the existence of Ānanda-Brahman."
  ),
  mkHs(35, "३५", "प्राणो वाहं वाक्छ्रवणादीनि — Discriminating Beyond Prāṇa, Senses & Mind",
    "प्राणो वाहं वाक्छ्रवणादीनि मनो वा\nबुद्धिर्वाहं व्यस्त उताहोऽपि समस्तः।\nइत्यालोच्य ज्ञप्तिरिहास्मीति विदुर्यं\nतं संसारध्वान्तविनाशं हरिमीडे।।35।।",
    "prāṇo vāhaṁ vāk-śravaṇādīni mano vā\nbuddhir vāhaṁ vyasta utāho 'pi samastaḥ |\nity ālocya jñaptir ihāsmīti vidur yaṁ\ntaṁ saṁsāra-dhvānta-vināśaṁ harim īḍe || 35 ||",
    "'Am I breath, speech, hearing, mind, or intellect—separately or all combined?' Examining thus, the wise realize 'I am pure Consciousness (jñapti) here!'—I praise that Hari!",
    "विवरणम्: प्राणेन्द्रियमनोबुद्धिभ्यः विवेच्य 'ज्ञप्तिरस्मि' इति विदितं हरिमीडे।",
    "Echoes the famed 'ko 'ham' self-inquiry method of Advaita Vedānta."
  ),
  mkHs(36, "३६", "नाहं प्राणो नैव शरीरं — I Am Neither Prāṇa, Body, Mind Nor Ego",
    "नाहं प्राणो नैव शरीरं न मनोऽहं\nनाहं बुद्धिर्नाहमहंकारधियौ च।\nयोऽत्र ज्ञांशः सोऽस्म्यहमेवेति विदुर्यं\nतं संसारध्वान्तविनाशं हरिमीडे।।36।।",
    "nāhaṁ prāṇo naiva śarīraṁ na mano 'haṁ\nnāhaṁ buddhir nāham ahaṅkāra-dhiyau ca |\nyo 'tra jñāṁśaḥ so 'smy aham eveti vidur yaṁ\ntaṁ saṁsāra-dhvānta-vināśaṁ harim īḍe || 36 ||",
    "'I am not breath, not body, not mind, not intellect, nor ego-sense! That spark of pure Awareness within—that alone am I!' I praise that Hari, destroyer of saṁsāra's darkness!",
    "विवरणम्: अनात्मनिवृत्तिपूर्वकं शुद्धचैतन्यात्मनिष्ठां (निर्वाणषट्कवत्) स्पष्टयति।",
    "Directly parallels Śrī Śaṅkara's Nirvāṇaṣaṭkam ('mano buddhy-ahaṅkāra-cittāni nāham')."
  ),
  mkHs(37, "३७", "सत्तामात्रं केवलविज्ञान — Tat Tvam Asi: The Father's Teaching",
    "सत्तामात्रं केवलविज्ञानमजं स-\nत्सूक्ष्मं नित्यं तत्त्वमसीत्यात्मसुताय।\nसाम्नामन्ते प्राह पिता यं विभुमाद्यं\nतं संसारध्वान्तविनाशं हरिमीडे।।37।।",
    "sattā-mātraṁ kevala-vijñānam ajaṁ sa-\nt sūkṣmaṁ nityaṁ tat tvam asīty ātma-sutāya |\nsāmnām ante prāha pitā yaṁ vibhum ādyaṁ\ntaṁ saṁsāra-dhvānta-vināśaṁ harim īḍe || 37 ||",
    "Pure Existence alone, undivided Consciousness, unborn, subtle, eternal—whom the father taught his son at the close of the Sāmaveda saying 'Tat Tvam Asi!' (Thou art That!)—I praise that Hari!",
    "विवरणम्: छान्दोग्योपनिषत्सु (6.8.7) उद्दालकेन श्वेतकेतवे उपदिष्टं 'तत्त्वमसि' महावाक्यं स्मारयति।",
    "Cites the Chāndogya mahāvākya 'Tat Tvam Asi' spoken by Uddālaka Āruṇi to Śvetaketu."
  ),
  mkHs(38, "३८", "मूर्तामूर्ते पूर्वमपोह्य — Neti Neti in Samādhi",
    "मूर्तामूर्ते पूर्वमहोह्याथ समाधौ\nदृश्यं सर्वं नेति च नेतीति विहाय।\nचैतन्यांशे स्वात्मनि सन्तं च विदुर्यं\nतं संसारध्वान्तविनाशं हरिमीडे।।38।।",
    "mūrtāmūrte pūrvam apohyātha samādhau\ndṛśyaṁ sarvaṁ neti ca netīti vihāya |\ncaitanyāṁśe svātmani santaṁ ca vidur yaṁ\ntaṁ saṁsāra-dhvānta-vināśaṁ harim īḍe || 38 ||",
    "Setting aside both formed and formless, discarding all seen things in samādhi with 'not this, not this', and discovering Him abiding in pure Consciousness within the Self—I praise that Hari!",
    "विवरणम्: बृहदारण्यकोक्तं (2.3.6) 'अथात आदेशो नेति नेति' इति समाधिनिष्ठाम् आह।",
    "Summarizes Bṛhadāraṇyaka 2.3.1–6. Preserves printed 'पूर्वमहोह्याथ' (standard: 'पूर्वमपोह्याथ')."
  ),
  mkHs(39, "३९", "ओत प्रोतं यत्र च सर्वं — The Imperishable Woven Through All",
    "ओत प्रोतं यत्र च सर्वं गगनान्तं\nयोऽस्थूलानण्वादिषु सिद्धोऽक्षरसंज्ञः।\nज्ञातातोऽन्यो नेत्युपलभ्यो न च वेद्य-\nस्तं संसारध्वान्तविनाशं हरिमीडे।।39।।",
    "ota-protaṁ yatra ca sarvaṁ gaganāntaṁ\nyo 'sthūlānaṇvādiṣu siddho 'kṣara-saṁjñaḥ |\njñātāto 'nyo nety upalabhyo na ca vedya-\ns taṁ saṁsāra-dhvānta-vināśaṁ harim īḍe || 39 ||",
    "In whom all things up to sky are woven warp and woof; known as the Imperishable ('not gross, not subtle...'); not an object to be seen, for there is no other knower besides Him—I praise that Hari!",
    "विवरणम्: गार्गीब्राह्मणोक्तम् (बृ. उ. 3.8.8) 'अस्थूलमनणु' इति अक्षरतत्त्वं वदति।",
    "Summarizes Yājñavalkya's celebrated dialogue with Gārgī (Bṛhadāraṇyaka 3.8.7–11)."
  ),
  mkHs(40, "४०", "तावत्सर्वं सत्यमिवाभाति — Illusion Vanishes Upon Seeing Him",
    "तावत्सर्वं सत्यमिवाभाति यदेत-\nद्यावत्सोऽस्मीत्यात्मनि यो ज्ञो न हि दृष्टः।\nदृष्टे यस्मिन्सर्वमसत्यं भवतीदं\nतं संसारध्वान्तविनाशं हरिमीडे।।40।।",
    "tāvat sarvaṁ satyam ivābhāti yad eta-\nd yāvat so 'smīty ātmani yo jño na hi dṛṣṭaḥ |\ndṛṣṭe yasmin sarvam asatyaṁ bhavatīdaṁ\ntaṁ saṁsāra-dhvānta-vināśaṁ harim īḍe || 40 ||",
    "All this appears real only so long as the Knower within is not realized as 'I am He'; once He is seen, all this multiplicity melts away as unreal! I praise that Hari!",
    "विवरणम्: आत्मसाक्षात्कारे मिथ्याभूतप्रपञ्चस्य बाधः भवति इति अद्वैतनिर्णयः।",
    "Crystallizes the Advaita doctrine of mithyātva-bādha (sublation of appearance upon Self-knowledge)."
  ),
  mkHs(41, "४१", "रागामुक्तं लोहयुतं हेम — Gold Purified in the Fire of Knowledge",
    "रागामुक्तं लोहयुतं हेम यथाग्नौ\nयोगाष्टाङ्गैरूज्ज्वलितज्ञानमयाग्नौ।\nदग्धात्मानं ज्ञं परिशिष्टं च विदुर्यं\nतं संसारध्वान्तविनाशं हरिमीडे।।41।।",
    "rāgā-muktaṁ loha-yutaṁ hema yathāgnau\nyogāṣṭāṅgair ujjvalita-jñānamayāgnau |\ndagdhātmānaṁ jñaṁ pariśiṣṭaṁ ca vidur yaṁ\ntaṁ saṁsāra-dhvānta-vināśaṁ harim īḍe || 41 ||",
    "As gold alloyed with base metal is freed of dross in fire, so when impurities burn in the fire of knowledge kindled by eight-limbed yoga, only the pure Knower remains! I praise that Hari!",
    "विवरणम्: अष्टाङ्गयोगप्रदीप्तज्ञानाग्नौ मलदग्धे परिशिष्टं शुद्धज्ञं हरिमीडे।",
    "Vivid metallurgical simile uniting Pātañjala yoga and jñāna-niṣṭhā. Preserves printed 'रागामुक्तं' (variant: 'रागानुक्तं')."
  ),
  mkHs(42, "४२", "यं विज्ञानज्योतिषमाद्यं — Primal Light in the Heart",
    "यं विज्ञानज्योतिषमाद्यं सुविभान्तं\nहृद्यर्केन्द्वग्न्योकसमीड्यं तटिदाभम्।\nभक्त्याराध्येहैव विशन्त्यात्मनि सन्तं\nतं संसारध्वान्तविनाशं हरिमीडे।।42।।",
    "yaṁ vijñāna-jyotiṣam ādyaṁ suvibhāntaṁ\nhṛdy arkendv-agny-okasam īḍyaṁ taṭid-ābham |\nbhaktyārādhyehaiva viśanty ātmani santaṁ\ntaṁ saṁsāra-dhvānta-vināśaṁ harim īḍe || 42 ||",
    "Worshipping with devotion that Primal Light of Consciousness—shining bright as lightning inside the heart, dwelling in sun, moon, and fire—seekers enter Him abiding in the Self right here! I praise that Hari!",
    "विवरणम्: हृत्स्थं विज्ञानज्योतिः भक्त्याराध्य इहैव आत्मनि विशन्ति यं, तं हरिमीडे।",
    "Affirming jīvanmukti: 'ihaiva viśanty ātmani santam'—realization occurs right here in this very life."
  ),
  mkHs(43, "४३", "पायाद्भक्तं स्वात्मनि सन्तं — Closing Prayer of the One Self",
    "पायाद्भक्तं स्वात्मनि सन्तं पुरुषं यो\nभक्त्या स्तौतीत्याङ्गिरसं विष्णुरिमं माम्।\nइत्यात्मानं स्वात्मनि संहृत्य सदैक-\nस्तं संसारध्वान्तविनाशं हरिमीडे।।43।।",
    "pāyād bhaktaṁ svātmani santaṁ puruṣaṁ yo\nbhaktyā stautīty āṅgirasaṁ viṣṇur imaṁ mām |\nity ātmānaṁ svātmani saṁhṛtya sadaika-\ns taṁ saṁsāra-dhvānta-vināśaṁ harim īḍe || 43 ||",
    "'May Viṣṇu protect me, His devotee praising with love the Indwelling Puruṣa within my own Self!'—thus gathering the Self silently into the one Self forever, I praise that Hari, destroyer of saṁsāra's darkness!",
    "विवरणम्: भक्तं स्वात्मनि संहृत्य सदैकरूपं तिष्ठन्तं हरिमीडे इति समाप्तिः।",
    "Concluding stanza resolving even the duality of praiser and praised back into the One Self ('ātmānaṁ svātmani saṁhṛtya sadaikaḥ')."
  ),
];

export const HARISTUTI_VERSES: GranthaVerse[] = rawVerses.map((v, idx) =>
  idx === rawVerses.length - 1
    ? { ...v, bhashyaExtract: `${v.bhashyaExtract}\n\n${HARISTUTI_COLOPHON}` }
    : v
);

export const HARISTUTI_GRANTHA: TextEntry = {
  id: "haristuti",
  title: "Haristutiḥ (Harimīḍe Stotram)",
  transliteratedTitle:
    "Haristutiḥ / Harimīḍe Stotram (हरिस्तुतिः — श्रीमच्छङ्करभगवत्पूज्यपादविरचितम्)",
  author: "Śrīmad Ādi Śaṅkarācārya (श्रीमच्छङ्करभगवत्पूज्यपादः)",
  century: "8th Century CE",
  school: "Advaita Vedānta (Kevalādvaita — Śaṅkara Paramparā)",
  paramparaId: "advaita",
  schoolTag: "Stotra / Vedānta-Stuti",
  foundationalText:
    "43-Verse Advaita Master-Hymn Distilling the Principal Upaniṣads & Bhagavad Gītā (Refrain: 'taṁ saṁsāra-dhvānta-vināśaṁ harim īḍe')",
  totalVersesOrSutras: "43 Classical Ślokas (2 Parts)",
  language: "Classical Philosophical Sanskrit (संस्कृतम्)",
  scriptStyle: "Rhythmic Classical Metre (Refrain: 'तं संसारध्वान्तविनाशं हरिमीडे')",
  description:
    "Śrī Haristutiḥ (also celebrated as the Harimīḍe Stotram, 43 verses) is one of Śrīmad Ādi Śaṅkarācārya's grandest philosophical hymns. Each stanza culminates in the unforgettable refrain 'taṁ saṁsāra-dhvānta-vināśaṁ harim īḍe' ('I praise that Hari, destroyer of saṁsāra's darkness'). Across two lucid parts, it systematically distills the entire Upaniṣadic canon: objectless Awareness and praṇava-dhyāna (vv. 4–6), positive and negative inquiry (vv. 9–10), the Antaryāmin (v. 12), the four states of Māṇḍūkya (v. 16), Taittirīya's Bhṛgu-vallī and pañcakośa-viveka (vv. 19–22), Chāndogya's 'Sarvaṁ khalv idam' and 'Tat Tvam Asi' (vv. 25, 37), Bṛhadāraṇyaka's Madhu-Brāhmaṇa and Gārgī dialogue (vv. 30, 38–39), and the final dissolution of praiser and praised into the One Self (v. 43).",
  refutationsDet:
    "Refutes empirical tripuṭī absolutism (v. 4), body-mind-ego identification (vv. 35–36), sectarian deity division (v. 18), and ultimate reality of multiplicity (v. 40).",
  supportsDet:
    "Pure Advaita realization of Hari as Brahman, Upaniṣadic mahāvākyas, sākṣī-caitanya, faith-devotion-inquiry synthesis, and jīvanmukti.",
  chapters: [
    {
      id: "hrst-ch1",
      chapterTitle: "Part I: The Non-Dual Lord & Upaniṣadic Vision (Verses 1–22)",
      chapterTitleSanskrit: "प्रथमो भागः — अद्वैतहरिस्वरूपम् एवं वेदान्तदर्शनम् (श्लोकाः १–२२)",
      summary:
        "Wheel of saṁsāra, objectless Awareness, praṇava-dhyāna, anvaya/vyatireka inquiry, Antaryāmin, Māṇḍūkya states, crystal analogy, and Taittirīya's Bhṛgu-vallī.",
      verses: HARISTUTI_VERSES.slice(0, 22),
    },
    {
      id: "hrst-ch2",
      chapterTitle: "Part II: Mahāvākyas, Self-Inquiry & Liberation (Verses 23–43)",
      chapterTitleSanskrit: "द्वितीयो भागः — महावाक्यविचार-आत्मसाक्षात्कार-समाप्तिः (श्लोकाः २३–४३)",
      summary:
        "Scriptural harmony, ocean-wave non-duality, Bhagavad Gītā, Madhu-Brāhmaṇa, Kena and Chāndogya 'Tat Tvam Asi', 'Neti Neti', Gārgī's Akṣara, knowledge-fire, and merging in the One Self.",
      verses: HARISTUTI_VERSES.slice(22, 43),
    },
  ],
};
