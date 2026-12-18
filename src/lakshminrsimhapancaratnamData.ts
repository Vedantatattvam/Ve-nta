import { TextEntry, GranthaVerse } from "./types";

export const LAKSHMINRSIMHAPANCARATNAM_COLOPHON =
  "इति श्रीमत्परमहंसपरिव्राजकाचार्यस्य श्रीगोविन्दभगवत्पूज्यपादशिष्यस्य श्रीमच्छङ्करभगवतः कृतौ श्रीलक्ष्मीनृसिंहपञ्चरत्नं सम्पूर्णम् ॥";

const LP_BH = (id: string, mulaExtract: string, englishExplanation: string) => [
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

const mkLp = (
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
  id: `lnpr-${n}`,
  number: `श्लोक ${devNum}`,
  title,
  mulaSanskrit,
  mulaIast,
  padaccheda,
  anvaya,
  bhashyaExtract,
  englishTranslation,
  commentaryNotes,
  bhashyas: LP_BH(`lnpr-bh-${n}`, bhashyaExtract, commentaryNotes),
});

const rawVerses: GranthaVerse[] = [
  mkLp(
    1,
    "१",
    "त्वत्प्रभुजीवप्रियमिच्छसि चेत् — Adoring the Original to Bless the Reflection",
    "त्वत्प्रभुजीवप्रियमिच्छसि चेन्नरहरिपूजां कुरु सततं\nप्रतिबिम्बालंकृतिधृतिकुशलो बिम्बालंकृतिमातनुते।\nचेतोभृङ्गं भ्रमसि वृथा भवमरुभूमौ विरसायां\nभज भज लक्ष्मीनरसिंहानघपदसरसिजमकरन्दम्।।1।।",
    "tvat-prabhu-jīva-priyam icchasi cen narahari-pūjāṁ kuru satataṁ\npratibimbālaṁkṛti-dhṛti-kuśalo bimbālaṁkṛtim ātanute |\nceto-bhṛṅgaṁ bhramasi vṛthā bhava-marubhūmau virasāyāṁ\nbhaja bhaja lakṣmī-narasiṁhānagha-pada-sarasija-makarandam || 1 ||",
    "त्वत्-प्रभु-जीव-प्रियम् इच्छसि चेत् नरहरि-पूजां कुरु सततं प्रतिबिम्ब-अलंकृति-धृति-कुशलः बिम्ब-अलंकृतिम् आतनुते चेतः-भृङ्ग भ्रमसि वृथा भव-मरुभूमौ विरसायां भज भज लक्ष्मी-नरसिंह-अनघ-पद-सरसिज-मकरन्दम्",
    "चेत् त्वत्प्रभुजीवप्रियम् इच्छसि, सततं नरहरिपूजां कुरु; प्रतिबिम्बालंकृतिधृतिकुशलः बिम्बालंकृतिम् आतनुते। हे चेतोभृङ्ग! विरसायां भवमरुभूमौ वृथा भ्रमसि; लक्ष्मीनरसिंहानघपदसरसिजमकरन्दं भज भज।",
    "If you wish to please your own inner Lord, the jīva, worship Narahari unceasingly: one skilled in adorning a reflection adorns the original itself! O bee of my mind, why wander in vain through the arid desert of worldly existence? Drink, drink deeply of the nectar from the spotless lotus feet of Lakṣmīnarasiṁha!",
    "विवरणम्: बिम्बप्रतिबिम्बवादम् (प्रतिबिम्बभूतो जीवः, बिम्बभूत ईश्वरः) आश्रित्य, ईश्वराराधनेनैव जीवस्यापि परितोषो भवतीति उपदेशः।",
    "A jewel of Advaita pratibimba-vāda (reflection theory): because the jīva is a reflection of Īśvara, adorning the Original (Narahari) automatically beautifies the reflection! Preserves printed 'चेतोभृङ्गं' (standard vocative: 'चेतोभृङ्ग')."
  ),
  mkLp(
    2,
    "२",
    "शुक्तौ रजतप्रतिभा — Shell-Silver Analogy & Illusion of Worldly Bliss",
    "शुक्तौ रजतप्रतिभा जाता कटकाद्यर्थसमर्था चे-\nद्युःखमयी ते संसृतिरेषा निर्वृतिदाने निपुणा स्यात्।\nचेतोभृङ्ग भ्रमसि वृथा भवमरुभूमौ विरसायां\nभज भज लक्ष्मीनरसिहंनघपदसरसिजमकरन्दम्।।2।।",
    "śuktau rajata-pratibhā jātā kaṭakādy-artha-samarthā ced\nyuḥkhamayī te saṁsṛtir eṣā nirvṛti-dāne nipuṇā syāt |\nceto-bhṛṅga bhramasi vṛthā bhava-marubhūmau virasāyāṁ\nbhaja bhaja lakṣmī-narasihaṁnagha-pada-sarasija-makarandam || 2 ||",
    "शुक्तौ रजत-प्रतिभा जाता कटक-आदि-अर्थ-समर्था चेत् दुःखमयी ते संसृतिः एषा निर्वृति-दाने निपुणा स्यात् चेतः-भृङ्ग भ्रमसि वृथा भव-मरुभूमौ विरसायां भज भज लक्ष्मी-नरसिंह-अनघ-पद-सरसिज-मकरन्दम्",
    "चेत् शुक्तौ जाता रजतप्रतिभा कटकाद्यर्थसमर्था (स्यात्), तर्हि ते एषा दुःखमयी संसृतिः निर्वृतिदाने निपुणा स्यात्। हे चेतोभृङ्ग! विरसायां भवमरुभूमौ वृथा भ्रमसि; लक्ष्मीनरसिंहानघपदसरसिजमकरन्दं भज भज।",
    "Only if the illusion of silver gleaming in a seashell could actually be forged into bangles and ornaments might this sorrow-filled saṁsāra ever be capable of giving true peace! O bee of my mind, why wander in vain through the arid desert of worldly existence? Drink, drink deeply of the nectar from the spotless lotus feet of Lakṣmīnarasiṁha!",
    "विवरणम्: अद्वैतस्य प्रसिद्धं शुक्तिरजतदृष्टान्तं प्रयुज्य सांसारिकसुखाभासस्य निष्फलत्वं प्रतिपाद्यते।",
    "Deploys the quintessential Advaita adhyāsa analogy of nacre mistaken for silver (śukti-rajata): superimposed worldly appearances cannot yield real bliss (nirvṛti). Preserves printed 'चे-द्युःखमयी' and 'लक्ष्मीनरसिहंनघ' (standard: 'चेद्दुःखमयी', 'लक्ष्मीनरसिंहानघ')."
  ),
  mkLp(
    3,
    "३",
    "आकृतिसाम्याच्छाल्मलिकुसुमे — The Scentless Silk-Cotton Flower",
    "आकृतिसाम्याच्छाल्मलिकुसुमे स्थलनलिनत्वभ्रममकरोः\nगन्धरसाविह किमु विद्येते विफलं भ्राम्यसि भृशविरसेऽस्मिन्।\nचेतोभृङ्ग भ्रमसि वृथा भवमरुभूमौ विरसायां\nभज भज लक्ष्मीनरसिंहानघपदसरसिजमकरन्दम्।।3।।",
    "ākṛti-sāmyāc chālmali-kusume sthala-nalinatva-bhramam akaroḥ\ngandha-rasāv iha kimu vidyete viphalaṁ bhrāmyasi bhṛśa-virase 'smin |\nceto-bhṛṅga bhramasi vṛthā bhava-marubhūmau virasāyāṁ\nbhaja bhaja lakṣmī-narasiṁhānagha-pada-sarasija-makarandam || 3 ||",
    "आकृति-साम्यात् शाल्मलि-कुसुमे स्थल-नलिनत्व-भ्रमम् अकरोः गन्ध-रसौ इह किमु विद्येते विफलं भ्राम्यसि भृश-विरसे अस्मिन् चेतः-भृङ्ग भ्रमसि वृथा भव-मरुभूमौ विरसायां भज भज लक्ष्मी-नरसिंह-अनघ-पद-सरसिज-मकरन्दम्",
    "आकृतिसाम्यात् शाल्मलिकुसुमे स्थलनलिनत्वभ्रमम् अकरोः; इह गन्धरसौ किमु विद्येते? अस्मिन् भृशविरसे विफलं भ्राम्यसि। हे चेतोभृङ्ग! विरसायां भवमरुभूमौ वृथा भ्रमसि; लक्ष्मीनरसिंहानघपदसरसिजमकरन्दं भज भज।",
    "Because of a likeness in shape, you mistook the red silk-cotton flower for a land-lotus—but does it possess any fragrance or honey? In vain you circle around this utterly sapless bloom! O bee of my mind, why wander in vain through the arid desert of worldly existence? Drink, drink deeply of the nectar from the spotless lotus feet of Lakṣmīnarasiṁha!",
    "विवरणम्: रूपसाम्यान्मोहिता बुद्धिः विरसेषु विषयेषु सुखभ्रमं करोति, यथा भृङ्गः शाल्मलिपुष्पे पद्मभ्रमम्।",
    "Delightfully extends the bee-mind metaphor ('ceto-bhṛṅga'): lured by bright red looks alone, the bee mistakes a scentless, nectarless śālmali blossom for a genuine lotus."
  ),
  mkLp(
    4,
    "४",
    "स्रक्चन्दनवनितादीन् — Pleasures That Turn to Sorrow Afterward",
    "स्रक्चन्दनवनितादीन्विषयान्सुखदान्मत्वा तत्र विहरसे\nगन्धफलीसद्य्शा ननु तेऽमी भोगानन्तरदुःखकृतः स्युः।\nचेतोभृङ्ग भ्रमसि वृथा भवमरुभूमौ विरसायां\nभज भज लक्ष्मीनरसिंहानघपदसरसिजमकरन्दम्।।4।।",
    "srak-candana-vanitādīn viṣayān sukhadān matvā tatra viharase\ngandhaphalī-sadyśā nanu te 'mī bhogānantara-duḥkha-kṛtaḥ syuḥ |\nceto-bhṛṅga bhramasi vṛthā bhava-marubhūmau virasāyāṁ\nbhaja bhaja lakṣmī-narasiṁhānagha-pada-sarasija-makarandam || 4 ||",
    "स्रक्-चन्दन-वनिता-आदीन् विषयान् सुख-दान् मत्वा तत्र विहरसे गन्धफली-सदृशाः ननु ते अमी भोग-अनन्तर-दुःख-कृतः स्युः चेतः-भृङ्ग भ्रमसि वृथा भव-मरुभूमौ विरसायां भज भज लक्ष्मी-नरसिंह-अनघ-पद-सरसिज-मकरन्दम्",
    "स्रक्चन्दनवनितादीन् विषयान् सुखदान् मत्वा तत्र विहरसे; ननु ते अमी गन्धफलीसदृशाः भोगानन्तरदुःखकृतः स्युः। हे चेतोभृङ्ग! विरसायां भवमरुभूमौ वृथा भ्रमसि; लक्ष्मीनरसिंहानघपदसरसिजमकरन्दं भज भज।",
    "Thinking garlands, sandal paste, lovers, and other sense-objects to be givers of joy, you sport among them—yet surely they are like the fragrant campaka flower (gandhaphalī), bringing grief right after enjoyment! O bee of my mind, why wander in vain through the arid desert of worldly existence? Drink, drink deeply of the nectar from the spotless lotus feet of Lakṣmīnarasiṁha!",
    "विवरणम्: 'ये हि संस्पर्शजा भोगा दुःखयोनय एव ते' (गीता 5.22) इति न्यायानुसारं विषयभोगानां परिणामदुःखत्वम्।",
    "Echoes Bhagavad Gītā 5.22 ('saṁsparśajā bhogā duḥkha-yonayaḥ'): classical poetic lore held that a bee intoxicated by the campaka ('gandhaphalī') perishes after tasting it. Preserves printed 'गन्धफलीसद्य्शा' (standard: 'गन्धफलीसदृशा')."
  ),
  mkLp(
    5,
    "५",
    "तव हितमेकं वचनं वक्ष्ये — Waking Is Just Like a Dream",
    "तव हितमेकं वचनं वक्ष्ये श्रणु सुखकामो यदि सततं\nस्वप्ने दृष्टं सकलं हि मृषा जाग्रति च स्मर तद्वदिति।\nचेतोभृङ्ग भ्रमसि वृथा भवमरुभूमौ विरसायां\nभज भज लक्ष्मीनरसिंहानघपदसरसिजमकरन्दम्।।5।।",
    "tava hitam ekaṁ vacanaṁ vakṣye śraṇu sukha-kāmo yadi satataṁ\nsvapne dṛṣṭaṁ sakalaṁ hi mṛṣā jāgrati ca smara tadvad iti |\nceto-bhṛṅga bhramasi vṛthā bhava-marubhūmau virasāyāṁ\nbhaja bhaja lakṣmī-narasiṁhānagha-pada-sarasija-makarandam || 5 ||",
    "तव हितम् एकं वचनं वक्ष्ये शृणु सुख-कामः यदि सततं स्वप्ने दृष्टं सकलं हि मृषा जाग्रति च स्मर तद्वत् इति चेतः-भृङ्ग भ्रमसि वृथा भव-मरुभूमौ विरसायां भज भज लक्ष्मी-नरसिंह-अनघ-पद-सरसिज-मकरन्दम्",
    "यदि सततं सुखकामः (असि), तव हितम् एकं वचनं वक्ष्ये शृणु—स्वप्ने दृष्टं सकलं हि मृषा, जाग्रति च तद्वत् इति स्मर। हे चेतोभृङ्ग! विरसायां भवमरुभूमौ वृथा भ्रमसि; लक्ष्मीनरसिंहानघपदसरसिजमकरन्दं भज भज।",
    "If you truly desire lasting happiness, hear this one wholesome counsel I give you: everything seen in a dream is utterly unreal—remember that the waking world is just the same! O bee of my mind, why wander in vain through the arid desert of worldly existence? Drink, drink deeply of the nectar from the spotless lotus feet of Lakṣmīnarasiṁha!",
    "विवरणम्: गौडपादकारिकायाः (2.4 'अन्तःस्थानात्तु भेदानाम्') सारभूतं वैतथ्यप्रकरणं, जाग्रत्स्वप्नयोर्मिथ्यात्वं च अत्र स्मरणीयत्वेन उपदिश्यते।",
    "Distills Gauḍapāda's Māṇḍūkya Kārikā (Vaitathya-prakaraṇa) into a single unforgettable line: 'svapne dṛṣṭaṁ sakalaṁ hi mṛṣā, jāgrati ca smara tadvat iti.' Preserves printed 'श्रणु' (standard: 'शृणु')."
  ),
];

export const LAKSHMINRSIMHAPANCARATNAM_VERSES: GranthaVerse[] = rawVerses.map((v, idx) =>
  idx === rawVerses.length - 1
    ? { ...v, bhashyaExtract: `${v.bhashyaExtract}\n\n${LAKSHMINRSIMHAPANCARATNAM_COLOPHON}` }
    : v
);

export const LAKSHMINRSIMHAPANCARATNAM_GRANTHA: TextEntry = {
  id: "lakshminrsimhapancaratnam",
  title: "Lakṣmīnṛsiṁha Pañcaratnam",
  transliteratedTitle:
    "Lakṣmīnṛsiṁha Pañcaratnam (लक्ष्मीनृसिंहपञ्चरत्नम् — श्रीमच्छङ्करभगवत्पूज्यपादविरचितम्)",
  author: "Śrīmad Ādi Śaṅkarācārya (श्रीमच्छङ्करभगवत्पूज्यपादः)",
  century: "8th Century CE",
  school: "Advaita Vedānta (Kevalādvaita — Śaṅkara Paramparā)",
  paramparaId: "advaita",
  schoolTag: "Stotra / Pañcaratnam",
  foundationalText:
    "Five-Gem Advaita-Bhakti Hymn Urging the Bee-Like Mind to Taste the Nectar of Lakṣmīnarasiṁha's Lotus Feet",
  totalVersesOrSutras: "5 Classical Ślokas (Pañcaratnam)",
  language: "Classical Philosophical Sanskrit (संस्कृतम्)",
  scriptStyle: "Refrain Metre ('ceto-bhṛṅga bhramasi vṛthā... bhaja bhaja lakṣmī-narasiṁha...')",
  description:
    "Śrī Lakṣmīnṛsiṁha Pañcaratnam is a razor-sharp five-verse gem traditionally attributed to Śrīmad Ādi Śaṅkarācārya. Addressing the restless mind as a honey-bee ('ceto-bhṛṅga') wandering in the arid desert of saṁsāra, each stanza deploys a signature Advaita teaching—pratibimba-vāda (adorning the Original pleases the reflection, v. 1), shell-silver illusion (śukti-rajata, v. 2), the scentless silk-cotton blossom (v. 3), transient pleasures turning to sorrow (gandhaphalī, v. 4), and dream-like unreality of the waking world (v. 5)—before calling the heart home to the spotless lotus feet of Lakṣmīnarasiṁha.",
  refutationsDet:
    "Refutes the pursuit of lasting peace in illusory sense-objects, exposing them through shell-silver, scentless flower, and dream analogies.",
  supportsDet:
    "Pratibimba-vāda (jīva as reflection of Īśvara), viveka-vairāgya, Vaitathya insight, and joyous devotion to Lakṣmīnarasiṁha.",
  chapters: [
    {
      id: "lnpr-ch1",
      chapterTitle: "Lakṣmīnṛsiṁha Pañcaratnam — Complete Hymn (Verses 1–5)",
      chapterTitleSanskrit: "लक्ष्मीनृसिंहपञ्चरत्नम् — सम्पूर्णम् (श्लोकाः १–५)",
      summary:
        "Complete five-verse hymn urging the bee-like mind to forsake worldly illusions and drink deeply of the nectar at Lakṣmīnarasiṁha's spotless lotus feet.",
      verses: LAKSHMINRSIMHAPANCARATNAM_VERSES,
    },
  ],
};
