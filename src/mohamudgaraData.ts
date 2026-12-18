import { TextEntry, GranthaVerse } from "./types";

export const MOHAMUDGARA_COLOPHON =
  "इति श्रीमत्परमहंसपरिव्राजकाचार्यस्य श्रीगोविन्दभगवत्पूज्यपादशिष्यस्य श्रीमच्छङ्करभगवतः कृतौ श्रीमोहमुद्गरः (भजगोविन्दम्) सम्पूर्णः ॥";

const MM_BH = (id: string, mulaExtract: string, englishExplanation: string) => [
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

const mkMm = (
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
  id: `mmg-${n}`,
  number: `श्लोक ${devNum}`,
  title,
  mulaSanskrit,
  mulaIast,
  padaccheda,
  anvaya,
  bhashyaExtract,
  englishTranslation,
  commentaryNotes,
  bhashyas: MM_BH(`mmg-bh-${n}`, bhashyaExtract, commentaryNotes),
});

const rawVerses: GranthaVerse[] = [
  mkMm(
    1,
    "१",
    "भज गोविन्दम् — Seek Govinda, Not Mere Grammar Rules",
    "भज गोविन्दं भज गोवन्दं\nभज गोविन्दं मूढमते।\nसंप्राप्ते संनिहिते काले\nन हि न हि रक्षति डुकृञ्करणे।।1।।",
    "bhaja govindaṁ bhaja govandaṁ\nbhaja govindaṁ mūḍhamate |\nsaṁprāpte saṁnihite kāle\nna hi na hi rakṣati ḍukṛñ-karaṇe || 1 ||",
    "भज गोविन्दं भज गोविन्दं भज गोविन्दं मूढ-मते संप्राप्ते संनिहिते काले न हि न हि रक्षति डुकृञ्-करणे",
    "हे मूढमते! गोविन्दं भज, गोविन्दं भज, गोविन्दं भज; संनिहिते काले संप्राप्ते 'डुकृञ् करणे' (इति व्याकरणसूत्रं) न हि न हि रक्षति।",
    "Seek Govinda, seek Govinda, seek Govinda, O deluded mind! When the appointed hour of death arrives, rules of grammar like 'ḍukṛñ karaṇe' will surely, surely never save you!",
    "विवरणम्: केवलशुष्कपाण्डित्यस्य मरणकाले असामर्थ्यं प्रदर्शयन्तः आचार्याः भक्तिज्ञानसंपन्नं गोविन्दभजनम् उपदिशन्ति।",
    "Tradition holds Ādi Śaṅkarācārya uttered this spontaneous hammer-stroke against delusion ('moha-mudgara') upon hearing an elderly scholar mechanically memorizing Pāṇini's Dhātupāṭha root 'ḍukṛñ karaṇe' in Vārāṇasī. Preserves printed 'गोवन्दं' (standard: 'गोविन्दं')."
  ),
  mkMm(
    2,
    "२",
    "मूढ जहीहि धनागमतृष्णाम् — Relinquish Craving for Wealth",
    "मूढ जहीहि धनागमतृष्णां\nकुरु सद्वुद्धिं मनसि वितृष्णाम्।\nयल्लभसे निजकर्मोपात्तं\nवित्तं तेन विनोदय चित्तम्।।2।।",
    "mūḍha jahīhi dhanāgama-tṛṣṇāṁ\nkuru sadvuddhiṁ manasi vitṛṣṇām |\nyal labhase nija-karmopāttaṁ\nvittaṁ tena vinodaya cittam || 2 ||",
    "मूढ जहीहि धन-आगम-तृष्णां कुरु सद्बुद्धिं मनसि वितृष्णाम् यत् लभसे निज-कर्म-उपात्तं वित्तं तेन विनोदय चित्तम्",
    "हे मूढ! धनागमतृष्णां जहीहि; मनसि वितृष्णां सद्बुद्धिं कुरु; निजकर्मोपात्तं यद् वित्तं लभसे, तेन चित्तं विनोदय।",
    "O fool, cast away the thirst to amass wealth; cultivate a wise mind free of craving! Be content in heart with whatever wealth comes to you through your own honest work.",
    "विवरणम्: सन्तोषः परमं सुखमिति उपदिश्य, तृष्णात्यागेन चित्तशुद्धिं साधयितुं निर्देशः।",
    "Establishes contentment (santoṣa) as the ethical gateway to Vedāntic inquiry. Preserves printed 'सद्वुद्धिं' (standard: 'सद्बुद्धिं')."
  ),
  mkMm(
    3,
    "३",
    "नारीस्तनभरनाभीदेशम् — See Beyond Bodily Infatuation",
    "नारीस्तनभरनाभीदेशं\nदृष्ट्वा मा गा मोहावशम्।\nएतन्मांसवसादिविकारं\nमनसि विचिन्तय वारं वारम्।।3।।",
    "nārī-stana-bhara-nābhī-deśaṁ\ndṛṣṭvā mā gā mohāvaśam |\netan māṁsa-vasādi-vikāraṁ\nmanasi vicintaya vāraṁ vāram || 3 ||",
    "नारी-स्तन-भर-नाभी-देशं दृष्ट्वा मा गाः मोहावेशम् एतत् मांस-वसा-आदि-विकारं मनसि विचिन्तय वारं वारम्",
    "नारीस्तनभरनाभीदेशं दृष्ट्वा मोहावेशं मा गाः; एतत् मांसवसादिविकारम् इति मनसि वारं वारं विचिन्तय।",
    "Seeing the alluring beauty of a human body, do not fall under the sway of infatuation; reflect again and again in your mind that the physical form is merely a modification of flesh, fat, and tissue.",
    "विवरणम्: देहाभिमानकामवासनानिवृत्त्यर्थं वैराग्यभावना। अत्र वस्तुतत्त्वविचारेण मोहक्षयः लक्ष्यते।",
    "Traditional monastic contemplation (pratipakṣa-bhāvanā) aimed not at disrespecting any person, but at dissolving obsessive bodily lust (moha) by seeing the body objectively. Preserves printed 'मोहावशम्' (standard: 'मोहावेशम्')."
  ),
  mkMm(
    4,
    "४",
    "नलिनीदलगतजलम् — Life Is Fleeting as a Dewdrop on a Lotus Leaf",
    "नलिनीदलगतजलमतितरलं\nतद्वज्जीवितमतिशयचपलम्।\nविद्धि व्याध्यभिमानग्रस्तं\nलोकं शोकहतं च समस्तम्।।4।।",
    "nalinī-dala-gata-jalam atitaralaṁ\ntadvaj jīvitam atiśaya-capalam |\nviddhi vyādhy-abhimāna-grastaṁ\nlokaṁ śoka-hataṁ ca samastam || 4 ||",
    "नलिनी-दल-गत-जलम् अति-तरलं तद्वत् जीवितम् अतिशय-चपलम् विद्धि व्याधि-अभिमान-ग्रस्तं लोकं शोक-हतं च समस्तम्",
    "नलिनीदलगतजलम् अतितरलं (अस्ति); तद्वत् जीवितम् अतिशयचपलम्। समस्तं लोकं व्याध्यभिमानग्रस्तं शोकहतं च विद्धि।",
    "Trembling and unstable is a drop of water upon a lotus leaf—just as fleeting and fragile is life! Know that this entire world is gripped by disease and pride, and struck down by grief.",
    "विवरणम्: जीवनस्य अनित्यतां दृष्ट्वा आत्मानुसन्धाने अविलम्बं प्रवृत्तिः कर्तव्या।",
    "One of the most famous similes in Sanskrit philosophy: human lifespan trembles like a dewdrop rolling off a hydrophobic lotus leaf."
  ),
  mkMm(
    5,
    "५",
    "यावद्वित्तोपार्जनसक्तः — Fair-Weather Attachment to the Earner",
    "यावद्वित्तोपार्जनसक्त-\nस्तावन्निजपरिवारो रक्तः।\nपश्चाज्जीवति जर्जरदेहे\nवार्त्तो कोऽपि न पृच्छति गेहे।।5।।",
    "yāvad vittopārjana-saktas\ntāvan nija-parivāro raktaḥ |\npaścāj jīvati jarjara-dehe\nvārtto ko 'pi na pṛcchati gehe || 5 ||",
    "यावत् वित्त-उपार्जन-सक्तः तावत् निज-परिवारः रक्तः पश्चात् जीवति जर्जर-देहे वार्तां कः अपि न पृच्छति गेहे",
    "यावत् (नरः) वित्तोपार्जनसक्तः, तावत् निजपरिवारः रक्तः (भवति); पश्चात् जर्जरदेहे जीवति गेहे कः अपि वार्तां न पृच्छति।",
    "So long as you are able to earn wealth, your family dotes upon you; afterward, when your body grows old and decrepit, no one at home even stops to ask how you are!",
    "विवरणम्: सांसारिकस्नेहस्य स्वार्थपरत्वं प्रदर्श्य, परमात्मैकशरणतां प्रतिपादयति।",
    "Sobering realism urging spiritual independence rather than relying on transactional affection. Preserves printed 'वार्त्तो' (standard: 'वार्तां')."
  ),
  mkMm(
    6,
    "६",
    "यावत्पवनो निवसति देहे — When Breath Departs, All Affection Ends",
    "यावत्पवनो निवसति देहे\nतावत्पृच्छति कुशलं गेहे।\nगतवति वायौ देहापाये\nभार्या बिभ्यति तस्मिन्काये।।6।।",
    "yāvat pavano nivasati dehe\ntāvat pṛcchati kuśalaṁ gehe |\ngatavati vāyau dehāpāye\nbhāryā bibhyati tasmin kāye || 6 ||",
    "यावत् पवनः निवसति देहे तावत् पृच्छति कुशलं गेहे गतवति वायौ देह-अपाये भार्या बिभ्यति तस्मिन् काये",
    "यावत् पवनः देहे निवसति, तावत् गेहे कुशलं पृच्छति; देहापाये वायौ गतवति भार्या अपि तस्मिन् काये बिभ्यति।",
    "So long as breath dwells within this body, people at home inquire after your well-being; the moment breath departs at death, even a beloved spouse shrinks in fear from that very corpse!",
    "विवरणम्: देहः नाहम्, अहं तु देहसाक्षी चैतन्यमात्मा—इति विवेकमुद्बोधयति।",
    "Dramatically drives home the distinction between the inert physical body (jaḍa-deha) and the animating conscious Self (Ātman)."
  ),
  mkMm(
    7,
    "७",
    "बालस्तावत्क्रीडासक्तः — Lost in Play, Youth & Worry—Never Brahman",
    "बालस्तावत्क्रीडासक्त-\nस्तरुणस्तावत्तरूणीसक्तः।\nवृद्धस्तावञ्चिन्तासक्तः\nपरे ब्रह्मणि कोऽपि न सक्तः।।7।।",
    "bālas tāvat krīḍāsaktas\ntaruṇas tāvat tarūṇīsaktaḥ |\nvṛddhas tāvañ cintāsaktaḥ\npare brahmaṇi ko 'pi na saktaḥ || 7 ||",
    "बालः तावत् क्रीडा-आसक्तः तरुणः तावत् तरुणी-आसक्तः वृद्धः तावत् चिन्ता-आसक्तः परे ब्रह्मणि कः अपि न सक्तः",
    "बालः तावत् क्रीडासक्तः, तरुणः तावत् तरुणीसक्तः, वृद्धः तावत् चिन्तासक्तः; परे ब्रह्मणि कः अपि न सक्तः।",
    "In childhood one is absorbed in play; in youth one is absorbed in romance; in old age one is absorbed in anxieties—alas, no one is absorbed in the Supreme Brahman!",
    "विवरणम्: आयुषः सर्वेष्वपि भागेषु अनात्मासक्त्या जीवः समयं क्षपयति, ब्रह्मनिष्ठा तु दुर्लभा।",
    "Unforgettable summary of human procrastination across the three stages of life. Preserves printed 'तरूणीसक्तः' and 'वृद्धस्तावञ्चिन्तासक्तः' (standard: 'तरुणीसक्तः', 'वृद्धस्तावच्चिन्तासक्तः')."
  ),
  mkMm(
    8,
    "८",
    "का ते कान्ता कस्ते पुत्रः — Who Are You? Whence Have You Come?",
    "का ते कान्ता कस्ते पुत्रः\nसंसारोऽयमतीव विचित्रः।\nकस्य त्वं कः कुत आयात\nस्तत्त्वं चिन्तय यदिदं भ्रान्तः।।8।।",
    "kā te kāntā kas te putraḥ\nsaṁsāro 'yam atīva vicitraḥ |\nkasya tvaṁ kaḥ kuta āyāta\ns tattvaṁ cintaya yad idaṁ bhrāntaḥ || 8 ||",
    "का ते कान्ता कः ते पुत्रः संसारः अयम् अतीव विचित्रः कस्य त्वं कः कुतः आयातः तत्त्वं चिन्तय तत् इदं भ्रान्तः",
    "ते कान्ता का? ते पुत्रः कः? अयं संसारः अतीव विचित्रः। त्वं कस्य? कः? कुतः आयातः? भ्रान्तः सन् इदं तत्त्वं चिन्तय।",
    "Who truly is your spouse? Who is your child? Strange indeed is this worldly round! To whom do you belong, who are you, and whence have you come? O bewildered one, ponder this truth!",
    "विवरणम्: 'कोऽहम्' इति आत्मविचारस्य मूलभूतं प्रश्नत्रयं—कस्य त्वं, कः, कुत आयातः।",
    "Launches fundamental Vedāntic Self-inquiry (ātma-vicāra). Preserves printed line break 'आयात / स्तत्त्वं' and 'यदिदं' (standard: 'तदिदं' / 'आयातः / तत्त्वं')."
  ),
  mkMm(
    9,
    "९",
    "सत्सङ्गत्वे निःसङ्गत्वम् — The Golden Ladder to Jīvanmukti",
    "सत्सङ्गत्वे निःसङ्गत्वं\nनिःसङ्गत्वे निर्मोहत्वम्।\nनिर्मोहत्वे निश्चलितत्वं\nनिश्चलितत्वे जीवन्मुक्तिः।।9।।",
    "satsaṅgatve niḥsaṅgatvaṁ\nniḥsaṅgatve nirmmohatvam |\nnirmohatve niścalitatvaṁ\nniścalitatve jīvanmuktiḥ || 9 ||",
    "सत्सङ्गत्वे निःसङ्गत्वं निःसङ्गत्वे निर्मोहत्वं निर्मोहत्वे निश्चलितत्वं निश्चलितत्वे जीवन्मुक्तिः",
    "सत्सङ्गत्वे निःसङ्गत्वं (भवति), निःसङ्गत्वे निर्मोहत्वम्, निर्मोहत्वे निश्चलितत्वम्, निश्चलितत्वे जीवन्मुक्तिः (भवति)।",
    "Through good company comes non-attachment; through non-attachment comes freedom from delusion; through freedom from delusion comes steady stillness of mind; and through steady stillness comes liberation while living (jīvanmukti)!",
    "विवरणम्: अद्वैतसाधनायाः सोपानपरम्परा—सत्सङ्ग → वैराग्य → मोहक्षय → चित्ताचल्य → जीवन्मुक्तिः।",
    "Perhaps the single most-quoted verse of Bhaja Govindam: a concise four-step ladder of Advaita sādhanā culminating in jīvanmukti."
  ),
  mkMm(
    10,
    "१०",
    "वयसि गते कः कामविकारः — When Truth Is Known, Where Is Saṁsāra?",
    "वयसि गते कः कामविकारः\nशुष्के नीरे कः कासारः।\nक्षीणे वित्ते कः परिवारो\nज्ञाते तत्त्वे कः संसारः।।10।।",
    "vayasi gate kaḥ kāma-vikāraḥ\nśuṣke nīre kaḥ kāsāraḥ |\nkṣīṇe vitte kaḥ parivāro\njñāte tattve kaḥ saṁsāraḥ || 10 ||",
    "वयसि गते कः काम-विकारः शुष्के नीरे कः कासारः क्षीणे वित्ते कः परिवारः ज्ञाते तत्त्वे कः संसारः",
    "वयसि गते कामविकारः कः? नीरे शुष्के कासारः कः? वित्ते क्षीणे परिवारः कः? तत्त्वे ज्ञाते संसारः कः?",
    "When youth has passed, where is lust? When water has dried up, where is the lake? When wealth is gone, where are the dependents? And when Truth is realized, where is saṁsāra?",
    "विवरणम्: अज्ञानकल्पितः संसारः तत्त्वज्ञाने सति समूलं निवर्तते, न तु पुनः कदापि उत्तिष्ठति।",
    "Crowning rhetorical parallel: just as a dried-up pond ceases to exist, saṁsāra vanishes utterly upon direct knowledge of Brahman ('jñāte tattve')."
  ),
  mkMm(
    11,
    "११",
    "मा कुरु धनजनयौवनगर्वम् — Time Sweeps Away Pride in a Blink",
    "मा कुरु धनजनयौवनगर्वं\nहरति निमेषात्कालः सर्वम्।\nमायामयमिदमखिलं हित्वा\nब्रह्मपदं त्वं प्रविश विदित्वा।।11।।",
    "mā kuru dhana-jana-yauvana-garvaṁ\nharati nimeṣāt kālaḥ sarvam |\nmāyāmayam idam akhilaṁ hitvā\nbrahma-padaṁ tvaṁ praviśa viditvā || 11 ||",
    "मा कुरु धन-जन-यौवन-गर्वं हरति निमेषात् कालः सर्वम् माया-मयम् इदम् अखिलं हित्वा ब्रह्म-पदं त्वं प्रविश विदित्वा",
    "धनजनयौवनगर्वं मा कुरु; कालः निमेषात् सर्वं हरति। इदम् अखिलं मायामयं हित्वा, त्वं विदित्वा ब्रह्मपदं प्रविश।",
    "Take no pride in wealth, kinsfolk, or youth—Time snatches all of them away in the blink of an eye! Recognizing this entire world as wrought of māyā, leave it behind and enter the supreme state of Brahman!",
    "विवरणम्: अनित्येषु अहंकारं विहाय, अखिलं जगत् मायामयमिति निश्चित्य ब्रह्मभावप्राप्तिः।",
    "Pairs ethical humility with Advaita ontology ('māyāmayam idam akhilam'): renunciation culminates directly in entering 'brahma-pada'."
  ),
  mkMm(
    12,
    "१२",
    "दिनयामिन्यौ सायं प्रातः — Time Plays While Desire Never Lets Go",
    "दिनयामिन्यौ सायं प्रातः\nशिशिरवसन्तौ पुनरायातः।\nकालः क्त्रीडति गच्छत्यायु-\nस्तदपि न मुञ्चत्याशावायुः।।12।।",
    "dina-yāminyau sāyaṁ prātaḥ\nśiśira-vasantau punar āyātaḥ |\nkālaḥ ktrīḍati gacchaty āyus\ntad api na muñcaty āśā-vāyuḥ || 12 ||",
    "दिन-यामिन्यौ सायं प्रातः शिशिर-वसन्तौ पुनः आयातः कालः क्रीडति गच्छति आयुः तत् अपि न मुञ्चति आशा-वायुः",
    "दिनयामिन्यौ सायं प्रातः शिशिरवसन्तौ पुनः आयातः; कालः क्रीडति, आयुः गच्छति, तदपि आशावायुः न मुञ्चति।",
    "Day and night, dusk and dawn, winter and spring return again and again; Time sports on and lifespan slips away—yet the fierce wind of desire still will not let go!",
    "विवरणम्: ऋतुचक्रपरिवर्तनेन आयुःक्षयो भवति, परं जीवं तृष्णावायुः न त्यजति।",
    "Poignant contrast between cyclical nature and shrinking human lifespan. Preserves printed 'क्त्रीडति' (standard: 'क्रीडति')."
  ),
  mkMm(
    13,
    "१३",
    "का ते कान्ताधनगतचिन्ता — Only Good Company Is the Boat Across Saṁsāra",
    "का ते कान्ताधनगतचिन्ता\nवातुल किं तव नास्ति नियन्ता।\nत्रिजगति सज्जनसंगतिरेका\nभवति भवार्णवतरणे नौका।।13।।",
    "kā te kāntā-dhana-gata-cintā\nvātula kiṁ tava nāsti niyantā |\ntrijagati sajjana-saṁgatir ekā\nbhavati bhavārṇava-taraṇe naukā || 13 ||",
    "का ते कान्ता-धन-गत-चिन्ता वातुल किं तव न अस्ति नियन्ता त्रिजगति सज्जन-संगतिः एका भवति भव-अर्णव-तरणे नौका",
    "हे वातुल! ते कान्ताधनगतचिन्ता का? किं तव नियन्ता नास्ति? त्रिजगति सज्जनसंगतिः एका भवार्णवतरणे नौका भवति।",
    "Why this anxious fretting over spouse and wealth, O frenzied mind? Have you no Ruler watching over you? Across the three worlds, the company of the wise alone is the boat to cross the ocean of saṁsāra!",
    "विवरणम्: ईश्वरस्य नियन्तृत्वे विश्वासं कृत्वा सत्सङ्गनौकायाः आश्रयणम्।",
    "Calls upon trust in Īśvara as the cosmic Regulator ('niyantā') and renews praise of satsaṅga as the sole seaworthy vessel across bhavārṇava."
  ),
  mkMm(
    14,
    "१४",
    "जटिली मुण्डी लुञ्चितकेशः — Outward Garb Cannot Replace Wisdom",
    "जटिली मुण्डी लुञ्चितकेशः\nकाषायाम्बरबहुकृतवेषः।\nपश्यन्नपि च न पश्यति मूढो\nह्युदरनिमित्तं बहुकृतवेषः।।14।।",
    "jaṭilī muṇḍī luñcita-keśaḥ\nkāṣāyāmbara-bahukṛta-veṣaḥ |\npaśyann api ca na paśyati mūḍho\nhy udara-nimittaṁ bahukṛta-veṣaḥ || 14 ||",
    "जटिली मुण्डी लुञ्चित-केशः काषाय-अम्बर-बहु-कृत-वेषः पश्यन् अपि च न पश्यति मूढः हि उदर-निमित्तं बहु-कृत-वेषः",
    "जटिली, मुण्डी, लुञ्चितकेशः, काषायाम्बरबहुकृतवेषः (इति) उदरनिमित्तं बहुकृतवेषः मूढः पश्यन् अपि च न पश्यति।",
    "Wearing matted locks, shaving the head, plucking out hair, or dressing in varied ochre robes—even while seeing, the fool sees nothing, assuming countless disguises solely to fill his belly!",
    "विवरणम्: बाह्यवेषमात्रं न मोक्षहेतुः; ज्ञानवैराग्यरहितः संन्यासाडम्बरः निष्फलः।",
    "Sharp critique of performative asceticism devoid of inner realization—true renunciation is of the mind, not the costume."
  ),
  mkMm(
    15,
    "१५",
    "अङ्गं गलितं पलितं मुण्डम् — The Body Fails, Yet Craving Clings",
    "अङ्गं गलितं पलितं मुण्डं\nदशनविहीनं जातं तुण्डम्।\nवृद्धो याति गृहीत्वा दण्डं\nतदपि न मुञ्चत्याशापिण्डम्।।15।।",
    "aṅgaṁ galitaṁ palitaṁ muṇḍaṁ\ndaśana-vihīnaṁ jātaṁ tuṇḍam |\nvṛddho yāti gṛhītvā daṇḍaṁ\ntad api na muñcaty āśā-piṇḍam || 15 ||",
    "अङ्गं गलितं पलितं मुण्डं दशन-विहीनं जातं तुण्डम् वृद्धः याति गृहीत्वा दण्डं तत् अपि न मुञ्चति आशा-पिण्डम्",
    "अङ्गं गलितं, मुण्डं पलितं, तुण्डं दशनविहीनं जातम्; वृद्धः दण्डं गृहीत्वा याति, तदपि आशापिण्डं न मुञ्चति।",
    "Limbs have withered, the head has turned grey, the mouth is left toothless, and the old man walks leaning upon a staff—yet even then he will not let go of the bundle of his desires!",
    "विवरणम्: वार्धक्ये अपि शरीरदौर्बल्येन तृष्णा न जीर्यति; विवेकेनैव तस्या नाशः।",
    "Stark, compassionate portrait of attachment outlasting physical vitality: 'tṛṣṇā na jīryati'—the body ages, craving stays young unless uprooted by wisdom."
  ),
  mkMm(
    16,
    "१६",
    "अग्रे वह्निः पृष्ठे भानुः — Even Austerity Without Knowledge Leaves Hope Bound",
    "अग्रे वह्निः पृष्ठे भानू\nरात्रौ चुबुकसमर्पितजानुः।\nकरतलभिक्षस्तरुतलवास-\nस्तदपि न मुंचत्याशापाशः।।16।।",
    "agre vahniḥ pṛṣṭhe bhānū\nrātrau cubuka-samarpita-jānuḥ |\nkaratala-bhikṣas tarutala-vāsas\ntad api na muṁcaty āśā-pāśaḥ || 16 ||",
    "अग्रे वह्निः पृष्ठे भानुः रात्रौ चुबुक-समर्पित-जानुः कर-तल-भिक्षः तरु-तल-वासः तत् अपि न मुञ्चति आशा-पाशः",
    "अग्रे वह्निः, पृष्ठे भानुः, रात्रौ चुबुकसमर्पितजानुः, करतलभिक्षः, तरुतलवासः (इति तपः); तदपि आशापाशः न मुञ्चति।",
    "Fire blazing in front and sun scorching from behind, curling chin to knees through the cold night, begging alms in cupped palms and sleeping under a tree—yet even then the noose of desire does not let go!",
    "विवरणम्: केवलकायकलेशमात्रेण न आशापाशविमोचनं; आत्मज्ञानेनैव तन्निरासः।",
    "Shows that extreme bodily penance alone cannot sever inner craving ('āśā-pāśa'). Preserves printed 'भानू' and 'मुंचत्याशापाशः' (standard: 'भानुः', 'मुञ्चत्याशापाशः')."
  ),
  mkMm(
    17,
    "१७",
    "कुरुते गङ्गासागरगमनम् — Without Knowledge, No Liberation in a Hundred Births",
    "कुरुते गङ्गासागरगमनं\nव्रतपरिपालनमथवा दानम्।\nज्ञानविहीनः सर्वमतेन\nमुक्तिं न भजति जन्मशतेन।।17।।",
    "kurute gaṅgā-sāgara-gamanaṁ\nvrata-paripālanam athavā dānam |\njñāna-vihīnaḥ sarva-matena\nmuktiṁ na bhajati janma-śatena || 17 ||",
    "कुरुते गङ्गा-सागर-गमनं व्रत-परिपालनम् अथवा दानम् ज्ञान-विहीनः सर्व-मतेन मुक्तिं न भजति जन्म-शतेन",
    "गङ्गासागरगमनं व्रतपरिपालनम् अथवा दानं कुरुते; (किन्तु) ज्ञानविहीनः सर्वमतेन जन्मशतेन मुक्तिं न भजति।",
    "One may journey to Gaṅgāsāgara, observe solemn vows, or bestow generous charity—yet by the consensus of all scriptures, one devoid of liberating knowledge does not attain mokṣa even in a hundred lifetimes!",
    "विवरणम्: 'ज्ञानादेव तु कैवल्यम्' इति वेदान्तसिद्धान्तः; कर्मणा चित्तशुद्धिः, ज्ञानेनैव तु मुक्तिः।",
    "Core Advaita declaration echoing 'ṛte jñānān na muktiḥ'—meritorious deeds purify the mind (citta-śuddhi), but only Self-knowledge liberates."
  ),
  mkMm(
    18,
    "१८",
    "सुरमन्दिरतरुमूलनिवासः — To Whom Does Renunciation Not Bring Joy?",
    "सुरमन्दिरतरुमूलनिवासः\nशय्या भूतलमजिनं वासः।\nसर्वपरिग्रहभोगत्यागः\nकस्य सुखं न करोति विरागः।।18।।",
    "sura-mandira-taru-mūla-nivāsaḥ\nśayyā bhūtalam ajinaṁ vāsaḥ |\nsarva-parigraha-bhoga-tyāgaḥ\nkasya sukhaṁ na karoti virāgaḥ || 18 ||",
    "सुर-मन्दिर-तरु-मूल-निवासः शय्या भूतलम् अजिनं वासः सर्व-परिग्रह-भोग-त्यागः कस्य सुखं न करोति विरागः",
    "सुरमन्दिरतरुमूलनिवासः, भूतलं शय्या, अजिनं वासः, सर्वपरिग्रहभोगत्यागः—(इति) विरागः कस्य सुखं न करोति?",
    "Dwelling in a temple or beneath a tree, sleeping on the bare earth, wearing simple deerskin, and letting go of all possessions and cravings—to whom does such radiant dispassion (virāga) not bring unshakeable joy?",
    "विवरणम्: परिग्रहशून्यता एव अकृत्रिमं स्वातन्त्र्यसुखं जनयति।",
    "Reframes renunciation not as grim deprivation, but as joyful, carefree freedom from clinging."
  ),
  mkMm(
    19,
    "१९",
    "योगरतो वा भोगरतो वा — Who Delights in Brahman Truly Rejoices",
    "योगरतो वा भोगरतो वा\nसंगरतो वा संगविहीनः।\nयस्य ब्रह्मणि रमते चित्तं\nनन्दति नन्दति नन्दत्येव।।19।।",
    "yogarato vā bhogarato vā\nsaṁgarato vā saṁgavihīnaḥ |\nyasya brahmaṇi ramate cittaṁ\nnandati nandati nandaty eva || 19 ||",
    "योग-रतः वा भोग-रतः वा संग-रतः वा संग-विहीनः यस्य ब्रह्मणि रमते चित्तं नन्दति नन्दति नन्दति एव",
    "योगरतः वा, भोगरतः वा, संगरतः वा, संगविहीनः वा—यस्य चित्तं ब्रह्मणि रमते, (सः) नन्दति, नन्दति, नन्दति एव।",
    "Whether engaged in yoga or living in the world, whether surrounded by company or dwelling alone—he whose mind delights in Brahman rejoices, rejoices, truly rejoices!",
    "विवरणम्: आश्रमादिबाह्यभेदात् अतीतः ब्रह्मनिष्ठः जीवन्मुक्तः सततम् आनन्दमनुभवति।",
    "Radiant universalism of Advaita realization: inner absorption in Brahman ('brahmaṇi ramate cittam') transcends every outward lifestyle."
  ),
  mkMm(
    20,
    "२०",
    "भगवद्गीता किंचिदधीता — Gītā, Gaṅgā & Worship of Murāri",
    "भगवद्गीता किंचिदधीता\nगङ्गाजललवकणिका पीता।\nसकृदपि येन मुरारिसमर्चा\nक्रियते तस्य यमेन न चर्चा।।20।।",
    "bhagavad-gītā kiṁcid adhītā\ngaṅgā-jala-lava-kaṇikā pītā |\nsakṛd api yena murāri-samarcā\nkriyate tasya yamena na carcā || 20 ||",
    "भगवद्गीता किंचित् अधीता गङ्गा-जल-लव-कणिका पीता सकृत् अपि येन मुरारि-समर्चा क्रियते तस्य यमेन न चर्चा",
    "येन भगवद्गीता किंचित् अधीता, गङ्गाजललवकणिका पीता, सकृदपि मुरारिसमर्चा क्रियते—तस्य यमेन चर्चा न (भवति)।",
    "Whoever studies even a little of the Bhagavad Gītā, drinks a single drop of Gaṅgā water, and sincerely worships Murāri even once—with such a one, Yama (Death) has no quarrel whatsoever!",
    "विवरणम्: गीतास्वाध्याय-गङ्गासेवन-भगवत्पूजानां माहात्म्यं, श्रद्धाभक्त्या मृत्युभयनाशः।",
    "Accessible triad of grace celebrating scripture (Gītā), sacred purity (Gaṅgā), and loving devotion (Murāri-samarcā)."
  ),
  mkMm(
    21,
    "२१",
    "पुनरपि जननं पुनरपि मरणम् — Save Me from Endless Rebirth, O Murāri!",
    "पुनरपि जननं पुनरपि मरणं\nपुनरपि जननीजठरे शयनम्।\nइह संसाहे बहुदुस्तारे\nकृपयापारे पाहि मुरारे।।21।।",
    "punar api jananaṁ punar api maraṇaṁ\npunar api jananī-jaṭhare śayanam |\niha saṁsāhe bahu-dustāre\nkṛpayāpāre pāhi murāre || 21 ||",
    "पुनः अपि जननं पुनः अपि मरणं पुनः अपि जननी-जठरे शयनम् इह संसारे बहु-दुस्तारे कृपया अपारे पाहि मुरारे",
    "पुनरपि जननं, पुनरपि मरणं, पुनरपि जननीजठरे शयनम्। हे मुरारे! बहुदुस्तारे इह अपारे संसारे कृपया पाहि।",
    "Born again, dying again, lying once more within a mother's womb! In this boundless, hard-to-cross ocean of saṁsāra, save me through Your boundless grace, O Murāri!",
    "विवरणम्: जन्ममरणचक्रस्यात्यन्तं कष्टप्रदत्वं विज्ञाप्य शरणागतवत्सलस्य भगवतः कृपायाचनम्।",
    "The haunting emotional centerpiece of the hymn, distilling the pathos of saṁsāra into three devastating repetitions of 'punar api'. Preserves printed 'संसाहे' (standard: 'संसारे')."
  ),
  mkMm(
    22,
    "२२",
    "रथ्याकर्पटविरचितकन्थः — The Free Sage Beyond Virtue & Vice",
    "रथ्याकर्पटविरचितकन्थः\nपुण्यापुण्यविवर्जितपन्थः।\nयोगी योगनियोजितचित्तो\nरमते बालोन्मत्तवदेव।।22।।",
    "rathyā-karpaṭa-viracita-kanthaḥ\npuṇyāpuṇya-vivarjita-panthaḥ |\nyogī yoga-niyojita-citto\nramate bālonmattavad eva || 22 ||",
    "रथ्या-कर्पट-विरचित-कन्थः पुण्य-अपुन्य-विवर्जित-पन्थः योगी योग-नियोजित-चित्तः रमते बाल-उन्मत्तवत् एव",
    "रथ्याकर्पटविरचितकन्थः पुण्यापुण्यविवर्जितपन्थः योगनियोजितचित्तः योगी बालोन्मत्तवत् एव रमते।",
    "Clad in a quilt patched from roadside rags, walking the path beyond both merit and demerit, the yogin with mind absorbed in yoga sports freely like a child or a blissful mystic!",
    "विवरणम्: जीवन्मुक्तस्य 'बालोन्मत्तपिशाचवत्' लोकदृष्ट्या अनासक्तः आनन्दमयः विहारः।",
    "Evokes the classical Avadhūta / Paramahaṁsa ideal described in Vivekacūḍāmaṇi and Bhāgavata Purāṇa: utterly free of social self-consciousness."
  ),
  mkMm(
    23,
    "२३",
    "कस्त्वं कोऽहं कुत आयातः — Drop the Dream-World & Contemplate the Truth",
    "कस्त्वं कोऽहं कुत आयातः\nका मे जननी को मे तातः।\nइति परिभावय सर्वमसारं\nविश्वं त्यक्त्वा स्वप्नविचारम्।।23।।",
    "kas tvaṁ ko 'haṁ kuta āyātaḥ\nkā me jananī ko me tātaḥ |\niti paribhāvaya sarvam asāraṁ\nviśvaṁ tyaktvā svapna-vicāram || 23 ||",
    "कः त्वं कः अहं कुतः आयातः का मे जननी कः मे तातः इति परिभावय सर्वम् असारं विश्वं त्यक्त्वा स्वप्न-विचारम्",
    "त्वं कः? अहं कः? कुतः आयातः? मे जननी का? मे तातः कः? इति स्वप्नविचारं त्यक्त्वा सर्वं विश्वम् असारं परिभावय।",
    "Who are you? Who am I? Whence have I come? Who is my mother, and who is my father? Cast aside this dream-like chatter and reflect deeply that all the fleeting world is without lasting substance!",
    "विवरणम्: 'कोऽहम्' इति अन्तःकरणशुद्धिपूर्वकः विचारः; अज्ञानस्वप्नात् प्रबोधः।",
    "Deepens v. 8's inquiry into direct first-person investigation ('ko 'ham') and labels empirical attachments 'svapna-vicāra'—thoughts inside a dream."
  ),
  mkMm(
    24,
    "२४",
    "त्वयि मयि चान्यत्रैको विष्णुः — One Viṣṇu in You, in Me & Everywhere",
    "त्वयि मयि चान्यत्रैको विष्णु-\nर्व्यर्थं कुप्यसि मय्यसहिष्णुः।\nसर्वस्मिन्नपि पश्यात्मानं\nसर्वत्रोत्सृज भेदाज्ञानम्।।24।।",
    "tvayi mayi cānyatraiko viṣṇur\nvyarthaṁ kupyasi mayy asahiṣṇuḥ |\nsarvasminn api paśyātmānaṁ\nsarvatrotsṛja bhedājñānam || 24 ||",
    "त्वयि मयि च अन्यत्र एकः विष्णुः व्यर्थं कुप्यसि मयि असहिष्णुः सर्वस्मिन् अपि पश्य आत्मानं सर्वत्र उत्सृज भेद-अज्ञानम्",
    "त्वयि मयि च अन्यत्र एकः विष्णुः (अस्ति); असहिष्णुः मयि व्यर्थं कुप्यसि। सर्वस्मिन् अपि आत्मानं पश्य; सर्वत्र भेदाज्ञानम् उत्सृज।",
    "In you, in me, and everywhere else dwells the one Viṣṇu alone—in vain do you grow intolerant and angry with me! Behold the Self in all beings, and cast away everywhere the ignorance of separateness!",
    "विवरणम्: 'सर्वभूतस्थमात्मानं सर्वभूतानि चात्मनि' (गीता 6.29) इति समदर्शनस्य, अद्वैतस्य च सामाजिकं जीवनरूपम्।",
    "Advaita ethics at its peak: anger and intolerance vanish the moment 'bhedājñāna' (ignorance of difference) yields to seeing the one Viṣṇu / Ātman in every being."
  ),
  mkMm(
    25,
    "२५",
    "शत्रौ मित्रे पुत्रे बन्धौ — Cultivate Equal-Mindedness Everywhere",
    "शत्रौ मित्रे पुत्रे बन्धौ\nमा कुरु यत्रं विग्रहसन्धौ।\nभव समचित्तः सर्वत्र त्वं\nवाञ्छस्यचिराद्यदि विष्णुत्वम्।।25।।",
    "śatrau mitre putre bandhau\nmā kuru yatraṁ vigraha-sandhau |\nbhava samacittaḥ sarvatra tvaṁ\nvāñchasy acirād yadi viṣṇutvam || 25 ||",
    "शत्रौ मित्रे पुत्रे बन्धौ मा कुरु यत्नं विग्रह-सन्धौ भव सम-चित्तः सर्वत्र त्वं वाञ्छसि अचिरात् यदि विष्णुत्वम्",
    "शत्रौ, मित्रे, पुत्रे, बन्धौ विग्रहसन्धौ यत्नं मा कुरु; यदि अचिरात् विष्णुत्वं वाञ्छसि, त्वं सर्वत्र समचित्तः भव।",
    "Do not waste effort in strife or partial alliances among foe, friend, child, or kinsman! If you wish swiftly to attain union with Viṣṇu (viṣṇutva), be equal-minded toward all everywhere!",
    "विवरणम्: 'समत्वं योग उच्यते' (गीता 2.48) इति न्यायेन समचित्ततैव विष्णुत्वप्राप्तिसाधनम्।",
    "Connects Bhagavad Gītā's 'samatvaṁ yoga ucyate' directly to non-dual 'viṣṇutva'—becoming one with the All-Pervading. Preserves printed 'यत्रं' (standard: 'यत्नं')."
  ),
  mkMm(
    26,
    "२६",
    "कामं क्रोधं लोभं मोहम् — Abandon Passions & Ask 'Who Am I?'",
    "कामं क्त्रोधं लोभं मोहं\nत्यक्त्वात्मानं भावय कोऽहम्।\nआत्मज्ञानविहीना मूढा-\nस्ते पच्यन्ते नरकनिगूढाः।।26।।",
    "kāmaṁ ktrodhaṁ lobhaṁ mohaṁ\ntyaktvātmānaṁ bhāvaya ko 'ham |\nātma-jñāna-vihīnā mūḍhās\nte pacyante naraka-nigūḍhāḥ || 26 ||",
    "कामं क्रोधं लोभं मोहं त्यक्त्वा आत्मानं भावय कः अहम् आत्म-ज्ञान-विहीनाः मूढाः ते पच्यन्ते नरक-निगूढाः",
    "कामं, क्रोधं, लोभं, मोहं त्यक्त्वा 'कोऽहम्' इति आत्मानं भावय; ये आत्मज्ञानविहीनाः मूढाः, ते नरकनिगूढाः पच्यन्ते।",
    "Cast off lust, anger, greed, and delusion, and contemplate your true Self: 'Who am I?' Those fools devoid of Self-knowledge are trapped and tormented in the depths of suffering!",
    "विवरणम्: कामक्रोधादित्यागपूर्वकं 'कोऽहम्' इति आत्मविचारः परमः पुरुषार्थः।",
    "Links emotional purification directly to Ramana-style 'ko 'ham' Self-inquiry. Preserves printed 'क्त्रोधं' (standard: 'क्रोधं')."
  ),
  mkMm(
    27,
    "२७",
    "गेयं गीतानामसहस्रम् — Daily Rule of Gītā, Dhyāna, Satsaṅga & Charity",
    "गेयं गीतानामसहस्रं\nध्येयं श्रीपतिरूपमजस्रम्।\nनेयं सज्जनसङ्गे चित्तं\nदेयं दीनजनाय च वित्तम्।।27।।",
    "geyaṁ gītā-nāma-sahasraṁ\ndhyeyaṁ śrīpati-rūpam ajasram |\nneyaṁ sajjana-saṅge cittaṁ\ndeyaṁ dīna-janāya ca vittam || 27 ||",
    "गेयं गीता-नाम-सहस्रं ध्येयं श्री-पति-रूपम् अजस्रं नेयं सज्जन-सङ्गे चित्तं देयं दीन-जनाय च वित्तम्",
    "गीतानामसहस्रं गेयं, श्रीपतिरूपम् अजस्रं ध्येयं, चित्तं सज्जनसङ्गे नेयं, दीनजनाय च वित्तं देयम्।",
    "Chant the Bhagavad Gītā and the Thousand Names of Viṣṇu; meditate unceasingly on the form of Śrīpati (Lord of Lakṣmī); lead your mind into the company of the wise; and share your wealth with those in need!",
    "विवरणम्: गृहस्थस्य साधकस्य च नित्यसाधनचतुष्टयम्—स्वाध्यायः, ध्यानं, सत्सङ्गः, दानं च।",
    "A luminous four-part daily sādhana formula integrating scripture (Gītā + Viṣṇu Sahasranāma), meditation, satsaṅga, and compassionate charity (dāna)."
  ),
  mkMm(
    28,
    "२८",
    "सुखतः क्रियते रामाभोगः — Fleeting Pleasure Leads to Disease",
    "सुखतः क्त्रियते रामाभोगः\nपश्चाद्धन्त शरीरे रोगः।\nयद्यपि लोके मरणं शरणं\nतदपि न मुञ्चति पापाचरणम्।।28।।",
    "sukhataḥ ktriyate rāmā-bhogaḥ\npaścād dhanta śarīre rogaḥ |\nyady api loke maraṇaṁ śaraṇaṁ\ntad api na muñcati pāpācaraṇam || 28 ||",
    "सुखतः क्रियते रामा-भोगः पश्चात् हन्त शरीरे रोगः यदि अपि लोके मरणं शरणं तत् अपि न मुञ्चति पाप-आचरणम्",
    "सुखतः रामाभोगः क्रियते; हन्त! पश्चात् शरीरे रोगः (भवति)। यद्यपि लोके मरणं शरणं, तदपि (जनः) पापाचरणं न मुञ्चति।",
    "Indulgence is pursued for pleasure, yet alas, afterward disease overtakes the body! Even though death is the inescapable end in this world, people still will not abandon wrongful deeds!",
    "विवरणम्: विषयलोलुपतायाः परिणामं दृष्ट्वा अपि अविवेकिजनः पापकर्म न त्यजति।",
    "Wry reminder of karma and consequence. Preserves printed 'क्त्रियते' (standard: 'क्रियते')."
  ),
  mkMm(
    29,
    "२९",
    "अर्थमनर्थं भावय नित्यम् — Wealth Breeds Anxiety, Not True Joy",
    "अर्थमनर्थं भावय नित्यं\nनास्ति ततः सुखलेशः सत्यम्।\nपुत्रादपि धनभाजां भीतिः\nसर्वत्रैषा विहिता रीतिः।।29।।",
    "artham anarthaṁ bhāvaya nityaṁ\nnāsti tataḥ sukha-leśaḥ satyam |\nputrād api dhanabhājāṁ bhītiḥ\nsarvatraiṣā vihitā rītiḥ || 29 ||",
    "अर्थम् अनर्थं भावय नित्यं न अस्ति ततः सुख-लेशः सत्यं पुत्रात् अपि धन-भाजां भीतिः सर्वत्र एषा विहिता रीतिः",
    "अर्थं नित्यम् अनर्थं भावय; सत्यं ततः सुखलेशः नास्ति। धनभाजां पुत्रादपि भीतिः (भवति); सर्वत्र एषा रीतिः विहिता।",
    "Reflect always that hoarded wealth is a source of misfortune—truly there is not even a trace of lasting joy in it! The wealthy come to fear even their own sons; everywhere this is the way of the world!",
    "विवरणम्: 'अर्थस्य साधने दुःखं रक्षणे व्यये च' इति धनासक्तिनिषेधः।",
    "Echoes the classical Sanskrit proverb on wealth bringing anxiety at acquisition, guarding, and loss alike."
  ),
  mkMm(
    30,
    "३०",
    "प्राणायामं प्रत्याहारम् — Breath Control, Viveka & Samādhi",
    "प्राणायामं प्रत्याहारं\nनित्यानित्यविवेकविचारम्।\nजाप्यसमेतसमाधिविधानं\nकुर्ववधानं महदवधानम्।।30।।",
    "prāṇāyāmaṁ pratyāhāraṁ\nnityānitya-viveka-vicāram |\njāpya-sameta-samādhi-vidhānaṁ\nkurv avadhānaṁ mahad avadhānam || 30 ||",
    "प्राणायामं प्रत्याहारं नित्य-अनित्य-विवेक-विचारं जाप्य-समेत-समाधि-विधानं कुरु अवधानं महत् अवधानम्",
    "प्राणायामं, प्रत्याहारं, नित्यानित्यविवेकविचारं, जाप्यसमेतसमाधिविधानं—अवधानं महत् अवधानं कुरु।",
    "Practice prāṇāyāma (breath-mastery), pratyāhāra (withdrawal of the senses), discernment between the eternal and the transient, and steadfast samādhi joined with japa—attend to this with the utmost care!",
    "विवरणम्: योगवेदान्तयोः सुन्दरः समन्वयः—प्राणायाम-प्रत्याहार-विवेक-जप-समाधीनां सम्यक् अभ्यासः।",
    "Harmonizes rāja-yoga discipline (prāṇāyāma, pratyāhāra, samādhi), bhakti (japa), and jñāna-yoga (nityānitya-vastu-viveka) in a single verse."
  ),
  mkMm(
    31,
    "३१",
    "गुरुचरणाम्बुजनिर्भरभक्तः — Behold the Lord Dwelling in Your Own Heart",
    "गुरुचरणाम्बुजनिर्भरभक्तः\nसंसारदचिराद्भव मुक्तः।\nसेन्द्रियमानसनियमादेवं\nद्रक्ष्यसि निजहृदयस्थं देवम्।।31।।",
    "guru-caraṇāmbuja-nirbhara-bhaktaḥ\nsaṁsārad acirād bhava muktaḥ |\nsendriya-mānasa-niyamād evaṁ\ndrakṣyasi nija-hṛdayasthaṁ devam || 31 ||",
    "गुरु-चरण-अम्बुज-निर्भर-भक्तः संसारात् अचिरात् भव मुक्तः स-इन्द्रिय-मानस-नियमात् एवं द्रक्ष्यसि निज-हृदय-स्थं देवम्",
    "गुरुचरणाम्बुजनिर्भरभक्तः (सन्) अचिरात् संसारात् मुक्तः भव। एवं सेन्द्रियमानसनियमात् निजहृदयस्थं देवं द्रक्ष्यसि।",
    "Filled with unwavering devotion to the lotus feet of your Guru, be freed swiftly from saṁsāra! Thus, through mastery of senses and mind, you will behold the Supreme Lord shining right within your own heart!",
    "विवरणम्: गुरुभक्त्या इन्द्रियमनोनियमेन च स्वहृदयस्थपरमात्मसाक्षात्कारः इति सम्पूर्णस्य मोहमुद्गरस्य परमं तात्पर्यम्।",
    "Crowning benediction uniting Guru-bhakti, self-mastery, and direct inward Advaita realization: 'nija-hṛdayasthaṁ devam'. Preserves printed 'संसारदचिराद्भव' (standard: 'संसारादचिराद्भव')."
  ),
];

export const MOHAMUDGARA_VERSES: GranthaVerse[] = rawVerses.map((v, idx) =>
  idx === rawVerses.length - 1
    ? { ...v, bhashyaExtract: `${v.bhashyaExtract}\n\n${MOHAMUDGARA_COLOPHON}` }
    : v
);

export const MOHAMUDGARA_GRANTHA: TextEntry = {
  id: "mohamudgara",
  title: "Mohamudgaraḥ (Bhaja Govindam)",
  transliteratedTitle:
    "Mohamudgaraḥ / Bhaja Govindam (मोहमुद्गरः — श्रीमच्छङ्करभगवत्पूज्यपादविरचितम्)",
  author: "Śrīmad Ādi Śaṅkarācārya (श्रीमच्छङ्करभगवत्पूज्यपादः)",
  century: "8th Century CE",
  school: "Advaita Vedānta (Kevalādvaita — Śaṅkara Paramparā)",
  paramparaId: "advaita",
  schoolTag: "Stotra / Prakaraṇa-Gītam",
  foundationalText:
    "The Famous Thirty-One-Verse 'Hammer Against Delusion' Calling Seekers to Viveka, Vairāgya, Bhakti & Self-Knowledge",
  totalVersesOrSutras: "31 Classical Ślokas (Dvādaśa-mañjarikā + Carpaṭa-pañjarikā)",
  language: "Classical Philosophical Sanskrit (संस्कृतम्)",
  scriptStyle: "Pajjhaṭikā / Moric Metre (Musical Rhymed Cadence)",
  description:
    "Mohamudgaraḥ ('Hammer Against Delusion'), universally cherished as Bhaja Govindam, is Ādi Śaṅkarācārya's most famous musical call to spiritual awakening. Opening with the thunderous refrain 'bhaja govindaṁ mūḍhamate', its thirty-one rhymed stanzas sweep away shallow pedantry (v. 1), craving for wealth (vv. 2, 29), fleeting youth and bodily pride (vv. 3–7, 11–12, 15), and hollow ascetic garb (vv. 14, 16), while lighting the royal road of satsaṅga to jīvanmukti (v. 9), Self-inquiry 'ko 'ham' (vv. 8, 23, 26), seeing the one Viṣṇu in all beings (vv. 24–25), daily sādhana (vv. 27, 30), and beholding the Lord dwelling within one's own heart (v. 31).",
  refutationsDet:
    "Shatters complacency, dry scholarship divorced from realization, transactional attachment, performative asceticism, and the ignorance of separateness (bhedājñāna).",
  supportsDet:
    "Viveka-vairāgya, satsaṅga → jīvanmukti, equal-minded non-duality (viṣṇutva), daily Gītā/japa/dāna practice, and Guru-grace revealing the indwelling Lord.",
  chapters: [
    {
      id: "mmg-ch1",
      chapterTitle: "Mohamudgaraḥ (Bhaja Govindam) — Complete Hymn (Verses 1–31)",
      chapterTitleSanskrit: "मोहमुद्गरः (भजगोविन्दम्) — सम्पूर्णम् (श्लोकाः १–३१)",
      summary:
        "Complete 31-verse 'Hammer Against Delusion' awakening discrimination, dispassion, devotion to Govinda, equal vision, and direct realization of the indwelling Self.",
      verses: MOHAMUDGARA_VERSES,
    },
  ],
};
