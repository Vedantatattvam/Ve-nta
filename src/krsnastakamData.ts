import { TextEntry, GranthaVerse } from "./types";

export const KRSNASTAKAM_COLOPHON =
  "इति श्रीमत्परमहंसपरिव्राजकाचार्यस्य श्रीगोविन्दभगवत्पूज्यपादशिष्यस्य श्रीमच्छङ्करभगवतः कृतौ श्रीकृष्णाष्टकं सम्पूर्णम् ॥";

const KA_BH = (id: string, mulaExtract: string, englishExplanation: string) => [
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

const mkKa = (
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
  id: `krst-${n}`,
  number: `श्लोक ${devNum}`,
  title,
  mulaSanskrit,
  mulaIast,
  padaccheda,
  anvaya,
  bhashyaExtract,
  englishTranslation,
  commentaryNotes,
  bhashyas: KA_BH(`krst-bh-${n}`, bhashyaExtract, commentaryNotes),
});

const rawVerses: GranthaVerse[] = [
  mkKa(
    1,
    "१",
    "श्रियाश्लिष्टो विष्णुः — Viṣṇu Embraced by Śrī, Witness of the Intellect",
    "श्रियाश्लिष्टो विष्णुः स्थिरचरगुरूर्वेदविषयो\nधियां साक्षी शुद्धो हरिरसुरहन्ताब्जनयनः।\nगदी शङ्खी चक्त्री विमलवनमाली स्थिररूचिः\nशरण्यो लोकेशो मम भवतु कृष्णोऽक्षिविषयः।।1।।",
    "śriyāśliṣṭo viṣṇuḥ sthira-cara-gurūr veda-viṣayo\ndhiyāṁ sākṣī śuddho harir asura-hantābja-nayanaḥ |\ngadī śaṅkhī caktrī vimala-vanamālī sthira-rūciḥ\nśaraṇyo lokeśo mama bhavatu kṛṣṇo 'kṣi-viṣayaḥ || 1 ||",
    "श्रिया आश्लिष्टः विष्णुः स्थिर-चर-गुरुः वेद-विषयः धियां साक्षी शुद्धः हरिः असुर-हन्ता अब्ज-नयनः गदी शङ्खी चक्री विमल-वनमाली स्थिर-रुचिः शरण्यः लोक-ईशः मम भवतु कृष्णः अक्षि-विषयः",
    "श्रिया आश्लिष्टः स्थिरचरगुरुः वेदविषयः धियां साक्षी शुद्धः असुरहन्ता अब्जनयनः गदी शङ्खी चक्री विमलवनमाली स्थिररुचिः शरण्यः लोकेशः विष्णुः हरिः कृष्णः मम अक्षिविषयः भवतु।",
    "May that Kṛṣṇa—Viṣṇu embraced by Śrī, preceptor of the moving and unmoving universe, sole purport of the Vedas, pure Witness of all intellects, Hari the slayer of demons, lotus-eyed, bearing mace, conch, and discus, adorned with the spotless forest garland, of unfading radiance, the refuge and Lord of all worlds—appear before my very eyes!",
    "विवरणम्: धियां साक्षीति प्रत्यगात्मत्वं, श्रियाश्लिष्टो गदी शङ्खी चक्रीति सगुणैश्वर्यं च एकस्मिन् कृष्णे समाहृतम्। वेदैकवेद्यो भगवान् भक्तस्य अक्ष्णोः प्रत्यक्षो भवतु इति प्रार्थना।",
    "Set in the stately Śikhariṇī metre, this opening invocation unites Advaita 'dhiyāṁ sākṣī' (Witness of the intellect) and 'veda-viṣayaḥ' (sole import of the Vedas) with classical four-armed Viṣṇu iconography. Preserves printed orthography 'स्थिरचरगुरूर्वेदविषयो', 'चक्त्री', and 'स्थिररूचिः' (standard: 'स्थिरचरगुरुर्वेदविषयो', 'चक्री', 'स्थिररुचिः')."
  ),
  mkKa(
    2,
    "२",
    "यतः सर्वं जातम् — Origin, Sustainer & Dissolver of the Cosmos",
    "यतः सर्वं जातं वियदनिलमुख्यं जगदिदं\nस्थितौ निःशेषं योऽवति निजसुखांशेन मधुहा।\nलये सर्वं स्वस्मिन्हरति कलया यस्तु स विभुः\nशरण्यो लोकेशो मम भवतु कृष्णोऽक्षिविषयः।।2।।",
    "yataḥ sarvaṁ jātaṁ viyad-anila-mukhyaṁ jagad idaṁ\nsthitau niḥśeṣaṁ yo 'vati nija-sukhāṁśena madhuhā |\nlaye sarvaṁ svasmin harati kalayā yas tu sa vibhuḥ\nśaraṇyo lokeśo mama bhavatu kṛṣṇo 'kṣi-viṣayaḥ || 2 ||",
    "यतः सर्वं जातं वियत्-अनिल-मुख्यं जगत् इदं स्थितौ निःशेषं यः अवति निज-सुख-अंशेन मधु-हा लये सर्वं स्वस्मिन् हरति कलया यः तु सः विभुः शरण्यः लोक-ईशः मम भवतु कृष्णः अक्षि-विषयः",
    "यतः वियदनिलमुख्यम् इदं सर्वं जगत् जातम्, यः मधुहा स्थितौ निःशेषं निजसुखांशेन अवति, यः तु लये सर्वं कलया स्वस्मिन् हरति, सः विभुः शरण्यः लोकेशः कृष्णः मम अक्षिविषयः भवतु।",
    "May that all-pervading Kṛṣṇa—from whom this entire universe beginning with space and wind has emerged; who, as slayer of Madhu, sustains it completely during its continuance by a mere fraction of His own bliss; and who at dissolution withdraws all back into Himself by a single ray of His power—the refuge and Lord of all worlds, appear before my very eyes!",
    "विवरणम्: 'यतो वा इमानि भूतानि जायन्ते' (तै. उ. 3.1.1) इति जन्माद्यधिकरणं (ब्र. सू. 1.1.2) अत्र स्मर्यते। सृष्टेः स्थितेर्लयस्य च एकमधिष्ठानं श्रीकृष्णः।",
    "Directly echoes Taittirīya Upaniṣad 3.1.1 and Brahma Sūtra 1.1.2 ('janmādy asya yataḥ'), highlighting that cosmic sustenance is effortlessly accomplished through a fraction ('aṁśa') of the Lord's intrinsic bliss ('nija-sukha')."
  ),
  mkKa(
    3,
    "३",
    "असूनायम्यादौ — Beheld by Yogins in the Absorbed Heart",
    "असूनायम्यादौ यमनियममुख्यैः सुकरणै-\nर्निरूद्धयेदं चित्तं हृदि विलयमानीय सकलम्।\nयमीड्यं पश्यन्ति प्रवरमतयो मायिनमसौ\nशरण्यो लोकेशो मम भवतु कृष्णोऽक्षिविषयः।।3।।",
    "asūn āyamyādau yama-niyama-mukhyaiḥ sukaraṇair\nnirūddhyedaṁ cittaṁ hṛdi vilayam ānīya sakalam |\nyam īḍyaṁ paśyanti pravara-matayo māyinam asau\nśaraṇyo lokeśo mama bhavatu kṛṣṇo 'kṣi-viṣayaḥ || 3 ||",
    "असून् आयम्य आदौ यम-नियम-मुख्यैः सु-करणैः निरुध्य इदं चित्तं हृदि विलयम् आनीय सकलं यम् ईड्यं पश्यन्ति प्रवर-मतयः मायिनम् असौ शरण्यः लोक-ईशः मम भवतु कृष्णः अक्षि-विषयः",
    "प्रवरमतयः आदौ यमनियममुख्यैः सुकरणैः असून् आयम्य इदं सकलं चित्तं निरुध्य हृदि विलयम् आनीय यम् ईड्यं मायिनं पश्यन्ति, असौ शरण्यः लोकेशः कृष्णः मम अक्षिविषयः भवतु।",
    "May that Kṛṣṇa—the adorable Master of māyā whom sages of exalted intellect behold after first restraining the vital breaths through noble disciplines beginning with yama and niyama, stilling the entire mind, and dissolving it wholly into the heart—the refuge and Lord of all worlds, appear before my very eyes!",
    "विवरणम्: यमनियमाद्यष्टाङ्गयोगेन चित्तवृत्तिनिरोधं कृत्वा हृदयगुहायां लीनचित्ता योगिनो यं मायिनम् ईश्वरं साक्षात्कुर्वन्ति स भगवान् कृष्णः।",
    "Summarizes the path of rāja-yoga culminating in 'hṛdi vilayam'—dissolution of the mind in the heart—to behold the wondrous Lord ('māyinam', cf. Śvetāśvatara Upaniṣad 4.10). Preserves printed 'निरूद्धयेदं' (standard: 'निरुध्येदं' / 'निरुद्ध्येदं')."
  ),
  mkKa(
    4,
    "४",
    "पृथिव्यां तिष्ठन्यः — The Inner Controller (Antaryāmin)",
    "पृथिव्यां तिष्ठन्यो यमयति महीं वेद न धरा\nयमित्यादौ वेदो वदति जगतामीशममलम्।\nनियन्तारं ध्येयं मुनिसुरनृणां मोक्षदमसौ\nशरण्यो लोकेशो मम भवतु कृष्णोऽक्षिविषयः।।4।।",
    "pṛthivyāṁ tiṣṭhan yo yamayati mahīṁ veda na dharā\nyam ity ādau vedo vadati jagatām īśam amalam |\nniyantāraṁ dhyeyaṁ muni-sura-nṛṇāṁ mokṣadam asau\nśaraṇyo lokeśo mama bhavatu kṛṣṇo 'kṣi-viṣayaḥ || 4 ||",
    "पृथिव्यां तिष्ठन् यः यमयति महीं वेद न धरा यम् इति आदौ वेदः वदति जगताम् ईशम् अमलं नियन्तारं ध्येयं मुनि-सुर-नृणां मोक्ष-दम् असौ शरण्यः लोक-ईशः मम भवतु कृष्णः अक्षि-विषयः",
    "पृथिव्यां तिष्ठन् यः महीं यमयति, धरा यं न वेद, इत्यादौ वेदः यं जगताम् अमलम् ईशं नियन्तारं मुनिसुरनृणां ध्येयं मोक्षदं वदति, असौ शरण्यः लोकेशः कृष्णः मम अक्षिविषयः भवतु।",
    "May that Kṛṣṇa—whom the Veda proclaims in passages beginning 'Dwelling within the earth, He governs the earth from within, yet the earth knows Him not' as the spotless Sovereign of the worlds, the Inner Controller, fit object of meditation, and Bestower of liberation upon sages, gods, and humans—the refuge and Lord of all worlds, appear before my very eyes!",
    "विवरणम्: बृहदारण्यकोपनिषदः (3.7.3) प्रसिद्धम् अन्तर्यामिब्राह्मणम्—'यः पृथिव्यां तिष्ठन्... यं पृथिवी न वेद'—अत्र अक्षरशः उद्धृत्य श्रीकृष्णस्य परमात्मत्वं प्रतिपाद्यते।",
    "Paraphrases the celebrated Antaryāmi-Brāhmaṇa of Bṛhadāraṇyaka Upaniṣad 3.7.3 verbatim, identifying Śrī Kṛṣṇa as the universal Inner Controller ('niyantāram') and giver of mokṣa."
  ),
  mkKa(
    5,
    "५",
    "महेन्द्रादिर्देवः — Source of Indra's Might & Humbler of Pride",
    "महेन्द्रादिर्देवो जयति दितिजान्यस्य बलतो\nन कस्य स्वातन्त्र्यं क्वचिदपि कृतौ यत्कृतिमृते।\nबलारातेर्गर्वं परिहरति योऽसौ विजयिनः\nशरण्यो लोकेशो मम भवतु कृष्णोऽक्षिविषयः।।5।।",
    "mahendrādir devo jayati ditijān yasya balato\nna kasya svātantryaṁ kvacid api kṛtau yat-kṛtim ṛte |\nbalārāter garvaṁ pariharati yo 'sau vijayinaḥ\nśaraṇyo lokeśo mama bhavatu kṛṣṇo 'kṣi-viṣayaḥ || 5 ||",
    "महेन्द्र-आदिः देवः जयति दितिजान् यस्य बलतः न कस्य स्वातन्त्र्यं क्वचित् अपि कृतौ यत्-कृतिम् ऋते बल-अरातेः गर्वं परिहरति यः असौ विजयिनः शरण्यः लोक-ईशः मम भवतु कृष्णः अक्षि-विषयः",
    "यस्य बलतः महेन्द्रादिः देवः दितिजान् जयति, यत्कृतिम् ऋते क्वचिदपि कृतौ कस्यचित् स्वातन्त्र्यं न, यः असौ विजयिनः बलारातेः गर्वं परिहरति, (सः) शरण्यः लोकेशः कृष्णः मम अक्षिविषयः भवतु।",
    "May that Kṛṣṇa—by whose power Indra and the other gods conquer the demons; without whose agency no one possesses independence in any action whatsoever; and who humbles the pride of victorious Indra (slayer of Bala)—the refuge and Lord of all worlds, appear before my very eyes!",
    "विवरणम्: केनोपनिषदः यक्षोपाख्याने, तथा गोवर्धनलीलायामपि इन्द्रगर्वभञ्जकत्वं श्रीकृष्णस्य सर्वस्वतन्त्रेश्वरत्वं च व्यज्यते।",
    "Alludes both to Kena Upaniṣad's teaching that the gods win only by Brahman's power (Kena 3.1–12) and to Kṛṣṇa's humbling of Indra's pride in the Govardhana-līlā. 'Balārātiḥ' is a classic epithet of Indra, slayer of the asura Bala."
  ),
  mkKa(
    6,
    "६",
    "विना यस्य ध्यानम् — Transcending Birth, Death & Delusion",
    "विना यस्य ध्यानं व्रजति पशुतां सूकरमुखां\nविना यर्य ज्ञानं जनिमृतिभयं याति जनता।\nविना यर्य स्मृत्या कृमिशतजनिं याति स विभुः\nशरण्यो लोकेशो मम भवतु कृष्णोऽक्षिविषयः।।6।।",
    "vinā yasya dhyānaṁ vrajati paśutāṁ sūkara-mukhāṁ\nvinā yarya jñānaṁ jani-mṛti-bhayaṁ yāti janatā |\nvinā yarya smṛtyā kṛmi-śata-janiṁ yāti sa vibhuḥ\nśaraṇyo lokeśo mama bhavatu kṛṣṇo 'kṣi-viṣayaḥ || 6 ||",
    "विना यस्य ध्यानं व्रजति पशुतां सूकर-मुखां विना यस्य ज्ञानं जनि-मृति-भयं याति जनता विना यस्य स्मृत्या कृमि-शत-जनिं याति सः विभुः शरण्यः लोक-ईशः मम भवतु कृष्णः अक्षि-विषयः",
    "यस्य ध्यानं विना (जीवः) सूकरमुखां पशुतां व्रजति, यस्य ज्ञानं विना जनता जनिमृतिभयं याति, यस्य स्मृत्या विना कृमिशतजनिं याति, सः विभुः शरण्यः लोकेशः कृष्णः मम अक्षिविषयः भवतु।",
    "May that all-pervading Kṛṣṇa—without meditation upon whom beings sink into lowly animal births such as that of swine; without knowledge of whom humankind suffers the dread of birth and death; and without remembrance of whom one wanders through a hundred births as worms—the refuge and Lord of all worlds, appear before my very eyes!",
    "विवरणम्: स्मृति-ध्यान-ज्ञानानां त्रयाणां साधनक्रमः अत्र अभावरूपेण स्मारितः—स्मरणं, ततो ध्यानं, ततस्तत्त्वज्ञानमिति संसारभयविमोचनमार्गः।",
    "Underscores the threefold discipline of remembrance (smṛti), meditation (dhyāna), and liberating knowledge (jñāna) as the sole escape from transmigration. Preserves printed 'यर्य' in pādas 2 and 3 (standard critical reading: 'यस्य')."
  ),
  mkKa(
    7,
    "७",
    "नरातङ्कोट्टङ्कः — Friend of Arjuna & Playmate of Vraja",
    "नरातङ्कोट्टङ्कः शरणशरणो भ्रान्तिहरणो\nघनश्यामो वामो व्रजशिशुवयस्योऽर्जुनसखः।\nस्वयंभूर्भूतानां जनक उचिताचारसुखदः\nशरण्यो लोकेशो मम भवतु कृष्णोऽक्षिविषयः।।7।।",
    "narātaṅkoṭṭaṅkaḥ śaraṇa-śaraṇo bhrānti-haraṇo\nghana-śyāmo vāmo vraja-śiśu-vayasyo 'rjuna-sakhaḥ |\nsvayaṁbhūr bhūtānāṁ janaka ucitācāra-sukhadaḥ\nśaraṇyo lokeśo mama bhavatu kṛṣṇo 'kṣi-viṣayaḥ || 7 ||",
    "नर-आतङ्क-उट्टङ्कः शरण-शरणः भ्रान्ति-हरणः घन-श्यामः वामः व्रज-शिशु-वयस्यः अर्जुन-सखः स्वयंभूः भूतानां जनकः उचित-आचार-सुख-दः शरण्यः लोक-ईशः मम भवतु कृष्णः अक्षि-विषयः",
    "नरातङ्कोट्टङ्कः शरणशरणः भ्रान्तिहरणः घनश्यामः वामः व्रजशिशुवयस्यः अर्जुनसखः स्वयंभूः भूतानां जनकः उचिताचारसुखदः शरण्यः लोकेशः कृष्णः मम अक्षिविषयः भवतु।",
    "May that Kṛṣṇa—cleaver of human dread, refuge of all who seek refuge, remover of delusion, dark as a rain-cloud, enchantingly lovely, childhood playmate of the youths of Vraja and bosom friend of Arjuna, self-existent progenitor of all beings, and bestower of joy through righteous conduct—the refuge and Lord of all worlds, appear before my very eyes!",
    "विवरणम्: 'नरातङ्कोट्टङ्कः' (उट्टङ्कः = पाषाणभेदनशस्त्रम्, यथा टङ्कः शिलां भिनत्ति तथा भक्तानां भयं भिनत्ति), 'भ्रान्तिहरणः' अज्ञाननिवर्तकः, भक्तसखश्च भगवान्।",
    "Pairs intimate pastoral and epic warmth ('vraja-śiśu-vayasyaḥ', 'arjuna-sakhaḥ') with supreme metaphysical titles ('svayaṁbhūḥ', 'bhūtānāṁ janakaḥ', 'bhrānti-haraṇaḥ'). 'Uṭṭaṅka' evokes a chisel splitting away the stone of mortal terror."
  ),
  mkKa(
    8,
    "८",
    "यदा धर्मग्लानिर्भवति — Restorer of Dharma, Sung by the Vedas",
    "यदा धर्मग्लानिर्भवति जगतां क्षोभकरणी\nतदा लोकस्वामी प्रकटितवपुः सेतुधृदजः।\nसतां धाता स्वच्छो निगमगणगीतो व्रजपतिः\nशरण्यो लोकेशो मम भवतु कृष्णोऽक्षिविषयः।।8।।",
    "yadā dharma-glānir bhavati jagatāṁ kṣobha-karaṇī\ntadā loka-svāmī prakaṭita-vapuḥ setu-dhṛd ajaḥ |\nsatāṁ dhātā svaccho nigama-gaṇa-gīto vraja-patiḥ\nśaraṇyo lokeśo mama bhavatu kṛṣṇo 'kṣi-viṣayaḥ || 8 ||",
    "यदा धर्म-ग्लानिः भवति जगतां क्षोभ-करणी तदा लोक-स्वामी प्रकटित-वपुः सेतु-धृत् अजः सतां धाता स्वच्छः निगम-गण-गीतः व्रज-पतिः शरण्यः लोक-ईशः मम भवतु कृष्णः अक्षि-विषयः",
    "यदा जगतां क्षोभकरणी धर्मग्लानिः भवति, तदा लोकस्वामी अजः सेतुधृत् प्रकटितवपुः (भवति); सतां धाता स्वच्छः निगमगणगीतः व्रजपतिः शरण्यः लोकेशः कृष्णः मम अक्षिविषयः भवतु।",
    "May that Kṛṣṇa—who, whenever dharma declines causing turmoil across the worlds, though unborn, manifests His divine form as Lord of the universe to uphold cosmic order; the spotless supporter of the virtuous, sung by all the hosts of the Vedas, Lord of Vraja, refuge and Sovereign of the worlds—appear before my very eyes!",
    "विवरणम्: श्रीमद्भगवद्गीतायाः 'यदा यदा हि धर्मस्य ग्लानिर्भवति भारत' (गीता 4.7) इत्यस्य प्रत्यक्षानुवादः; अजस्यापि अवतारधारणं धर्मसेतुरक्षणाय।",
    "Directly echoes Bhagavad Gītā 4.7 ('yadā yadā hi dharmasya glānir bhavati') and the Upaniṣadic metaphor of the cosmic embankment ('setu-dhṛt', cf. Chāndogya 8.4.1 / Bṛhadāraṇyaka 4.4.22). Completes the classic eight-verse aṣṭakam."
  ),
];

export const KRSNASTAKAM_VERSES: GranthaVerse[] = rawVerses.map((v, idx) =>
  idx === rawVerses.length - 1
    ? { ...v, bhashyaExtract: `${v.bhashyaExtract}\n\n${KRSNASTAKAM_COLOPHON}` }
    : v
);

export const KRSNASTAKAM_GRANTHA: TextEntry = {
  id: "krsnastakam",
  title: "Kṛṣṇāṣṭakam",
  transliteratedTitle:
    "Kṛṣṇāṣṭakam (कृष्णाष्टकम् — श्रीमच्छङ्करभगवत्पूज्यपादविरचितम्)",
  author: "Śrīmad Ādi Śaṅkarācārya (श्रीमच्छङ्करभगवत्पूज्यपादः)",
  century: "8th Century CE",
  school: "Advaita Vedānta (Kevalādvaita — Śaṅkara Paramparā)",
  paramparaId: "advaita",
  schoolTag: "Stotra / Aṣṭakam",
  foundationalText:
    "Classic Eight-Verse Śikhariṇī Hymn Praying for Direct Vision of Śrī Kṛṣṇa as the Witness, Antaryāmin & Lord of Vraja",
  totalVersesOrSutras: "8 Classical Ślokas (Śikhariṇī Metre)",
  language: "Classical Philosophical Sanskrit (संस्कृतम्)",
  scriptStyle: "Śikhariṇī Metre (Refrain: 'śaraṇyo lokeśo mama bhavatu kṛṣṇo 'kṣi-viṣayaḥ')",
  description:
    "Śrī Kṛṣṇāṣṭakam (opening 'śriyāśliṣṭo viṣṇuḥ') is a luminous eight-verse hymn in the stately Śikhariṇī metre traditionally attributed to Śrīmad Ādi Śaṅkarācārya. Every stanza culminates in the ardent prayer 'śaraṇyo lokeśo mama bhavatu kṛṣṇo 'kṣi-viṣayaḥ' ('May Kṛṣṇa, refuge and Lord of the worlds, appear before my very eyes!'). Blending Vedāntic precision with devotional wonder, the hymn celebrates Kṛṣṇa as the Witness of intellects (v. 1), source, sustainer, and dissolver of the cosmos (v. 2), goal of yogic absorption in the heart (v. 3), Bṛhadāraṇyaka Antaryāmin (v. 4), power behind Indra (v. 5), liberator through remembrance, meditation, and knowledge (v. 6), beloved friend of Vraja and Arjuna (v. 7), and unborn restorer of dharma (v. 8).",
  refutationsDet:
    "Refutes the notion that the Supreme Brahman is remote from devotional vision or that cosmic agency belongs independently to deities or mortals.",
  supportsDet:
    "Advaita-bhakti synthesis identifying Śrī Kṛṣṇa with the Witness (dhiyāṁ sākṣī), Antaryāmin, Janmādi-kāraṇa, and Dharma-setu-dhṛt.",
  chapters: [
    {
      id: "krst-ch1",
      chapterTitle: "Kṛṣṇāṣṭakam — Complete Hymn (Verses 1–8)",
      chapterTitleSanskrit: "कृष्णाष्टकम् — सम्पूर्णम् (श्लोकाः १–८)",
      summary:
        "Complete eight-verse Śikhariṇī hymn praying that Śrī Kṛṣṇa—Viṣṇu, Witness of the intellect, Antaryāmin, and Lord of Vraja—appear directly before the devotee's eyes.",
      verses: KRSNASTAKAM_VERSES,
    },
  ],
};
