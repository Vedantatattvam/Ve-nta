import { GranthaChapter, GranthaVerse } from "./types";
import { enrichGitaAdhyaya2Verses } from "./gitaAdhyaya2ApparatusData";

const RAW_GITA_ADHYAYA_2_VERSES: GranthaVerse[] = [
  {
    id: "bg-2-1",
    number: "2.1",
    title: "Sañjaya Describes Arjuna Overcome with Pity and Tears",
    mulaSanskrit: "तं तथा कृपयाविष्टमश्रुपूर्णाकुलेक्षणम् ।\nविषीदन्तमिदं वाक्यमुवाच मधुसूदनः ॥ १ ॥",
    mulaIast: "taṁ tathā kṛpayāviṣṭam aśru-pūrṇākulekṣaṇam |\nviṣīdantam idaṁ vākyam uvāca madhusūdanaḥ || 1 ||",
    padaccheda: "तम्, तथा, कृपया, आविष्टम्, अश्रु-पूर्ण-आकुल-ईक्षणम्, विषीदन्तम्, इदम्, वाक्यम्, उवाच, मधुसूदनः",
    anvaya: "तथा कृपया आविष्टम् अश्रुपूर्णाकुलेक्षणं विषीदन्तं तं मधुसूदनः इदं वाक्यम् उवाच ।",
    englishTranslation: "Sañjaya said: To him who was thus overcome with pity, whose eyes were filled with tears and agitated, and who was sinking in despondency, Madhusūdana (Śrī Kṛṣṇa) spoke these words."
  },
  {
    id: "bg-2-2",
    number: "2.2",
    title: "Kṛṣṇa Questions Arjuna's Unworthy Dejection",
    mulaSanskrit: "कुतस्त्वा कश्मलमिदं विषमे समुपस्थितम् ।\nअनार्यजुष्टमस्वर्ग्यमकीर्तिकरमर्जुन ॥ २ ॥",
    mulaIast: "kutas tvā kaśmalam idaṁ viṣame samupasthitam |\nanārya-juṣṭam asvargyam akīrti-karam arjuna || 2 ||",
    padaccheda: "कुतः, त्वा, कश्मलम्, इदम्, विषमे, समुपस्थितम्, अनार्य-जुष्टम्, अस्वर्ग्यम्, अकीर्ति-करम्, अर्जुन",
    anvaya: "हे अर्जुन! विषमे अनार्यजुष्टम् अस्वर्ग्यम् अकीर्तिकरम् इदं कश्मलं कुतः त्वा समुपस्थितम्?",
    englishTranslation: "The Blessed Lord said: Whence has this dejection come upon you in this hour of crisis, O Arjuna? It is unbecoming of the noble, bars the gates of heaven, and brings disgrace."
  },
  {
    id: "bg-2-3",
    number: "2.3",
    title: "Cast Off Petty Faintheartedness and Arise!",
    mulaSanskrit: "क्लैब्यं मा स्म गमः पार्थ नैतत्त्वय्युपपद्यते ।\nक्षुद्रं हृदयदौर्बल्यं त्यक्त्वोत्तिष्ठ परन्तप ॥ ३ ॥",
    mulaIast: "klaibyaṁ mā sma gamaḥ pārtha naitat tvayy upapadyate |\nkṣudraṁ hṛdaya-daurbalyaṁ tyaktvottiṣṭha parantapa || 3 ||",
    padaccheda: "क्लैब्यम्, मा, स्म, गमः, पार्थ, न, एतत्, त्वयि, उपपद्यते, क्षुद्रम्, हृदय-दौर्बल्यम्, त्यक्त्वा, उत्तिष्ठ, परन्तप",
    anvaya: "हे पार्थ! क्लैब्यं मा स्म गमः, एतत् त्वयि न उपपद्यते; हे परन्तप! क्षुद्रं हृदयदौर्बल्यं त्यक्त्वा उत्तिष्ठ ।",
    englishTranslation: "Yield not to impotence, O son of Pṛthā! It does not befit you. Cast off this petty weakness of heart and arise, O scorcher of foes!"
  },
  {
    id: "bg-2-4",
    number: "2.4",
    title: "Arjuna's Dilemma: How to Shoot Arrows at Bhīṣma and Droṇa?",
    mulaSanskrit: "कथं भीष्ममहं सङ्ख्ये द्रोणं च मधुसूदन ।\nइषुभिः प्रतियोत्स्यामि पूजार्हावरिसूदन ॥ ४ ॥",
    mulaIast: "kathaṁ bhīṣmam ahaṁ saṅkhye droṇaṁ ca madhusūdana |\niṣubhiḥ pratiyotsyāmi pūjārhāv arisūdana || 4 ||",
    padaccheda: "कथम्, भीष्मम्, अहम्, सङ्ख्ये, द्रोणम्, च, मधुसूदन, इषुभिः, प्रतियोत्स्यामि, पूजा-अर्हौ, अरिसूदन",
    anvaya: "हे मधुसूदन! हे अरिसूदन! अहं सङ्ख्ये पूजार्हौ भीष्मं द्रोणं च इषुभिः कथं प्रतियोत्स्यामि?",
    englishTranslation: "Arjuna said: O Madhusūdana, how shall I strike back with arrows in battle against Bhīṣma and Droṇa, who are worthy of my deepest reverence, O slayer of enemies?"
  },
  {
    id: "bg-2-5",
    number: "2.5",
    title: "Better to Live by Alms Than Slay Revered Preceptors",
    mulaSanskrit: "गुरूनहत्वा हि महानुभावान् श्रेयो भोक्तुं भैक्ष्यमपीह लोके ।\nहत्वार्थकामांस्तु गुरूनिहैव भुञ्जीय भोगान् रुधिरप्रदिग्धान् ॥ ५ ॥",
    mulaIast: "gurūn ahatvā hi mahānubhāvān śreyo bhoktuṁ bhaikṣyam apīha loke |\nhatvārtha-kāmāṁs tu gurūn ihaiva bhuñjīya bhogān rudhira-pradigdhān || 5 ||",
    padaccheda: "गुरून्, अहत्वा, हि, महा-अनुभावान्, श्रेयः, भोक्तुम्, भैक्ष्यम्, अपि, इह, लोके, हत्वा, अर्थ-कामान्, तु, गुरून्, इह, एव, भुञ्जीय, भोगान्, रुधिर-प्रदिग्धान्",
    anvaya: "महानुभावान् गुरून् अहत्वा हि इह लोके भैक्ष्यम् अपि भोक्तुं श्रेयः; अर्थकामान् तु गुरून् हत्वा इह एव रुधिरप्रदिग्धान् भोगान् भुञ्जीय ।",
    englishTranslation: "Surely it would be better to eat even the bread of beggars in this world than to slay these noble-souled elders. For even though they desire worldly wealth, by slaying our preceptors I would only enjoy blood-stained pleasures right here."
  },
  {
    id: "bg-2-6",
    number: "2.6",
    title: "Uncertainty of Victory and Grief Over the Sons of Dhṛtarāṣṭra",
    mulaSanskrit: "न चैतद्विद्मः कतरन्नो गरीयो यद्वा जयेम यदि वा नो जयेयुः ।\nयानेव हत्वा न जिजीविषामस्तेऽवस्थिताः प्रमुखे धार्तराष्ट्राः ॥ ६ ॥",
    mulaIast: "na caitad vidmaḥ kataranno garīyo yad vā jayema yadi vā no jayeyuḥ |\nyān eva hatvā na jijīviṣāmas te'vasthitāḥ pramukhe dhārtarāṣṭrāḥ || 6 ||",
    padaccheda: "न, च, एतत्, विद्मः, कतरत्, नः, गरीयः, यत्, वा, जयेम, यदि, वा, नः, जयेयुः, यान्, एव, हत्वा, न, जिजीविषामः, ते, अवस्थिताः, प्रमुखे, धार्तराष्ट्राः",
    anvaya: "नः कतरत् गरीयः एतत् च न विद्मः—यत् वा जयेम, यदि वा नः जयेयुः; यान् एव हत्वा न जिजीविषामः, ते धार्तराष्ट्राः प्रमुखे अवस्थिताः ।",
    englishTranslation: "Nor do we know which is better for us—whether we should conquer them, or they should conquer us. The very sons of Dhṛtarāṣṭra, having slain whom we should not wish to live, stand arrayed before us."
  },
  {
    id: "bg-2-7",
    number: "2.7",
    title: "Arjuna's Surrender as a Disciple: Śiṣyas Te'ham",
    mulaSanskrit: "कार्पण्यदोषोपहतस्वभावः पृच्छामि त्वां धर्मसम्मूढचेताः ।\nयच्छ्रेयः स्यान्निश्चितं ब्रूहि तन्मे शिष्यस्तेऽहं शाधि मां त्वां प्रपन्नम् ॥ ७ ॥",
    mulaIast: "kārpaṇya-doṣopahata-svabhāvaḥ pṛcchāmi tvāṁ dharma-sammūḍha-cetāḥ |\nyac chreyaḥ syān niścitaṁ brūhi tan me śiṣyas te'haṁ śādhi māṁ tvāṁ prapannam || 7 ||",
    padaccheda: "कार्पण्य-दोष-उपहत-स्वभावः, पृच्छामि, त्वाम्, धर्म-सम्मूढ-चेताः, यत्, श्रेयः, स्यात्, निश्चितम्, ब्रूहि, तत्, मे, शिष्यः, ते, अहम्, शाधि, माम्, त्वाम्, प्रपन्नम्",
    anvaya: "कार्पण्यदोषोपहतस्वभावः धर्मसम्मूढचेताः अहं त्वां पृच्छामि—यत् निश्चितं श्रेयः स्यात् तत् मे ब्रूहि; अहं ते शिष्यः, त्वां प्रपन्नं मां शाधि ।",
    englishTranslation: "With my very nature overwhelmed by the taint of faintheartedness, and my mind utterly bewildered as to my duty, I ask You: tell me decisively what is truly good for me. I am Your disciple; instruct me, who have taken refuge in You!"
  },
  {
    id: "bg-2-8",
    number: "2.8",
    title: "Even Sovereignty Over Earth and Heaven Cannot Dispel This Grief",
    mulaSanskrit: "न हि प्रपश्यामि ममापनुद्याद् यच्छोकमुच्छोषणमिन्द्रियाणाम् ।\nअवाप्य भूमावसपत्नमृद्धं राज्यं सुराणामपि चाधिपत्यम् ॥ ८ ॥",
    mulaIast: "na hi prapaśyāmi mamāpanudyād yac chokam ucchoṣaṇam indriyāṇām |\navāpya bhūmāv asapatnam ṛddhaṁ rājyaṁ surāṇām api cādhipatyam || 8 ||",
    padaccheda: "न, हि, प्रपश्यामि, मम, अपनुद्यात्, यत्, शोकम्, उच्छोषणम्, इन्द्रियाणाम्, अवाप्य, भूमौ, असपत्नम्, ऋद्धम्, राज्यम्, सुराणाम्, अपि, च, आधिपत्यम्",
    anvaya: "भूमौ असपत्नम् ऋद्धं राज्यं सुराणाम् आधिपत्यम् अपि च अवाप्य, यत् मम इन्द्रियाणाम् उच्छोषणं शोकम् अपनुद्यात्, (तत्) न हि प्रपश्यामि ।",
    englishTranslation: "For I see nothing that could dispel this sorrow which dries up my senses, even were I to attain unrivalled, prosperous dominion on earth, or even sovereignty over the gods."
  },
  {
    id: "bg-2-9",
    number: "2.9",
    title: "Arjuna Declares 'I Will Not Fight' and Falls Silent",
    mulaSanskrit: "एवमुक्त्वा हृषीकेशं गुडाकेशः परन्तपः ।\nन योत्स्य इति गोविन्दमुक्त्वा तूष्णीं बभूव ह ॥ ९ ॥",
    mulaIast: "evam uktvā hṛṣīkeśaṁ guḍākeśaḥ parantapaḥ |\nna yotsya iti govindam uktvā tūṣṇīṁ babhūva ha || 9 ||",
    padaccheda: "एवम्, उक्त्वा, हृषीकेशम्, गुडाकेशः, परन्तपः, न, योत्स्ये, इति, गोविन्दम्, उक्त्वा, तूष्णीम्, बभूव, ह",
    anvaya: "परन्तपः गुडाकेशः हृषीकेशम् एवम् उक्त्वा, 'न योत्स्ये' इति गोविन्दम् उक्त्वा तूष्णीं बभूव ह ।",
    englishTranslation: "Sañjaya said: Having thus addressed Hṛṣīkeśa, Guḍākeśa (Arjuna), scorcher of foes, said to Govinda, 'I will not fight,' and became silent."
  },
  {
    id: "bg-2-10",
    number: "2.10",
    title: "Kṛṣṇa Speaks with a Compassionate Smile Between the Two Armies",
    mulaSanskrit: "तमुवाच हृषीकेशः प्रहसन्निव भारत ।\nसेनयोरुभयोर्मध्ये विषीदन्तमिदं वचः ॥ १० ॥",
    mulaIast: "tam uvāca hṛṣīkeśaḥ prahasann iva bhārata |\nsenayor ubhayor madhye viṣīdantam idaṁ vacaḥ || 10 ||",
    padaccheda: "तम्, उवाच, हृषीकेशः, प्रहसन्, इव, भारत, सेनयोः, उभयोः, मध्ये, विषीदन्तम्, इदम्, वचः",
    anvaya: "हे भारत! उभयोः सेनयोः मध्ये विषीदन्तं तं हृषीकेशः प्रहसन् इव इदं वचः उवाच ।",
    englishTranslation: "To him who was grieving thus between the two armies, O descendant of Bharata, Hṛṣīkeśa spoke these words as though gently smiling."
  },
  {
    id: "bg-2-11",
    number: "2.11",
    title: "The Opening Teaching: The Wise Grieve Neither for the Living Nor the Dead",
    mulaSanskrit: "अशोच्यानन्वशोचस्त्वं प्रज्ञावादांश्च भाषसे ।\nगतासूनगतासूंश्च नानुशोचन्ति पण्डिताः ॥ ११ ॥",
    mulaIast: "aśocyān anvaśocas tvaṁ prajñā-vādāṁś ca bhāṣase |\ngatāsūn agatāsūṁś ca nānuśocanti paṇḍitāḥ || 11 ||",
    padaccheda: "अशोच्यान्, अन्वशोचः, त्वम्, प्रज्ञा-वादान्, च, भाषसे, गत-असून्, अगत-असून्, च, न, अनुशोचन्ति, पण्डिताः",
    anvaya: "त्वम् अशोच्यान् अन्वशोचः, प्रज्ञावादान् च भाषसे; पण्डिताः गतासून् अगतासून् च न अनुशोचन्ति ।",
    bhashyaExtract: "अशोच्यान् भीष्मद्रोणादीन् नित्यत्वाच्छुद्धत्वाच्च शोचितुमयोग्यान् अन्वशोचः । पाण्डित्ययुक्तान् वादान् कुलक्षयादीन् भाषसे । परमार्थतत्त्वज्ञास्तु पण्डिता गतासूंश्च्युतजीवितप्राणान् अगतासूंश्च जीवतः प्राणिनो नानुशोचन्ति, आत्मनः सर्वदाऽविनाशित्वात् ।",
    englishTranslation: "The Blessed Lord said: You grieve for those who should not be grieved for, yet you speak words of wisdom! The truly wise grieve neither for the dead nor for the living.",
    commentaryNotes: "The very first words spoken by Lord Kṛṣṇa in the Gītā. Śaṅkara notes that grief and delusion (Śoka and Moha) arise solely from identifying the immortal Ātman with perishable bodies."
  },
  {
    id: "bg-2-12",
    number: "2.12",
    title: "The Eternal Existence of the Lord, Arjuna, and All Beings",
    mulaSanskrit: "न त्वेवाहं जातु नासं न त्वं नेमे जनाधिपाः ।\nन चैव न भविष्यामः सर्वे वयमतः परम् ॥ १२ ॥",
    mulaIast: "na tvevāhaṁ jātu nāsaṁ na tvaṁ neme janādhipāḥ |\nna caiva na bhaviṣyāmaḥ sarve vayam ataḥ param || 12 ||",
    padaccheda: "न, तु, एव, अहम्, जातु, न, आसम्, न, त्वम्, न, इमे, जन-अधिपाः, न, च, एव, न, भविष्यामः, सर्वे, वयम्, अतः, परम्",
    anvaya: "अहं जातु न आसम् इति तु न एव, न त्वम्, न इमे जनाधिपाः; अतः परं वयं सर्वे न भविष्यामः इति च एव न ।",
    englishTranslation: "Never was there a time when I did not exist, nor you, nor all these kings; nor in the future shall any of us ever cease to be."
  },
  {
    id: "bg-2-13",
    number: "2.13",
    title: "Transition of Bodies: Childhood, Youth, Old Age, and Re-embodiment",
    mulaSanskrit: "देहिनोऽस्मिन्यथा देहे कौमारं यौवनं जरा ।\nतथा देहान्तरप्राप्तिर्धीरस्तत्र न मुह्यति ॥ १३ ॥",
    mulaIast: "dehino'smin yathā dehe kaumāraṁ yauvanaṁ jarā |\ntathā dehāntara-prāptir dhīras tatra na muhyati || 13 ||",
    padaccheda: "देहिनः, अस्मिन्, यथा, देहे, कौमारम्, यौवनम्, जरा, तथा, देह-अन्तर-प्राप्तिः, धीरः, तत्र, न, मुह्यति",
    anvaya: "यथा देहिनः अस्मिन् देहे कौमारं यौवनं जरा (भवति), तथा देहान्तरप्राप्तिः (भवति); धीरः तत्र न मुह्यति ।",
    englishTranslation: "Just as the embodied soul passes through childhood, youth, and old age in this body, so does it attain another body after death. The wise person is not bewildered by this."
  },
  {
    id: "bg-2-14",
    number: "2.14",
    title: "Endure Transient Contacts of Heat, Cold, Pleasure, and Pain",
    mulaSanskrit: "मात्रास्पर्शास्तु कौन्तेय शीतोष्णसुखदुःखदाः ।\nआगमापायिनोऽनित्यास्तांस्तितिक्षस्व भारत ॥ १४ ॥",
    mulaIast: "mātrā-sparśās tu kaunteya śītoṣṇa-sukha-duḥkha-dāḥ |\nāgamāpāyino'nityās tāṁs titikṣasva bhārata || 14 ||",
    padaccheda: "मात्रा-स्पर्शाः, तु, कौन्तेय, शीत-उष्ण-सुख-दुःख-दाः, आगम-अपायिनः, अनित्याः, तान्, तितिक्षस्व, भारत",
    anvaya: "हे कौन्तेय! मात्रास्पर्शाः तु शीतोष्णसुखदुःखदाः आगमापायिनः अनित्याः (सन्ति); हे भारत! तान् तितिक्षस्व ।",
    englishTranslation: "The contacts of the senses with their objects, O son of Kuntī, give rise to heat and cold, pleasure and pain. They come and go, and are impermanent; endure them with fortitude, O Bhārata."
  },
  {
    id: "bg-2-15",
    number: "2.15",
    title: "The Steadfast Person Equal in Pain and Pleasure Is Fit for Immortality",
    mulaSanskrit: "यं हि न व्यथयन्त्येते पुरुषं पुरुषर्षभ ।\nसमदुःखसुखं धीरं सोऽमृतत्वाय कल्पते ॥ १५ ॥",
    mulaIast: "yaṁ hi na vyathayanty ete puruṣaṁ puruṣarṣabha |\nsama-duḥkha-sukhaṁ dhīraṁ so'mṛtatvāya kalpate || 15 ||",
    padaccheda: "यम्, हि, न, व्यथयन्ति, एते, पुरुषम्, पुरुष-ऋषभ, सम-दुःख-सुखम्, धीरम्, सः, अमृतत्वाय, कल्पते",
    anvaya: "हे पुरुषर्षभ! एते (मात्रास्पर्शाः) समदुःखसुखं धीरं यं पुरुषं न व्यथयन्ति, सः हि अमृतत्वाय कल्पते ।",
    englishTranslation: "For the steadfast person whom these do not afflict, O best of men—remaining equal in pain and pleasure—he alone is fit for immortality."
  },
  {
    id: "bg-2-16",
    number: "2.16",
    title: "The Ontological Axiom: The Unreal Never Is, The Real Never Ceases to Be",
    mulaSanskrit: "नासतो विद्यते भावो नाभावो विद्यते सतः ।\nउभयोरपि दृष्टोऽन्तस्त्वनयोस्तत्त्वदर्शिभिः ॥ १६ ॥",
    mulaIast: "nāsato vidyate bhāvo nābhāvo vidyate sataḥ |\nubhayor api dṛṣṭo'ntas tv anayos tattva-darśibhiḥ || 16 ||",
    padaccheda: "न, असतः, विद्यते, भावः, न, अभावः, विद्यते, सतः, उभयोः, अपि, दृष्टः, अन्तः, तु, अनयोः, तत्त्व-दर्शिभिः",
    anvaya: "असतः भावः न विद्यते, सतः अभावः न विद्यते; अनयोः उभयोः अपि अन्तः (निर्णयः) तत्त्वदर्शिभिः दृष्टः ।",
    bhashyaExtract: "असतः शीतोष्णादेः सहेतुकस्य कार्यप्रपञ्चस्य भावो भवनमस्तित्वं न विद्यते, विकारस्य वाचारम्भणमात्रत्वात् । सतो ब्रह्मणश्चाभावो नास्तित्वं न विद्यते, सर्वत्रानुस्यूतत्वात् । तत्त्वदर्शिभिः आत्मतत्त्वविद्भिरेष निर्णयो दृष्टः ।",
    englishTranslation: "The unreal has no existence; the Real never ceases to be. The conclusive truth of both has been directly perceived by the seers of Ultimate Reality.",
    commentaryNotes: "The foundational ontological axiom of Advaita Vedānta: Phenomena that change, appear, and disappear are Asat (relative/unreal); Pure Consciousness, which remains unbroken through waking, dream, and deep sleep, is Sat (Absolute Reality)."
  },
  {
    id: "bg-2-17",
    number: "2.17",
    title: "The Imperishable Principle by Which All This Is Pervaded",
    mulaSanskrit: "अविनाशि तु तद्विद्धि येन सर्वमिदं ततम् ।\nविनाशमव्ययस्यास्य न कश्चित्कर्तुमर्हति ॥ १७ ॥",
    mulaIast: "avināśi tu tad viddhi yena sarvam idaṁ tatam |\nvināśam avyayasyāsya na kaścit kartum arhati || 17 ||",
    padaccheda: "अविनाशि, तु, तत्, विद्धि, येन, सर्वम्, इदम्, ततम्, विनाशम्, अव्ययस्य, अस्य, न, कश्चित्, कर्तुम्, अर्हति",
    anvaya: "येन इदं सर्वं ततं तत् तु अविनाशि विद्धि; अस्य अव्ययस्य विनाशं कर्तुं कश्चित् न अर्हति ।",
    englishTranslation: "Know That to be indestructible by which all this universe is pervaded. No one has power to bring about the destruction of this immutable Reality."
  },
  {
    id: "bg-2-18",
    number: "2.18",
    title: "Bodies Are Finite; the Embodied Self Is Eternal — Therefore Fight!",
    mulaSanskrit: "अन्तवन्त इमे देहा नित्यस्योक्ताः शरीरिणः ।\nअनाशिनोऽप्रमेयस्य तस्माद्युध्यस्व भारत ॥ १८ ॥",
    mulaIast: "antavanta ime dehā nityasyoktāḥ śarīriṇaḥ |\nanāśino'prameyasya tasmād yudhyasva bhārata || 18 ||",
    padaccheda: "अन्तवन्तः, इमे, देहाः, नित्यस्य, उक्ताः, शरीरिणः, अनाशिनः, अप्रमेयस्य, तस्मात्, युध्यस्व, भारत",
    anvaya: "नित्यस्य अनाशिनः अप्रमेयस्य शरीरिणः इमे देहाः अन्तवन्तः उक्ताः; तस्मात् हे भारत! युध्यस्व ।",
    englishTranslation: "These physical bodies of the eternal, indestructible, and immeasurable embodied Self are declared to have an end. Therefore fight, O descendant of Bharata!"
  },
  {
    id: "bg-2-19",
    number: "2.19",
    title: "The Self Neither Slays Nor Is Slain",
    mulaSanskrit: "य एनं वेत्ति हन्तारं यश्चैनं मन्यते हतम् ।\nउभौ तौ न विजानीतो नायं हन्ति न हन्यते ॥ १९ ॥",
    mulaIast: "ya enaṁ vetti hantāraṁ yaś cainaṁ manyate hatam |\nubhau tau na vijānīto nāyaṁ hanti na hanyate || 19 ||",
    padaccheda: "यः, एनम्, वेत्ति, हन्तारम्, यः, च, एनम्, मन्यते, हतम्, उभौ, तौ, न, विजानीतः, न, अयम्, हन्ति, न, हन्यते",
    anvaya: "यः एनं हन्तारं वेत्ति, यः च एनं हतं मन्यते, तौ उभौ न विजानीतः; अयं न हन्ति, न हन्यते ।",
    englishTranslation: "He who regards this Self as the slayer, and he who thinks It is slain—both of them fail to understand. This Self neither slays nor is slain."
  },
  {
    id: "bg-2-20",
    number: "2.20",
    title: "The Immortal Soul: Unborn, Eternal, Undying",
    mulaSanskrit: "न जायते म्रियते वा कदाचिन् नायं भूत्वा भविता वा न भूयः ।\nअजो नित्यः शाश्वतोऽयं पुराणो न हन्यते हन्यमाने शरीरे ॥ २० ॥",
    mulaIast: "na jāyate mriyate vā kadācin nāyaṁ bhūtvā bhavitā vā na bhūyaḥ |\najo nityaḥ śāśvato'yaṁ purāṇo na hanyate hanyamāne śarīre || 20 ||",
    padaccheda: "न, जायते, म्रियते, वा, कदाचित्, न, अयम्, भूत्वा, भविता, वा, न, भूयः, अजः, नित्यः, शाश्वतः, अयम्, पुराणः, न, हन्यते, हन्यमाने, शरीरे",
    anvaya: "अयम् (आत्मा) कदाचित् न जायते, न वा म्रियते; अयम् भूत्वा भूयः भविता न वा । अयम् अजः, नित्यः, शाश्वतः, पुराणः; शरीरे हन्यमाने अपि न हन्यते ।",
    bhashyaExtract: "षड्भावविकारा जननादय आत्मनि न सन्तीति प्रतिपाद्यते । अजः जन्मरहितः, नित्यः विनाशाभावः, शाश्वतः अपक्षयरहितः, पुराणो वृद्धिरहितः । अतः शरीरे हन्यमानेऽपि शस्त्रैरयं न हन्यते । काठकेऽपि समानो मन्त्रः ।",
    englishTranslation: "He is never born, nor does He ever die; nor, having once been, does He ever cease to be. Unborn, eternal, changeless, and primeval, He is not slain when the body is slain.",
    commentaryNotes: "Virtually identical to Kaṭhopaniṣad 1.2.18. Establishes that the six modifications of material existence (birth, existence, growth, alteration, decay, death) apply solely to the body, while the Soul remains ever untouched."
  },
  {
    id: "bg-2-21",
    number: "2.21",
    title: "Whom Can the Knower of the Indestructible Self Slay?",
    mulaSanskrit: "वेदाविनाशिनं नित्यं य एनमजमव्ययम् ।\nकथं स पुरुषः पार्थ कं घातयति हन्ति कम् ॥ २१ ॥",
    mulaIast: "vedāvināśinaṁ nityaṁ ya enam ajam avyayam |\nkathaṁ sa puruṣaḥ pārtha kaṁ ghātayati hanti kam || 21 ||",
    padaccheda: "वेद, अविनाशिनम्, नित्यम्, यः, एनम्, अजम्, अव्ययम्, कथम्, सः, पुरुषः, पार्थ, कम्, घातयति, हन्ति, कम्",
    anvaya: "हे पार्थ! यः एनम् अविनाशिनं नित्यम् अजम् अव्ययं वेद, सः पुरुषः कथं कं घातयति, कं हन्ति?",
    englishTranslation: "O son of Pṛthā, one who knows this Self to be indestructible, eternal, unborn, and immutable—how can that person slay anyone or cause anyone to be slain?"
  },
  {
    id: "bg-2-22",
    number: "2.22",
    title: "Casting Off Worn-Out Bodies Like Old Garments",
    mulaSanskrit: "वासांसि जीर्णानि यथा विहाय नवानि गृह्णाति नरोऽपराणि ।\nतथा शरीराणि विहाय जीर्णान्यन्यानि संयाति नवानि देही ॥ २२ ॥",
    mulaIast: "vāsāṁsi jīrṇāni yathā vihāya navāni gṛhṇāti naro'parāṇi |\ntathā śarīrāṇi vihāya jīrṇāny anyāni saṁyāti navāni dehī || 22 ||",
    padaccheda: "वासांसि, जीर्णानि, यथा, विहाय, नवानि, गृह्णाति, नरः, अपराणि, तथा, शरीराणि, विहाय, जीर्णानि, अन्यानि, संयाति, नवानि, देही",
    anvaya: "यथा नरः जीर्णानि वासांसि विहाय अपराणि नवानि गृह्णाति, तथा देही जीर्णानि शरीराणि विहाय अन्यानि नवानि संयाति ।",
    englishTranslation: "Just as a person casts off worn-out garments and puts on others that are new, so the embodied soul casts off worn-out bodies and enters into others that are new."
  },
  {
    id: "bg-2-23",
    number: "2.23",
    title: "Untouched by Weapons, Fire, Water, and Wind",
    mulaSanskrit: "नैनं छिन्दन्ति शस्त्राणि नैनं दहति पावकः ।\nन चैनं क्लेदयन्त्यापो न शोषयति मारुतः ॥ २३ ॥",
    mulaIast: "nainaṁ chindanti śastrāṇi nainaṁ dahati pāvakaḥ |\nna cainaṁ kledayanty āpo na śoṣayati mārutaḥ || 23 ||",
    padaccheda: "न, एनम्, छिन्दन्ति, शस्त्राणि, न, एनम्, दहति, पावकः, न, च, एनम्, क्लेदयन्ति, आपः, न, शोषयति, मारुतः",
    anvaya: "शस्त्राणि एनं न छिन्दन्ति, पावकः एनं न दहति, आपः च एनं न क्लेदयन्ति, मारुतः न शोषयति ।",
    englishTranslation: "Weapons do not cleave this Self, fire does not burn It, waters do not wet It, and the wind does not dry It up."
  },
  {
    id: "bg-2-24",
    number: "2.24",
    title: "Eternal, All-Pervading, Stable, Immovable, and Ancient",
    mulaSanskrit: "अच्छेद्योऽयमदाह्योऽयमक्लेद्योऽशोष्य एव च ।\nनित्यः सर्वगतः स्थाणुरचलोऽयं सनातनः ॥ २४ ॥",
    mulaIast: "acchedyo'yam adāhyo'yam akledyo'śoṣya eva ca |\nnityaḥ sarva-gataḥ sthāṇur acalo'yaṁ sanātanaḥ || 24 ||",
    padaccheda: "अच्छेद्यः, अयम्, अदाह्यः, अयम्, अक्लेद्यः, अशोष्यः, एव, च, नित्यः, सर्व-गतः, स्थाणुः, अचलः, अयम्, सनातनः",
    anvaya: "अयम् अच्छेद्यः, अयम् अदाह्यः, अक्लेद्यः अशोष्यः एव च; अयं नित्यः सर्वगतः स्थाणुः अचलः सनातनः ।",
    englishTranslation: "This Self cannot be cut, cannot be burnt, cannot be wetted, nor can It be dried. It is eternal, all-pervading, firm, immovable, and everlasting."
  },
  {
    id: "bg-2-25",
    number: "2.25",
    title: "Unmanifest, Inconceivable, and Immutable — Grieve Not",
    mulaSanskrit: "अव्यक्तोऽयमचिन्त्योऽयमविकार्योऽयमुच्यते ।\nतस्मादेवं विदित्वैनं नानुशोचितुमर्हसि ॥ २५ ॥",
    mulaIast: "avyakto'yam acintyo'yam avikāryo'yam ucyate |\ntasmād evaṁ viditvainaṁ nānuśocitum arhasi || 25 ||",
    padaccheda: "अव्यक्तः, अयम्, अचिन्त्यः, अयम्, अविकार्यः, अयम्, उच्यते, तस्मात्, एवम्, विदित्वा, एनम्, न, अनुशोचितुम्, अर्हसि",
    anvaya: "अयम् अव्यक्तः, अयम् अचिन्त्यः, अयम् अविकार्यः उच्यते; तस्मात् एनम् एवं विदित्वा अनुशोचितुं न अर्हसि ।",
    englishTranslation: "This Self is declared to be unmanifest, inconceivable, and unchanging. Therefore, knowing It to be such, you ought not to grieve."
  },
  {
    id: "bg-2-26",
    number: "2.26",
    title: "Even If Thought Subject to Constant Birth and Death, Grieve Not",
    mulaSanskrit: "अथ चैनं नित्यजातं नित्यं वा मन्यसे मृतम् ।\nतथापि त्वं महाबाहो नैवं शोचितुमर्हसि ॥ २६ ॥",
    mulaIast: "atha cainaṁ nitya-jātaṁ nityaṁ vā manyase mṛtam |\ntathāpi tvaṁ mahā-bāho naivaṁ śocitum arhasi || 26 ||",
    padaccheda: "अथ, च, एनम्, नित्य-जातम्, नित्यम्, वा, मन्यसे, मृतम्, तथापि, त्वम्, महा-बाहो, न, एवम्, शोचितुम्, अर्हसि",
    anvaya: "अथ च एनं नित्यजातं नित्यं वा मृतं मन्यसे, तथापि हे महाबाहो! त्वम् एवं शोचितुं न अर्हसि ।",
    englishTranslation: "And even if you regard this Self as perpetually being born and perpetually dying, still, O mighty-armed one, you should not grieve thus."
  },
  {
    id: "bg-2-27",
    number: "2.27",
    title: "Death Is Certain for the Born, and Birth for the Dead",
    mulaSanskrit: "जातस्य हि ध्रुवो मृत्युर्ध्रुवं जन्म मृतस्य च ।\nतस्मादपरिहार्येऽर्थे न त्वं शोचितुमर्हसि ॥ २७ ॥",
    mulaIast: "jātasya hi dhruvo mṛtyur dhruvaṁ janma mṛtasya ca |\ntasmād aparihārye'rthe na tvaṁ śocitum arhasi || 27 ||",
    padaccheda: "जातस्य, हि, ध्रुवः, मृत्युः, ध्रुवम्, जन्म, मृतस्य, च, तस्मात्, अपरिहार्ये, अर्थे, न, त्वम्, शोचितुम्, अर्हसि",
    anvaya: "जातस्य हि मृत्युः ध्रुवः, मृतस्य च जन्म ध्रुवम्; तस्मात् अपरिहार्ये अर्थे त्वं शोचितुं न अर्हसि ।",
    englishTranslation: "For certain is death for the born, and certain is birth for the dead. Therefore, over what is unavoidable, you should not grieve."
  },
  {
    id: "bg-2-28",
    number: "2.28",
    title: "Unmanifest in Beginning and End, Manifest Only in the Middle",
    mulaSanskrit: "अव्यक्तादीनि भूतानि व्यक्तमध्यानि भारत ।\nअव्यक्तनिधनान्येव तत्र का परिदेवना ॥ २८ ॥",
    mulaIast: "avyaktādīni bhūtāni vyakta-madhyāni bhārata |\navyakta-nidhanāny eva tatra kā paridevanā || 28 ||",
    padaccheda: "अव्यक्त-आदीनि, भूतानि, व्यक्त-मध्यानि, भारत, अव्यक्त-निधनानि, एव, तत्र, का, परिदेवना",
    anvaya: "हे भारत! भूतानि अव्यक्तादीनि, व्यक्तमध्यानि, अव्यक्तनिधनानि एव; तत्र का परिदेवना?",
    englishTranslation: "All beings are unmanifest in their beginning, manifest in their middle state, and unmanifest again in their end, O descendant of Bharata. What cause for lamentation is there in this?"
  },
  {
    id: "bg-2-29",
    number: "2.29",
    title: "The Wondrous Mystery of the Self",
    mulaSanskrit: "आश्चर्यवत्पश्यति कश्चिदेनमाश्चर्यवद्वदति तथैव चान्यः ।\nआश्चर्यवच्चैनमन्यः शृणोति श्रुत्वाप्येनं वेद न चैव कश्चित् ॥ २९ ॥",
    mulaIast: "āścaryavat paśyati kaścid enam āścaryavad vadati tathaiva cānyaḥ |\nāścaryavac cainam anyaḥ śṛṇoti śrutvāpy enaṁ veda na caiva kaścit || 29 ||",
    padaccheda: "आश्चर्यवत्, पश्यति, कश्चित्, एनम्, आश्चर्यवत्, वदति, तथा, एव, च, अन्यः, आश्चर्यवत्, च, एनम्, अन्यः, शृणोति, श्रुत्वा, अपि, एनम्, वेद, न, च, एव, कश्चित्",
    anvaya: "कश्चित् एनम् आश्चर्यवत् पश्यति, तथा एव च अन्यः आश्चर्यवत् वदति, अन्यः च एनम् आश्चर्यवत् शृणोति; श्रुत्वा अपि च एव कश्चित् एनं न वेद ।",
    englishTranslation: "One beholds this Self as a wonder; likewise another speaks of It as a wonder; another hears of It as a wonder; yet even after hearing of It, scarcely anyone truly knows It."
  },
  {
    id: "bg-2-30",
    number: "2.30",
    title: "The Indweller in All Bodies Is Eternally Invulnerable",
    mulaSanskrit: "देही नित्यमवध्योऽयं देहे सर्वस्य भारत ।\nतस्मात्सर्वाणि भूतानि न त्वं शोचितुमर्हसि ॥ ३० ॥",
    mulaIast: "dehī nityam avadhyo'yaṁ dehe sarvasya bhārata |\ntasmāt sarvāṇi bhūtāni na tvaṁ śocitum arhasi || 30 ||",
    padaccheda: "देही, नित्यम्, अवध्यः, अयम्, देहे, सर्वस्य, भारत, तस्मात्, सर्वाणि, भूतानि, न, त्वम्, शोचितुम्, अर्हसि",
    anvaya: "हे भारत! सर्वस्य देहे अयं देही नित्यम् अवध्यः; तस्मात् त्वं सर्वाणि भूतानि न शोचितुम् अर्हसि ।",
    englishTranslation: "This embodied Self dwelling in the body of every being is eternally invulnerable, O Bhārata. Therefore you should not grieve for any creature."
  },
  {
    id: "bg-2-31",
    number: "2.31",
    title: "Considering Your Own Kṣatriya Duty, Do Not Waver",
    mulaSanskrit: "स्वधर्ममपि चावेक्ष्य न विकम्पितुमर्हसि ।\nधर्म्याद्धि युद्धाच्छ्रेयोऽन्यत्क्षत्रियस्य न विद्यते ॥ ३१ ॥",
    mulaIast: "sva-dharmam api cāvekṣya na vikampitum arhasi |\ndharmyād dhi yuddhāc chreyo'nyat kṣatriyasya na vidyate || 31 ||",
    padaccheda: "स्व-धर्मम्, अपि, च, अवेक्ष्य, न, विकम्पितुम्, अर्हसि, धर्म्यात्, हि, युद्धात्, श्रेयः, अन्यत्, क्षत्रियस्य, न, विद्यते",
    anvaya: "स्वधर्मम् अपि च अवेक्ष्य विकम्पितुं न अर्हसि; क्षत्रियस्य धर्म्यात् युद्धात् अन्यत् श्रेयः न हि विद्यते ।",
    englishTranslation: "Looking also to your own duty (svadharma), you ought not to waver; for to a Kṣatriya there is nothing higher than a righteous battle."
  },
  {
    id: "bg-2-32",
    number: "2.32",
    title: "A Righteous Battle Is an Open Door to Heaven",
    mulaSanskrit: "यदृच्छया चोपपन्नं स्वर्गद्वारमपावृतम् ।\nसुखिनः क्षत्रियाः पार्थ लभन्ते युद्धमीदृशम् ॥ ३२ ॥",
    mulaIast: "yadṛcchayā copapannaṁ svarga-dvāram apāvṛtam |\nsukhinaḥ kṣatriyāḥ pārtha labhante yuddham īdṛśam || 32 ||",
    padaccheda: "यदृच्छया, च, उपपन्नम्, स्वर्ग-द्वारम्, अपावृतम्, सुखिनः, क्षत्रियाः, पार्थ, लभन्ते, युद्धम्, ईदृशम्",
    anvaya: "हे पार्थ! सुखिनः क्षत्रियाः यदृच्छया च उपपन्नम् अपावृतं स्वर्गद्वारम् ईदृशं युद्धं लभन्ते ।",
    englishTranslation: "Fortunate are the Kṣatriyas, O son of Pṛthā, who obtain such a battle, coming unsought as an open gateway to heaven."
  },
  {
    id: "bg-2-33",
    number: "2.33",
    title: "Refusing Righteous Battle Forfeits Duty and Honour",
    mulaSanskrit: "अथ चेत्त्वमिमं धर्म्यं सङ्ग्रामं न करिष्यसि ।\nततः स्वधर्मं कीर्तिं च हित्वा पापमवाप्स्यसि ॥ ३३ ॥",
    mulaIast: "atha cet tvam imaṁ dharmyaṁ saṅgrāmaṁ na kariṣyasi |\ntataḥ sva-dharmaṁ kīrtiṁ ca hitvā pāpam avāpsyasi || 33 ||",
    padaccheda: "अथ, चेत्, त्वम्, इमम्, धर्म्यम्, सङ्ग्रामम्, न, करिष्यसि, ततः, स्व-धर्मम्, कीर्तिम्, च, हित्वा, पापम्, अवाप्स्यसि",
    anvaya: "अथ चेत् त्वम् इमं धर्म्यं सङ्ग्रामं न करिष्यसि, ततः स्वधर्मं कीर्तिं च हित्वा पापम् अवाप्स्यसि ।",
    englishTranslation: "But if you will not engage in this righteous battle, then forfeiting both your own duty and your honour, you will incur sin."
  },
  {
    id: "bg-2-34",
    number: "2.34",
    title: "For the Honoured, Dishonour Is Worse Than Death",
    mulaSanskrit: "अकीर्तिं चापि भूतानि कथयिष्यन्ति तेऽव्ययाम् ।\nसम्भावितस्य चाकीर्तिर्मरणादतिरिच्यते ॥ ३४ ॥",
    mulaIast: "akīrtiṁ cāpi bhūtāni kathayiṣyanti te'vyayām |\nsambhāvitasya cākīrtir maraṇād atiricyate || 34 ||",
    padaccheda: "अकीर्तिम्, च, अपि, भूतानि, कथयिष्यन्ति, ते, अव्ययाम्, सम्भावितस्य, च, अकीर्तिः, मरणात्, अतिरिच्यते",
    anvaya: "भूतानि च अपि ते अव्ययाम् अकीर्तिं कथयिष्यन्ति; सम्भावितस्य च अकीर्तिः मरणात् अतिरिच्यते ।",
    englishTranslation: "Men will also forever recount your lasting infamy; and for one who has been esteemed, dishonour is worse than death."
  },
  {
    id: "bg-2-35",
    number: "2.35",
    title: "The Great Warriors Will Think You Withdrew Out of Fear",
    mulaSanskrit: "भयाद्रणादुपरतं मंस्यन्ते त्वां महारथाः ।\nयेषां च त्वं बहुमतो भूत्वा यास्यसि लाघवम् ॥ ३५ ॥",
    mulaIast: "bhayād raṇād uparataṁ maṁsyante tvāṁ mahā-rathāḥ |\nyeṣāṁ ca tvaṁ bahu-mato bhūtvā yāsyasi lāghavam || 35 ||",
    padaccheda: "भयात्, रणात्, उपरतम्, मंस्यन्ते, त्वाम्, महा-रथाः, येषाम्, च, त्वम्, बहु-मतः, भूत्वा, यास्यसि, लाघवम्",
    anvaya: "महारथाः त्वां भयात् रणात् उपरतं मंस्यन्ते; येषां च त्वं बहुमतः भूत्वा लाघवं यास्यसि ।",
    englishTranslation: "The great chariot-warriors will think that you withdrew from the battle out of fear; and having been highly esteemed by them, you will fall into light regard."
  },
  {
    id: "bg-2-36",
    number: "2.36",
    title: "Your Enemies Will Speak Many Unseemly Words",
    mulaSanskrit: "अवाच्यवादांश्च बहून्वदिष्यन्ति तवाहिताः ।\nनिन्दन्तस्तव सामर्थ्यं ततो दुःखतरं नु किम् ॥ ३६ ॥",
    mulaIast: "avācya-vādāṁś ca bahūn vadiṣyanti tavāhitāḥ |\nnindantas tava sāmarthyaṁ tato duḥkhataraṁ nu kim || 36 ||",
    padaccheda: "अवाच्य-वादान्, च, बहून्, वदिष्यन्ति, तव, अहिताः, निन्दन्तः, तव, सामर्थ्यम्, ततः, दुःखतरम्, नु, किम्",
    anvaya: "तव अहिताः तव सामर्थ्यं निन्दन्तः बहून् अवाच्यवादान् च वदिष्यन्ति; ततः दुःखतरं नु किम्?",
    englishTranslation: "Your enemies will speak many unseemly words, disparaging your prowess. What could be more painful than that?"
  },
  {
    id: "bg-2-37",
    number: "2.37",
    title: "Slain, You Gain Heaven; Victorious, You Enjoy the Earth",
    mulaSanskrit: "हतो वा प्राप्स्यसि स्वर्गं जित्वा वा भोक्ष्यसे महीम् ।\nतस्मादुत्तिष्ठ कौन्तेय युद्धाय कृतनिश्चयः ॥ ३७ ॥",
    mulaIast: "hato vā prāpsyasi svargaṁ jitvā vā bhokṣyase mahīm |\ntasmād uttiṣṭha kaunteya yuddhāya kṛta-niścayaḥ || 37 ||",
    padaccheda: "हतः, वा, प्राप्स्यसि, स्वर्गम्, जित्वा, वा, भोक्ष्यसे, महीम्, तस्मात्, उत्तिष्ठ, कौन्तेय, युद्धाय, कृत-निश्चयः",
    anvaya: "हतः वा स्वर्गं प्राप्स्यसि, जित्वा वा महीं भोक्ष्यसे; तस्मात् हे कौन्तेय! युद्धाय कृतनिश्चयः उत्तिष्ठ ।",
    englishTranslation: "If slain, you will attain heaven; if victorious, you will enjoy the earth. Therefore arise, O son of Kuntī, resolved to fight!"
  },
  {
    id: "bg-2-38",
    number: "2.38",
    title: "Holding Pleasure and Pain, Gain and Loss Alike, Engage in Battle",
    mulaSanskrit: "सुखदुःखे समे कृत्वा लाभालाभौ जयाजयौ ।\nततो युद्धाय युज्यस्व नैवं पापमवाप्स्यसि ॥ ३८ ॥",
    mulaIast: "sukha-duḥkhe same kṛtvā lābhālābhau jayājayau |\ntato yuddhāya yujyasva naivaṁ pāpam avāpsyasi || 38 ||",
    padaccheda: "सुख-दुःखे, समे, कृत्वा, लाभ-अलाभौ, जय-अजयौ, ततः, युद्धाय, युज्यस्व, न, एवम्, पापम्, अवाप्स्यसि",
    anvaya: "सुखदुःखे लाभालाभौ जयाजयौ समे कृत्वा, ततः युद्धाय युज्यस्व; एवं पापं न अवाप्स्यसि ।",
    englishTranslation: "Treating pleasure and pain, gain and loss, victory and defeat as equal, engage in battle. Acting thus, you shall not incur sin."
  },
  {
    id: "bg-2-39",
    number: "2.39",
    title: "Transition from Sāṅkhya Wisdom to Buddhi-Yoga",
    mulaSanskrit: "एषा तेऽभिहिता साङ्ख्ये बुद्धिर्योगे त्विमां शृणु ।\nबुद्ध्या युक्तो यया पार्थ कर्मबन्धं प्रहास्यसि ॥ ३९ ॥",
    mulaIast: "eṣā te'bhihitā sāṅkhye buddhir yoge tv imāṁ śṛṇu |\nbuddhyā yukto yayā pārtha karma-bandhaṁ prahāsyasi || 39 ||",
    padaccheda: "एषा, ते, अभिहिता, साङ्ख्ये, बुद्धिः, योगे, तु, इमाम्, शृणु, बुद्ध्या, युक्तः, यया, पार्थ, कर्म-बन्धम्, प्रहास्यसि",
    anvaya: "हे पार्थ! एषा बुद्धिः ते साङ्ख्ये अभिहिता; योगे तु इमां शृणु, यया बुद्ध्या युक्तः कर्मबन्धं प्रहास्यसि ।",
    englishTranslation: "Thus has been declared to you the wisdom of Sāṅkhya (transcendental knowledge). Now hear this wisdom in Yoga (karma-yoga), endowed with which, O Pārtha, you shall cast off the bondage of action."
  },
  {
    id: "bg-2-40",
    number: "2.40",
    title: "No Effort Is Ever Lost on the Path of Yoga",
    mulaSanskrit: "नेहाभिक्रमनाशोऽस्ति प्रत्यवायो न विद्यते ।\nस्वल्पमप्यस्य धर्मस्य त्रायते महतो भयात् ॥ ४० ॥",
    mulaIast: "nehābhikrama-nāśo'sti pratyavāyo na vidyate |\nsvalpam apy asya dharmasya trāyate mahato bhayāt || 40 ||",
    padaccheda: "न, इह, अभिक्रम-नाशः, अस्ति, प्रत्यवायः, न, विद्यते, स्वल्पम्, अपि, अस्य, धर्मस्य, त्रायते, महतः, भयात्",
    anvaya: "इह अभिक्रमनाशः न अस्ति, प्रत्यवायः न विद्यते; अस्य धर्मस्य स्वल्पम् अपि महतः भयात् त्रायते ।",
    englishTranslation: "In this endeavour there is no loss of effort, nor is there any adverse reaction. Even a very little of this discipline delivers one from great fear."
  },
  {
    id: "bg-2-41",
    number: "2.41",
    title: "One-Pointed Resolve Versus the Endless Branches of the Irresolute Mind",
    mulaSanskrit: "व्यवसायात्मिका बुद्धिरेकेह कुरुनन्दन ।\nबहुशाखा ह्यनन्ताश्च बुद्धयोऽव्यवसायिनाम् ॥ ४१ ॥",
    mulaIast: "vyavasāyātmikā buddhir ekeha kuru-nandana |\nbahu-śākhā hy anantāś ca buddhayo'vyavasāyinām || 41 ||",
    padaccheda: "व्यवसाय-आत्मिका, बुद्धिः, एका, इह, कुरु-नन्दन, बहु-शाखाः, हि, अनन्ताः, च, बुद्धयः, अव्यवसायिनाम्",
    anvaya: "हे कुरुनन्दन! इह व्यवसायात्मिका बुद्धिः एका; अव्यवसायिनां बुद्धयः हि बहुशाखाः अनन्ताः च ।",
    englishTranslation: "In this path the resolute intellect is single-pointed, O joy of the Kurus; whereas the thoughts of the irresolute are many-branched and endless."
  },
  {
    id: "bg-2-42",
    number: "2.42",
    title: "Flowery Speech of Those Attached to Vedic Ritual Rewards (1/3)",
    mulaSanskrit: "यामिमां पुष्पितां वाचं प्रवदन्त्यविपश्चितः ।\nवेदवादरताः पार्थ नान्यदस्तीति वादिनः ॥ ४२ ॥",
    mulaIast: "yām imāṁ puṣpitāṁ vācaṁ pravadanty avipaścitaḥ |\nveda-vāda-ratāḥ pārtha nānyad astīti vādinaḥ || 42 ||",
    padaccheda: "याम्, इमाम्, पुष्पिताम्, वाचम्, प्रवदन्ति, अविपश्चितः, वेद-वाद-रताः, पार्थ, न, अन्यत्, अस्ति, इति, वादिनः",
    anvaya: "हे पार्थ! अविपश्चितः वेदवादरताः 'अन्यत् न अस्ति' इति वादिनः याम् इमां पुष्पितां वाचं प्रवदन्ति—",
    englishTranslation: "The unwise who delight in the eulogistic words of the Vedas, O Pārtha, declaring 'There is nothing else besides this,' utter flowery speech—"
  },
  {
    id: "bg-2-43",
    number: "2.43",
    title: "Flowery Speech Aimed at Pleasure and Power (2/3)",
    mulaSanskrit: "कामात्मानः स्वर्गपरा जन्मकर्मफलप्रदाम् ।\nक्रियाविशेषबहुलां भोगैश्वर्यगतिं प्रति ॥ ४३ ॥",
    mulaIast: "kāmātmānaḥ svarga-parā janma-karma-phala-pradām |\nkriyā-viśeṣa-bahulāṁ bhogaiśvarya-gatiṁ prati || 43 ||",
    padaccheda: "काम-आत्मानः, स्वर्ग-पराः, जन्म-कर्म-फल-प्रदाम्, क्रिया-विशेष-बहुलाम्, भोग-ऐश्वर्य-गतिम्, प्रति",
    anvaya: "कामात्मानः स्वर्गपराः जन्मकर्मफलप्रदां भोगैश्वर्यगतिं प्रति क्रियाविशेषबहुलां (पुष्पितां वाचं प्रवदन्ति)—",
    englishTranslation: "Full of desires, holding heaven as the supreme goal, they proclaim speech that yields rebirth as the fruit of action, abounding in specialized rites aimed at pleasure and power."
  },
  {
    id: "bg-2-44",
    number: "2.44",
    title: "No Resolute Intellect in Samādhi for Those Captivated by Pleasure (3/3)",
    mulaSanskrit: "भोगैश्वर्यप्रसक्तानां तयापहृतचेतसाम् ।\nव्यवसायात्मिका बुद्धिः समाधौ न विधीयते ॥ ४४ ॥",
    mulaIast: "bhogaiśvarya-prasaktānāṁ tayāpahṛta-cetasām |\nvyavasāyātmikā buddhiḥ samādhau na vidhīyate || 44 ||",
    padaccheda: "भोग-ऐश्वर्य-प्रसक्तानाम्, तया, अपहृत-चेतसाम्, व्यवसाय-आत्मिका, बुद्धिः, समाधौ, न, विधीयते",
    anvaya: "तया (पुष्पितया वाचा) अपहृतचेतसां भोगैश्वर्यप्रसक्तानां व्यवसायात्मिका बुद्धिः समाधौ न विधीयते ।",
    englishTranslation: "For those attached to pleasure and power, whose minds are carried away by such speech, resolute intellect does not become established in steadfast contemplation (samādhi)."
  },
  {
    id: "bg-2-45",
    number: "2.45",
    title: "Rise Above the Three Guṇas, Free from Dualities",
    mulaSanskrit: "त्रैगुण्यविषया वेदा निस्त्रैगुण्यो भवार्जुन ।\nनिर्द्वन्द्वो नित्यसत्त्वस्थो निर्योगक्षेम आत्मवान् ॥ ४५ ॥",
    mulaIast: "trai-guṇya-viṣayā vedā nistrai-guṇyo bhavārjuna |\nnirdvandvo nitya-sattvastho niryoga-kṣema ātmavān || 45 ||",
    padaccheda: "त्रैगुण्य-विषयाः, वेदाः, निस्त्रैगुण्यः, भव, अर्जुन, निर्द्वन्द्वः, नित्य-सत्त्व-स्थः, निर्योग-क्षेमः, आत्मवान्",
    anvaya: "वेदाः त्रैगुण्यविषयाः; हे अर्जुन! निस्त्रैगुण्यः, निर्द्वन्द्वः, नित्यसत्त्वस्थः, निर्योगक्षेमः, आत्मवान् भव ।",
    englishTranslation: "The Vedas deal with the realm of the three guṇas (modes of nature). Rise above the three guṇas, O Arjuna! Be free from dualities, ever poised in purity (sattva), unconcerned with acquisition and preservation, and self-possessed."
  },
  {
    id: "bg-2-46",
    number: "2.46",
    title: "The Value of the Vedas to the Enlightened Knower of Brahman",
    mulaSanskrit: "यावानर्थ उदपाने सर्वतः सम्प्लुतोदके ।\nतावान्सर्वेषु वेदेषु ब्राह्मणस्य विजानतः ॥ ४६ ॥",
    mulaIast: "yāvān artha udapāne sarvataḥ samplutodake |\ntāvān sarveṣu vedeṣu brāhmaṇasya vijānataḥ || 46 ||",
    padaccheda: "यावान्, अर्थः, उदपाने, सर्वतः, सम्प्लुत-उदके, तावान्, सर्वेषु, वेदेषु, ब्राह्मणस्य, विजानतः",
    anvaya: "सर्वतः सम्प्लुतोदके सति उदपाने यावान् अर्थः, तावान् विजानतः ब्राह्मणस्य सर्वेषु वेदेषु ।",
    englishTranslation: "As much use as there is in a small well when water floods on every side, so much use is there in all the Vedas for a sage who truly knows Brahman."
  },
  {
    id: "bg-2-47",
    number: "2.47",
    title: "The Magna Carta of Karma-Yoga: Right to Action, Never to Fruits",
    mulaSanskrit: "कर्मण्येवाधिकारस्ते मा फलेषु कदाचन ।\nमा कर्मफलहेतुर्भूर्मा ते सङ्गोऽस्त्वकर्मणि ॥ ४७ ॥",
    mulaIast: "karmaṇy evādhikāras te mā phaleṣu kadācana |\nmā karma-phala-hetur bhūr mā te saṅgo'stv akarmaṇi || 47 ||",
    padaccheda: "कर्मणि, एव, अधिकारः, ते, मा, फलेषु, कदाचन, मा, कर्म-फल-हेतुः, भूः, मा, ते, सङ्गः, अस्तु, अकर्मणि",
    anvaya: "कर्मणि एव ते अधिकारः, फलेषु कदाचन मा; कर्मफलहेतुः मा भूः, अकर्मणि ते सङ्गः मा अस्तु ।",
    bhashyaExtract: "कर्मण्येव तवाधिकारो न ज्ञाननिष्ठायाम् । फलेषु तु तृष्णा मास्तु, फलतृष्णायां सत्यां पुनर्जन्मबीजं भवति । फलहेतुस्त्वं मा भूः, अकर्मणि कर्मत्यागे च ते सङ्गो मास्तु । अनेन निष्कामकर्मयोग उपदिष्टः ।",
    englishTranslation: "Your entitlement is to action alone, never to its fruits! Do not let the fruits of action be your motive, nor let your attachment be to inaction!",
    commentaryNotes: "The celebrated fourfold decree of Karma-Yoga: (1) Total dedication to duty; (2) Renunciation of psychological anxiety regarding fruits; (3) Freedom from self-centered motivation; (4) Total rejection of passive inertia or escapism."
  },
  {
    id: "bg-2-48",
    number: "2.48",
    title: "Samatvaṁ Yoga Ucyate: Equanimity Is Called Yoga",
    mulaSanskrit: "योगस्थः कुरु कर्माणि सङ्गं त्यक्त्वा धनञ्जय ।\nसिद्ध्यसिद्ध्योः समो भूत्वा समत्वं योग उच्यते ॥ ४८ ॥",
    mulaIast: "yoga-sthaḥ kuru karmāṇi saṅgaṁ tyaktvā dhanañjaya |\nsiddhy-asiddhyoḥ samo bhūtvā samatvaṁ yoga ucyate || 48 ||",
    padaccheda: "योग-स्थः, कुरु, कर्माणि, सङ्गम्, त्यक्त्वा, धनञ्जय, सिद्धि-असिद्ध्योः, समः, भूत्वा, समत्वम्, योगः, उच्यते",
    anvaya: "हे धनञ्जय! योगस्थः सङ्गं त्यक्त्वा सिद्ध्यसिद्ध्योः समः भूत्वा कर्माणि कुरु; समत्वं योगः उच्यते ।",
    englishTranslation: "Steadfast in Yoga, O Dhanañjaya, perform actions abandoning attachment, remaining even-minded in success and failure. Equanimity of mind is called Yoga."
  },
  {
    id: "bg-2-49",
    number: "2.49",
    title: "Take Refuge in Equanimous Intellect; Pitiable Are the Fruit-Seekers",
    mulaSanskrit: "दूरेण ह्यवरं कर्म बुद्धियोगाद्धनञ्जय ।\nबुद्धौ शरणमन्विच्छ कृपणाः फलहेतवः ॥ ४९ ॥",
    mulaIast: "dūreṇa hy avaraṁ karma buddhi-yogād dhanañjaya |\nbuddhau śaraṇam anviccha kṛpaṇāḥ phala-hetavaḥ || 49 ||",
    padaccheda: "दूरेण, हि, अवरम्, कर्म, बुद्धि-योगात्, धनञ्जय, बुद्धौ, शरणम्, अन्विच्छ, कृपणाः, फल-हेतवः",
    anvaya: "हे धनञ्जय! बुद्धियोगात् कर्म दूरेण हि अवरम्; बुद्धौ शरणम् अन्विच्छ; फलहेतवः कृपणाः ।",
    englishTranslation: "Far inferior indeed is desire-driven action to the Yoga of even-minded intellect (buddhi-yoga), O Dhanañjaya. Seek refuge in this wisdom; pitiable are those whose motive is the fruit."
  },
  {
    id: "bg-2-50",
    number: "2.50",
    title: "Yogaḥ Karmasu Kauśalam: Yoga Is Skill in Action",
    mulaSanskrit: "बुद्धियुक्तो जहातीह उभे सुकृतदुष्कृते ।\nतस्माद्योगाय युज्यस्व योगः कर्मसु कौशलम् ॥ ५० ॥",
    mulaIast: "buddhi-yukto jahātīha ubhe sukṛta-duṣkṛte |\ntasmād yogāya yujyasva yogaḥ karmasu kauśalam || 50 ||",
    padaccheda: "बुद्धि-युक्तः, जहाति, इह, उभे, सुकृत-दुष्कृते, तस्मात्, योगाय, युज्यस्व, योगः, कर्मसु, कौशलम्",
    anvaya: "बुद्धियुक्तः इह सुकृतदुष्कृते उभे जहाति; तस्मात् योगाय युज्यस्व; योगः कर्मसु कौशलम् ।",
    englishTranslation: "Endowed with evenness of intellect, one casts off in this very life both good and evil deeds. Therefore devote yourself to Yoga; Yoga is skill in action."
  },
  {
    id: "bg-2-51",
    number: "2.51",
    title: "The Wise Freed from Rebirth Attain the Sorrowless State",
    mulaSanskrit: "कर्मजं बुद्धियुक्ता हि फलं त्यक्त्वा मनीषिणः ।\nजन्मबन्धविनिर्मुक्ताः पदं गच्छन्त्यनामयम् ॥ ५१ ॥",
    mulaIast: "karma-jaṁ buddhi-yuktā hi phalaṁ tyaktvā manīṣiṇaḥ |\njanma-bandha-vinirmuktāḥ padaṁ gacchanty anāmayam || 51 ||",
    padaccheda: "कर्म-जम्, बुद्धि-युक्ताः, हि, फलम्, त्यक्त्वा, मनीषिणः, जन्म-बन्ध-विनिर्मुक्ताः, पदम्, गच्छन्ति, अनामयम्",
    anvaya: "बुद्धियुक्ताः मनीषिणः हि कर्मजं फलं त्यक्त्वा जन्मबन्धविनिर्मुक्ताः अनामयं पदं गच्छन्ति ।",
    englishTranslation: "For the wise, endowed with evenness of intellect, renouncing the fruit born of action, are freed from the bondage of rebirth and attain the state beyond all sorrow."
  },
  {
    id: "bg-2-52",
    number: "2.52",
    title: "Crossing the Thicket of Delusion to Dispassion",
    mulaSanskrit: "यदा ते मोहकलिलं बुद्धिर्व्यतितरिष्यति ।\nतदा गन्तासि निर्वेदं श्रोतव्यस्य श्रुतस्य च ॥ ५२ ॥",
    mulaIast: "yadā te moha-kalilaṁ buddhir vyatitariṣyati |\ntadā gantāsi nirvedaṁ śrotavyasya śrutasya ca || 52 ||",
    padaccheda: "यदा, ते, मोह-कलिलम्, बुद्धिः, व्यतितरिष्यति, तदा, गन्तासि, निर्वेदम्, श्रोतव्यस्य, श्रुतस्य, च",
    anvaya: "यदा ते बुद्धिः मोहकलिलं व्यतितरिष्यति, तदा श्रोतव्यस्य श्रुतस्य च निर्वेदं गन्तासि ।",
    englishTranslation: "When your intellect crosses beyond the dense thicket of delusion, then you shall grow indifferent to all that has been heard and all that is yet to be heard."
  },
  {
    id: "bg-2-53",
    number: "2.53",
    title: "When the Intellect Stands Unwavering in Samādhi, You Attain Yoga",
    mulaSanskrit: "श्रुतिविप्रतिपन्ना ते यदा स्थास्यति निश्चला ।\nसमाधावचला बुद्धिस्तदा योगमवाप्स्यसि ॥ ५३ ॥",
    mulaIast: "śruti-vipratipannā te yadā sthāsyati niścalā |\nsamādhāv acalā buddhis tadā yogam avāpsyasi || 53 ||",
    padaccheda: "श्रुति-विप्रतिपन्ना, ते, यदा, स्थास्यति, निश्चला, समाधौ, अचला, बुद्धिः, तदा, योगम्, अवाप्स्यसि",
    anvaya: "श्रुतिविप्रतिपन्ना ते बुद्धिः यदा समाधौ निश्चला अचला स्थास्यति, तदा योगम् अवाप्स्यसि ।",
    englishTranslation: "When your intellect, once perplexed by conflicting scriptural statements, stands steadfast and immovable in contemplation (samādhi), then you shall attain Yoga."
  },
  {
    id: "bg-2-54",
    number: "2.54",
    title: "Arjuna's Four Questions on the Sage of Steady Wisdom (Sthitaprajña)",
    mulaSanskrit: "स्थितप्रज्ञस्य का भाषा समाधिस्थस्य केशव ।\nस्थितधीः किं प्रभाषेत किमासीत व्रजेत किम् ॥ ५४ ॥",
    mulaIast: "sthita-prajñasya kā bhāṣā samādhi-sthasya keśava |\nsthita-dhīḥ kiṁ prabhāṣeta kim āsīta vrajeta kim || 54 ||",
    padaccheda: "स्थित-प्रज्ञस्य, का, भाषा, समाधि-स्थस्य, केशव, स्थित-धीः, किम्, प्रभाषेत, किम्, आसीत, व्रजेत, किम्",
    anvaya: "हे केशव! समाधिस्थस्य स्थितप्रज्ञस्य का भाषा? स्थितधीः किं प्रभाषेत, किम् आसीत, किं व्रजेत?",
    englishTranslation: "Arjuna said: O Keśava, what is the description of a sage of steady wisdom (sthitaprajña) absorbed in samādhi? How does one of steady intellect speak, how does he sit, and how does he walk?"
  },
  {
    id: "bg-2-55",
    number: "2.55",
    title: "Sthitaprajña-Lakṣaṇa: The Sage Content in the Self Alone",
    mulaSanskrit: "प्रजहाति यदा कामान् सर्वान् पार्थ मनोगतान् ।\nआत्मन्येवात्मना तुष्टः स्थितप्रज्ञस्तदोच्यते ॥ ५५ ॥",
    mulaIast: "prajahāti yadā kāmān sarvān pārtha mano-gatān |\nātmany evātmanā tuṣṭaḥ sthita-prajñas tadocyate || 55 ||",
    padaccheda: "प्रजहाति, यदा, कामान्, सर्वान्, पार्थ, मनोगतान्, आत्मनि, एव, आत्मना, तुष्टः, स्थित-प्रज्ञः, तदा, उच्यते",
    anvaya: "हे पार्थ! यदा मनोगतान् सर्वान् कामान् प्रजहाति, आत्मनि एव आत्मना तुष्टः भवति, तदा स्थितप्रज्ञः उच्यते ।",
    bhashyaExtract: "यदा सर्वान् विषयेच्छात्मकांस्त्यजति, प्रत्यगात्मन्येव परमानन्दरूपे स्वात्मना परितुष्टो बाह्यलाभालाभनिरपेक्षस्तिष्ठति, तदा स्थिरबुद्धिर्ब्रह्मविदुच्यते ।",
    englishTranslation: "The Blessed Lord said: When a person completely casts away all desires of the mind, O Pārtha, and is satisfied in the Self alone by the Self, then is he called a Sage of Steady Wisdom (Sthitaprajña).",
    commentaryNotes: "Arjuna asks four questions regarding the enlightened sage: How does he speak, how does he sit, how does he walk? The Lord explains that true wisdom is characterized by self-sufficiency in the bliss of the unconditioned Self."
  },
  {
    id: "bg-2-56",
    number: "2.56",
    title: "Undisturbed in Sorrow, Free from Craving, Attachment, Fear, and Anger",
    mulaSanskrit: "दुःखेष्वनुद्विग्नमनाः सुखेषु विगतस्पृहः ।\nवीतरागभयक्रोधः स्थितधीर्मुनिरुच्यते ॥ ५६ ॥",
    mulaIast: "duḥkheṣv anudvigna-manāḥ sukheṣu vigata-spṛhaḥ |\nvīta-rāga-bhaya-krodhaḥ sthita-dhīr munir ucyate || 56 ||",
    padaccheda: "दुःखेषु, अनुद्विग्न-मनाः, सुखेषु, विगत-स्पृहः, वीत-राग-भय-क्रोधः, स्थित-धीः, मुनिः, उच्यते",
    anvaya: "दुःखेषु अनुद्विग्नमनाः, सुखेषु विगतस्पृहः, वीतरागभयक्रोधः मुनिः स्थितधीः उच्यते ।",
    englishTranslation: "He whose mind is unshaken in the midst of sorrows, who is free from longing in pleasures, and from whom attachment, fear, and anger have departed—that sage is called one of steady wisdom."
  },
  {
    id: "bg-2-57",
    number: "2.57",
    title: "Unattached Everywhere, Neither Elated Nor Repelled",
    mulaSanskrit: "यः सर्वत्रानभिस्नेहस्तत्तत्प्राप्य शुभाशुभम् ।\nनाभिनन्दति न द्वेष्टि तस्य प्रज्ञा प्रतिष्ठिता ॥ ५७ ॥",
    mulaIast: "yaḥ sarvatrānabhisnehas tat tat prāpya śubhāśubham |\nnābhinandati na dveṣṭi tasya prajñā pratiṣṭhitā || 57 ||",
    padaccheda: "यः, सर्वत्र, अनभिस्नेहः, तत्, तत्, प्राप्य, शुभ-अशुभम्, न, अभिनन्दति, न, द्वेष्टि, तस्य, प्रज्ञा, प्रतिष्ठिता",
    anvaya: "यः सर्वत्र अनभिस्नेहः तत् तत् शुभाशुभं प्राप्य न अभिनन्दति न द्वेष्टि, तस्य प्रज्ञा प्रतिष्ठिता ।",
    englishTranslation: "He who is unattached everywhere, and upon meeting with this or that good or evil neither rejoices nor recoils in hatred—his wisdom is firmly established."
  },
  {
    id: "bg-2-58",
    number: "2.58",
    title: "Withdrawing the Senses Like a Tortoise Its Limbs",
    mulaSanskrit: "यदा संहरते चायं कूर्मोऽङ्गानीव सर्वशः ।\nइन्द्रियाणीन्द्रियार्थेभ्यस्तस्य प्रज्ञा प्रतिष्ठिता ॥ ५८ ॥",
    mulaIast: "yadā saṁharate cāyaṁ kūrmo'ṅgānīva sarvaśaḥ |\nindriyāṇīndriyārthebhyas tasya prajñā pratiṣṭhitā || 58 ||",
    padaccheda: "यदा, संहरते, च, अयम्, कूर्मः, अङ्गानि, इव, सर्वशः, इन्द्रियाणि, इन्द्रिय-अर्थेभ्यः, तस्य, प्रज्ञा, प्रतिष्ठिता",
    anvaya: "यदा च अयं कूर्मः अङ्गानि इव इन्द्रियाणि इन्द्रियार्थेभ्यः सर्वशः संहरते, तस्य प्रज्ञा प्रतिष्ठिता ।",
    englishTranslation: "And when, like a tortoise drawing in its limbs from every side, he completely withdraws the senses from their objects, his wisdom is firmly established."
  },
  {
    id: "bg-2-59",
    number: "2.59",
    title: "Even Inner Relish Falls Away Upon Beholding the Supreme",
    mulaSanskrit: "विषया विनिवर्तन्ते निराहारस्य देहिनः ।\nरसवर्जं रसोऽप्यस्य परं दृष्ट्वा निवर्तते ॥ ५९ ॥",
    mulaIast: "viṣayā vinivartante nirāhārasya dehinaḥ |\nrasa-varjaṁ raso'py asya paraṁ dṛṣṭvā nivartate || 59 ||",
    padaccheda: "विषयाः, विनिवर्तन्ते, निराहारस्य, देहिनः, रस-वर्जम्, रसः, अपि, अस्य, परम्, दृष्ट्वा, निवर्तते",
    anvaya: "निराहारस्य देहिनः विषयाः रसवर्जं विनिवर्तन्ते; अस्य रसः अपि परं दृष्ट्वा निवर्तते ।",
    englishTranslation: "Sense-objects turn away from an abstinent embodied being, leaving the inner relish behind; yet even that relish turns away from him once he has beheld the Supreme."
  },
  {
    id: "bg-2-60",
    number: "2.60",
    title: "The Turbulent Senses Forcibly Carry Away Even the Wise Striver's Mind",
    mulaSanskrit: "यततो ह्यपि कौन्तेय पुरुषस्य विपश्चितः ।\nइन्द्रियाणि प्रमाथीनि हरन्ति प्रसभं मनः ॥ ६० ॥",
    mulaIast: "yatato hy api kaunteya puruṣasya vipaścitaḥ |\nindriyāṇi pramāthīni haranti prasabhaṁ manaḥ || 60 ||",
    padaccheda: "यततः, हि, अपि, कौन्तेय, पुरुषस्य, विपश्चितः, इन्द्रियाणि, प्रमाथीनि, हरन्ति, प्रसभम्, मनः",
    anvaya: "हे कौन्तेय! यततः विपश्चितः पुरुषस्य अपि प्रमाथीनि इन्द्रियाणि मनः प्रसभं हरन्ति हि ।",
    englishTranslation: "For the turbulent senses, O son of Kuntī, forcibly carry away the mind even of a discerning person who is diligently striving."
  },
  {
    id: "bg-2-61",
    number: "2.61",
    title: "Restraining All Senses, Sit Harmonized with Me as the Supreme",
    mulaSanskrit: "तानि सर्वाणि संयम्य युक्त आसीत मत्परः ।\nवशे हि यस्येन्द्रियाणि तस्य प्रज्ञा प्रतिष्ठिता ॥ ६१ ॥",
    mulaIast: "tāni sarvāṇi saṁyamya yukta āsīta mat-paraḥ |\nvaśe hi yasyendriyāṇi tasya prajñā pratiṣṭhitā || 61 ||",
    padaccheda: "तानि, सर्वाणि, संयम्य, युक्तः, आसीत, मत्-परः, वशे, हि, यस्य, इन्द्रियाणि, तस्य, प्रज्ञा, प्रतिष्ठिता",
    anvaya: "तानि सर्वाणि संयम्य युक्तः मत्परः आसीत; यस्य हि इन्द्रियाणि वशे, तस्य प्रज्ञा प्रतिष्ठिता ।",
    englishTranslation: "Restraining them all, one should sit steadfast in Yoga, intent upon Me as the Supreme; for one whose senses are under control—his wisdom is firmly established."
  },
  {
    id: "bg-2-62",
    number: "2.62",
    title: "The Ladder of Fall (1/2): Brooding → Attachment → Desire → Anger",
    mulaSanskrit: "ध्यायतो विषयान्पुंसः सङ्गस्तेषूपजायते ।\nसङ्गात्सञ्जायते कामः कामात्क्रोधोऽभिजायते ॥ ६२ ॥",
    mulaIast: "dhyāyato viṣayān puṁsaḥ saṅgas teṣūpajāyate |\nsaṅgāt sañjāyate kāmaḥ kāmāt krodho'bhijāyate || 62 ||",
    padaccheda: "ध्यायतः, विषयान्, पुंसः, सङ्गः, तेषु, उपजायते, सङ्गात्, सञ्जायते, कामः, कामात्, क्रोधः, अभिजायते",
    anvaya: "विषयान् ध्यायतः पुंसः तेषु सङ्गः उपजायते; सङ्गात् कामः सञ्जायते; कामात् क्रोधः अभिजायते ।",
    englishTranslation: "In a person brooding upon sense-objects, attachment to them springs up; from attachment is born desire; and from desire arises anger."
  },
  {
    id: "bg-2-63",
    number: "2.63",
    title: "The Ladder of Fall (2/2): Anger → Delusion → Loss of Memory → Ruin",
    mulaSanskrit: "क्रोधाद्भवति सम्मोहः सम्मोहात्स्मृतिविभ्रमः ।\nस्मृतिभ्रंशाद्बुद्धिनाशो बुद्धिनाशात्प्रणश्यति ॥ ६३ ॥",
    mulaIast: "krodhād bhavati sammohaḥ sammohāt smṛti-vibhramaḥ |\nsmṛti-bhraṁśād buddhi-nāśo buddhi-nāśāt praṇaśyati || 63 ||",
    padaccheda: "क्रोधात्, भवति, सम्मोहः, सम्मोहात्, स्मृति-विभ्रमः, स्मृति-भ्रंशात्, बुद्धि-नाशः, बुद्धि-नाशात्, प्रणश्यति",
    anvaya: "क्रोधात् सम्मोहः भवति, सम्मोहात् स्मृतिविभ्रमः, स्मृतिभ्रंशात् बुद्धिनाशः, बुद्धिनाशात् प्रणश्यति ।",
    englishTranslation: "From anger comes delusion; from delusion, bewilderment of memory; from loss of memory, destruction of the discriminating intellect; and from destruction of the intellect, one perishes."
  },
  {
    id: "bg-2-64",
    number: "2.64",
    title: "The Self-Controlled Person Moving Among Objects Attains Serenity",
    mulaSanskrit: "रागद्वेषवियुक्तैस्तु विषयानिन्द्रियैश्चरन् ।\nआत्मवश्यैर्विधेयात्मा प्रसादमधिगच्छति ॥ ६४ ॥",
    mulaIast: "rāga-dveṣa-viyuktais tu viṣayān indriyaiś caran |\nātma-vaśyair vidheyātmā prasādam adhigacchati || 64 ||",
    padaccheda: "राग-द्वेष-वियुक्तैः, तु, विषयान्, इन्द्रियैः, चरन्, आत्म-वश्यैः, विधेय-आत्मा, प्रसादम्, अधिगच्छति",
    anvaya: "विधेयात्मा तु रागद्वेषवियुक्तैः आत्मवश्यैः इन्द्रियैः विषयान् चरन् प्रसादम् अधिगच्छति ।",
    englishTranslation: "But the self-controlled person, moving among sense-objects with senses subject to the self and freed from attraction and aversion, attains serene tranquility (prasāda)."
  },
  {
    id: "bg-2-65",
    number: "2.65",
    title: "In Serenity All Sorrows End and the Intellect Soon Steadfastly Settles",
    mulaSanskrit: "प्रसादे सर्वदुःखानां हानिरस्योपजायते ।\nप्रसन्नचेतसो ह्याशु बुद्धिः पर्यवतिष्ठते ॥ ६५ ॥",
    mulaIast: "prasāde sarva-duḥkhānāṁ hānir asyopajāyate |\nprasanna-cetaso hy āśu buddhiḥ paryavatiṣṭhate || 65 ||",
    padaccheda: "प्रसादे, सर्व-दुःखानाम्, हानिः, अस्य, उपजायते, प्रसन्न-चेतसः, हि, आशु, बुद्धिः, पर्यवतिष्ठते",
    anvaya: "प्रसादे अस्य सर्वदुःखानां हानिः उपजायते; प्रसन्नचेतसः हि बुद्धिः आशु पर्यवतिष्ठते ।",
    englishTranslation: "In that serene tranquility arises the cessation of all his sorrows; for the intellect of one whose mind is tranquil soon becomes firmly established."
  },
  {
    id: "bg-2-66",
    number: "2.66",
    title: "Without Peace, How Can There Be Happiness?",
    mulaSanskrit: "नास्ति बुद्धिरयुक्तस्य न चायुक्तस्य भावना ।\nन चाभावयतः शान्तिरशान्तस्य कुतः सुखम् ॥ ६६ ॥",
    mulaIast: "nāsti buddhir ayuktasya na cāyuktasya bhāvanā |\nna cābhāvayataḥ śāntir aśāntasya kutaḥ sukham || 66 ||",
    padaccheda: "न, अस्ति, बुद्धिः, अयुक्तस्य, न, च, अयुक्तस्य, भावना, न, च, अभावयतः, शान्तिः, अशान्तस्य, कुतः, सुखम्",
    anvaya: "अयुक्तस्य बुद्धिः न अस्ति, अयुक्तस्य च भावना न; अभावयतः च शान्तिः न; अशान्तस्य सुखं कुतः?",
    englishTranslation: "For the unharmonized there is no steady intellect, nor for the unharmonized is there contemplative devotion; for one without contemplation there is no peace; and for the peaceless, whence can there be happiness?"
  },
  {
    id: "bg-2-67",
    number: "2.67",
    title: "The Wandering Senses Sweep Away Wisdom Like Wind a Ship on Water",
    mulaSanskrit: "इन्द्रियाणां हि चरतां यन्मनोऽनुविधीयते ।\nतदस्य हरति प्रज्ञां वायुर्नावमिवाम्भसि ॥ ६७ ॥",
    mulaIast: "indriyāṇāṁ hi caratāṁ yan mano'nuvidhīyate |\ntad asya harati prajñāṁ vāyur nāvam ivāmbhasi || 67 ||",
    padaccheda: "इन्द्रियाणाम्, हि, चरताम्, यत्, मनः, अनुविधीयते, तत्, अस्य, हरति, प्रज्ञाम्, वायुः, नावम्, इव, अम्भसि",
    anvaya: "चरताम् इन्द्रियाणां यत् मनः अनुविधीयते, तत् अस्य प्रज्ञां हरति हि, अम्भसि वायुः नावम् इव ।",
    englishTranslation: "For the mind that yields to the roving senses carries away one's discriminating wisdom, just as a gale sweeps away a ship upon the waters."
  },
  {
    id: "bg-2-68",
    number: "2.68",
    title: "Complete Restraint of the Senses Establishes Steady Wisdom",
    mulaSanskrit: "तस्माद्यस्य महाबाहो निगृहीतानि सर्वशः ।\nइन्द्रियाणीन्द्रियार्थेभ्यस्तस्य प्रज्ञा प्रतिष्ठिता ॥ ६८ ॥",
    mulaIast: "tasmād yasya mahā-bāho nigṛhītāni sarvaśaḥ |\nindriyāṇīndriyārthebhyas tasya prajñā pratiṣṭhitā || 68 ||",
    padaccheda: "तस्मात्, यस्य, महा-बाहो, निगृहीतानि, सर्वशः, इन्द्रियाणि, इन्द्रिय-अर्थेभ्यः, तस्य, प्रज्ञा, प्रतिष्ठिता",
    anvaya: "तस्मात् हे महाबाहो! यस्य इन्द्रियाणि इन्द्रियार्थेभ्यः सर्वशः निगृहीतानि, तस्य प्रज्ञा प्रतिष्ठिता ।",
    englishTranslation: "Therefore, O mighty-armed one, whose senses are completely restrained from sense-objects on every side—his wisdom is firmly established."
  },
  {
    id: "bg-2-69",
    number: "2.69",
    title: "The Sage Is Awake in What Is Night for All Beings",
    mulaSanskrit: "या निशा सर्वभूतानां तस्यां जागर्ति संयमी ।\nयस्यां जाग्रति भूतानि सा निशा पश्यतो मुनेः ॥ ६९ ॥",
    mulaIast: "yā niśā sarva-bhūtānāṁ tasyāṁ jāgarti saṁyamī |\nyasyāṁ jāgrati bhūtāni sā niśā paśyato muneḥ || 69 ||",
    padaccheda: "या, निशा, सर्व-भूतानाम्, तस्याम्, जागर्ति, संयमी, यस्याम्, जाग्रति, भूतानि, सा, निशा, पश्यतः, मुनेः",
    anvaya: "या सर्वभूतानां निशा, तस्यां संयमी जागर्ति; यस्यां भूतानि जाग्रति, सा पश्यतः मुनेः निशा ।",
    englishTranslation: "In what is night for all beings, therein the self-restrained sage is awake; and wherein all beings are awake, that is night for the seeing sage."
  },
  {
    id: "bg-2-70",
    number: "2.70",
    title: "Like the Unmoved Ocean Receiving All Rivers, the Sage Attains Peace",
    mulaSanskrit: "आपूर्यमाणमचलप्रतिष्ठं समुद्रमापः प्रविशन्ति यद्वत् ।\nतद्वत्कामा यं प्रविशन्ति सर्वे स शान्तिमाप्नोति न कामकामी ॥ ७० ॥",
    mulaIast: "āpūryamāṇam acala-pratiṣṭhaṁ samudram āpaḥ praviśanti yadvat |\ntadvat kāmā yaṁ praviśanti sarve sa śāntim āpnoti na kāma-kāmī || 70 ||",
    padaccheda: "आपूर्यमाणम्, अचल-प्रतिष्ठम्, समुद्रम्, आपः, प्रविशन्ति, यद्वत्, तद्वत्, कामाः, यम्, प्रविशन्ति, सर्वे, सः, शान्तिम्, आप्नोति, न, काम-कामी",
    anvaya: "यद्वत् आपूर्यमाणम् अचलप्रतिष्ठं समुद्रम् आपः प्रविशन्ति, तद्वत् सर्वे कामाः यं प्रविशन्ति, सः शान्तिम् आप्नोति, न कामकामी ।",
    englishTranslation: "As the waters enter the ocean, which though ever being filled remains immovably grounded, even so he into whom all desires enter without disturbance attains peace—not the desirer of desires."
  },
  {
    id: "bg-2-71",
    number: "2.71",
    title: "Abandoning All Desires, Without 'Mine' or Ego, One Attains Peace",
    mulaSanskrit: "विहाय कामान्यः सर्वान्पुमांश्चरति निःस्पृहः ।\nनिर्ममो निरहङ्कारः स शान्तिमधिगच्छति ॥ ७१ ॥",
    mulaIast: "vihāya kāmān yaḥ sarvān pumāṁś carati niḥspṛhaḥ |\nnirmamo nirahaṅkāraḥ sa śāntim adhigacchati || 71 ||",
    padaccheda: "विहाय, कामान्, यः, सर्वान्, पुमान्, चरति, निःस्पृहः, निर्ममः, निरहङ्कारः, सः, शान्तिम्, अधिगच्छति",
    anvaya: "यः पुमान् सर्वान् कामान् विहाय निःस्पृहः निर्ममः निरहङ्कारः चरति, सः शान्तिम् अधिगच्छति ।",
    englishTranslation: "That person who, abandoning all desires, moves about free from longing, devoid of possessiveness ('mine') and egoism ('I'), attains supreme peace."
  },
  {
    id: "bg-2-72",
    number: "2.72",
    title: "Brāhmī Sthiti: Attainment of Brahma-Nirvāṇa",
    mulaSanskrit: "एषा ब्राह्मी स्थितिः पार्थ नैनां प्राप्य विमुह्यति ।\nस्थित्वास्यामन्तकालेऽपि ब्रह्मनिर्वाणमृच्छति ॥ ७२ ॥",
    mulaIast: "eṣā brāhmī sthitiḥ pārtha naināṁ prāpya vimuhyati |\nsthitvāsyām anta-kāle'pi brahma-nirvāṇam ṛcchati || 72 ||",
    padaccheda: "एषा, ब्राह्मी, स्थितिः, पार्थ, न, एनाम्, प्राप्य, विमुह्यति, स्थित्वा, अस्याम्, अन्त-काले, अपि, ब्रह्म-निर्वाणम्, ऋच्छति",
    anvaya: "हे पार्थ! एषा ब्राह्मी स्थितिः; एनां प्राप्य न विमुह्यति; अन्तकाले अपि अस्यां स्थित्वा ब्रह्मनिर्वाणम् ऋच्छति ।",
    englishTranslation: "This is the state of abiding in Brahman (Brāhmī Sthiti), O son of Pṛthā. Having attained it, one is never again deluded. Abiding in it even at the final hour of life, one attains the bliss of Brahma-Nirvāṇa."
  }
];

export const GITA_ADHYAYA_2: GranthaChapter = {
  id: "gita-adhyaya-2",
  chapterTitle: "Adhyāya 2: Sāṅkhya-Yoga (The Yoga of Transcendent Knowledge)",
  chapterTitleSanskrit: "द्वितीयोऽध्यायः — साङ्ख्ययोगः",
  summary:
    "The philosophical nucleus of the entire Bhagavad Gītā (72 verses). Overcoming Arjuna's faintheartedness, Bhagavān Śrī Kṛṣṇa begins His divine instruction with a compassionate smile. He reveals the eternal, indestructible nature of the Self (Ātman) which neither slays nor is slain, transcends birth and death, and casts off bodies like worn garments. He introduces Karma-Yoga ('Karmaṇy evādhikāras te mā phaleṣu kadācana') as action performed without craving for fruits in equanimity of mind ('Samatvaṁ yoga ucyate'), culminating in the celebrated portrait of the illuminated Sage of Steady Wisdom (Sthitaprajña) and the attainment of the Brāhmī Sthiti.",
  verses: enrichGitaAdhyaya2Verses(RAW_GITA_ADHYAYA_2_VERSES)
};
