import { GranthaChapter, GranthaVerse } from "./types";
import { enrichGitaAdhyaya1Verses } from "./gitaAdhyaya1BhashyasData";

const RAW_GITA_ADHYAYA_1_VERSES: GranthaVerse[] = [
  {
    id: "bg-1-1",
    number: "1.1",
    title: "The Inquiry of Dhṛtarāṣṭra: Dharmakṣetra Kurukṣetra",
    mulaSanskrit: "धर्मक्षेत्रे कुरुक्षेत्रे समवेता युयुत्सवः ।\nमामकाः पाण्डवाश्चैव किमकुर्वत सञ्जय ॥ १ ॥",
    mulaIast: "dharma-kṣetre kuru-kṣetre samavetā yuyutsavaḥ |\nmāmakāḥ pāṇḍavāś caiva kim akurvata sañjaya || 1 ||",
    padaccheda: "धर्म-क्षेत्रे, कुरु-क्षेत्रे, समवेताः, युयुत्सवः, मामकाः, पाण्डवाः, च, एव, किम्, अकुर्वत, सञ्जय",
    anvaya: "सञ्जय! धर्मक्षेत्रे कुरुक्षेत्रे समवेताः युयुत्सवः मामकाः पाण्डवाः च एव किम् अकुर्वत?",
    bhashyaExtract: "धृतराष्ट्रो जन्मान्धो विवेकहीनश्च सञ्जयं पृच्छति । धर्मक्षेत्रे पुण्याभिवृद्धिकरे कुरुक्षेत्रे युयुत्सवो योद्धुमिच्छवः समवेता एकत्र प्राप्ता मदीयाः पुत्रा दुर्योधनादयः पाण्डवाश्च युधिष्ठिरादयः किं कृतवन्तः? 'मामकाः' इति भेदमतिः संसारमूलम् ।",
    englishTranslation: "Dhṛtarāṣṭra said: O Sañjaya, assembled on the sacred field of Kurukṣetra, eager for battle, what did my sons and the sons of Pāṇḍu do?",
    commentaryNotes: "The inaugural verse of the Gītā. The battle represents the perennial inner conflict between Dharma (righteousness) and Adharma (delusion), with Kurukṣetra representing both the historical field and the human psycho-physical organism."
  },
  {
    id: "bg-1-2",
    number: "1.2",
    title: "Duryodhana Surveys the Pāṇḍava Array",
    mulaSanskrit: "दृष्ट्वा तु पाण्डवानीकं व्यूढं दुर्योधनस्तदा ।\nआचार्यमुपसङ्गम्य राजा वचनमब्रवीत् ॥ २ ॥",
    mulaIast: "dṛṣṭvā tu pāṇḍavānīkaṁ vyūḍhaṁ duryodhanas tadā |\nācāryam upasaṅgamya rājā vacanam abravīt || 2 ||",
    padaccheda: "दृष्ट्वा, तु, पाण्डव-अनीकम्, व्यूढम्, दुर्योधनः, तदा, आचार्यम्, उपसङ्गम्य, राजा, वचनम्, अब्रवीत्",
    anvaya: "तदा तु राजा दुर्योधनः व्यूढं पाण्डवानीकं दृष्ट्वा, आचार्यम् उपसङ्गम्य वचनम् अब्रवीत् ।",
    englishTranslation: "Sañjaya said: Having beheld the army of the Pāṇḍavas arrayed in battle formation, King Duryodhana approached his preceptor Droṇa and spoke these words."
  },
  {
    id: "bg-1-3",
    number: "1.3",
    title: "Behold the Mighty Array of the Pāṇḍavas",
    mulaSanskrit: "पश्यैतां पाण्डुपुत्राणामाचार्य महतीं चमूम् ।\nव्यूढां द्रुपदपुत्रेण तव शिष्येण धीमता ॥ ३ ॥",
    mulaIast: "paśyaitāṁ pāṇḍu-putrāṇām ācārya mahatīṁ camūm |\nvyūḍhāṁ drupada-putreṇa tava śiṣyeṇa dhīmatā || 3 ||",
    padaccheda: "पश्य, एताम्, पाण्डु-पुत्राणाम्, आचार्य, महतीम्, चमूम्, व्यूढाम्, द्रुपद-पुत्रेण, तव, शिष्येण, धीमता",
    anvaya: "आचार्य! तव धीमता शिष्येण द्रुपदपुत्रेण व्यूढां पाण्डुपुत्राणाम् एतां महतीं चमूं पश्य ।",
    englishTranslation: "Behold, O Preceptor, this mighty army of the sons of Pāṇḍu, arrayed in battle formation by the son of Drupada (Dhṛṣṭadyumna), your own intelligent disciple!"
  },
  {
    id: "bg-1-4",
    number: "1.4",
    title: "Principal Warriors in the Pāṇḍava Host",
    mulaSanskrit: "अत्र शूरा महेष्वासा भीमार्जुनसमा युधि ।\nयुयुधानो विराटश्च द्रुपदश्च महारथः ॥ ४ ॥",
    mulaIast: "atra śūrā maheṣv-āsā bhīmārjuna-samā yudhi |\nyuyudhāno virāṭaś ca drupadaś ca mahā-rathaḥ || 4 ||",
    padaccheda: "अत्र, शूराः, महा-इष्वासाः, भीम-अर्जुन-समाः, युधि, युयुधानः, विराटः, च, द्रुपदः, च, महा-रथः",
    anvaya: "अत्र युधि भीमार्जुनसमाः शूराः महेष्वासाः (सन्ति) — युयुधानः, विराटः च, महारथः द्रुपदः च ।",
    englishTranslation: "Here are heroic archers, equals in battle to Bhīma and Arjuna: Yuyudhāna (Sātyaki), Virāṭa, and the great chariot-warrior Drupada;"
  },
  {
    id: "bg-1-5",
    number: "1.5",
    title: "Valiant Allies of the Pāṇḍavas",
    mulaSanskrit: "धृष्टकेतुश्चेकितानः काशिराजश्च वीर्यवान् ।\nपुरुजित्कुन्तिभोजश्च शैब्यश्च नरपुङ्गवः ॥ ५ ॥",
    mulaIast: "dhṛṣṭaketuś cekitānaḥ kāśirājaś ca vīryavān |\npurujit kuntibhojaś ca śaibyaś ca nara-puṅgavaḥ || 5 ||",
    padaccheda: "धृष्टकेतुः, चेकितानः, काशिराजः, च, वीर्यवान्, पुरुजित्, कुन्तिभोजः, च, शैब्यः, च, नर-पुङ्गवः",
    anvaya: "धृष्टकेतुः, चेकितानः, वीर्यवान् काशिराजः च, पुरुजित्, कुन्तिभोजः च, नरपुङ्गवः शैब्यः च ।",
    englishTranslation: "Dhṛṣṭaketu, Cekitāna, and the valiant King of Kāśī; Purujit, Kuntibhoja, and Śaibya, the foremost among men;"
  },
  {
    id: "bg-1-6",
    number: "1.6",
    title: "Yudhāmanyu, Uttamaujā, Abhimanyu, and the Draupadeyas",
    mulaSanskrit: "युधामन्युश्च विक्रान्त उत्तमौजाश्च वीर्यवान् ।\nसौभद्रो द्रौपदेयाश्च सर्व एव महारथाः ॥ ६ ॥",
    mulaIast: "yudhāmanyuś ca vikrānta uttamaujāś ca vīryavān |\nsaubhadro draupadeyāś ca sarva eva mahā-rathāḥ || 6 ||",
    padaccheda: "युधामन्युः, च, विक्रान्तः, उत्तमौजाः, च, वीर्यवान्, सौभद्रः, द्रौपदेयाः, च, सर्वे, एव, महा-रथाः",
    anvaya: "विक्रान्तः युधामन्युः च, वीर्यवान् उत्तमौजाः च, सौभद्रः, द्रौपदेयाः च—सर्वे एव महारथाः (सन्ति) ।",
    englishTranslation: "The courageous Yudhāmanyu, the powerful Uttamaujā, the son of Subhadrā (Abhimanyu), and the five sons of Draupadī—all of them great chariot-warriors."
  },
  {
    id: "bg-1-7",
    number: "1.7",
    title: "Duryodhana Names the Leaders of the Kaurava Army",
    mulaSanskrit: "अस्माकं तु विशिष्टा ये तान्निबोध द्विजोत्तम ।\nनायका मम सैन्यस्य संज्ञार्थं तान्ब्रवीमि ते ॥ ७ ॥",
    mulaIast: "asmākaṁ tu viśiṣṭā ye tān nibodha dvijottama |\nnāyakā mama sainyasya saṁjñārthaṁ tān bravīmi te || 7 ||",
    padaccheda: "अस्माकम्, तु, विशिष्टाः, ये, तान्, निबोध, द्विज-उत्तम, नायकाः, मम, सैन्यस्य, संज्ञा-अर्थम्, तान्, ब्रवीमि, ते",
    anvaya: "द्विजोत्तम! अस्माकं तु ये विशिष्टाः मम सैन्यस्य नायकाः, तान् निबोध; संज्ञार्थं ते तान् ब्रवीमि ।",
    englishTranslation: "Now learn also, O best of the twice-born, who are the most distinguished warriors on our side—the commanders of my army. I name them for your information:"
  },
  {
    id: "bg-1-8",
    number: "1.8",
    title: "Droṇa, Bhīṣma, Karṇa, and the Kaurava Champions",
    mulaSanskrit: "भवान्भीष्मश्च कर्णश्च कृपश्च समितिञ्जयः ।\nअश्वत्थामा विकर्णश्च सौमदत्तिस्तथैव च ॥ ८ ॥",
    mulaIast: "bhavān bhīṣmaś ca karṇaś ca kṛpaś ca samitiñjayaḥ |\naśvatthāmā vikarṇaś ca saumadattis tathaiva ca || 8 ||",
    padaccheda: "भवान्, भीष्मः, च, कर्णः, च, कृपः, च, समितिञ्जयः, अश्वत्थामा, विकर्णः, च, सौमदत्तिः, तथा, एव, च",
    anvaya: "भवान्, भीष्मः च, कर्णः च, समितिञ्जयः कृपः च, अश्वत्थामा, विकर्णः च, तथा एव च सौमदत्तिः ।",
    englishTranslation: "Your venerable self, Bhīṣma, Karṇa, and Kṛpa, ever victorious in battle; Aśvatthāmā, Vikarṇa, and Bhūriśravas, the son of Somadatta;"
  },
  {
    id: "bg-1-9",
    number: "1.9",
    title: "Countless Heroes Ready to Yield Life for Duryodhana",
    mulaSanskrit: "अन्ये च बहवः शूरा मदर्थे त्यक्तजीविताः ।\nनानाशस्त्रप्रहरणाः सर्वे युद्धविशारदाः ॥ ९ ॥",
    mulaIast: "anye ca bahavaḥ śūrā mad-arthe tyakta-jīvitāḥ |\nnānā-śastra-praharaṇāḥ sarve yuddha-viśāradāḥ || 9 ||",
    padaccheda: "अन्ये, च, बहवः, शूराः, मत्-अर्थे, त्यक्त-जीविताः, नाना-शस्त्र-प्रहरणाः, सर्वे, युद्ध-विशारदाः",
    anvaya: "मदर्थे त्यक्तजीविताः नानाशस्त्रप्रहरणाः अन्ये च बहवः शूराः (सन्ति); सर्वे युद्धविशारदाः ।",
    englishTranslation: "And many other heroes prepared to lay down their lives for my sake, armed with diverse weapons and missiles, and all skilled in the art of warfare."
  },
  {
    id: "bg-1-10",
    number: "1.10",
    title: "Comparing the Two Armies Under Bhīṣma and Bhīma",
    mulaSanskrit: "अपर्याप्तं तदस्माकं बलं भीष्माभिरक्षितम् ।\nपर्याप्तं त्विदमेतेषां बलं भीमाभिरक्षितम् ॥ १० ॥",
    mulaIast: "aparyāptaṁ tad asmākaṁ balaṁ bhīṣmābhirakṣitam |\nparyāptaṁ tv idam eteṣāṁ balaṁ bhīmābhirakṣitam || 10 ||",
    padaccheda: "अपर्याप्तम्, तत्, अस्माकम्, बलम्, भीष्म-अभिरक्षितम्, पर्याप्तम्, तु, इदम्, एतेषाम्, बलम्, भीम-अभिरक्षितम्",
    anvaya: "भीष्माभिरक्षितम् अस्माकं तद् बलम् अपर्याप्तम्; भीमाभिरक्षितम् एतेषाम् इदं बलं तु पर्याप्तम् ।",
    englishTranslation: "Immeasurable (or insufficient against them) is this army of ours marshaled by Bhīṣma, whereas that army of theirs marshaled by Bhīma is well-measured (or limited)."
  },
  {
    id: "bg-1-11",
    number: "1.11",
    title: "Duryodhana's Order: Protect Bhīṣma Above All",
    mulaSanskrit: "अयनेषु च सर्वेषु यथाभागमवस्थिताः ।\nभीष्ममेवाभिरक्षन्तु भवन्तः सर्व एव हि ॥ ११ ॥",
    mulaIast: "ayaneṣu ca sarveṣu yathā-bhāgam avasthitāḥ |\nbhīṣmam evābhirakṣantu bhavantaḥ sarva eva hi || 11 ||",
    padaccheda: "अयनेषु, च, सर्वेषु, यथा-भागम्, अवस्थिताः, भीष्मम्, एव, अभिरक्षन्तु, भवन्तः, सर्वे, एव, हि",
    anvaya: "सर्वेषु च अयनेषु यथाभागम् अवस्थिताः भवन्तः सर्वे एव हि भीष्मम् एव अभिरक्षन्तु ।",
    englishTranslation: "Therefore, stationed in your respective strategic divisions across all fronts, let all of you protect Grandfather Bhīṣma alone!"
  },
  {
    id: "bg-1-12",
    number: "1.12",
    title: "Bhīṣma's Lion-Roar and Conch Blast",
    mulaSanskrit: "तस्य सञ्जनयन्हर्षं कुरुवृद्धः पितामहः ।\nसिंहनादं विनद्योच्चैः शङ्खं दध्मौ प्रतापवान् ॥ १२ ॥",
    mulaIast: "tasya sañjanayan harṣaṁ kuru-vṛddhaḥ pitāmahaḥ |\nsiṁha-nādaṁ vinadyoccaiḥ śaṅkhaṁ dadhmau pratāpavān || 12 ||",
    padaccheda: "तस्य, सञ्जनयन्, हर्षम्, कुरु-वृद्धः, पितामहः, सिंह-नादम्, विनद्य, उच्चैः, शङ्खम्, दध्मौ, प्रतापवान्",
    anvaya: "प्रतापवान् कुरुवृद्धः पितामहः तस्य हर्षं सञ्जनयन्, उच्चैः सिंहनादं विनद्य शङ्खं दध्मौ ।",
    englishTranslation: "To gladden Duryodhana's heart, the mighty grandsire Bhīṣma, eldest of the Kurus, uttered a resounding lion-roar and blew his conch loudly."
  },
  {
    id: "bg-1-13",
    number: "1.13",
    title: "The Tumultuous War-Symphony of the Kaurava Host",
    mulaSanskrit: "ततः शङ्खाश्च भेर्यश्च पणवानकगोमुखाः ।\nसहसैवाभ्यहन्यन्त स शब्दस्तुमुलोऽभवत् ॥ १३ ॥",
    mulaIast: "tataḥ śaṅkhāś ca bheryaś ca paṇavānaka-gomukhāḥ |\nsahasaivābhyahanyanta sa śabdas tumulo'bhavat || 13 ||",
    padaccheda: "ततः, शङ्खाः, च, भेर्यः, च, पणव-आनक-गोमुखाः, सहसा, एव, अभ्यहन्यन्त, सः, शब्दः, तुमुलः, अभवत्",
    anvaya: "ततः शङ्खाः च भेर्यः च पणवानकगोमुखाः सहसा एव अभ्यहन्यन्त; सः शब्दः तुमुलः अभवत् ।",
    englishTranslation: "Thereupon conches, kettledrums, tabors, trumpets, and war-horns suddenly blared forth together; and that combined sound was tremendous."
  },
  {
    id: "bg-1-14",
    number: "1.14",
    title: "Kṛṣṇa and Arjuna Sound Their Divine Conches",
    mulaSanskrit: "ततः श्वेतैर्हयैर्युक्ते महति स्यन्दने स्थितौ ।\nमाधवः पाण्डवश्चैव दिव्यौ शङ्खौ प्रदध्मतुः ॥ १४ ॥",
    mulaIast: "tataḥ śvetair hayair yukte mahati syandane sthitau |\nmādhavaḥ pāṇḍavaś caiva divyau śaṅkhau pradadhmatuḥ || 14 ||",
    padaccheda: "ततः, श्वेतैः, हयैः, युक्ते, महति, स्यन्दने, स्थितौ, माधवः, पाण्डवः, च, एव, दिव्यौ, शङ्खौ, प्रदध्मतुः",
    anvaya: "ततः श्वेतैः हयैः युक्ते महति स्यन्दने स्थितौ माधवः पाण्डवः च एव दिव्यौ शङ्खौ प्रदध्मतुः ।",
    englishTranslation: "Then, seated in their magnificent chariot yoked to white horses, Lord Mādhava (Kṛṣṇa) and Arjuna blew their celestial conches."
  },
  {
    id: "bg-1-15",
    number: "1.15",
    title: "Pāñcajanya, Devadatta, and Pauṇḍra",
    mulaSanskrit: "पाञ्चजन्यं हृषीकेशो देवदत्तं धनञ्जयः ।\nपौण्ड्रं दध्मौ महाशङ्खं भीमकर्मा वृकोदरः ॥ १५ ॥",
    mulaIast: "pāñcajanyaṁ hṛṣīkeśo devadattaṁ dhanañjayaḥ |\npauṇḍraṁ dadhmau mahā-śaṅkhaṁ bhīma-karmā vṛkodaraḥ || 15 ||",
    padaccheda: "पाञ्चजन्यम्, हृषीकेशः, देवदत्तम्, धनञ्जयः, पौण्ड्रम्, दध्मौ, महा-शङ्खम्, भीम-कर्मा, वृकोदरः",
    anvaya: "हृषीकेशः पाञ्चजन्यम्, धनञ्जयः देवदत्तम्, भीमकर्मा वृकोदरः महाशङ्खं पौण्ड्रं दध्मौ ।",
    englishTranslation: "Hṛṣīkeśa (Kṛṣṇa) blew the Pāñcajanya, Dhanañjaya (Arjuna) blew the Devadatta, and Bhīma of terrible deeds blew his great conch Pauṇḍra."
  },
  {
    id: "bg-1-16",
    number: "1.16",
    title: "Yudhiṣṭhira, Nakula, and Sahadeva Blow Their Conches",
    mulaSanskrit: "अनन्तविजयं राजा कुन्तीपुत्रो युधिष्ठिरः ।\nनकुलः सहदेवश्च सुघोषमणिपुष्पकौ ॥ १६ ॥",
    mulaIast: "anantavijayaṁ rājā kuntī-putro yudhiṣṭhiraḥ |\nnakulaḥ sahadevaś ca sughoṣa-maṇipuṣpakau || 16 ||",
    padaccheda: "अनन्तविजयम्, राजा, कुन्ती-पुत्रः, युधिष्ठिरः, नकुलः, सहदेवः, च, सुघोष-मणिपुष्पकौ",
    anvaya: "कुन्तीपुत्रः राजा युधिष्ठिरः अनन्तविजयम् (दध्मौ), नकुलः सहदेवः च सुघोषमणिपुष्पकौ (दध्मतुः) ।",
    englishTranslation: "King Yudhiṣṭhira, son of Kuntī, blew the Anantavijaya; Nakula and Sahadeva blew the Sughoṣa and Maṇipuṣpaka."
  },
  {
    id: "bg-1-17",
    number: "1.17",
    title: "The Conches of the Pāṇḍava Allies",
    mulaSanskrit: "काश्यश्च परमेष्वासः शिखण्डी च महारथः ।\nधृष्टद्युम्नो विराटश्च सात्यकिश्चापराजितः ॥ १७ ॥",
    mulaIast: "kāśyaś ca parameṣv-āsaḥ śikhaṇḍī ca mahā-rathaḥ |\ndhṛṣṭadyumno virāṭaś ca sātyakiś cāparājitaḥ || 17 ||",
    padaccheda: "काश्यः, च, परम-इष्वासः, शिखण्डी, च, महा-रथः, धृष्टद्युम्नः, विराटः, च, सात्यकिः, च, अपराजितः",
    anvaya: "परमेष्वासः काश्यः च, महारथः शिखण्डी च, धृष्टद्युम्नः, विराटः च, अपराजितः सात्यकिः च ।",
    englishTranslation: "The supreme archer King of Kāśī, the great chariot-warrior Śikhaṇḍī, Dhṛṣṭadyumna, Virāṭa, and the unconquered Sātyaki;"
  },
  {
    id: "bg-1-18",
    number: "1.18",
    title: "All Pāṇḍava Warriors Sound Their Respective Conches",
    mulaSanskrit: "द्रुपदो द्रौपदेयाश्च सर्वशः पृथिवीपते ।\nसौभद्रश्च महाबाहुः शङ्खान्दध्मुः पृथक्पृथक् ॥ १८ ॥",
    mulaIast: "drupado draupadeyāś ca sarvaśaḥ pṛthivī-pate |\nsaubhadraś ca mahā-bāhuḥ śaṅkhān dadhmuḥ pṛthak pṛthak || 18 ||",
    padaccheda: "द्रुपदः, द्रौपदेयाः, च, सर्वशः, पृथिवी-पते, सौभद्रः, च, महा-बाहुः, शङ्खान्, दध्मुः, पृथक्, पृथक्",
    anvaya: "पृथिवीपते! द्रुपदः, द्रौपदेयाः च, महाबाहुः सौभद्रः च सर्वशः पृथक् पृथक् शङ्खान् दध्मुः ।",
    englishTranslation: "Drupada, the sons of Draupadī, and the mighty-armed son of Subhadrā, O Lord of the Earth, all blew their respective conches on every side."
  },
  {
    id: "bg-1-19",
    number: "1.19",
    title: "The Reverberation Pierces the Kaurava Hearts",
    mulaSanskrit: "स घोषो धार्तराष्ट्राणां हृदयानि व्यदारयत् ।\nनभश्च पृथिवीं चैव तुमुलो व्यनुनादयन् ॥ १९ ॥",
    mulaIast: "sa ghoṣo dhārtarāṣṭrāṇāṁ hṛdayāni vyadārayat |\nnabhaś ca pṛthivīṁ caiva tumulo vyanunādayan || 19 ||",
    padaccheda: "सः, घोषः, धार्तराष्ट्राणाम्, हृदयानि, व्यदारयत्, नभः, च, पृथिवीम्, च, एव, तुमुलः, व्यनुनादयन्",
    anvaya: "सः तुमुलः घोषः नभः च पृथिवीं च एव व्यनुनादयन् धार्तराष्ट्राणां हृदयानि व्यदारयत् ।",
    englishTranslation: "That tremendous roar, resounding throughout heaven and earth, pierced the hearts of the sons of Dhṛtarāṣṭra."
  },
  {
    id: "bg-1-20",
    number: "1.20",
    title: "Arjuna Raises His Bow and Addresses Hṛṣīkeśa",
    mulaSanskrit: "अथ व्यवस्थितान्दृष्ट्वा धार्तराष्ट्रान्कपिध्वजः ।\nप्रवृत्ते शस्त्रसम्पाते धनुरुद्यम्य पाण्डवः ।\nहृषीकेशं तदा वाक्यमिदमाह महीपते ॥ २० ॥",
    mulaIast: "atha vyavasthitān dṛṣṭvā dhārtarāṣṭrān kapi-dhvajaḥ |\npravṛtte śastra-sampāte dhanur udyamya pāṇḍavaḥ |\nhṛṣīkeśaṁ tadā vākyam idam āha mahī-pate || 20 ||",
    padaccheda: "अथ, व्यवस्थितान्, दृष्ट्वा, धार्तराष्ट्रान्, कपि-ध्वजः, प्रवृत्ते, शस्त्र-सम्पाते, धनुः, उद्यम्य, पाण्डवः, हृषीकेशम्, तदा, वाक्यम्, इदम्, आह, मही-पते",
    anvaya: "महीपते! अथ कपिध्वजः पाण्डवः व्यवस्थितान् धार्तराष्ट्रान् दृष्ट्वा, शस्त्रसम्पाते प्रवृत्ते (सति), धनुः उद्यम्य तदा हृषीकेशम् इदं वाक्यम् आह ।",
    englishTranslation: "Then, O Ruler of the Earth, seeing the sons of Dhṛtarāṣṭra arrayed in position and the clash of weapons about to begin, the ape-bannered Pāṇḍava (Arjuna) raised his bow and spoke these words to Lord Hṛṣīkeśa."
  },
  {
    id: "bg-1-21",
    number: "1.21–1.22",
    title: "Arjuna's Command: Station the Chariot Between the Armies",
    mulaSanskrit: "सेनयोरुभयोर्मध्ये रथं स्थापय मेऽच्युत ।\nयावदेतान्निरीक्षेऽहं योद्धुकामानवस्थितान् ॥ २१ ॥\nकैर्मया सह योद्धव्यमस्मिन्रणसमुद्यमे ॥ २२ ॥",
    mulaIast: "senayor ubhayor madhye rathaṁ sthāpaya me'cyuta |\nyāvad etān nirīkṣe'haṁ yoddhu-kāmān avasthitān || 21 ||\nkair mayā saha yoddhavyam asmin raṇa-samudyame || 22 ||",
    padaccheda: "सेनयोः, उभयोः, मध्ये, रथम्, स्थापय, मे, अच्युत, यावत्, एतान्, निरीक्षे, अहम्, योद्धु-कामान्, अवस्थितान्, कैः, मया, सह, योद्धव्यम्, अस्मिन्, रण-समुद्यमे",
    anvaya: "हे अच्युत! मे रथम् उभयोः सेनयोः मध्ये स्थापय, यावद् अहं योद्धुकामान् अवस्थितान् एतान् निरीक्षे, अस्मिन् रणसमुद्यमे मया कैः सह योद्धव्यम् (इति) ।",
    bhashyaExtract: "अच्युतेति सम्बोधनेन भगवतः स्वरूपमच्युतं नित्यमविकारि दर्शयति । उभयोः सेनयोर्मध्ये स्थापनेन निरपेक्षं विवेकस्थानं प्रार्थ्यते, यतो बन्धुदर्शनेन मोहबीजं प्रादुर्भवति ।",
    englishTranslation: "Arjuna said: O Achyuta (Infallible Lord), draw up my chariot between the two armies, so that I may behold those who stand here eager for battle and see with whom I must contend in this great conflict.",
    commentaryNotes: "Stationing the chariot between the two armies is symbolic of the neutral, reflective consciousness needed for self-inquiry (Vimarśa) before facing the latent tendencies of the mind."
  },
  {
    id: "bg-1-23",
    number: "1.23",
    title: "Beholding Those Assembled to Please Duryodhana",
    mulaSanskrit: "योत्स्यमानानवेक्षेऽहं य एतेऽत्र समागताः ।\nधार्तराष्ट्रस्य दुर्बुद्धेर्युद्धे प्रियचिकीर्षवः ॥ २३ ॥",
    mulaIast: "yotsyamānān avekṣe'haṁ ya ete'tra samāgatāḥ |\ndhārtarāṣṭrasya durbuddher yuddhe priya-cikīrṣavaḥ || 23 ||",
    padaccheda: "योत्स्यमानान्, अवेक्षे, अहम्, ये, एते, अत्र, समागताः, धार्तराष्ट्रस्य, दुर्बुद्धेः, युद्धे, प्रिय-चिकीर्षवः",
    anvaya: "दुर्बुद्धेः धार्तराष्ट्रस्य युद्धे प्रियचिकीर्षवः ये एते अत्र समागताः, तान् योत्स्यमानान् अहम् अवेक्षे ।",
    englishTranslation: "Let me observe those who have assembled here to fight, wishing to please the evil-minded son of Dhṛtarāṣṭra in battle."
  },
  {
    id: "bg-1-24",
    number: "1.24",
    title: "Kṛṣṇa Stations the Supreme Chariot Between Both Armies",
    mulaSanskrit: "एवमुक्तो हृषीकेशो गुडाकेशेन भारत ।\nसेनयोरुभयोर्मध्ये स्थापयित्वा रथोत्तमम् ॥ २४ ॥",
    mulaIast: "evam ukto hṛṣīkeśo guḍākeśena bhārata |\nsenayor ubhayor madhye sthāpayitvā rathottamam || 24 ||",
    padaccheda: "एवम्, उक्तः, हृषीकेशः, गुडाकेशेन, भारत, सेनयोः, उभयोः, मध्ये, स्थापयित्वा, रथ-उत्तमम्",
    anvaya: "भारत! गुडाकेशेन एवम् उक्तः हृषीकेशः उभयोः सेनयोः मध्ये रथोत्तमं स्थापयित्वा (उवाच) ।",
    englishTranslation: "Sañjaya said: O Bhārata, thus addressed by Guḍākeśa (Arjuna, conqueror of sleep), Hṛṣīkeśa stationed that noblest chariot between the two armies."
  },
  {
    id: "bg-1-25",
    number: "1.25",
    title: "Kṛṣṇa Bids Arjuna Behold the Kurus",
    mulaSanskrit: "भीष्मद्रोणप्रमुखतः सर्वेषां च महीक्षिताम् ।\nउवाच पार्थ पश्यैतान्समवेतान्कुरूनिति ॥ २५ ॥",
    mulaIast: "bhīṣma-droṇa-pramukhataḥ sarveṣāṁ ca mahī-kṣitām |\nuvāca pārtha paśyaitān samavetān kurūn iti || 25 ||",
    padaccheda: "भीष्म-द्रोण-प्रमुखतः, सर्वेषाम्, च, मही-क्षिताम्, उवाच, पार्थ, पश्य, एतान्, समवेतान्, कुरून्, इति",
    anvaya: "भीष्मद्रोणप्रमुखतः सर्वेषां च महीक्षितां (पुरतः स्थापयित्वा), 'पार्थ! समवेतान् एतान् कुरून् पश्य' इति उवाच ।",
    englishTranslation: "In front of Bhīṣma, Droṇa, and all the rulers of the earth, the Lord said: 'O Pārtha, behold these Kurus assembled together!'"
  },
  {
    id: "bg-1-26",
    number: "1.26",
    title: "Arjuna Sees Fathers, Grandfathers, Teachers, and Kinsmen",
    mulaSanskrit: "तत्रापश्यत्स्थितान्पार्थः पितॄनथ पितामहान् ।\nआचार्यान्मातुलान्भ्रातॄन्पुत्रान्पौत्रान्सखींस्तथा ॥ २६ ॥",
    mulaIast: "tatrāpaśyat sthitān pārthaḥ pitṝn atha pitāmahān |\nācāryān mātulān bhrātṝn putrān pautrān sakhīṁs tathā || 26 ||",
    padaccheda: "तत्र, अपश्यत्, स्थितान्, पार्थः, पितॄन्, अथ, पितामहान्, आचार्यान्, मातुलान्, भ्रातॄन्, पुत्रान्, पौत्रान्, सखीन्, तथा",
    anvaya: "तत्र पार्थः स्थितान् पितॄन्, अथ पितामहान्, आचार्यान्, मातुलान्, भ्रातॄन्, पुत्रान्, पौत्रान्, तथा सखीन् अपश्यत् ।",
    englishTranslation: "There Pārtha beheld standing in both hosts fathers and grandfathers, teachers, maternal uncles, brothers, sons, grandsons, and companions."
  },
  {
    id: "bg-1-27",
    number: "1.27",
    title: "Overwhelmed by Compassion at Seeing All Relatives",
    mulaSanskrit: "श्वशुरान् सुहृदश्चैव सेनयोरुभयोरपि ।\nतान्समीक्ष्य स कौन्तेयः सर्वान्बन्धूनवस्थितान् ॥ २७ ॥",
    mulaIast: "śvaśurān suhṛdaś caiva senayor ubhayor api |\ntān samīkṣya sa kaunteyaḥ sarvān bandhūn avasthitān || 27 ||",
    padaccheda: "श्वशुरान्, सुहृदः, च, एव, सेनयोः, उभयोः, अपि, तान्, समीक्ष्य, सः, कौन्तेयः, सर्वान्, बन्धून्, अवस्थितान्",
    anvaya: "उभयोः अपि सेनयोः श्वशुरान् सुहृदः च एव (अपश्यत्); सः कौन्तेयः अवस्थितान् तान् सर्वान् बन्धून् समीक्ष्य (विषीदन् अब्रवीत्) ।",
    englishTranslation: "And fathers-in-law and dear friends too, in both armies. Seeing all those kinsmen arrayed there, the son of Kuntī..."
  },
  {
    id: "bg-1-28",
    number: "1.28",
    title: "Arjuna Speaks in Sorrow Upon Seeing His Kin",
    mulaSanskrit: "कृपया परयाविष्टो विषीदन्निदमब्रवीत् ।\nदृष्ट्वेमं स्वजनं कृष्ण युयुत्सुं समुपस्थितम् ॥ २८ ॥",
    mulaIast: "kṛpayā parayāviṣṭo viṣīdann idam abravīt |\ndṛṣṭvemaṁ svajanaṁ kṛṣṇa yuyutsuṁ samupasthitam || 28 ||",
    padaccheda: "कृपया, परया, आविष्टः, विषीदन्, इदम्, अब्रवीत्, दृष्ट्वा, इमम्, स्व-जनम्, कृष्ण, युयुत्सुम्, समुपस्थितम्",
    anvaya: "परया कृपया आविष्टः विषीदन् इदम् अब्रवीत् — कृष्ण! युयुत्सुं समुपस्थितम् इमं स्वजनं दृष्ट्वा (मे गात्राणि सीदन्ति) ।",
    englishTranslation: "...overcome with deep pity and despondency, spoke thus: 'O Kṛṣṇa, seeing these kinsmen of mine assembled and eager to fight,'"
  },
  {
    id: "bg-1-29",
    number: "1.29",
    title: "Physical Symptoms of Emotional Collapse",
    mulaSanskrit: "सीदन्ति मम गात्राणि मुखं च परिशुष्यति ।\nवेपथुश्च शरीरे मे रोमहर्षश्च जायते ॥ २९ ॥",
    mulaIast: "sīdanti mama gātrāṇi mukhaṁ ca pariśuṣyati |\nvepathuś ca śarīre me roma-harṣaś ca jāyate || 29 ||",
    padaccheda: "सीदन्ति, मम, गात्राणि, मुखम्, च, परिशुष्यति, वेपथुः, च, शरीरे, मे, रोम-हर्षः, च, जायते",
    anvaya: "मम गात्राणि सीदन्ति, मुखं च परिशुष्यति, मे शरीरे वेपथुः च रोमहर्षः च जायते ।",
    englishTranslation: "'My limbs fail me, my mouth is parched, my body trembles, and my hair stands on end.'"
  },
  {
    id: "bg-1-30",
    number: "1.30",
    title: "Gāṇḍīva Slips from His Hand",
    mulaSanskrit: "गाण्डीवं स्रंसते हस्तात्त्वक्चैव परिदह्यते ।\nन च शक्नोम्यवस्थातुं भ्रमतीव च मे मनः ॥ ३० ॥",
    mulaIast: "gāṇḍīvaṁ sraṁsate hastāt tvak caiva paridahyate |\nna ca śaknomy avasthātuṁ bhramatīva ca me manaḥ || 30 ||",
    padaccheda: "गाण्डीवम्, स्रंसते, हस्तात्, त्वक्, च, एव, परिदह्यते, न, च, शक्नोमि, अवस्थातुम्, भ्रमति, इव, च, मे, मनः",
    anvaya: "हस्तात् गाण्डीवं स्रंसते, त्वक् च एव परिदह्यते, अवस्थातुं च न शक्नोमि, मे मनः च भ्रमति इव ।",
    englishTranslation: "'The bow Gāṇḍīva slips from my hand, my skin burns all over; I am unable even to stand steady, and my mind seems to whirl.'"
  },
  {
    id: "bg-1-31",
    number: "1.31",
    title: "Portents of Misfortune and Futility of Slaying Kin",
    mulaSanskrit: "निमित्तानि च पश्यामि विपरीतानि केशव ।\nन च श्रेयोऽनुपश्यामि हत्वा स्वजनमाहवे ॥ ३१ ॥",
    mulaIast: "nimittāni ca paśyāmi viparītāni keśava |\nna ca śreyo'nupaśyāmi hatvā svajanam āhave || 31 ||",
    padaccheda: "निमित्तानि, च, पश्यामि, विपरीतानि, केशव, न, च, श्रेयः, अनुपश्यामि, हत्वा, स्व-जनम्, आहवे",
    anvaya: "केशव! विपरीतानि निमित्तानि च पश्यामि; आहवे स्वजनं हत्वा श्रेयः च न अनुपश्यामि ।",
    englishTranslation: "'I see adverse omens, O Keśava, and I foresee no good whatever in slaying my own kinsmen in battle.'"
  },
  {
    id: "bg-1-32",
    number: "1.32",
    title: "Renouncing Victory, Kingdom, and Pleasures",
    mulaSanskrit: "न काङ्क्षे विजयं कृष्ण न च राज्यं सुखानि च ।\nकिं नो राज्येन गोविन्द किं भोगैर्जीवितेन वा ॥ ३२ ॥",
    mulaIast: "na kāṅkṣe vijayaṁ kṛṣṇa na ca rājyaṁ sukhāni ca |\nkiṁ no rājyena govinda kiṁ bhogair jīvitena vā || 32 ||",
    padaccheda: "न, काङ्क्षे, विजयम्, कृष्ण, न, च, राज्यम्, सुखानि, च, किम्, नः, राज्येन, गोविन्द, किम्, भोगैः, जीवितेन, वा",
    anvaya: "कृष्ण! विजयं न काङ्क्षे, राज्यं सुखानि च न काङ्क्षे; गोविन्द! नः राज्येन किम्, भोगैः जीवितेन वा किम्?",
    englishTranslation: "'I desire neither victory, O Kṛṣṇa, nor kingdom nor pleasures. Of what use is sovereignty to us, O Govinda, or enjoyments, or even life itself?'"
  },
  {
    id: "bg-1-33",
    number: "1.33",
    title: "Those for Whom Sovereignty Is Desired Stand Ready to Die",
    mulaSanskrit: "येषामर्थे काङ्क्षितं नो राज्यं भोगाः सुखानि च ।\nत इमेऽवस्थिता युद्धे प्राणांस्त्यक्त्वा धनानि च ॥ ३३ ॥",
    mulaIast: "yeṣām arthe kāṅkṣitaṁ no rājyaṁ bhogāḥ sukhāni ca |\nta ime'vasthitā yuddhe prāṇāṁs tyaktvā dhanāni ca || 33 ||",
    padaccheda: "येषाम्, अर्थे, काङ्क्षितम्, नः, राज्यम्, भोगाः, सुखानि, च, ते, इमे, अवस्थिताः, युद्धे, प्राणान्, त्यक्त्वा, धनानि, च",
    anvaya: "येषाम् अर्थे नः राज्यं भोगाः सुखानि च काङ्क्षितम्, ते इमे प्राणान् धनानि च त्यक्त्वा युद्धे अवस्थिताः ।",
    englishTranslation: "'Those very ones for whose sake we desire kingdom, enjoyments, and comforts stand arrayed here in battle, having staked their lives and wealth—'"
  },
  {
    id: "bg-1-34",
    number: "1.34",
    title: "Preceptors, Fathers, Sons, and Elders Arrayed",
    mulaSanskrit: "आचार्याः पितरः पुत्रास्तथैव च पितामहाः ।\nमातुलाः श्वशुराः पौत्राः श्यालाः सम्बन्धिनस्तथा ॥ ३४ ॥",
    mulaIast: "ācāryāḥ pitaraḥ putrās tathaiva ca pitāmahāḥ |\nmātulāḥ śvaśurāḥ pautrāḥ śyālāḥ sambandhinas tathā || 34 ||",
    padaccheda: "आचार्याः, पितरः, पुत्राः, तथा, एव, च, पितामहाः, मातुलाः, श्वशुराः, पौत्राः, श्यालाः, सम्बन्धिनः, तथा",
    anvaya: "आचार्याः, पितरः, पुत्राः, तथा एव च पितामहाः, मातुलाः, श्वशुराः, पौत्राः, श्यालाः, तथा सम्बन्धिनः (अवस्थिताः) ।",
    englishTranslation: "'Teachers, fathers, sons, and likewise grandfathers, maternal uncles, fathers-in-law, grandsons, brothers-in-law, and all other kinsmen.'"
  },
  {
    id: "bg-1-35",
    number: "1.35",
    title: "Refusal to Slay Even for Dominion of the Three Worlds",
    mulaSanskrit: "एतान्न हन्तुमिच्छामि घ्नतोऽपि मधुसूदन ।\nअपि त्रैलोक्यराज्यस्य हेतोः किं नु महीकृते ॥ ३५ ॥",
    mulaIast: "etān na hantum icchāmi ghnato'pi madhusūdana |\napi trailokya-rājyasya hetoḥ kiṁ nu mahī-kṛte || 35 ||",
    padaccheda: "एतान्, न, हन्तुम्, इच्छामि, घ्नतः, अपि, मधुसूदन, अपि, त्रैलोक्य-राज्यस्य, हेतोः, किम्, नु, मही-कृते",
    anvaya: "मधुसूदन! घ्नतः अपि एतान्, त्रैलोक्यराज्यस्य हेतोः अपि हन्तुं न इच्छामि, महीकृते किं नु?",
    englishTranslation: "'These I do not wish to slay, O Madhusūdana, even though they should slay me—not even for the sovereignty of the three worlds, much less for this earth!'"
  },
  {
    id: "bg-1-36",
    number: "1.36",
    title: "What Joy in Slaying the Sons of Dhṛtarāṣṭra?",
    mulaSanskrit: "निहत्य धार्तराष्ट्रान्नः का प्रीतिः स्याज्जनार्दन ।\nपापमेवाश्रयेदस्मान्हत्वैतानाततायिनः ॥ ३६ ॥",
    mulaIast: "nihatya dhārtarāṣṭrān naḥ kā prītiḥ syāj janārdana |\npāpam evāśrayed asmān hatvaitān ātatāyinaḥ || 36 ||",
    padaccheda: "निहत्य, धार्तराष्ट्रान्, नः, का, प्रीतिः, स्यात्, जनार्दन, पापम्, एव, आश्रयेत्, अस्मान्, हत्वा, एतान्, आततायिनः",
    anvaya: "जनार्दन! धार्तराष्ट्रान् निहत्य नः का प्रीतिः स्यात्? एतान् आततायिनः हत्वा अपि अस्मान् पापम् एव आश्रयेत् ।",
    englishTranslation: "'By slaying the sons of Dhṛtarāṣṭra, what joy could be ours, O Janārdana? Only sin would accrue to us even though we slay these aggressors.'"
  },
  {
    id: "bg-1-37",
    number: "1.37",
    title: "Unthinkable Happiness Through Killing Kinsmen",
    mulaSanskrit: "तस्मान्नार्हा वयं हन्तुं धार्तराष्ट्रान्स्वबान्धवान् ।\nस्वजनं हि कथं हत्वा सुखिनः स्याम माधव ॥ ३७ ॥",
    mulaIast: "tasmān nārhā vayaṁ hantuṁ dhārtarāṣṭrān svabāndhavān |\nsvajanaṁ hi kathaṁ hatvā sukhinaḥ syāma mādhava || 37 ||",
    padaccheda: "तस्मात्, न, अर्हाः, वयम्, हन्तुम्, धार्तराष्ट्रान्, स्व-बान्धवान्, स्व-जनम्, हि, कथम्, हत्वा, सुखिनः, स्याम, माधव",
    anvaya: "तस्मात् स्वबान्धवान् धार्तराष्ट्रान् हन्तुं वयं न अर्हाः; माधव! स्वजनं हत्वा हि वयं कथं सुखिनः स्याम?",
    englishTranslation: "'Therefore we ought not to slay the sons of Dhṛtarāṣṭra, our own kinsmen; for how could we ever be happy, O Mādhava, by killing our own people?'"
  },
  {
    id: "bg-1-38",
    number: "1.38",
    title: "Blinded by Greed, They See No Sin in Clan Destruction",
    mulaSanskrit: "यद्यप्येते न पश्यन्ति लोभोपहतचेतसः ।\nकुलक्षयकृतं दोषं मित्रद्रोहे च पातकम् ॥ ३८ ॥",
    mulaIast: "yady apy ete na paśyanti lobhopahata-cetasaḥ |\nkula-kṣaya-kṛtaṁ doṣaṁ mitra-drohe ca pātakam || 38 ||",
    padaccheda: "यदि, अपि, एते, न, पश्यन्ति, लोभ-उपहत-चेतसः, कुल-क्षय-कृतम्, दोषम्, मित्र-द्रोहे, च, पातकम्",
    anvaya: "यद्यपि लोभोपहतचेतसः एते कुलक्षयकृतं दोषं मित्रद्रोहे च पातकं न पश्यन्ति —",
    englishTranslation: "'Even though these men, with their minds overpowered by greed, see no evil in the destruction of a family and no sin in treachery to friends,'"
  },
  {
    id: "bg-1-39",
    number: "1.39",
    title: "Why Should We Not Turn Back From This Sin?",
    mulaSanskrit: "कथं न ज्ञेयमस्माभिः पापादस्मान्निवर्तितुम् ।\nकुलक्षयकृतं दोषं प्रपश्यद्भिर्जनार्दन ॥ ३९ ॥",
    mulaIast: "kathaṁ na jñeyam asmābhiḥ pāpād asmān nivartitum |\nkula-kṣaya-kṛtaṁ doṣaṁ prapaśyadbhir janārdana || 39 ||",
    padaccheda: "कथम्, न, ज्ञेयम्, अस्माभिः, पापात्, अस्मात्, निवर्तितुम्, कुल-क्षय-कृतम्, दोषम्, प्रपश्यद्भिः, जनार्दन",
    anvaya: "जनार्दन! कुलक्षयकृतं दोषं प्रपश्यद्भिः अस्माभिः अस्मात् पापात् निवर्तितुं कथं न ज्ञेयम्?",
    englishTranslation: "'Why should we, who clearly perceive the evil in the destruction of a family, not know enough to turn away from this sin, O Janārdana?'"
  },
  {
    id: "bg-1-40",
    number: "1.40",
    title: "Collapse of Eternal Family Traditions",
    mulaSanskrit: "कुलक्षये प्रणश्यन्ति कुलधर्माः सनातनाः ।\nधर्मे नष्टे कुलं कृत्स्नमधर्मोऽभिभवत्युत ॥ ४० ॥",
    mulaIast: "kula-kṣaye praṇaśyanti kula-dharmāḥ sanātanāḥ |\ndharme naṣṭe kulaṁ kṛtsnam adharmo'bhibhavaty uta || 40 ||",
    padaccheda: "कुल-क्षये, प्रणश्यन्ति, कुल-धर्माः, सनातनाः, धर्मे, नष्टे, कुलम्, कृत्स्नम्, अधर्मः, अभिभवति, उत",
    anvaya: "कुलक्षये सनातनाः कुलधर्माः प्रणश्यन्ति; धर्मे नष्टे उत कृत्स्नं कुलम् अधर्मः अभिभवति ।",
    englishTranslation: "'Upon the ruin of a family, the immemorial family traditions perish; and when Dharma is destroyed, lawlessness overwhelms the entire family.'"
  },
  {
    id: "bg-1-41",
    number: "1.41",
    title: "Societal Breakdown From Prevailing Adharma",
    mulaSanskrit: "अधर्माभिभवात्कृष्ण प्रदुष्यन्ति कुलस्त्रियः ।\nस्त्रीषु दुष्टासु वार्ष्णेय जायते वर्णसङ्करः ॥ ४१ ॥",
    mulaIast: "adharmābhibhavāt kṛṣṇa praduṣyanti kula-striyaḥ |\nstrīṣu duṣṭāsu vārṣṇeya jāyate varṇa-saṅkaraḥ || 41 ||",
    padaccheda: "अधर्म-अभिभवात्, कृष्ण, प्रदुष्यन्ति, कुल-स्त्रियः, स्त्रीषु, दुष्टासु, वार्ष्णेय, जायते, वर्ण-सङ्करः",
    anvaya: "कृष्ण! अधर्माभिभवात् कुलस्त्रियः प्रदुष्यन्ति; वार्ष्णेय! स्त्रीषु दुष्टासु वर्णसङ्करः जायते ।",
    englishTranslation: "'From the prevalence of unrighteousness, O Kṛṣṇa, the women of the family become corrupted; and when women are corrupted, O Vārṣṇeya, confusion of social orders ensues.'"
  },
  {
    id: "bg-1-42",
    number: "1.42",
    title: "Loss of Ancestral Offerings",
    mulaSanskrit: "सङ्करो नरकायैव कुलघ्नानां कुलस्य च ।\nपतन्ति पितरो ह्येषां लुप्तपिण्डोदकक्रियाः ॥ ४२ ॥",
    mulaIast: "saṅkaro narakāyaiva kula-ghnānāṁ kulasya ca |\npatanti pitaro hy eṣāṁ lupta-piṇḍodaka-kriyāḥ || 42 ||",
    padaccheda: "सङ्करः, नरकाय, एव, कुल-घ्नानाम्, कुलस्य, च, पतन्ति, पितरः, हि, एषाम्, लुप्त-पिण्ड-उदक-क्रियाः",
    anvaya: "सङ्करः कुलघ्नानां कुलस्य च नरकाय एव (भवति); हि एषां पितरः लुप्तपिण्डोदकक्रियाः सन्तः पतन्ति ।",
    englishTranslation: "'This social confusion leads both the destroyers of the family and the family itself to downfall; for their ancestors fall, deprived of the ritual offerings of rice-balls and water.'"
  },
  {
    id: "bg-1-43",
    number: "1.43",
    title: "Eradication of Age-Old Caste and Family Duties",
    mulaSanskrit: "दोषैरेतैः कुलघ्नानां वर्णसङ्करकारकैः ।\nउत्साद्यन्ते जातिधर्माः कुलधर्माश्च शाश्वताः ॥ ४३ ॥",
    mulaIast: "doṣair etaiḥ kula-ghnānāṁ varṇa-saṅkara-kārakaiḥ |\nutsādyante jāti-dharmāḥ kula-dharmāś ca śāśvatāḥ || 43 ||",
    padaccheda: "दोषैः, एतैः, कुल-घ्नानाम्, वर्ण-सङ्कर-कारकैः, उत्साद्यन्ते, जाति-धर्माः, कुल-धर्माः, च, शाश्वताः",
    anvaya: "कुलघ्नानां वर्णसङ्करकारकैः एतैः दोषैः शाश्वताः जातिधर्माः कुलधर्माः च उत्साद्यन्ते ।",
    englishTranslation: "'By these evil deeds of the destroyers of families, which cause confusion of social order, the ancient duties of community and family are uprooted.'"
  },
  {
    id: "bg-1-44",
    number: "1.44",
    title: "Ancient Testimony Regarding Those Whose Family Dharma Perishes",
    mulaSanskrit: "उत्सन्नकुलधर्माणां मनुष्याणां जनार्दन ।\nनरके नियतं वासो भवतीत्यनुशुश्रुम ॥ ४४ ॥",
    mulaIast: "utsanna-kula-dharmāṇāṁ manuṣyāṇāṁ janārdana |\nnarake niyataṁ vāso bhavatīty anuśuśruma || 44 ||",
    padaccheda: "उत्सन्न-कुल-धर्माणाम्, मनुष्याणाम्, जनार्दन, नरके, नियतम्, वासः, भवति, इति, अनुशुश्रुम",
    anvaya: "जनार्दन! उत्सन्नकुलधर्माणां मनुष्याणां नरके नियतं वासः भवति इति (वयं) अनुशुश्रुम ।",
    englishTranslation: "'We have heard from sacred tradition, O Janārdana, that for men whose family traditions are destroyed, an abode in hell is inevitably ordained.'"
  },
  {
    id: "bg-1-45",
    number: "1.45",
    title: "Arjuna's Lament: Bent Upon a Great Sin Out of Greed",
    mulaSanskrit: "अहो बत महत्पापं कर्तुं व्यवसिता वयम् ।\nयद्राज्यसुखलोभेन हन्तुं स्वजनमुद्यताः ॥ ४५ ॥",
    mulaIast: "aho bata mahat pāpaṁ kartuṁ vyavasitā vayam |\nyad rājya-sukha-lobhena hantuṁ svajanam udyatāḥ || 45 ||",
    padaccheda: "अहो, बत, महत्, पापम्, कर्तुम्, व्यवसिताः, वयम्, यत्, राज्य-सुख-लोभेन, हन्तुम्, स्व-जनम्, उद्यताः",
    anvaya: "अहो बत! वयं महत् पापं कर्तुं व्यवसिताः, यद् राज्यसुखलोभेन स्वजनं हन्तुम् उद्यताः (स्मः) ।",
    englishTranslation: "'Alas! What a grievous sin we are resolved to commit, that out of greed for the pleasures of kingship we are prepared to slay our own kinsmen!'"
  },
  {
    id: "bg-1-46",
    number: "1.46",
    title: "Better to Die Unarmed and Unresisting",
    mulaSanskrit: "यदि मामप्रतीकारमशस्त्रं शस्त्रपाणयः ।\nधार्तराष्ट्रा रणे हन्युस्तन्मे क्षेमतरं भवेत् ॥ ४६ ॥",
    mulaIast: "yadi mām apratīkāram aśastraṁ śastra-pāṇayaḥ |\ndhārtarāṣṭrā raṇe hanyus tan me kṣemataraṁ bhavet || 46 ||",
    padaccheda: "यदि, माम्, अप्रतीकारम्, अशस्त्रम्, शस्त्र-पाणयः, धार्तराष्ट्राः, रणे, हन्युः, तत्, मे, क्षेमतरम्, भवेत्",
    anvaya: "यदि शस्त्रपाणयः धार्तराष्ट्राः रणे अप्रतीकारम् अशस्त्रं मां हन्युः, तन् मे क्षेमतरं भवेत् ।",
    englishTranslation: "'Far better would it be for me if the sons of Dhṛtarāṣṭra, weapons in hand, should slay me in battle while I remain unresisting and unarmed!'"
  },
  {
    id: "bg-1-47",
    number: "1.47",
    title: "Arjuna's Collapse: Surrendering the Bow in Grief",
    mulaSanskrit: "एवमुक्त्वार्जुनः सङ्ख्ये रथोपस्थ उपाविशत् ।\nविसृज्य सशरं चापं शोकसंविग्नमानसः ॥ ४७ ॥",
    mulaIast: "evam uktvārjunaḥ saṅkhye rathopastha upāviśat |\nvisṛjya sa-śaraṁ cāpaṁ śoka-saṁvigna-mānasaḥ || 47 ||",
    padaccheda: "एवम्, उक्त्वा, अर्जुनः, सङ्ख्ये, रथ-उपस्थे, उपाविशत्, विसृज्य, स-शरम्, चापम्, शोक-संविग्न-मानसः",
    anvaya: "सङ्ख्ये अर्जुनः एवम् उक्त्वा, सशरं चापं विसृज्य, शोकसंविग्नमानसः सन् रथोपस्थे उपाविशत् ।",
    bhashyaExtract: "अर्जुनस्य शोकमोहाभिभूतस्य अज्ञानावस्था प्रदर्शिता । बन्धुस्नेहेन धर्माधर्मभ्रान्त्या चापं त्यक्त्वा तूष्णीमास्त । अनेन संसारावस्था दर्शिता, यस्यां सति भगवदुपदेशप्रवृत्तिर्भवति ।",
    englishTranslation: "Sañjaya said: Having spoken thus on the battlefield, Arjuna cast aside his bow and arrow, and sank down onto the seat of the chariot, his mind overcome with grief.",
    commentaryNotes: "Conclusion of Chapter 1. Arjuna's Viṣāda (dejection) is transformed into Yoga because it drives him to recognize the futility of worldly victory, preparing him to surrender as a humble disciple."
  }
];

export const GITA_ADHYAYA_1: GranthaChapter = {
  id: "gita-adhyaya-1",
  chapterTitle: "Adhyāya 1: Arjuna-Viṣāda-Yoga (The Despondency of Arjuna)",
  chapterTitleSanskrit: "प्रथमोऽध्यायः — अर्जुनविषादयोगः",
  summary:
    "The opening chapter of the Bhagavad Gītā sets the dramatic and existential stage on the sacred battlefield of Kurukṣetra ('Dharmakṣetre Kurukṣetre'). Seeing revered preceptors, grandfathers, kinsmen, and friends arrayed for mutual slaughter, mighty warrior Arjuna is overwhelmed by profound psychological dejection (Kṛpā and Viṣāda). Dropping his celebrated bow Gāṇḍīva, trembling and weeping, he laments the sin of destroying family structures, cultural traditions, and societal equilibrium, collapsing into the chariot refusing to fight.",
  verses: enrichGitaAdhyaya1Verses(RAW_GITA_ADHYAYA_1_VERSES),
};
