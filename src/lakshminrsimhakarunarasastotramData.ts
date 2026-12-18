import { TextEntry, GranthaVerse } from "./types";

export const LAKSHMINRSIMHAKARUNARASA_COLOPHON =
  "इति श्रीमत्परमहंसपरिव्राजकाचार्यस्य श्रीगोविन्दभगवत्पूज्यपादशिष्यस्य श्रीमच्छङ्करभगवतः कृतौ श्रीलक्ष्मीनृसिंहकरुणारसस्तोत्रं सम्पूर्णम् ॥";

const LN_BH = (id: string, mulaExtract: string, englishExplanation: string) => [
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

const mkLn = (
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
  id: `lnkr-${n}`,
  number: `श्लोक ${devNum}`,
  title,
  mulaSanskrit,
  mulaIast,
  padaccheda,
  anvaya,
  bhashyaExtract,
  englishTranslation,
  commentaryNotes,
  bhashyas: LN_BH(`lnkr-bh-${n}`, bhashyaExtract, commentaryNotes),
});

const rawVerses: GranthaVerse[] = [
  mkLn(
    1,
    "१",
    "श्रीमत्पयोनिधिनिकेतन — Boat Across the Ocean of Saṁsāra",
    "श्रीमत्पयोनिधिनिकेतनचक्त्रपाणे\nभोगीन्द्रभोगमणिराजितपुण्यमूर्ते।\nयोगीश शाश्वत शरण्य भवाब्धिपोत\nलक्ष्मीनृसिंह मम देहि करावलम्बम्।।1।।",
    "śrīmat-payonidhi-niketana-caktrapāṇe\nbhogīndra-bhoga-maṇi-rājita-puṇya-mūrte |\nyogīśa śāśvata śaraṇya bhavābdhi-pota\nlakṣmī-nṛsiṁha mama dehi karāvalambam || 1 ||",
    "श्रीमत्-पयोनिधि-निकेतन चक्र-पाणे भोगीन्द्र-भोग-मणि-राजित-पुण्य-मूर्ते योगि-ईश शाश्वत शरण्य भव-अब्धि-पोत लक्ष्मीनृसिंह मम देहि कर-अवलम्बम्",
    "हे श्रीमत्पयोनिधिनिकेतन, चक्रपाणे, भोगीन्द्रभोगमणिराजितपुण्यमूर्ते, योगीश, शाश्वत, शरण्य, भवाब्धिपोत लक्ष्मीनृसिंह! मम करावलम्बं देहि।",
    "O Lakṣmīnṛsiṁha, dwelling in the glorious Ocean of Milk, bearing the discus in Your hand, whose sacred form glows amid the crest-jewels of Ādiśeṣa's hoods! O Lord of Yogins, Eternal One, Refuge, Boat across the ocean of worldly existence—lend me Your helping hand!",
    "विवरणम्: क्षीराब्धिवासं, अनन्तशायित्वं, योगीश्वरत्वं, भवाब्धितारकपोतत्वं च उद्दिश्य शरणार्थी भक्तः भगवतः करावलम्बं याचते।",
    "Iconic opening in Vasantatilakā metre establishing the heartfelt refrain 'lakṣmīnṛsiṁha mama dehi karāvalambam'. Preserves printed 'चक्त्रपाणे' (standard: 'चक्रपाणे')."
  ),
  mkLn(
    2,
    "२",
    "ब्रह्मेन्द्ररुद्र — Adored by Brahmā, Indra & Rudra",
    "ब्रह्मेन्द्ररूद्रमरूदर्ककिरीटकोटि-\nसंघट्टिताङ्घ्रिकमलामलकान्तिकान्त।\nलक्ष्मीलसत्कुचसरोरूहराजहंस\nलक्ष्मीनृसिहं मम देहि करावलम्बम्।।2।।",
    "brahmendra-rūdra-marūdarka-kirīṭa-koṭi-\nsaṁghaṭṭitāṅghri-kamalāmala-kānti-kānta |\nlakṣmī-lasat-kuca-sarorūha-rāja-haṁsa\nlakṣmī-nṛsihaṁ mama dehi karāvalambam || 2 ||",
    "ब्रह्म-इन्द्र-रुद्र-मरुत्-अर्क-किरीट-कोटि-संघट्टित-अङ्घ्रि-कमल-अमल-कान्ति-कान्त लक्ष्मी-लसत्-कुच-सरोरुह-राज-हंस लक्ष्मीनृसिंह मम देहि कर-अवलम्बम्",
    "हे ब्रह्मेन्द्ररुद्रमरुदर्ककिरीटकोटिसंघट्टिताङ्घ्रिकमलामलकान्तिकान्त, लक्ष्मीलसत्कुचसरोरुहराजहंस लक्ष्मीनृसिंह! मम करावलम्बं देहि।",
    "O Lakṣmīnṛsiṁha, radiant with the spotless lustre of Your lotus feet brushed by the myriad crowns of Brahmā, Indra, Rudra, the Maruts, and Sūrya, and sporting like a royal swan upon the lotus bosom of Lakṣmī—lend me Your helping hand!",
    "विवरणम्: देवदेवेश्वरत्वं सर्वपूज्यत्वं, लक्ष्मीसंपृक्तं च मङ्गलरूपं वर्णितम्।",
    "Classic imagery of cosmic sovereignty: the highest gods bow their crowned heads at the Lord's feet. Preserves printed 'रूद्रमरूदर्क', 'सरोरूह', and 'लक्ष्मीनृसिहं' (standard: 'रुद्रमरुदर्क', 'सरोरुह', 'लक्ष्मीनृसिंह')."
  ),
  mkLn(
    3,
    "३",
    "संसारदावदहन — Scorched by the Forest-Fire of Saṁsāra",
    "संसारदावदहनाकरभीकरोरू-\nज्वालावलीभिरतिदग्धतनुरूहस्य।\nत्वत्पदापद्मसरसीरूहमागतस्य\nलक्ष्मीनृसिंह मम देहि करावलम्बम्।।3।।",
    "saṁsāra-dāva-dahanākara-bhīkarorū-\njvālāvalībhir atidagdha-tanurūhasya |\ntvat-padā-padma-sarasīrūham āgatasya\nlakṣmī-nṛsiṁha mama dehi karāvalambam || 3 ||",
    "संसार-दाव-दहन-आकर-भीकर-उरु-ज्वाला-आवलीभिः अति-दग्ध-तनुरुहस्य त्वत्-पाद-पद्म-सरसीरुहम् आगतस्य लक्ष्मीनृसिंह मम देहि कर-अवलम्बम्",
    "हे लक्ष्मीनृसिंह! संसारदावदहनाकरभीकरोरुज्वालावलीभिः अतिदग्धतनुरुहस्य त्वत्पादपद्मसरसीरुहम् आगतस्य मम करावलम्बं देहि।",
    "O Lakṣmīnṛsiṁha, scorched to the very hairs of my body by the terrifying, towering flames of the forest-fire of worldly existence, I have come to the cool lotus-lake of Your feet—lend me Your helping hand!",
    "विवरणम्: आध्यात्मिकादितापत्रयाग्नितप्तस्य जीवस्य शीतलं शरणं भगवतः पादपद्मसरसीरुहमेव।",
    "Begins the famous sequence of vivid saṁsāra metaphors (forest fire, fishing net, deep well, elephant, serpent, tree, ocean, jungle). Preserves printed 'करोरू', 'तनुरूहस्य', and 'त्वत्पदापद्मसरसीरूहमागतस्य' (standard: 'करोरु', 'तनुरुहस्य', 'त्वत्पादपद्मसरसीरुहमागतस्य')."
  ),
  mkLn(
    4,
    "४",
    "संसारजालपतितस्य — Caught Like a Fish on the Hook of Sense-Objects",
    "संसारजालपतितस्य जगन्निवास\nसर्वेन्द्रियार्थबडिशाग्रझषोपमस्य।\nप्रोत्कम्पितप्रचुरतालुकमस्तकस्य\nलक्ष्मीनृसिंह मम देहि करावलम्बम्।।4।।",
    "saṁsāra-jāla-patitasya jagan-nivāsa\nsarvendriyārtha-baḍiśāgra-jhaṣopamasya |\nprotkampita-pracura-tāluka-mastakasya\nlakṣmī-nṛsiṁha mama dehi karāvalambam || 4 ||",
    "संसार-जाल-पतितस्य जगत्-निवास सर्व-इन्द्रिय-अर्थ-बडिश-अग्र-झष-उपमस्य प्रोत्कम्पित-प्रचुर-तालुक-मस्तकस्य लक्ष्मीनृसिंह मम देहि कर-अवलम्बम्",
    "हे जगन्निवास लक्ष्मीनृसिंह! संसारजालपतितस्य सर्वेन्द्रियार्थबडिशाग्रझषोपमस्य प्रोत्कम्पितप्रचुरतालुकमस्तकस्य मम करावलम्बं देहि।",
    "O Abode of the universe, Lakṣmīnṛsiṁha! Fallen into the net of saṁsāra, like a fish pierced by the hook-tip of every sense-object, with palate and head trembling violently in distress—lend me Your helping hand!",
    "विवरणम्: विषयास्वादलोभात् बडिशाग्रलग्नमत्स्यवत् बद्धस्य जीवस्य दैन्यं वर्ण्यते।",
    "Piercing psychological image: sense-objects ('indriyārtha') are baited fishhooks ('baḍiśāgra') trapping the unwary mind."
  ),
  mkLn(
    5,
    "५",
    "संसारकूपमतिघोरम् — Fallen into the Bottomless Well of Saṁsāra",
    "संसारकूपमतिघोरमागधमूलं\nसंप्राप्य दुःखशतसर्पसमाकुलस्य\nदीनस्य देव कृपया पदमागतस्य\nलक्ष्मीनृसिंह मम देहि करावलम्बम्।।5।।",
    "saṁsāra-kūpam atighoram āgadha-mūlaṁ\nsaṁprāpya duḥkha-śata-sarpa-samākulasya\ndīnasya deva kṛpayā padam āgatasya\nlakṣmī-nṛsiṁha mama dehi karāvalambam || 5 ||",
    "संसार-कूपम् अति-घोरम् अगाध-मूलं संप्राप्य दुःख-शत-सर्प-समाकुलस्य दीनस्य देव कृपया पदम् आगतस्य लक्ष्मीनृसिंह मम देहि कर-अवलम्बम्",
    "हे देव लक्ष्मीनृसिंह! अतिघोरम् अगाधमूलं संसारकूपं संप्राप्य दुःखशतसर्पसमाकुलस्य कृपया पदम् आगतस्य दीनस्य मम करावलम्बं देहि।",
    "O Lord Lakṣmīnṛsiṁha, having fallen into the dreadful, bottomless well of saṁsāra swarming with a hundred serpents of sorrow, helpless and brought by Your grace to Your feet—lend me Your helping hand!",
    "विवरणम्: अन्धकूपे पतितस्य, शतदुःखसर्पवेष्टितस्य, भगवत्कृपया एव तत्पदप्राप्तस्य करुणप्रार्थना।",
    "Recalls the classical Indian parable of the man fallen into a snake-filled well (also in Mahābhārata Strī-parva). Preserves printed 'मागधमूलं' (standard: 'मगाधमूलं' / 'अगाधमूलं') and line ending without daṇḍa."
  ),
  mkLn(
    6,
    "६",
    "संसारभीकरकरीन्द्र — Crushed by the Tusker of Saṁsāra",
    "संसारभीकरकरीन्द्रकराभिघात-\nनिष्पीड्यमानवपुषः सकलार्तिनाश।\nप्राणप्रयाणभवभीतिसमाकुलस्य\nलक्ष्मीनृसिंह मम देहि करावलम्बम्।।6।।",
    "saṁsāra-bhīkara-karīndra-karābhighāta-\nniṣpīḍyamāna-vapuṣaḥ sakalārti-nāśa |\nprāṇa-prayāṇa-bhava-bhīti-samākulasya\nlakṣmī-nṛsiṁha mama dehi karāvalambam || 6 ||",
    "संसार-भीकर-करीन्द्र-कर-अभिघात-निष्पीड्यमान-वपुषः सकल-आर्ति-नाश प्राण-प्रयाण-भव-भीति-समाकुलस्य लक्ष्मीनृसिंह मम देहि कर-अवलम्बम्",
    "हे सकलार्तिनाश लक्ष्मीनृसिंह! संसारभीकरकरीन्द्रकराभिघातनिष्पीड्यमानवपुषः प्राणप्रयाणभवभीतिसमाकुलस्य मम करावलम्बं देहि।",
    "O Destroyer of all affliction, Lakṣmīnṛsiṁha! My body is crushed by the trunk-blow of the terrifying bull-elephant of saṁsāra, and my mind reels with dread of death and rebirth—lend me Your helping hand!",
    "विवरणम्: मरणभयं पुनर्जन्मभयं च हरते भगवान्; अतः सकलार्तिनाशाय प्रार्थना।",
    "Evokes both mortal frailty and the existential terror of 'prāṇa-prayāṇa' (departure of the vital breath)."
  ),
  mkLn(
    7,
    "७",
    "संसारसर्पविषदिग्ध — Bitten by the Venomous Serpent of Saṁsāra",
    "संसारसर्पविषदिग्धमहोग्रतीव्र-\nदंष्ट्राग्रकोटिपरिदष्टविनष्टमूर्तेः।\nनागारिवाहन सुधाब्धिनिवास शौरे\nलक्ष्मीनृसिंह मम देहि करावलम्बम्।।7।।",
    "saṁsāra-sarpa-viṣa-digdha-mahogra-tīvra-\ndaṁṣṭrāgra-koṭi-paridaṣṭa-vinaṣṭa-mūrteḥ |\nnāgāri-vāhana sudhābdhi-nivāsa śaure\nlakṣmī-nṛsiṁha mama dehi karāvalambam || 7 ||",
    "संसार-सर्प-विष-दिग्ध-महा-उग्र-तीव्र-दंष्ट्रा-अग्र-कोटि-परिदष्ट-विनष्ट-मूर्तेः नाग-अरि-वाहन सुधा-अब्धि-निवास शौरे लक्ष्मीनृसिंह मम देहि कर-अवलम्बम्",
    "हे नागारिवाहन, सुधाब्धिनिवास, शौरे लक्ष्मीनृसिंह! संसारसर्पविषदिग्धमहोग्रतीव्रदंष्ट्राग्रकोटिपरिदष्टविनष्टमूर्तेः मम करावलम्बं देहि।",
    "O Śauri, riding upon Garuḍa (foe of serpents), dwelling in the ocean of nectar! My frame lies ruined, deeply bitten by the fiercely venomous fang-tips of the dread serpent of saṁsāra—O Lakṣmīnṛsiṁha, lend me Your helping hand!",
    "विवरणम्: संसारसर्पविषनिवारणाय नागारिवाहनस्य (गरुडध्वजस्य) सुधाब्धिनिवासस्य च स्मरणं परमौचित्यम्।",
    "Masterful poetic pairing (kāvya-liṅga): bitten by the serpent of saṁsāra, the devotee calls upon the One whose mount is the enemy of serpents (Garuḍa) and whose home is the nectar-ocean (antidote to poison)."
  ),
  mkLn(
    8,
    "८",
    "संसारवृक्षमघबीजम् — Climbing the Bitter Tree of Saṁsāra",
    "संसारवृक्षमघबीजमनन्तकर्म-\nशाखायुतं करणपन्नमनङ्गपुष्पम्।\nआरुह्य दुःखफलितं चकितं दयालो\nलक्ष्मीनृसिंह मम देहि करावलम्बम्।।8।।",
    "saṁsāra-vṛkṣam agha-bījam ananta-karma-\nśākhāyutaṁ karaṇa-pannam anaṅga-puṣpam |\nāruhya duḥkha-phalitaṁ cakitaṁ dayālo\nlakṣmī-nṛsiṁha mama dehi karāvalambam || 8 ||",
    "संसार-वृक्षम् अघ-बीजम् अनन्त-कर्म-शाखा-युतं करण-पत्रम् अनङ्ग-पुष्पम् आरुह्य दुःख-फलितं चकितं दयालो लक्ष्मीनृसिंह मम देहि कर-अवलम्बम्",
    "हे दयालो लक्ष्मीनृसिंह! अघबीजम् अनन्तकर्मशाखायुतं करणपत्रम् अनङ्गपुष्पं दुःखफलितं संसारवृक्षम् आरुह्य चकितं मां (प्रत्युद्धर); मम करावलम्बं देहि।",
    "O Compassionate Lakṣmīnṛsiṁha! Having climbed the tree of saṁsāra—whose seed is sin, whose branches are endless karmas, whose leaves are the senses, whose blossoms are desire, and whose fruit is sorrow—I tremble in bewilderment; lend me Your helping hand!",
    "विवरणम्: गीतायाः (15.1–3) संसारवृक्षरूपकम् अत्र आध्यात्मिकवैराग्याय प्रयुज्यते।",
    "Mirrors Bhagavad Gītā 15.1–3's allegory of the saṁsāra-vṛkṣa, tracing suffering from sin (seed) → karma (branches) → senses (leaves) → kāma (flowers) → duḥkha (fruit). Preserves printed 'करणपन्नमनङ्गपुष्पम्' (standard: 'करणपत्रमनङ्गपुष्पम्')."
  ),
  mkLn(
    9,
    "९",
    "संसारसागरविशाल — Seized by Time's Crocodile in the Ocean of Grief",
    "संसारसागरविशालकरालकाल-\nनकग्रहग्रसितनिग्रहविग्रहस्य।\nव्यग्रस्य रागनिचयोर्मिनिपीडितस्य\nलक्ष्मीनृसिंह मम देहि करावलम्बम्।।9।।",
    "saṁsāra-sāgara-viśāla-karāla-kāla-\nnaka-graha-grasita-nigraha-vigrahasya |\nvyagrasya rāga-nicayormi-nipīḍitasya\nlakṣmī-nṛsiṁha mama dehi karāvalambam || 9 ||",
    "संसार-सागर-विशाल-कराल-काल-नक्र-ग्रह-ग्रसित-निग्रह-विग्रहस्य व्यग्रस्य राग-निचय-ऊर्मि-निपीडितस्य लक्ष्मीनृसिंह मम देहि कर-अवलम्बम्",
    "हे लक्ष्मीनृसिंह! संसारसागरविशालकरालकालनक्रग्रहग्रसितनिग्रहविग्रहस्य रागनिचयोर्मिनिपीडितस्य व्यग्रस्य मम करावलम्बं देहि।",
    "O Lakṣmīnṛsiṁha! In the vast ocean of saṁsāra, my helpless body is seized in the jaws of the monstrous crocodile of Time, and I am tossed and battered by surging waves of attachment—lend me Your helping hand!",
    "विवरणम्: गजेन्द्रमोक्षणवद् कालनक्रगृहीतस्य भक्तस्य रागतरङ्गपीडितस्य आर्तस्वरः।",
    "Subtly recalls Gajendra-mokṣa: as Viṣṇu freed Gajendra from the crocodile's grip, Lakṣmīnṛsiṁha rescues the soul from Time ('kāla-nakra'). Preserves printed 'नकग्रह' (standard: 'नक्रग्रह')."
  ),
  mkLn(
    10,
    "१०",
    "संसारसागरनिमज्जन — Reliever of Prahlāda's Anguish",
    "संसारसागरनिमज्जनमुह्यमानं\nदीनं विलोकय विभो करुणानिधे माम्।\nप्रह्लादखेदपरिपारपरावतार\nलक्ष्मीनृसिंह मम देहि करावलम्बम्।।10।।",
    "saṁsāra-sāgara-nimajjana-muhyamānaṁ\ndīnaṁ vilokaya vibho karuṇānidhe mām |\nprahlāda-kheda-paripāra-parāvatāra\nlakṣmī-nṛsiṁha mama dehi karāvalambam || 10 ||",
    "संसार-सागर-निमज्जन-मुह्यमानं दीनं विलोकय विभो करुणा-निधे माम् प्रह्लाद-खेद-परिहार-पर-अवतार लक्ष्मीनृसिंह मम देहि कर-अवलम्बम्",
    "हे विभो, करुणानिधे, प्रह्लादखेदपरिहारपरावतार लक्ष्मीनृसिंह! संसारसागरनिमज्जनमुह्यमानं दीनं मां विलोकय; मम करावलम्बं देहि।",
    "O All-pervading Ocean of Mercy, whose supreme incarnation came to banish Prahlāda's anguish! Look upon me, wretched and bewildered while sinking in the ocean of saṁsāra—O Lakṣmīnṛsiṁha, lend me Your helping hand!",
    "विवरणम्: प्रह्लादभक्तवत्सलतया नृसिंहावतारो जातः; स एव करुणानिधिः माम् उद्धरतु।",
    "Explicitly invokes the Nṛsiṁha avatāra's raison d'être—compassionate rescue of Prahlāda. Preserves printed 'परिपारपरावतार' (standard: 'परिहारपरावतार')."
  ),
  mkLn(
    11,
    "११",
    "संसारघोरगहने — Wanderer in the Dark Forest of Passions",
    "संसारघोरगहने चरतो मुरारे\nमारोग्रभीकरमृगप्रचुरार्दितस्य।\nआर्तस्य मत्सरनिदाघसुदुःखितस्य\nलक्ष्मीनृसिंह मम देहि करावलम्बम्।।11।।",
    "saṁsāra-ghora-gahane carato murāre\nmārogra-bhīkara-mṛga-pracurārditasya |\nārtasya matsara-nidāgha-suduḥkhitasya\nlakṣmī-nṛsiṁha mama dehi karāvalambam || 11 ||",
    "संसार-घोर-गहने चरतः मुरारे मार-उग्र-भीकर-मृग-प्रचुर-अर्दितस्य आर्तस्य मत्सर-निदाघ-सुदुःखितस्य लक्ष्मीनृसिंह मम देहि कर-अवलम्बम्",
    "हे मुरारे लक्ष्मीनृसिंह! संसारघोरगहने चरतः मारोग्रभीकरमृगप्रचुरार्दितस्य मत्सरनिदाघसुदुःखितस्य आर्तस्य मम करावलम्बं देहि।",
    "O Murāri, Lakṣmīnṛsiṁha! Wandering through the dreadful thicket of saṁsāra, sorely mauled by the ferocious wild beasts of passion and parched by the scorching summer heat of envy—lend me Your helping hand!",
    "विवरणम्: कामक्रोधादिहिंस्रमृगैः मत्सरादिग्रीष्मतापेन च आर्तस्य जीवस्य आर्तप्रार्थना।",
    "Combines wild beasts (lust/desire, 'māra') with blistering summer heat (envy/jealousy, 'matsara-nidāgha') in a single haunting forest landscape."
  ),
  mkLn(
    12,
    "१२",
    "बद्धवा गले यमभटा — Alone & Bound Before Yama's Messengers",
    "बद्धवा गले यमभटा बहु तर्जयन्तः\nकर्षन्ति यत्र भवपाशशतैर्युतं माम्।\nएकाकिनं परवशं चकितं दयालो\nलक्ष्मीनृसिंह मम देहि करावलम्बम्।।12।।",
    "baddhavā gale yamabhaṭā bahu tarjayantaḥ\nkarṣanti yatra bhava-pāśa-śatair yutaṁ mām |\nekākinaṁ paravaśaṁ cakitaṁ dayālo\nlakṣmī-nṛsiṁha mama dehi karāvalambam || 12 ||",
    "बध्वा गले यम-भटाः बहु तर्जयन्तः कर्षन्ति यत्र भव-पाश-शतैः युतं माम् एकाकिनं पर-वशं चकितं दयालो लक्ष्मीनृसिंह मम देहि कर-अवलम्बम्",
    "हे दयालो लक्ष्मीनृसिंह! यत्र यमभटाः बहु तर्जयन्तः भवपाशशतैः युतं मां गले बध्वा कर्षन्ति, (तत्र) एकाकिनं परवशं चकितं मम करावलम्बं देहि।",
    "O Compassionate Lakṣmīnṛsiṁha! When Yama's messengers, fiercely threatening, tie my neck and drag me bound by a hundred cords of saṁsāra—utterly alone, helpless, and terrified—lend me Your helping hand!",
    "विवरणम्: यमदूतभयत्राणाय सर्वदा परमात्मशरणत्वमेव परमं रक्षाकवचम्।",
    "One of the most poignant stanzas in the hymn, capturing the soul's utter solitude at death when only divine grace avails. Preserves printed 'बद्धवा' (standard: 'बध्वा' / 'बद्ध्वा')."
  ),
  mkLn(
    13,
    "१३",
    "लक्ष्मीपते कमलनाभ — Garland of Sacred Names",
    "लक्ष्मीपते कमलनाभ सुरेश विष्णो\nयज्ञेश चज्ञ मधुसूदन विश्वरूप।\nब्रह्यण्य केशव जनार्दन वासुदेव\nलक्ष्मीनृसिंह मम देहि करावलम्बम्।।13।।",
    "lakṣmīpate kamalanābha sureśa viṣṇo\nyajñeśa cajña madhusūdana viśvarūpa |\nbrahyaṇya keśava janārdana vāsudeva\nlakṣmī-nṛsiṁha mama dehi karāvalambam || 13 ||",
    "लक्ष्मी-पते कमल-नाभ सुर-ईश विष्णो यज्ञ-ईश यज्ञ मधुसूदन विश्व-रूप ब्रह्मण्य केशव जनार्दन वासुदेव लक्ष्मीनृसिंह मम देहि कर-अवलम्बम्",
    "हे लक्ष्मीपते, कमलनाभ, सुरेश, विष्णो, यज्ञेश, यज्ञ, मधुसूदन, विश्वरूप, ब्रह्मण्य, केशव, जनार्दन, वासुदेव, लक्ष्मीनृसिंह! मम करावलम्बं देहि।",
    "O Lord of Lakṣmī, Lotus-naveled, Sovereign of the gods, all-pervading Viṣṇu, Lord of sacrifice, Sacrifice itself, Slayer of Madhu, Cosmic-formed, Friend of the sacred, Keśava, Janārdana, Vāsudeva—O Lakṣmīnṛsiṁha, lend me Your helping hand!",
    "विवरणम्: नृसिंहस्यैव द्वादशाधिकैर्नामभिः स्तुतिः—अद्वैतमूर्तौ सर्वेषां देवतानां विष्णोश्च नामरूपाणां समाहारः।",
    "An incandescent nāma-saṅkīrtana litany invoking twelve sacred epithets of Viṣṇu in rapid breath. Preserves printed 'चज्ञ' and 'ब्रह्यण्य' (standard: 'यज्ञ', 'ब्रह्मण्य')."
  ),
  mkLn(
    14,
    "१४",
    "एकेन चक्रमपरेण — Four-Armed Dhyāna with Lakṣmī & Boon-Granting Hand",
    "एकेन चक्रमपरेण करेण शङ्ख-\nमन्येन सिन्धुतनयामवलम्ब्य तिष्ठन्।\nवामेतरेण वरदाभयपद्मचिह्नं\nलक्ष्मीनृसिंह मम देहि करावलम्बम्।।14।।",
    "ekena cakram apareṇa kareṇa śaṅkham\nanyena sindhu-tanayām avalambya tiṣṭhan |\nvāmetareṇa varadābhaya-padma-cihnaṁ\nlakṣmī-nṛsiṁha mama dehi karāvalambam || 14 ||",
    "एकेन चक्रम् अपरेण करेण शङ्खम् अन्येन सिन्धु-तनयाम् अवलम्ब्य तिष्ठन् वाम-इतरेण वरद-अभय-पद्म-चिह्नं लक्ष्मीनृसिंह मम देहि कर-अवलम्बम्",
    "एकेन करेण चक्रम्, अपरेण शङ्खम्, अन्येन सिन्धुतनयाम् अवलम्ब्य, वामेतरेण वरदाभयपद्मचिह्नं तिष्ठन् हे लक्ष्मीनृसिंह! मम करावलम्बं देहि।",
    "O Lakṣmīnṛsiṁha, standing with the discus in one hand, the conch in another, embracing Lakṣmī (daughter of the ocean) with a third, and extending the right hand marked with the lotus granting boons and fearlessness—lend me Your helping hand!",
    "विवरणम्: ध्यानाय चतुर्भुजलक्ष्मीनृसिंहस्य स्पष्टं रूपवर्णनम्—चक्र-शङ्ख-लक्ष्म्यालिङ्गन-वरदाभयपद्मकरयुक्तः।",
    "Classic iconographic dhyāna-śloka for meditating on the four-armed Lakṣmīnṛsiṁha form. 'Vāmetareṇa' (lit. 'other than the left') denotes the right hand offering 'abhaya' and 'varada'."
  ),
  mkLn(
    15,
    "१५",
    "अन्धस्य मे हृतविवेक — Blinded & Robbed of Viveka by the Senses",
    "अन्धस्य मे हृतविवेकमहाधनस्य\nचोरैर्महाबलिभिरिन्द्रियनामधेयैः।\nमोहान्धकारकुहरे विनिपातितस्य\nलक्ष्मीनृसिंह मम देहि करावलम्बम्।।15।।",
    "andhasya me hṛta-viveka-mahādhanasya\ncorair mahābalibhir indriya-nāmadheyaiḥ |\nmohāndhakāra-kuhare vinipātitasya\nlakṣmī-nṛsiṁha mama dehi karāvalambam || 15 ||",
    "अन्धस्य मे हृत-विवेक-महा-धनस्य चोरैः महा-बलिभिः इन्द्रिय-नामधेयैः मोह-अन्धकार-कुहरे विनिपातितस्य लक्ष्मीनृसिंह मम देहि कर-अवलम्बम्",
    "हे लक्ष्मीनृसिंह! महाबलिभिः इन्द्रियनामधेयैः चोरैः हृतविवेकमहाधनस्य मोहान्धकारकुहरे विनिपातितस्य अन्धस्य मे करावलम्बं देहि।",
    "O Lakṣmīnṛsiṁha! I am blind—robbed of my supreme treasure of discrimination (viveka) by those mighty bandits called the senses, and flung down into the pitch-dark cavern of delusion—lend me Your helping hand!",
    "विवरणम्: अद्वैतवेदान्तस्य मूलं विवेकमहाधनम्; इन्द्रियरूपैश्चोरैः अपहृते तस्मिन् मोहान्धकारात् उद्धर्ता श्रीलक्ष्मीनृसिंहः।",
    "Signature Advaita-Śaṅkara touch! The greatest wealth ('mahā-dhana') stolen by the senses is 'viveka' (discrimination between the Real and the unreal), throwing the soul into 'mohāndhakāra'."
  ),
  mkLn(
    16,
    "१६",
    "प्रह्लादनारदपराशर — Dwelling in the Hearts of Great Bhāgavatas",
    "प्रह्लादनारदपराशरपुण्डरीक-\nव्यासादिभागवतपुंगहृन्निवास।\nभक्तानुरूक्तपरिपालनपारिजात\nलक्ष्मीनृसिंह मम देहि करावलम्बम्।।16।।",
    "prahlāda-nārada-parāśara-puṇḍarīka-\nvyāsādi-bhāgavata-puṁga-hṛn-nivāsa |\nbhaktānurūkta-paripālana-pārijāta\nlakṣmī-nṛsiṁha mama dehi karāvalambam || 16 ||",
    "प्रह्लाद-नारद-पराशर-पुण्डरीक-व्यास-आदि-भागवत-पुङ्गव-हृत्-निवास भक्त-अनुरक्त-परिपालन-पारिजात लक्ष्मीनृसिंह मम देहि कर-अवलम्बम्",
    "हे प्रह्लादनारदपराशरपुण्डरीकव्यासादिभागवतपुङ्गवहृन्निवास, भक्तानुरक्तपरिपालनपारिजात लक्ष्मीनृसिंह! मम करावलम्बं देहि।",
    "O Lakṣmīnṛsiṁha, dwelling within the hearts of the foremost Bhāgavatas—Prahlāda, Nārada, Parāśara, Puṇḍarīka, Vyāsa, and the rest—wish-fulfilling Pārijāta tree protecting Your loving devotees, lend me Your helping hand!",
    "विवरणम्: प्रह्लादादिमहाभागवतपरम्परायाः हृदयनिवासिने भक्तानुरक्तपारिजाताय नमस्कारपूर्वकं शरणम्।",
    "Celebrates the illustrious Bhāgavata lineage. Preserves printed 'पुंगहृन्निवास' and 'भक्तानुरूक्त' (standard: 'पुङ्गवहृन्निवास', 'भक्तानुरक्त')."
  ),
  mkLn(
    17,
    "१७",
    "लक्ष्मीनृसिंहचरणाब्ज — Phalaśruti: Attaining the Undivided Lotus Feet",
    "लक्ष्मीनृसिंहचरणाब्जमधुव्रतेन\nस्तोत्रं कृतं शुभकरं भुवि शंकरेण।\nये तत्पठन्ति मनुजा हरिभक्तियुक्ता-\nस्ते यान्ति तत्पदसरोजमखण्डरूपम्।।17।।",
    "lakṣmī-nṛsiṁha-caraṇābja-madhuvratena\nstotraṁ kṛtaṁ śubhakaraṁ bhuvi śaṁkareṇa |\nye tat paṭhanti manujā hari-bhakti-yuktās\nte yānti tat-pada-sarojam akhaṇḍa-rūpam || 17 ||",
    "लक्ष्मीनृसिंह-चरण-अब्ज-मधुव्रतेन स्तोत्रं कृतं शुभ-करं भुवि शङ्करेण ये तत् पठन्ति मनुजाः हरि-भक्ति-युक्ताः ते यान्ति तत्-पद-सरोजम् अखण्ड-रूपम्",
    "लक्ष्मीनृसिंहचरणाब्जमधुव्रतेन शङ्करेण भुवि इदं शुभकरं स्तोत्रं कृतम्। ये हरिभक्तियुक्ताः मनुजाः तत् पठन्ति, ते अखण्डरूपं तत्पदसरोजं यान्ति।",
    "Composed on earth by Śaṅkara—a bee drinking at the lotus feet of Lakṣmīnṛsiṁha—this auspicious hymn brings blessing: those mortals endowed with devotion to Hari who recite it attain His lotus feet, whose very essence is undivided Reality (akhaṇḍa-rūpa)!",
    "विवरणम्: 'अखण्डरूपं पदसरोजम्' इति फलश्रुतौ अद्वैतब्रह्मसाक्षात्काररूपं परमं फलं स्पष्टं निर्दिष्टम्।",
    "Classic mudrā-colophon signed by Śaṅkara ('madhuvratena śaṁkareṇa'), culminating in pure Advaita realization: 'akhaṇḍa-rūpam'—the undivided, non-dual supreme abode."
  ),
];

export const LAKSHMINRSIMHAKARUNARASA_VERSES: GranthaVerse[] = rawVerses.map((v, idx) =>
  idx === rawVerses.length - 1
    ? { ...v, bhashyaExtract: `${v.bhashyaExtract}\n\n${LAKSHMINRSIMHAKARUNARASA_COLOPHON}` }
    : v
);

export const LAKSHMINRSIMHAKARUNARASA_GRANTHA: TextEntry = {
  id: "lakshminrsimhakarunarasastotram",
  title: "Lakṣmīnṛsiṁhakaruṇārasastotram",
  transliteratedTitle:
    "Lakṣmīnṛsiṁhakaruṇārasastotram (लक्ष्मीनृसिंहकरुणारसस्तोत्रम् — श्रीमच्छङ्करभगवत्पूज्यपादविरचितम्)",
  author: "Śrīmad Ādi Śaṅkarācārya (श्रीमच्छङ्करभगवत्पूज्यपादः)",
  century: "8th Century CE",
  school: "Advaita Vedānta (Kevalādvaita — Śaṅkara Paramparā)",
  paramparaId: "advaita",
  schoolTag: "Stotra / Karāvalambastotram",
  foundationalText:
    "Celebrated Seventeen-Verse Vasantatilakā Hymn of Compassion & Surrender to Śrī Lakṣmīnṛsiṁha",
  totalVersesOrSutras: "17 Classical Ślokas (16 + Phalaśruti, Vasantatilakā)",
  language: "Classical Philosophical Sanskrit (संस्कृतम्)",
  scriptStyle: "Vasantatilakā Metre (Refrain: 'lakṣmīnṛsiṁha mama dehi karāvalambam')",
  description:
    "Śrī Lakṣmīnṛsiṁhakaruṇārasastotram (also renowned as the Karāvalambastotram) is one of the most deeply moving hymns attributed to Śrīmad Ādi Śaṅkarācārya. Set in the sweeping Vasantatilakā metre, sixteen ardent verses close with the plea 'lakṣmīnṛsiṁha mama dehi karāvalambam' ('O Lakṣmīnṛsiṁha, lend me Your helping hand!'). Vivid classical allegories—forest fire, baited hook, snake-filled well, bull-elephant, venomous serpent, saṁsāra-tree, crocodile of Time, scorching forest, Yama's messengers, and loss of the treasure of viveka—build toward the sublime four-armed dhyāna (v. 14), the Bhāgavata lineage (v. 16), and a phalaśruti promising the undivided supreme abode ('akhaṇḍa-rūpam', v. 17).",
  refutationsDet:
    "Dissolves pride in sensory autonomy and highlights the peril of losing discrimination (viveka) in the cavern of delusion.",
  supportsDet:
    "Total surrender (śaraṇāgati), karuṇā-rasa devotion, protection of viveka, and attainment of the undivided non-dual Reality (akhaṇḍa-rūpa).",
  chapters: [
    {
      id: "lnkr-ch1",
      chapterTitle: "Lakṣmīnṛsiṁhakaruṇārasastotram — Complete Hymn (Verses 1–17)",
      chapterTitleSanskrit: "लक्ष्मीनृसिंहकरुणारसस्तोत्रम् — सम्पूर्णम् (श्लोकाः १–१७)",
      summary:
        "Complete 16-verse Karāvalamba hymn of compassion and surrender to Śrī Lakṣmīnṛsiṁha, concluding with Śaṅkara's phalaśruti promising undivided Reality.",
      verses: LAKSHMINRSIMHAKARUNARASA_VERSES,
    },
  ],
};
