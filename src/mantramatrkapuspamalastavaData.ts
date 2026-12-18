import { TextEntry, GranthaVerse } from "./types";

export const MANTRAMATRKAPUSPAMALASTAVA_COLOPHON =
  "इति श्रीमत्परमहंसपरिव्राजकाचार्यस्य श्रीगोविन्दभगवत्पूज्यपादशिष्यस्य श्रीमच्छङ्करभगवतः कृतौ श्रीमन्त्रमातृकापुष्पमालास्तवः सम्पूर्णः ॥";

const M_BH = (id: string, mulaExtract: string, englishExplanation: string) => [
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

export const MANTRAMATRKAPUSPAMALASTAVA_VERSES: GranthaVerse[] = [
  {
    id: "mmps-1",
    number: "श्लोक १",
    title: "कल्लोलोल्लसितामृताब्धिलहरीमध्ये — Throne of Wishing-Gems in Maṇidvīpa",
    mulaSanskrit:
      "कल्लोलोल्लसितामृताब्धिलहरीमध्ये विराजन्मणि-\nद्वीपे कल्पकवाटिकापरिवृते कादम्बवाट्युज्ज्वले।\nरत्नस्तम्भसहस्रनिर्मितसभामध्ये विमानोत्तमे\nचिन्तारत्नविनिर्मितं जननि ते सिंहासनं भावये॥1॥",
    mulaIast:
      "kallolollasitāmṛtābdhi-laharī-madhye virājan-maṇi-\ndvīpe kalpaka-vāṭikā-parivṛte kādamba-vāṭy-ujjvale |\nratna-stambha-sahasra-nirmita-sabhā-madhye vimānottame\ncintāratna-vinirmitaṁ janani te siṁhāsanaṁ bhāvaye || 1 ||",
    padaccheda:
      "कल्लोल-उल्लसित-अमृत-अब्धि-लहरी-मध्ये, विराजत्-मणि-द्वीपे, कल्पक-वाटिका-परिवृते, कादम्ब-वाटी-उज्ज्वले, रत्न-स्तम्भ-सहस्र-निर्मित-सभा-मध्ये, विमान-उत्तमे, चिन्ता-रत्न-विनिर्मितम्, जननि, ते, सिंहासनम्, भावये",
    anvaya:
      "हे जननि! कल्लोलोल्लसितामृताब्धिलहरीमध्ये, कल्पकवाटिकापरिवृते, कादम्बवाट्युज्ज्वले, विराजन्मणिद्वीपे, रत्नस्तम्भसहस्रनिर्मितसभामध्ये विमानोत्तमे चिन्तारत्नविनिर्मितं ते सिंहासनं भावये ।",
    bhashyaExtract:
      "विवरणम्: हे मातः, तरङ्गवदमृतसागरमध्ये कल्पवृक्षोद्यानपरिवृते कदम्बवनदीप्ते मणिद्वीपे, सहस्ररत्नस्तम्भमण्डपमध्यस्थे विमानोत्तमे चिन्तामणिनिर्मितं तव सिंहासनं ध्यायामि ।",
    englishTranslation:
      "O Mother, in my mind I fashion Thy throne made of wish-granting cintāmaṇi gems inside the supreme celestial pavilion at the center of a hall of a thousand jeweled pillars, upon the Isle of Gems (Maṇidvīpa) gleaming with kadamba groves and circled by kalpa-tree gardens amidst the surging waves of the Ocean of Nectar!",
    commentaryNotes:
      "Begins the celebrated Pañcadaśī-encoded mānasapūjā garland (15 Śārdūlavikrīḍita verses starting with क-ए-ई-ल-ह्रीं | ह-स-क-ह-ल-ह्रीं | स-क-ल-ह्रीं + 2 closing stanzas). First bīja: 'Ka' (Vāgbhava-kūṭa).",
    bhashyas: M_BH(
      "mmps-bh-1",
      "‘क’-कारबीजेन मानसिकपूजायाः आरम्भः—चिन्तामणिगृहं प्रत्यगात्मगुहैव।",
      "Encodes 'Ka'; inner mental worship (mānasapūjā) builds Maṇidvīpa within the stillness of the heart."
    ),
  },
  {
    id: "mmps-2",
    number: "श्लोक २",
    title: "एणाङ्कानलभानुमण्डललसच्छ्रीचक्रमध्ये — Contemplating Her Within the Śrīcakra",
    mulaSanskrit:
      "एणाङ्कानलभानुमण्डललसच्छ्रीचक्रमध्ये स्थितां\nबालार्कद्युतिभासुरां करतलैः पाशाङ्कुशौ बिभ्रतीम्।\nचापं बाणमपि प्रसन्नवदनां कौसुम्भवस्त्रान्वितां\nतां त्वां चन्द्रकलावतंसमकुटां चारुस्मितां भावये॥2॥",
    mulaIast:
      "eṇāṅkānala-bhānu-maṇḍala-lasac-chrīcakra-madhye sthitāṁ\nbālārka-dyuti-bhāsurāṁ karatalaiḥ pāśāṅkuśau bibhratīm |\ncāpaṁ bāṇam api prasanna-vadanāṁ kausumbha-vastrānvitāṁ\ntāṁ tvāṁ candra-kalāvataṁsa-makuṭāṁ cāru-smitāṁ bhāvaye || 2 ||",
    padaccheda:
      "एणाङ्क-अनल-भानु-मण्डल-लसत्-श्री-चक्र-मध्ये, स्थिताम्, बाल-अर्क-द्युति-भासुराम्, कर-तलैः, पाश-अङ्कुशौ, बिभ्रतीम्, चापम्, बाणम्, अपि, प्रसन्न-वदनाम्, कौसुम्भ-वस्त्र-अन्विताम्, ताम्, त्वाम्, चन्द्र-कला-अवतंस-मकुटाम्, चारु-स्मिताम्, भावये",
    anvaya:
      "एणाङ्कानलभानुमण्डललसच्छ्रीचक्रमध्ये स्थितां, बालार्कद्युतिभासुरां, करतलैः पाशाङ्कुशौ चापं बाणमपि बिभ्रतीं, प्रसन्नवदनां, कौसुम्भवस्त्रान्वितां, चन्द्रकलावतंसमकुटां, चारुस्मितां तां त्वां भावये ।",
    bhashyaExtract:
      "विवरणम्: चन्द्र-अग्नि-सूर्यमण्डलशोभितश्रीचक्रमध्ये स्थितां, बालसूर्यप्रभां, पाशाङ्कुशधनुर्बाणधारिणीं, प्रसन्नमुखीं, कुसुम्भारुणवस्त्रां, चन्द्रकलामुकुटां, मनोहरस्मितां त्वां ध्यायामि ।",
    englishTranslation:
      "I meditate upon Thee dwelling at the center of the Śrīcakra radiant with the orbs of moon, fire, and sun—gleaming like the rising sun, bearing noose, goad, bow, and arrow in Thy palms, serene-faced, draped in safflower-crimson silk, crowned with the crescent moon, and smiling sweetly!",
    commentaryNotes:
      "Second Pañcadaśī syllable: 'E' (एणाङ्क). Invokes āvāhana/dhyāna upon the throne.",
    bhashyas: M_BH(
      "mmps-bh-2",
      "‘ए’-कारबीजकः श्लोकः सोम-सूर्य-अग्नित्रयात्मके श्रीचक्रे समरसध्यानं विदधाति।",
      "Encodes 'E'; unites moon, fire, and sun within the heart-center of the Śrīcakra."
    ),
  },
  {
    id: "mmps-3",
    number: "श्लोक ३",
    title: "ईशानादिपदं शिवैकफलदम् — Seat, Pādya, Arghya, and Ācamanīya",
    mulaSanskrit:
      "ईशानादिपदं शिवैकफलदं रत्नासनं ते शुभं\nपाद्यं कुङ्कुमचन्दनादिभरितैरर्घ्यं सरत्नाक्षतैः।\nशुद्धैराचमनीयकं तव जलैर्भक्त्या मया कल्पितं\nकारुण्यामृतवारिधे तदखिलं संतुष्टये कल्पताम्॥3॥",
    mulaIast:
      "īśānādi-padaṁ śivaika-phaladaṁ ratnāsanaṁ te śubhaṁ\npādyaṁ kuṅkuma-candanādi-bharitair arghyaṁ sa-ratnākṣataiḥ |\nśuddhair ācamanīyakaṁ tava jalair bhaktyā mayā kalpitaṁ\nkāruṇyāmṛta-vāridhe tad akhilaṁ santuṣṭaye kalpatām || 3 ||",
    padaccheda:
      "ईशान-आदि-पदम्, शिव-एक-फल-दम्, रत्न-आसनम्, ते, शुभम्, पाद्यम्, कुङ्कुम-चन्दन-आदि-भरितैः, अर्घ्यम्, स-रत्न-अक्षतैः, शुद्धैः, आचमनीयकम्, तव, जलैः, भक्त्या, मया, कल्पितम्, कारुण्य-अमृत-वारिधे, तत्, अखिलम्, संतुष्टये, कल्पताम्",
    anvaya:
      "हे कारुण्यामृतवारिधे! मया भक्त्या कल्पितं शिवैकफलदम् ईशानादिपदं ते शुभं रत्नासनं, कुङ्कुमचन्दनादिभरितैः पाद्यं, सरत्नाक्षतैः अर्घ्यं, शुद्धैः जलैः तव आचमनीयकं—तत् अखिलं संतुष्टये कल्पताम् ।",
    bhashyaExtract:
      "विवरणम्: हे करुणामृतसागरि, मया भक्त्या मानसिकतया कल्पितानि रत्नसिंहासनं, कुङ्कुमचन्दनपाद्यं, सरत्नाक्षतार्घ्यं, शुद्धजलाचमनीयं च तव तुष्ट्यर्थं भवन्तु ।",
    englishTranslation:
      "O Ocean of Nectar-Compassion, may all that I have mentally fashioned with devotion—Thy auspicious jeweled seat bestowing Śiva-realization alone, foot-wash scented with saffron and sandal, guest-offering with gems and whole rice, and pure sipping water—be pleasing to Thee!",
    commentaryNotes:
      "Third Pañcadaśī syllable: 'Ī' (ईशान). Offers the opening upacāras: āsana, pādya, arghya, ācamanīya.",
    bhashyas: M_BH(
      "mmps-bh-3",
      "‘ई’-कारबीजकः श्लोकः बाह्यसामग्रीनिरपेक्षया शुद्धभावनामय्या अर्चनया देव्यास्तुष्टिं साधयति।",
      "Encodes 'Ī'; pure mental devotion sanctifies every offering without dependence on outer objects."
    ),
  },
  {
    id: "mmps-4",
    number: "श्लोक ४",
    title: "लक्ष्ये योगिजनस्य रक्षितजगज्जाले — Mental Sacred Bath (Snāna)",
    mulaSanskrit:
      "लक्ष्ये योगिजनस्य रक्षितजगज्जाले विशालेक्षणे\nप्रालेयाम्बुपटीरकुङ्कुमलसत्कर्पूरमिश्रोदकैः।\nगोक्षीरैरपि नारिकेलसलिलैः शुद्धोदकैर्मन्त्रितैः\nस्नानं देवि धिया मयैतदखिलं संतुष्टये कल्पताम्॥4॥",
    mulaIast:
      "lakṣye yogi-janasya rakṣita-jagaj-jāle viśālekṣaṇe\nprāleyāmbu-paṭīra-kuṅkuma-lasat-karpūra-miśrodakaiḥ |\ngokṣīrair api nārikela-salilaiḥ śuddhodakair mantritaiḥ\nsnānaṁ devi dhiyā mayaitad akhilaṁ santuṣṭaye kalpatām || 4 ||",
    padaccheda:
      "लक्ष्ये, योगि-जनस्य, रक्षित-जगत्-जाले, विशाल-ईक्षणे, प्रालेय-अम्बु-पटीर-कुङ्कुम-लसत्-कर्पूर-मिश्र-उदकैः, गो-क्षीरैः, अपि, नारिकेल-सलिलैः, शुद्ध-उदकैः, मन्त्रितैः, स्नानम्, देवि, धिया, मया, एतत्, अखिलम्, संतुष्टये, कल्पताम्",
    anvaya:
      "हे योगिजनस्य लक्ष्ये, रक्षितजगज्जाले, विशालेक्षणे, देवि! मया धिया कल्पितं प्रालेयाम्बुपटीरकुङ्कुमलसत्कर्पूरमिश्रोदकैः, गोक्षीरैः, नारिकेलसलिलैः, मन्त्रितैः शुद्धोदकैश्च एतत् अखिलं स्नानं संतुष्टये कल्पताम् ।",
    bhashyaExtract:
      "विवरणम्: हे योगिध्येये विश्वरक्षिणि विशालनेत्रे देवि, हिमजल-चन्दन-कुङ्कुम-कर्पूरमिश्रजलैः, गोदुग्धैः, नारिकेलजलैः, मन्त्रितशुद्धजलैश्च मया मनसा समर्पितमिदं स्नानं तव तुष्टये भवतु ।",
    englishTranslation:
      "O Goal of yogins, Protector of the cosmic web, wide-eyed Goddess! May all this bath I offer in my mind—with cool mountain water blended with sandalwood, saffron, and camphor, with cow's milk, coconut water, and mantra-consecrated pure waters—be pleasing to Thee!",
    commentaryNotes:
      "Fourth Pañcadaśī syllable: 'La' (लक्ष्ये).",
    bhashyas: M_BH(
      "mmps-bh-4",
      "‘ल’-कारबीजकः श्लोकः धिया कल्पितमभिषेकं चित्तशुद्ध्या समर्पयति।",
      "Encodes 'La'; the offering 'dhiyā mayā' highlights contemplative clarity over ritual display."
    ),
  },
  {
    id: "mmps-5",
    number: "श्लोक ५",
    title: "ह्रींकाराङ्कितमन्त्रलक्षिततनो — Crimson Robes and Pearl Sacred Thread",
    mulaSanskrit:
      "ह्रींकाराङ्कितमन्त्रलक्षिततनो हेमाचलात्संचितै\nरत्नैरुज्ज्वलमुत्तरीयसहितं कौसुम्भवर्णांशुकम्।\nमुक्तासंततियज्ञसूत्रममलं सौवर्णतन्तूद्भवं\nदत्तं देवि धिया मयैतदखिलं संतुष्टये कल्पताम्॥5॥",
    mulaIast:
      "hrīṅkārāṅkita-mantra-lakṣita-tano hemācalāt sañcitai\nratnair ujjvalam uttarīya-sahitaṁ kausumbha-varṇāṁśukam |\nmuktā-santati-yajña-sūtram amalaṁ sauvarṇa-tantūdbhavaṁ\ndattaṁ devi dhiyā mayaitad akhilaṁ santuṣṭaye kalpatām || 5 ||",
    padaccheda:
      "ह्रींकार-अङ्कित-मन्त्र-लक्षित-तनो, हेम-अचलात्, संचितैः, रत्नैः, उज्ज्वलम्, उत्तरीय-सहितम्, कौसुम्भ-वर्ण-अंशुकम्, मुक्ता-संतति-यज्ञ-सूत्रम्, अमलम्, सौवर्ण-तन्तु-उद्भवम्, दत्तम्, देवि, धिया, मया, एतत्, अखिलम्, संतुष्टये, कल्पताम्",
    anvaya:
      "हे ह्रींकाराङ्कितमन्त्रलक्षिततनो देवि! हेमाचलात् संचितैः रत्नैः उज्ज्वलम् उत्तरीयसहितं कौसुम्भवर्णांशुकं, सौवर्णतन्तूद्भवम् अमलं मुक्तासंततियज्ञसूत्रं च मया धिया दत्तम् एतत् अखिलं संतुष्टये कल्पताम् ।",
    bhashyaExtract:
      "विवरणम्: हे ह्रींकाराङ्कितमन्त्रवेद्यस्वरूपे देवि, मेरुगिरिसञ्चितरत्नोद्भासितम् उत्तरीयसहितं कुसुम्भारुणवस्त्रं, सुवर्णतन्तुनिर्मितं मुक्तामयं पवित्रं यज्ञोपवीतं च मनसा अर्पितं तव तुष्ट्यर्थमस्तु ।",
    englishTranslation:
      "O Goddess whose form is revealed by the mantra sealed with Hrīṁkāra! May all this I offer in my mind—a safflower-crimson silk garment with upper shawl sparkling with gems gathered from Mount Meru, and a spotless sacred thread of pearls woven on golden strands—be pleasing to Thee!",
    commentaryNotes:
      "Fifth Pañcadaśī syllable: 'Hrīṁ' (ह्रींकाराङ्कित), completing the Vāgbhava-kūṭa.",
    bhashyas: M_BH(
      "mmps-bh-5",
      "‘ह्रीं’-कारबीजेन वाग्भवकूटस्य समाप्तिः—वस्त्रयज्ञोपवीतादिभावार्पणम्।",
      "Completes Vāgbhava-kūṭa with 'Hrīṁ', clothing the Inner Self with radiance."
    ),
  },
  {
    id: "mmps-6",
    number: "श्लोक ६",
    title: "हंसैरप्यतिलोभनीयगमने — Offering of Jeweled Ornaments (Ābharaṇa)",
    mulaSanskrit:
      "हंसैरप्यतिलोभनीयगमने हारावलीमुज्ज्वलां\nहिन्दोलद्युतिहीरपूरिततरे हेमाङ्गदे कङ्कणे।\nमञ्जीरौ मणिकुण्डले मकुटमप्यर्धेन्दुचूडामणिं\nनासामौक्तिकमङ्गुलीयकटकौ काञ्चीमपि स्वीकुरु॥6॥",
    mulaIast:
      "haṁsair apy atilobhanīya-gamane hārāvalīm ujjvalāṁ\nhindola-dyuti-hīra-pūrita-tare hemāṅgade kaṅkaṇe |\nmañjīrau maṇi-kuṇḍale makuṭam apy ardhendu-cūḍāmaṇiṁ\nnāsā-mauktikam aṅgulīya-kaṭakau kāñcīm api svīkuru || 6 ||",
    padaccheda:
      "हंसैः, अपि, अति-लोभनीय-गमने, हार-आवलीम्, उज्ज्वलाम्, हिन्दोल-द्युति-हीर-पूरित-तरे, हेम-अङ्गदे, कङ्कणे, मञ्जीरौ, मणि-कुण्डले, मकुटम्, अपि, अर्ध-इन्दु-चूडामणिम्, नासा-मौक्तिकम्, अङ्गुलीय-कटकौ, काञ्चीम्, अपि, स्वीकुरु",
    anvaya:
      "हे हंसैरप्यतिलोभनीयगमने! उज्ज्वलां हारावलीं, हिन्दोलद्युतिहीरपूरिततरे हेमाङ्गदे, कङ्कणे, मञ्जीरौ, मणिकुण्डले, अर्धेन्दुचूडामणिं मकुटमपि, नासामौक्तिकम्, अङ्गुलीयकटकौ, काञ्चीमपि स्वीकुरु ।",
    bhashyaExtract:
      "विवरणम्: हे हंसगमनोपहासिचारुगमने, दीप्तहारपंक्तिं, हीरखचितसुवर्णकेयूरद्वयं, कङ्कणे, नूपुरयुगलं, मणिकुण्डले, चन्द्रकलाक्रान्तमुकुटं, नासामुक्ताफलम्, अङ्गुलीयवलयौ, रत्नकाञ्चीं च कृपया स्वीकुरु ।",
    englishTranslation:
      "O Thou whose gait enchants even swans! Accept these glittering pearl necklaces, golden armlets studded with dazzling diamonds, bracelets, anklets, jeweled earrings, diadem with crescent-moon crest-jewel, nose-pearl, rings, bangles, and girdle too!",
    commentaryNotes:
      "Sixth Pañcadaśī syllable: 'Ha' (हंसैः), opening the Kāmarāja-kūṭa.",
    bhashyas: M_BH(
      "mmps-bh-6",
      "‘ह’-कारबीजकः श्लोकः कामराजकूटारम्भे नानाभूषणसमर्पणं करोति।",
      "Opens Kāmarāja-kūṭa with 'Ha', adorning the beloved Mother from head to foot."
    ),
  },
  {
    id: "mmps-7",
    number: "श्लोक ७",
    title: "सर्वाङ्गे घनसारकुङ्कुमघनश्रीगन्धपङ्काङ्कितम् — Sandal, Musk, and Sacred Unguents",
    mulaSanskrit:
      "सर्वाङ्गे घनसारकुङ्कुमघनश्रीगन्धपङ्काङ्कितं\nकस्तूरीतिलकं च फालफलके गोरोचनापत्रकम्।\nगण्डादर्शनमण्डले नयनयोर्दिव्याञ्जनं तेऽञ्चितं\nकण्ठाब्जे मृगनाभिपङ्कममलं त्वत्प्रीतये कल्पताम्॥7॥",
    mulaIast:
      "sarvāṅge ghana-sāra-kuṅkuma-ghana-śrī-gandha-paṅkāṅkitaṁ\nkastūrī-tilakaṁ ca phāla-phalake gorocanā-patrakam |\ngaṇḍādarśana-maṇḍale nayanayor divyāñjanaṁ te 'ñcitaṁ\nkaṇṭhābje mṛganābhi-paṅkam amalaṁ tvat-prītaye kalpatām || 7 ||",
    padaccheda:
      "सर्व-अङ्गे, घनसार-कुङ्कुम-घन-श्रीगन्ध-पङ्क-अङ्कितम्, कस्तूरी-तिलकम्, च, फाल-फलके, गोरोचना-पत्रकम्, गण्ड-आदर्शन-मण्डले, नयनयोः, दिव्य-अञ्जनम्, ते, अञ्चितम्, कण्ठ-अब्जे, मृगनाभि-पङ्कम्, अमलम्, त्वत्-प्रीतये, कल्पताम्",
    anvaya:
      "सर्वाङ्गे घनसारकुङ्कुमघनश्रीगन्धपङ्काङ्कितं, फालफलके कस्तूरीतिलकं, गण्डादर्शनमण्डले गोरोचनापत्रकं, नयनयोः अञ्चितं दिव्याञ्जनं, कण्ठाब्जे अमलं ते मृगनाभिपङ्कं च त्वत्प्रीतये कल्पताम् ।",
    bhashyaExtract:
      "विवरणम्: सर्वाङ्गेषु कर्पूरकुङ्कुमचन्दनपङ्कानुलेपनं, ललाटे कस्तूरीतिलकं, कपोलयोर्गोरोचनापत्ररचना, नेत्रयोर्दिव्याञ्जनं, कण्ठकमले च निर्मलं कस्तूरीपङ्कं—इदं सर्वं तव प्रीतये भवतु ।",
    englishTranslation:
      "May thick paste of camphor, saffron, and sandal upon all Thy limbs, the musk tilaka on Thy brow, gorocanā leaf-scrolls upon Thy mirror-bright cheeks, graceful divine collyrium in Thy eyes, and pure musk paste on Thy lotus throat all be for Thy delight!",
    commentaryNotes:
      "Seventh Pañcadaśī syllable: 'Sa' (सर्वाङ्गे).",
    bhashyas: M_BH(
      "mmps-bh-7",
      "‘स’-कारबीजकः श्लोकः गन्ध-तिलक-अञ्जनादिसमर्पणेन हृदयस्य सूक्ष्मसौरभ्यं समर्पयति।",
      "Encodes 'Sa'; fragrant unguents reflect the sweetening of the devotee's inner disposition."
    ),
  },
  {
    id: "mmps-8",
    number: "श्लोक ८",
    title: "कह्लारोत्पलमल्लिकामरुवकैः — Garland of Flowers (Puṣpamālā)",
    mulaSanskrit:
      "कह्लारोत्पलमल्लिकामरुवकैः सौवर्णपङ्केरुहै-\nर्जातीचम्पकमालतीवकुलकैर्मन्दारकुन्दादिभिः।\nकेतक्या करवीरकैर्बहुविधैः क्लृप्ताः स्रजो मालिकाः\nसंकल्पेन समर्पयामि वरदे संतुष्टये गृह्यताम्॥8॥",
    mulaIast:
      "kahlārotpala-mallikā-maruvakaiḥ sauvarṇa-paṅkeruhai-\nr jātī-campaka-mālatī-vakulakair mandāra-kundādibhiḥ |\nketakyā karavīrakair bahuvidhaiḥ klṛptāḥ srajo mālikāḥ\nsaṅkalpena samarpayāmi varade santuṣṭaye gṛhyatām || 8 ||",
    padaccheda:
      "कह्लार-उत्पल-मल्लिका-मरुवकैः, सौवर्ण-पङ्केरुहैः, जाती-चम्पक-मालती-वकुलकैः, मन्दार-कुन्द-आदिभिः, केतक्या, करवीरकैः, बहु-विधैः, क्लृप्ताः, स्रजः, मालिकाः, संकल्पेन, समर्पयामि, वर-दे, संतुष्टये, गृह्यताम्",
    anvaya:
      "हे वरदे! कह्लारोत्पलमल्लिकामरुवकैः, सौवर्णपङ्केरुहैः, जातीचम्पकमालतीवकुलकैः, मन्दारकुन्दादिभिः, केतक्या, बहुविधैः करवीरकैश्च क्लृप्ताः स्रजः मालिकाः संकल्पेन समर्पयामि; संतुष्टये गृह्यताम् ।",
    bhashyaExtract:
      "विवरणम्: हे वरदायिनि, रक्ताम्बुज-नीलोत्पल-मल्लिका-मरुवक-स्वर्णकमल-जाती-चम्पक-मालती-बकुल-मन्दार-कुन्द-केतकी-करवीरपुष्पैर्ग्रथिताः मालाः मनःसङ्कल्पेन अर्पयामि—ताः तुष्टये गृह्यताम् ।",
    englishTranslation:
      "O Giver of Boons, through pure intention (saṅkalpena) I offer garlands woven from red and blue lotuses, jasmine, marjoram, golden lotuses, jātī, campaka, mālatī, vakula, mandāra, kunda, ketakī, and varied oleanders—accept them for Thy delight!",
    commentaryNotes:
      "Eighth Pañcadaśī syllable: 'Ka' (कह्लार). Mirrors the hymn's title 'Puṣpamālā'!",
    bhashyas: M_BH(
      "mmps-bh-8",
      "‘क’-कारबीजकः श्लोकः संकल्पसमर्पितां पुष्पमालां सात्त्विकभावकुसुमैरभिन्नां करोति।",
      "Encodes 'Ka'; mentally woven garlands unite sensory beauty with pure inner intention."
    ),
  },
  {
    id: "mmps-9",
    number: "श्लोक ९",
    title: "हन्तारं मदनस्य नन्दयसि यैः — Offering of Ten-Ingredient Incense (Dhūpa)",
    mulaSanskrit:
      "हन्तारं मदनस्य नन्दयसि यैरङ्गैरनङ्गोज्ज्वलै-\nर्यैर्भृङ्गावलिनीलकुन्तलभरैर्बध्नासि तस्याशयम्।\nतानीमानि तवाम्ब कोमलतराण्यामोदलीलागृहा-\nण्यामोदाय दशाङ्गगुग्गुलुघृतैर्धूपैरहं धूपये॥9॥",
    mulaIast:
      "hantāraṁ madanasya nandayasi yair aṅgair anaṅgojjvalai-\nr yair bhṛṅgāvali-nīla-kuntala-bharair badhnāsi tasyāśayam |\ntānīmāni tavāmba komalatarāṇy āmoda-līlā-gṛhā-\nṇy āmodāya daśāṅga-guggulu-ghṛtair dhūpair ahaṁ dhūpaye || 9 ||",
    padaccheda:
      "हन्तारम्, मदनस्य, नन्दयसि, यैः, अङ्गैः, अनङ्ग-उज्ज्वलैः, यैः, भृङ्ग-आवलि-नील-कुन्तल-भरैः, बध्नासि, तस्य, आशयम्, तानि, इमानि, तव, अम्ब, कोमल-तराणि, आमोद-लीला-गृहाणि, आमोदाय, दश-अङ्ग-गुग्गुलु-घृतैः, धूपैः, अहम्, धूपये",
    anvaya:
      "हे अम्ब! यैः अनङ्गोज्ज्वलैः अङ्गैः मदनस्य हन्तारं नन्दयसि, यैः भृङ्गावलिनीलकुन्तलभरैः तस्य आशयम् बध्नासि, तानि कोमलतराणि इमानि तव आमोदलीलागृहाणि आमोदाय दशाङ्गगुग्गुलुघृतैः धूपैः अहं धूपये ।",
    bhashyaExtract:
      "विवरणम्: हे मातः, यैः कान्तिमदङ्गैः कामारिं शिवमानन्दयसि, यैश्च भ्रमरनीलकेशैस्तस्य मनो बध्नासि, तेभ्यः कोमलतरेभ्यस्तवाङ्गेभ्यः दशाङ्गगुग्गुलुघृतयुक्तं सुगन्धिधूपमर्पयामि ।",
    englishTranslation:
      "O Mother, with ten-ingredient guggulu incense steeped in ghee I perfume those most tender limbs and tresses—the joyful chambers of fragrance with which Thou delightest Śiva, the destroyer of Kāma, and bindest His heart!",
    commentaryNotes:
      "Ninth Pañcadaśī syllable: 'Ha' (हन्तारम्).",
    bhashyas: M_BH(
      "mmps-bh-9",
      "‘ह’-कारबीजकः श्लोकः दशाङ्गधूपार्पणं शिवशक्त्योः सौहार्दरसे निवेदयति।",
      "Encodes 'Ha'; offers fragrant incense to the inseparable harmony of Śiva and Śakti."
    ),
  },
  {
    id: "mmps-10",
    number: "श्लोक १०",
    title: "लक्ष्मीमुज्ज्वलयामि रत्ननिवहोद्भास्वत्तरे मन्दिरे — Offering of Divine Lamps (Dīpa)",
    mulaSanskrit:
      "लक्ष्मीमुज्ज्वलयामि रत्ननिवहोद्भास्वत्तरे मन्दिरे\nमालारूपविलम्बितैर्मणिमयस्तम्भेषु संभावितैः।\nचित्रैर्हाटकपुत्रिकाकरधृतैर्गव्यैर्घृतैर्वर्धितै-\nर्दिव्यैर्दीपगणैर्धिया गिरिसुते संतुष्टये कल्पताम्॥10॥",
    mulaIast:
      "lakṣmīm ujjvalayāmi ratna-nivahodbhāsvattare mandire\nmālā-rūpa-vilambitair maṇimaya-stambheṣu saṁbhāvitaiḥ |\ncitrair hāṭaka-putrikā-kara-dhṛtair gavyair ghṛtair vardhitai-\nr divyair dīpa-gaṇair dhiyā girisute santuṣṭaye kalpatām || 10 ||",
    padaccheda:
      "लक्ष्मीम्, उज्ज्वलयामि, रत्न-निवह-उद्भास्वत्तरे, मन्दिरे, माला-रूप-विलम्बितैः, मणिमय-स्तम्भेषु, संभावितैः, चित्रैः, हाटक-पुत्रिका-कर-धृतैः, गव्यैः, घृतैः, वर्धितैः, दिव्यैः, दीप-गणैः, धिया, गिरि-सुते, संतुष्टये, कल्पताम्",
    anvaya:
      "हे गिरिसुते! रत्ननिवहोद्भास्वत्तरे मन्दिरे मणिमयस्तम्भेषु मालारूपविलम्बितैः संभावितैः, हाटकपुत्रिकाकरधृतैः, गव्यैः घृतैः वर्धितैः चित्रैः दिव्यैः दीपगणैः धिया लक्ष्मीम् उज्ज्वलयामि; (एतत्) संतुष्टये कल्पताम् ।",
    bhashyaExtract:
      "विवरणम्: हे पर्वतपुत्रि, रत्नसमूहप्रभाभासुरे प्रासादे मणिस्तम्भेषु लम्बमानैः सुवर्णपुत्तलिकाकरधृतैः गोघृतप्रदीप्तैः दिव्यदीपसमूहैः तव शोभां मनसा उज्ज्वलयामि; तत् तुष्ट्यर्थं भवतु ।",
    englishTranslation:
      "O Daughter of the Mountain, inside the temple blazing with masses of jewels, I brighten its splendor with rows of divine lamps fed with cow's ghee—strung like garlands on jeweled pillars and held in the hands of golden statues—offered in my mind for Thy delight!",
    commentaryNotes:
      "Tenth Pañcadaśī syllable: 'La' (लक्ष्मीम्).",
    bhashyas: M_BH(
      "mmps-bh-10",
      "‘ल’-कारबीजकः श्लोकः ज्ञानप्रदीपसमर्पणेन हृदयान्धकारनिवृत्तिं व्यनक्ति।",
      "Encodes 'La'; illuminating the inner shrine with ghee lamps signifies the light of awareness."
    ),
  },
  {
    id: "mmps-11",
    number: "श्लोक ११",
    title: "ह्रींकारेश्वरि तप्तहाटककृतैः स्थालीसहस्रैर्भृतम् — Mental Feast Offering (Naivedya)",
    mulaSanskrit:
      "ह्रींकारेश्वरि तप्तहाटककृतैः स्थालीसहस्रैर्भृतं\nदिव्यान्नं घृतसूपशाकभरितं चित्रान्नभेदं तथा।\nदुग्धान्नं मधुशर्करादधियुतं माणिक्यपात्रे स्थितं\nमाषापूपसहस्रमम्ब सफलं नैवेद्यमावेदये॥11॥",
    mulaIast:
      "hrīṅkāreśvari tapta-hāṭaka-kṛtaiḥ sthālī-sahasrair bhṛtaṁ\ndivyānnaṁ ghṛta-sūpa-śāka-bharitaṁ citrānna-bhedaṁ tathā |\ndugdhānnaṁ madhu-śarkarā-dadhi-yutaṁ māṇikya-pātre sthitaṁ\nmāṣāpūpa-sahasram amba saphalaṁ naivedyam āvedaye || 11 ||",
    padaccheda:
      "ह्रींकार-ईश्वरि, तप्त-हाटक-कृतैः, स्थाली-सहस्रैः, भृतम्, दिव्य-अन्नम्, घृत-सूप-शाक-भरितम्, चित्र-अन्न-भेदम्, तथा, दुग्ध-अन्नम्, मधु-शर्करा-दधि-युतम्, माणिक्य-पात्रे, स्थितम्, माष-अपूप-सहस्रम्, अम्ब, स-फलम्, नैवेद्यम्, आवेदये",
    anvaya:
      "हे ह्रींकारेश्वरि अम्ब! तप्तहाटककृतैः स्थालीसहस्रैः भृतं घृतसूपशाकभरितं दिव्यान्नं, चित्रान्नभेदं, माणिक्यपात्रे स्थितं मधुशर्करादधियुतं दुग्धान्नं, माषापूपसहस्रं च सफलं नैवेद्यम् आवेदये ।",
    bhashyaExtract:
      "विवरणम्: हे ह्रींकारेश्वरि मातः, सुवर्णस्थालीसहस्रभृतं घृतसूपशाकयुक्तं दिव्यान्नं, चित्रान्नम्, माणिक्यपात्रस्थं मधुशर्करादधियुतं पायसम्, अपूपसहस्रं, फलादिकं च नैवेद्यत्वेन समर्पयामि ।",
    englishTranslation:
      "O Sovereign of Hrīṁkāra, O Mother! I offer a lavish feast (naivedya): heavenly rice with ghee, lentils, and vegetables filling a thousand bowls of refined gold, varied festive rice dishes, sweet milk-pudding with honey, sugar, and curds in ruby vessels, a thousand spiced cakes, and fruits!",
    commentaryNotes:
      "Eleventh Pañcadaśī syllable: 'Hrīṁ' (ह्रींकारेश्वरि), completing the Kāmarāja-kūṭa.",
    bhashyas: M_BH(
      "mmps-bh-11",
      "‘ह्रीं’-कारबीजेन कामराजकूटस्य पूर्तिः—सर्वभोगानां ब्रह्मार्पणमेव नैवेद्यम्।",
      "Completes Kāmarāja-kūṭa with 'Hrīṁ', consecrating every nourishment to the Divine."
    ),
  },
  {
    id: "mmps-12",
    number: "श्लोक १२",
    title: "सच्छायैर्वरकेतकीदलरुचा — Offering of Fragrant Betel (Tāmbūla)",
    mulaSanskrit:
      "सच्छायैर्वरकेतकीदलरुचा ताम्बूलवल्लीदलैः\nपूगैर्भूरिगुणैः सुगन्धिमधुरैः कर्पूरखण्डोज्ज्वलैः।\nमुक्ताचूर्णविराजितैर्बहुविधैर्वक्त्राम्बुजामोदनैः\nपूर्णा रत्नकलाचिका तव मुदे न्यस्ता पुरस्तादुमे॥12॥",
    mulaIast:
      "sac-chāyair vara-ketakī-dala-rucā tāmbūla-vallī-dalaiḥ\npūgair bhūri-guṇaiḥ sugandhi-madhuraiḥ karpūra-khaṇḍojjvalaiḥ |\nmuktā-cūrṇa-virājitair bahuvidhair vaktrāmbujāmodanaiḥ\npūrṇā ratna-kalācikā tava mude nyastā purastād ume || 12 ||",
    padaccheda:
      "सत्-छायैः, वर-केतकी-दल-रुचा, ताम्बूल-वल्ली-दलैः, पूगैः, भूरि-गुणैः, सुगन्धि-मधुरैः, कर्पूर-खण्ड-उज्ज्वलैः, मुक्ता-चूर्ण-विराजितैः, बहु-विधैः, वक्त्र-अम्बुज-आमोदनैः, पूर्णा, रत्न-कलाचिका, तव, मुदे, न्यस्ता, पुरस्तात्, उमे",
    anvaya:
      "हे उमे! सच्छायैः वरकेतकीदलरुचा ताम्बूलवल्लीदलैः, भूरिगुणैः सुगन्धिमधुरैः पूगैः, कर्पूरखण्डोज्ज्वलैः, मुक्ताचूर्णविराजितैः बहुविधैः वक्त्राम्बुजामोदनैः पूर्णा रत्नकलाचिका तव मुदे पुरस्तात् न्यस्ता ।",
    bhashyaExtract:
      "विवरणम्: हे उमे, केतकीदलवत् कान्तियुतैस्ताम्बूलपत्रैः, सुगन्धिमधुरपूगैः, कर्पूरखण्डैः, मुक्ताचूर्णेन, विविधमुखवासैश्च पूर्णा रत्नमयी ताम्बूलपेटी तव संतोषाय पुरतः स्थापिता ।",
    englishTranslation:
      "O Umā, before Thee for Thy pleasure I have placed a jeweled casket filled with glossy betel leaves lustrous like choice ketakī petals, rich aromatic areca nuts, bright flakes of camphor, pearl-lime, and varied fragrant mouth-fresheners!",
    commentaryNotes:
      "Twelfth Pañcadaśī syllable: 'Sa' (सच्छायैः), opening the final Śakti-kūṭa.",
    bhashyas: M_BH(
      "mmps-bh-12",
      "‘स’-कारबीजेन शक्तिकूटारम्भे मधुरताम्बूलार्पणम्।",
      "Opens Śakti-kūṭa with 'Sa', honoring the Mother as an honored royal guest."
    ),
  },
  {
    id: "mmps-13",
    number: "श्लोक १३",
    title: "कन्याभिः कमनीयकान्तिभिरलंकारामलारार्तिका — Ceremonial Camphor Āratī (Nīrājana)",
    mulaSanskrit:
      "कन्याभिः कमनीयकान्तिभिरलंकारामलारार्तिका\nपात्रे मौक्तिकचित्रपङ्क्तितविलसत्कर्पूरदीपालिभिः।\nतत्तत्तालमृदङ्गगीतसहितं नृत्यत्पदाम्भोरुहं\nमन्त्राराधनपूर्वकं सुविहितं नीराजनं गृह्यताम्॥13॥",
    mulaIast:
      "kanyābhiḥ kamanīya-kāntibhir alaṅkārāmalārārtikā\npātre mauktika-citra-paṅkti-vilasat-karpūra-dīpālibhiḥ |\ntat-tat-tāla-mṛdaṅga-gīta-sahitaṁ nṛtyat-padāmbhoruhaṁ\nmantrārādhana-pūrvakaṁ suvihitaṁ nīrājanaṁ gṛhyatām || 13 ||",
    padaccheda:
      "कन्याभिः, कमनीय-कान्तिभिः, अलंकार-अमला-आरार्तिका, पात्रे, मौक्तिक-चित्र-पङ्क्ति-विलसत्-कर्पूर-दीप-आलिभिः, तत्-तत्-ताल-मृदङ्ग-गीत-सहितम्, नृत्यत्-पद-अम्भोरुहम्, मन्त्र-आराधन-पूर्वकम्, सु-विहितम्, नीराजनम्, गृह्यताम्",
    anvaya:
      "कमनीयकान्तिभिः अलंकारामलारार्तिका कन्याभिः पात्रे मौक्तिकचित्रपङ्क्तिविलसत्कर्पूरदीपालिभिः, तत्तत्तालमृदङ्गगीतसहितं नृत्यत्पदाम्भोरुहं मन्त्राराधनपूर्वकं सुविहितं नीराजनं गृह्यताम् ।",
    bhashyaExtract:
      "विवरणम्: मनोहरकान्तिभिः अलंकृताभिः कन्याभिः मुक्ताचित्रितपात्रे प्रज्वालितकर्पूरदीपैः, तालमृदङ्गगीतसहितं नृत्यमयं, मन्त्रपूर्वकं सम्यक् कृतमिदं नीराजनं स्वीकुरु ।",
    englishTranslation:
      "Accept this beautifully performed waving of camphor lamps (nīrājana), offered with mantras by radiant adorned maidens holding trays bright with pearl-inlaid rows of camphor flames, accompanied by rhythm, mṛdaṅga drums, song, and dancing lotus feet!",
    commentaryNotes:
      "Thirteenth Pañcadaśī syllable: 'Ka' (कन्याभिः). Preserves the exact printed orthography 'पात्रे मौक्तिकचित्रपङ्क्तितविलसत्' verbatim.",
    bhashyas: M_BH(
      "mmps-bh-13",
      "‘क’-कारबीजकः श्लोकः कर्पूरनीराजनद्वारा भेददहनपूर्वकं अद्वैतप्रकाशं स्तौति।",
      "Encodes 'Ka'; camphor burning without residue symbolizes mind dissolving into pure Light."
    ),
  },
  {
    id: "mmps-14",
    number: "श्लोक १४",
    title: "लक्ष्मीर्मौक्तिकलक्षकल्पितसितच्छत्रं तु धत्ते रसात् — Goddesses Serving with Umbrella, Whisks & Dance",
    mulaSanskrit:
      "लक्ष्मीर्मौक्तिकलक्षकल्पितसितच्छत्रं तु धत्ते रसा-\nदिन्द्राणी च रतिश्च चामरवरे धत्ते स्वयं भारती।\nवीणामेणविलोचनाः सुमनसां नृत्यन्ति तद्रागव-\nद्भावैराङ्गिकसात्त्विकैः स्फुटरसं मातस्तदाकर्ण्यताम्॥14॥",
    mulaIast:
      "lakṣmīr mauktika-lakṣa-kalpita-sita-cchatraṁ tu dhatte rasā-\nd indrāṇī ca ratiś ca cāmaravare dhatte svayaṁ bhāratī |\nvīṇām eṇavilocanāḥ sumanasāṁ nṛtyanti tad-rāgava-\nd bhāvair āṅgika-sāttvikaiḥ sphuṭa-rasaṁ mātas tad ākarṇyatām || 14 ||",
    padaccheda:
      "लक्ष्मीः, मौक्तिक-लक्ष-कल्पित-सित-छत्रम्, तु, धत्ते, रसात्, इन्द्राणी, च, रतिः, च, चामर-वरे, धत्ते, स्वयम्, भारती, वीणाम्, एण-विलोचनाः, सुमनसाम्, नृत्यन्ति, तत्-राग-वत्, भावैः, आङ्गिक-सात्त्विकैः, स्फुट-रसम्, मातः, तत्, आकर्ण्यताम्",
    anvaya:
      "हे मातः! लक्ष्मीः रसात् मौक्तिकलक्षकल्पितसितच्छत्रं धत्ते; इन्द्राणी रतिश्च चामरवरे धत्तः; भारती स्वयं वीणां धत्ते; सुमनसाम् एणविलोचनाः तद्रागवत् आङ्गिकसात्त्विकैः भावैः स्फुटरसं नृत्यन्ति—तत् आकर्ण्यताम् ।",
    bhashyaExtract:
      "विवरणम्: हे मातः, लक्ष्मीः लक्षमुक्तानिर्मितश्वेतच्छत्रं धत्ते; इन्द्राणी रतिश्च चामरे वीजयतः; सरस्वती स्वयं वीणां वादयति; देवकन्याश्च सात्त्विकाङ्गिकभावैः नृत्यन्ति—तत् कृपया शृणु ।",
    englishTranslation:
      "O Mother, Lakṣmī joyfully holds a white parasol crafted of a hundred thousand pearls; Indrāṇī and Rati wave twin choice fly-whisks; Sarasvatī Herself plays the vīṇā; and fawn-eyed celestial maidens dance with vivid bodily and inner expression to its melodies—pray listen!",
    commentaryNotes:
      "Fourteenth Pañcadaśī syllable: 'La' (लक्ष्मीः).",
    bhashyas: M_BH(
      "mmps-bh-14",
      "‘ल’-कारबीजकः श्लोकः लक्ष्मी-सरस्वती-इन्द्राण्यादीनां पराशक्तिकिङ्करत्वं प्रतिपादयति।",
      "Encodes 'La'; portrays all cosmic powers joyfully attending the One Supreme Mother."
    ),
  },
  {
    id: "mmps-15",
    number: "श्लोक १५",
    title: "ह्रींकारत्रयसंपुटेन मनुनोपास्ये — Every Act Turned Into Worship (Ātmanivedana)",
    mulaSanskrit:
      "ह्रींकारत्रयसंपुटेन मनुनोपास्ये त्रयीमौलिभि-\nर्वाक्यैर्लक्ष्यतनो तव स्तुतिविधौ को वा क्षमेताम्बिके।\nसल्लापाः स्तुतयः प्रदक्षिणशतं संचार एवास्तु ते\nसंवेशो नमसः सहस्रमखिलं त्वत्प्रीतये कल्पताम्॥15॥",
    mulaIast:
      "hrīṅkāra-traya-saṁpuṭena manunopāsye trayī-maulibhi-\nr vākyair lakṣya-tano tava stuti-vidhau ko vā kṣametāmbike |\nsallāpāḥ stutayaḥ pradakṣiṇa-śataṁ sañcāra evāstu te\nsaṁveśo namasaḥ sahasram akhilaṁ tvat-prītaye kalpatām || 15 ||",
    padaccheda:
      "ह्रींकार-त्रय-संपुटेन, मनुना, उपास्ये, त्रयी-मौलिभिः, वाक्यैः, लक्ष्य-तनो, तव, स्तुति-विधौ, कः, वा, क्षमेत, अम्बिके, सल्लापाः, स्तुतयः, प्रदक्षिण-शतम्, संचारः, एव, अस्तु, ते, संवेशः, नमसः, सहस्रम्, अखिलम्, त्वत्-प्रीतये, कल्पताम्",
    anvaya:
      "हे अम्बिके! ह्रींकारत्रयसंपुटेन मनुना उपास्ये, त्रयीमौलिभिः वाक्यैः लक्ष्यतनो! तव स्तुतिविधौ कः वा क्षमेत? (अतः मम) सल्लापाः स्तुतयः (भवन्तु), संचार एव ते प्रदक्षिणशतम् अस्तु, संवेशः नमसः सहस्रम्—अखिलं त्वत्प्रीतये कल्पताम् ।",
    bhashyaExtract:
      "विवरणम्: हे अम्बिके, त्रिकूटह्रींकारमन्त्रोपास्ये, उपनिषद्वाक्यवेद्ये, तव स्तुतौ कः समर्थः? अतः मम वार्तालापाः स्तुतयः सन्तु, गमनं शतप्रदक्षिणमस्तु, शयनं सहस्रनमस्कारो भवतु—सर्वमिदं तव प्रीतये कल्पताम् ।",
    englishTranslation:
      "O Mother Ambikā, worshipped by the mantra sealed with three Hrīṁkāras, whose form is pointed to by the crown-texts of the Vedas (Upaniṣads)—who indeed is able to praise Thee duly? May my casual speech be Thy hymns, every step a hundred circumambulations, lying down a thousand prostrations—let all I do be for Thy delight!",
    commentaryNotes:
      "Fifteenth Pañcadaśī syllable: 'Hrīṁ' (ह्रींकारत्रय), sealing the full mantra acrostic with the celebrated Saundaryalaharī-like samarpaṇa verse (cf. v. 27 of Saundaryalaharī).",
    bhashyas: M_BH(
      "mmps-bh-15",
      "पञ्चदशाक्षरीमन्त्रपूर्तिः—समस्तलौकिकव्यापाराणामपि ईश्वरापणबुद्ध्या अद्वैतपूजायां रूपांतरणम्।",
      "Completes the Pañcadaśī acrostic by consecrating all ordinary living into unbroken non-dual worship."
    ),
  },
  {
    id: "mmps-16",
    number: "श्लोक १६",
    title: "श्रीमन्त्राक्षरमालया गिरिसुताम् — Phalaśruti of Reciting the Mantra-Garland",
    mulaSanskrit:
      "श्रीमन्त्राक्षरमालया गिरिसुतां यः पूजयेच्चेतसा\nसंध्यासु प्रतिवासरं सुनियतस्तस्यामलं स्यान्मनः।\nचित्ताम्भोरुहमण्टपे गिरिसुता नृत्तं विधत्ते रसा-\nद्वाणी वक्त्रसरोरुहे जलधिजा गेहे जगन्मङ्गला॥16॥",
    mulaIast:
      "śrī-mantrākṣara-mālayā girisutāṁ yaḥ pūjayec cetasā\nsandhyāsu prativāsaraṁ suniyatas tasyāmalaṁ syān manaḥ |\ncittāmbhoruha-maṇṭape girisutā nṛttaṁ vidhatte rasā-\nd vāṇī vaktra-saroruhe jaladhijā gehe jagan-maṅgalā || 16 ||",
    padaccheda:
      "श्री-मन्त्र-अक्षर-मालया, गिरि-सुताम्, यः, पूजयेत्, चेतसा, संध्यासु, प्रति-वासरम्, सु-नियतः, तस्य, अमलम्, स्यात्, मनः, चित्त-अम्भोरुह-मण्टपे, गिरि-सुता, नृत्तम्, विधत्ते, रसात्, वाणी, वक्त्र-सरोरुहे, जलधि-जा, गेहे, जगत्-मङ्गला",
    anvaya:
      "यः सुनियतः प्रतिवासरं संध्यासु श्रीमन्त्राक्षरमालया गिरिसुतां चेतसा पूजयेत्, तस्य मनः अमलं स्यात्; चित्ताम्भोरुहमण्टपे गिरिसुता रसात् नृत्तं विधत्ते, वक्त्रसरोरुहे वाणी, गेहे जगन्मङ्गला जलधिजा (च वसति) ।",
    bhashyaExtract:
      "विवरणम्: यः नियमवान् प्रतिदिनं संध्याकालेषु अनया मन्त्रबीजाक्षरमालया पार्वतीं मनसा अर्चयति, तस्य चित्तं निर्मलं भवति; तस्य हृदयकमले गिरिजा नृत्यति, मुखे सरस्वती, गृहे च मङ्गलमयी लक्ष्मीर्वसति ।",
    englishTranslation:
      "Whoever, steadfast in discipline, worships the Daughter of the Mountain in mind each day at the twilight hours with this garland of sacred mantra-letters—his mind grows spotless; Pārvatī dances joyfully in the pavilion of his heart-lotus, Sarasvatī dwells in the lotus of his mouth, and auspicious Lakṣmī abides in his home!",
    commentaryNotes:
      "First closing stanza summarizing the threefold grace of Durgā/Pārvatī (heart), Sarasvatī (speech), and Lakṣmī (home).",
    bhashyas: M_BH(
      "mmps-bh-16",
      "मनःशुद्धेः फलत्वेन हृदये चित्ताम्भोरुहनर्तनं वाचि ज्ञानं गृहे च समृद्धिः।",
      "Purity of mind invites inward joy, wise speech, and harmonious prosperity."
    ),
  },
  {
    id: "mmps-17",
    number: "श्लोक १७",
    title: "इति गिरिवरपुत्रीपादराजीवभूषा — Concluding Dedication of the Garland of Letters",
    mulaSanskrit:
      "इति गिरिवरपुत्रीपादराजीवभूषा\nभुवनममलयन्ती सूक्तिसौरभ्यसारैः।\nशिवपदमकरन्दस्यन्दिनीयं निबद्धा\nमदयतु कविभृङ्गान्मातृकापुष्पमाला॥17॥",
    mulaIast:
      "iti girivara-putrī-pāda-rājīva-bhūṣā\nbhuvanam amalayantī sūkti-saurabhya-sāraiḥ |\nśiva-pada-makaranda-syandinīyaṁ nibaddhā\nmadayatu kavi-bhṛṅgān mātṛkā-puṣpamālā || 17 ||",
    padaccheda:
      "इति, गिरिवर-पुत्री-पाद-राजीव-भूषा, भुवनम्, अमलयन्ती, सूक्ति-सौरभ्य-सारैः, शिव-पद-मकरन्द-स्यन्दिनी, इयम्, निबद्धा, मदयतु, कवि-भृङ्गान्, मातृका-पुष्प-माला",
    anvaya:
      "इति गिरिवरपुत्रीपादराजीवभूषा, सूक्तिसौरभ्यसारैः भुवनम् अमलयन्ती, शिवपदमकरन्दस्यन्दिनी निबद्धा इयं मातृकापुष्पमाला कविभृङ्गान् मदयतु ।",
    bhashyaExtract:
      "विवरणम्: एवं पर्वतराजपुत्र्याः पादारविन्दभूषणा, सुभाषितसौरभ्येण जगत् पावयन्ती, शिवपदमकरन्दवर्षिणी, मया ग्रथिता इयं मन्त्रमातृकापुष्पमाला कविरूपभ्रमरान् आनन्दयतु ॥\n\n" +
      MANTRAMATRKAPUSPAMALASTAVA_COLOPHON,
    englishTranslation:
      "Thus woven as an ornament for the lotus feet of the Daughter of the Noble Mountain—purifying the world with the finest fragrance of noble verse and dripping with the honey of Śiva's feet—may this Garland of Mantra-Letters (Mātṛkā-Puṣpamālā) delight poet-bees everywhere!",
    commentaryNotes:
      "Final stanza in Mālinī metre closing with the signature 'Mātṛkā-puṣpamālā' poetic metaphor.",
    bhashyas: M_BH(
      "mmps-bh-17",
      "शिवपदमकरन्दस्यन्दिनी मातृकापुष्पमाला शब्दब्रह्मपरब्रह्मणोरैक्यस्य काव्यरूपम्।",
      "Poetically dedicates this woven mantra-garland as honey dripping from Śiva's auspicious feet."
    ),
  },
];

export const MANTRAMATRKAPUSPAMALASTAVA_GRANTHA: TextEntry = {
  id: "mantramatrkapuspamalastava",
  title: "Mantramātṛkāpuṣpamālāstavaḥ",
  transliteratedTitle:
    "Mantramātṛkāpuṣpamālāstavaḥ (मन्त्रमातृकापुष्पमालास्तवः — श्रीमच्छङ्करभगवत्पूज्यपादविरचितम्)",
  author: "Śrīmad Ādi Śaṅkarācārya (श्रीमच्छङ्करभगवत्पूज्यपादः)",
  century: "8th Century CE",
  school: "Advaita Vedānta (Kevalādvaita — Śaṅkara Paramparā)",
  paramparaId: "advaita",
  schoolTag: "Stotra / Mānasapūjā & Pañcadaśī",
  foundationalText:
    "Mental Worship Garland Encoding the Pañcadaśī Mahāmantra (17 Verses)",
  totalVersesOrSutras: "17 Classical Metrical Ślokas (16 Śārdūlavikrīḍita + 1 Mālinī)",
  language: "Classical Philosophical Sanskrit (संस्कृतम्)",
  scriptStyle: "Śārdūlavikrīḍita & Mālinī Metre",
  description:
    "Mantramātṛkāpuṣpamālāstavaḥ is an opulent mental-worship (mānasapūjā) hymn attributed to Śrīmad Ādi Śaṅkarācārya in which the opening syllables of verses 1–15 encode the complete fifteen-syllabled Pañcadaśī mahāmantra (Ka-E-Ī-La-Hrīṁ | Ha-Sa-Ka-Ha-La-Hrīṁ | Sa-Ka-La-Hrīṁ). Weaving a garland from throne, Śrīcakra dhyāna, bath, silk robes, ornaments, unguents, flower garlands, incense, lamps, feast, betel, and camphor āratī, it culminates in offering every ordinary gesture of life to the Mother (v. 15) and promises purity of heart, eloquence, and auspiciousness (vv. 16–17).",
  refutationsDet:
    "Transcends mechanical external ritualism by transforming pure inner intention and everyday life into continuous worship.",
  supportsDet:
    "Mānasapūjā, Pañcadaśī mantra-vidyā, Maṇidvīpa/Śrīcakra dhyāna, and sarva-karma-samarpaṇa.",
  chapters: [
    {
      id: "mmps-main",
      chapterTitle: "Mantramātṛkāpuṣpamālāstavaḥ (Complete — Verses 1–17)",
      chapterTitleSanskrit: "मन्त्रमातृकापुष्पमालास्तवः (सम्पूर्णः — श्लोकाः १–१७)",
      summary:
        "All 17 stanzas: 15 Pañcadaśī-acrostic mānasapūjā offerings (vv. 1–15), phalaśruti (v. 16), and Mālinī dedication (v. 17).",
      verses: MANTRAMATRKAPUSPAMALASTAVA_VERSES,
    },
  ],
};
