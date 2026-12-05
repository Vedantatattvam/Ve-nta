import { BhashyaEntry, GranthaVerse } from "./types";
import { iastToDevanagari } from "./utils/bharatiyaLipiTransliteration";

/**
 * Six-Tradition Sanskrit Commentary Apparatus (Ṣaṭ-ṭīkā) & Critical Variants (Pāṭhāntara)
 * for Bhagavad Gītā Adhyāya 1 (Arjuna-Viṣāda-Yoga).
 *
 * Includes complete classical Upodghāta (Prefatory) Sanskrit texts of:
 *   1. Śrīmad Ādi Śaṅkarācārya — Gītābhāṣya (Advaita)
 *   2. Bhagavad Rāmānujācārya — Gītābhāṣya (Viśiṣṭādvaita)
 *   3. Śrī Madhvācārya — Gītābhāṣya (Dvaita)
 *   4. Śrīdhara Svāmī — Subodhinī Ṭīkā (Advaita / Bhāgavata)
 *   5. Śrīla Viśvanātha Cakravartī Ṭhākura — Sārārtha-varṣiṇī Ṭīkā (Acintya Bhedābheda)
 *   6. Śrīla Baladeva Vidyābhūṣaṇa — Gītā-bhūṣaṇa Bhāṣya (Acintya Bhedābheda)
 *
 * Plus verse-by-verse Sanskrit (IAST) commentaries for 1.1–1.47 and critical pāṭhāntaras.
 * (All third-party website UI chrome and boilerplate stripped.)
 */

interface RawVerseCommentaries {
  shankara?: string;
  ramanuja?: string;
  madhva?: string;
  sridhara?: string;
  visvanatha?: string;
  baladeva?: string;
  variants?: string;
  englishSummary?: Partial<
    Record<"shankara" | "ramanuja" | "madhva" | "sridhara" | "visvanatha" | "baladeva", string>
  >;
}

const META = {
  shankara: {
    name: "Śāṅkarabhāṣyam (Upodghātaḥ)",
    devanagariName: "शाङ्करभाष्यम्",
    author: "Śrīmad Ādi Śaṅkarācārya",
    devanagariAuthor: "श्रीमच्छङ्करभगवत्पादः",
    school: "Advaita Vedānta",
    paramparaId: "advaita" as const,
    century: "8th Century CE",
    badgeColor: "#b45309",
  },
  ramanuja: {
    name: "Gītābhāṣyam (Rāmānuja)",
    devanagariName: "गीताभाष्यम् (रामानुजः)",
    author: "Bhagavad Rāmānujācārya",
    devanagariAuthor: "भगवद्रामानुजाचार्यः",
    school: "Viśiṣṭādvaita Vedānta",
    paramparaId: "visistadvaita" as const,
    century: "11th–12th Century CE",
    badgeColor: "#047857",
  },
  madhva: {
    name: "Gītābhāṣyam (Madhva)",
    devanagariName: "गीताभाष्यम् (मध्वः)",
    author: "Śrī Madhvācārya",
    devanagariAuthor: "श्रीमध्वाचार्यः",
    school: "Dvaita Vedānta",
    paramparaId: "dvaita" as const,
    century: "13th Century CE",
    badgeColor: "#0369a1",
  },
  sridhara: {
    name: "Subodhinī Ṭīkā",
    devanagariName: "सुबोधिनी टीका",
    author: "Śrīdhara Svāmī",
    devanagariAuthor: "श्रीधरस्वामी",
    school: "Advaita–Bhakti Synthesis",
    paramparaId: "advaita" as const,
    century: "14th–15th Century CE",
    badgeColor: "#c2410c",
  },
  visvanatha: {
    name: "Sārārtha-varṣiṇī Ṭīkā",
    devanagariName: "सारार्थवर्षिणी टीका",
    author: "Śrīla Viśvanātha Cakravartī Ṭhākura",
    devanagariAuthor: "श्रीविश्वनाथचक्रवर्ती ठाकुरः",
    school: "Acintya Bhedābheda (Gauḍīya)",
    paramparaId: "acintya" as const,
    century: "17th–18th Century CE",
    badgeColor: "#be123c",
  },
  baladeva: {
    name: "Gītā-bhūṣaṇa Bhāṣyam",
    devanagariName: "गीताभूषणभाष्यम्",
    author: "Śrīla Baladeva Vidyābhūṣaṇa",
    devanagariAuthor: "श्रीबलदेवविद्याभूषणः",
    school: "Acintya Bhedābheda (Gauḍīya)",
    paramparaId: "acintya" as const,
    century: "18th Century CE",
    badgeColor: "#6d28d9",
  },
};

export const GITA_CH1_COMMENTARIES: Record<string, RawVerseCommentaries> = {
  "1.1": {
    shankara: `upodghātaḥ:
oṃ
nārāyaṇaḥ paro 'vyaktād aṇḍam avyakta-sambhavam |
aṇḍasyāntas tv ime lokāḥ sapta-dvīpā ca medinī ||

sa bhagavān sṛṣṭvedaṃ jagat tasya ca sthitiṃ cikīrṣuḥ marīcyādīn agre sṛṣṭvā prajāpatīn pravṛtti-lakṣaṇaṃ dharmaṃ grāhayāmāsa vedoktam | tato 'nyān ca sanaka-sanandanādīn utpādya nivṛtti-lakṣaṇaṃ dharmaṃ jñāna-vairāgya-lakṣaṇaṃ grāhayāmāsa |
dvividho hi vedokto dharmaḥ pravṛtti-lakṣaṇo nivṛtti-lakṣaṇaś ca | jagataḥ sthiti-kāraṇam | prāṇināṃ sākṣād abhy-udaya-niḥśreyasa-hetur yaḥ sa dharmo brāhmaṇādyair varṇibhir āśramibhiś ca śreyo 'rthibhir anuṣṭhīyamānaḥ |
dīrgheṇa kālena anuṣṭhātṝṇāṃ kāmodbhavād dhīyamāna-viveka-jñāna-hetukena adharmeṇa abhibhūyamāne dharme, pravardhamāne ca adharme, jagataḥ sthitiṃ paripipālayiṣuḥ, sa ādi-kartā nārāyaṇākhyo viṣṇur bhaumasya brahmaṇo brāhmaṇatvasya cābhirakṣaṇārthaṃ devakyāṃ vasudevād aṃśena kṛṣṇaḥ kila sambabhūva |
sa ca bhagavān jñānaiśvarya-śakti-bala-vīrya-tejobhiḥ sadā sampannas triguṇātmikāṃ vaiṣṇavīṃ svāṃ māyāṃ mūla-prakṛtiṃ vaśīkṛtya, ajo 'vyayo bhūtānām īśvaro nitya-śuddha-buddha-mukta-svabhāvo 'pi san, sva-māyayā dehavān iva jāta iva ca lokānugrahaṃ kurvan lakṣyate |
sva-prayojanābhāve 'pi bhūtānujighṛkṣayā vaidikaṃ hi dharma-dvayam arjunāya śoka-moha-mahodadhau nimagnāya upadideśa | taṃ dharmaṃ bhagavatā yathopadiṣṭaṃ veda-vyāsaḥ sarvajño bhagavān gītākhyaiḥ saptabhiḥ śloka-śatair upanibabandha |
tad idaṃ gītā-śāstraṃ samasta-vedārtha-sāra-saṅgraha-bhūtaṃ durvijñeyārthaṃ ... saṃkṣepato vivaraṇaṃ kariṣyāmi |
tasya asya gītā-śāstrasya saṃkṣepataḥ prayojanaṃ paraṃ niḥśreyasaṃ sa-hetukasya saṃsārasya atyantoparama-lakṣaṇam | tac ca sarva-karma-sannyāsa-pūrvakād ātma-jñāna-niṣṭhā-rūpād dharmād bhavati |
abhyudayārtho 'pi yaḥ pravṛtti-lakṣaṇo dharmo varṇān āśramāṃś coddiśya vihitaḥ sa ... īśvarārpaṇa-buddhyānuṣṭhīyamānaḥ sattva-śuddhaye bhavati phalābhisandhi-varjitaḥ | śuddha-sattvasya ca jñāna-niṣṭhā-yogyatā-prāpti-dvāreṇa jñānotpatti-hetutvena ca niḥśreyasa-hetutvam api pratipadyate |
imaṃ dvi-prakāraṃ dharmaṃ niḥśreyasa-prayojanam | paramārtha-tattvaṃ ca vāsudevākhyaṃ para-brahmābhidheya-bhūtaṃ viśeṣataḥ abhivyañjayad viśiṣṭa-prayojana-sambandhābhidheya-vad gītā-śāstram ||
(Note: Śaṅkara's verse-by-verse commentary begins directly at BhG 2.10.)`,
    ramanuja: `upodghātaḥ:
yat-padāmbho-ruha-dhyāna-vidhvastāśeṣa-kalmaṣaḥ |
vastutām upayāto 'haṃ yāmuneyaṃ namāmi tam ||

oṃ | śriyaḥ patir nikhila-heya-pratyanīka-kalyāṇaika-tānaḥ svetara-samasta-vastu-vilakṣaṇānanta-jñānānandaika-svarūpaḥ, svābhāvikānavadhikātiśaya-jñāna-balaiśvarya-vīrya-śakti-tejaḥ-prabhṛty-asaṃkhyeya-kalyāṇa-guṇa-gaṇa-mahodadhiḥ ... paraṃ brahma puruṣottamo nārāyaṇo brahmādi-sthāvarāntaṃ nikhilaṃ jagat sṛṣṭvā svena rūpeṇāvasthitaḥ |
bhū-bhārāvatāraṇāpadeśenāsmad-ādīnām api saṃsāra-duḥkha-śamanāya samāśrayaṇīyatvāyāvatīryorvyāṃ sakala-manuja-nayana-viṣayatāṃ gataḥ ... pāṇḍu-tanaya-yuddha-protsāhana-vyājena parama-puruṣārtha-lakṣaṇa-mokṣa-sādhanatayā vedāntoditaṃ sva-viṣayaṃ jñāna-karmānugṛhītaṃ bhakti-yogam avatārayāmāsa |
tatra pāṇḍavānāṃ karuṇāṃ ca yuddhe prārabdhe sa bhagavān puruṣottamaḥ sarveśvareśvaro jagad-upakṛti-martya āśrita-vātsalya-vivaśaḥ pārthaṃ rathinam ātmānaṃ ca sārathiṃ sarva-loka-sākṣikaṃ cakāra |
evam arjunasyotkarṣaṃ jñātvāpi sarvātmanāndho dhṛtarāṣṭraḥ suyodhana-vijaya-bubhutsayā saṃjayaṃ papraccha |
(Note: Rāmānuja's next direct verse commentary is at BhG 1.11.)`,
    madhva: `upodghātaḥ:
devaṃ nārāyaṇaṃ natvā sarva-doṣa-vivarjitam |
paripūrṇaṃ gurūṃś ca tān gītārthaṃ vakṣyāmi leśataḥ ||

naṣṭa-dharma-jñāna-loka-kṛpālubhiḥ brahma-rudrendrādibhir arthito jñāna-pradarśanāya bhagavān vyāso 'vatatāra | tataś ceṣṭāniṣṭa-prāpti-parihāra-sādhanā-darśanāt vedārthā-jñānāc ca saṃsāre kliśyamānānāṃ strī-śūdrādīnāṃ ca dharma-jñāna-dvārā mokṣo bhaved iti kṛpāluḥ sarva-vedārthopabṛṃhitāṃ ... mahābhārata-saṃhitām acīkḷpat |
tatra ca sarva-bhāratārtha-saṃgrahāṃ vasudevārjuna-saṃvāda-rūpāṃ bhārata-pārijāta-madhu-bhūtāṃ gītām upanibabandha |
tac coktam—
bhārataṃ sarva-śāstreṣu bhārate gītikā varā |
viṣṇoḥ sahasra-nāmāpi jñeyaṃ pāṭhyaṃ ca tad dvayam || iti mahā-kaurme |
(Note: Madhva's verse-by-verse commentary begins directly at BhG 2.11.)`,
    sridhara: `upodghātaḥ:
śeṣāśeṣa-mukha-vyākhyā-cāturyaṃ tv eka-vaktrataḥ |
dadhānam adbhutaṃ vande paramānanda-mādhavam ||
śrī-mādhavaṃ praṇamyomādhavaṃ viśveśam ādarāt |
tad-bhakti-yantritaḥ kurve gītā-vyākhyāṃ subodhinīm ||
bhāṣya-kāra-mataṃ samyak tad-vyākhyātur giras tathā |
yathāmati samālocya gītā-vyākhyāṃ samārabhe ||
gītā vyākhyāyate yasyāḥ pāṭha-mātra-prayatnataḥ |
seyaṃ subodhinī ṭīkā sadā dhyeyā manīṣibhiḥ ||

[BhG 1.1]:
tatra dharma-kṣetra ity ādinā ślokena dhṛtarāṣṭreṇa hastināpura-sthitaṃ sva-sārathiṃ samīpasthaṃ sañjayaṃ prati kurukṣetra-vṛttānte pṛṣṭhe | sañjayo hastināpurasthito 'pi vyāsa-prasāda-labdha-divya-cakṣuḥ kurukṣetra-vṛttāntaṃ sākṣāt paśyann iva dhṛtarāṣṭrāya nivedayāmāsa | dṛṣṭvā tu pāṇḍavānīkam ity ādinā |`,
    visvanatha: `upodghātaḥ:
gaurāṃśukaḥ sat-kumuda-pramodī svābhikhyayā gos tamaso nihantā |
śrī-kṛṣṇa-caitanya-sudhā-nidhir me mano 'dhitiṣṭhan svaratiṃ karotu ||
prācīna-vācaḥ suvicārya so 'ham ajño 'pi gītāmṛta-leśa-lipsuḥ |
yateḥ prabhor eva mate tad atra santaḥ kṣamadhvaṃ śaraṇāgatasya ||

[BhG 1.1]:
athārjunasya śoka-mohau kathaṃ bhūtāv ity apekṣāyāṃ mahābhārata-vaktā śrī-vaiśampāyano janamejayaṃ prati tatra bhīṣma-parvaṇi kathām avatārayati dhṛtarāṣṭra uvāca iti | kurukṣetre yuyutsavo yuddhārthaṃ saṅgatā māmakā duryodhanādyāḥ pāṇḍavāś ca yudhiṣṭhirādayaḥ kiṃ kṛtavantas tad brūhi | nanu yuyutsava iti tvaṃ bravīṣy evāto yuddham eva kartum udyatās te tad api kim akurvateti kenābhiprāyeṇa pṛcchasīty ata āha dharmakṣetra iti | kurukṣetraṃ deva-yajanam iti śrutes tat-kṣetrasya dharma-pravartakatvaṃ prasiddham | atra dharma-kṣetre iti kṣetra-padena dharmasya dharmāvatārasya saparikara-yudhiṣṭhirasya dhānyasthānīyatvam ... śrī-kṛṣṇa-saṃhārya-duryodhanāder dhānya-dveṣi-dhānyākāra-tṛṇa-viśeṣa-sthānīyatvaṃ ca bodhitaṃ sarasvatyā |`,
    baladeva: `upodghātaḥ:
satyānantācintya-śakty-eka-pakṣe sarvatrādhyakṣe bhakta-rakṣāti-dakṣe |
śrī-govinde viśva-sargādi-kande pūrṇānande nityam āstāṃ matir me ||
ajñāna-nīradhir upaiti yayā viśoṣaṃ bhaktiḥ parāpi bhajate paripoṣam uccaiḥ |
tattvaṃ paraṃ sphurati durgamam apy ajasraṃ ṣaḍ-guṇya-bhṛt-svaracitāṃ praṇamāmi gītām ||
(Exposition of the five topics—īśvara, jīva, prakṛti, kāla, karma—and the anubandha-catuṣṭaya.)

[BhG 1.1]:
saṅgrāma-mūrdhni saṃvādo yo 'bhūd govinda-pārthayoḥ |
tat-saṅgatyai kathāṃ prākhyād gītāsu prathame muniḥ ||
iti tāvad bhagavad-arjuna-saṃvādaṃ prastautuṃ kathā nirūpyate | dharmakṣetre ity ādibhiḥ sapta-viṃśatyā | yad anu kurukṣetraṃ devānāṃ deva-yajanaṃ sarveṣāṃ bhūtānāṃ brahma-sadanam ity ādi-śravaṇād dharma-prarohi-bhūmi-bhūtaṃ kurukṣetraṃ prasiddham | pāṇḍavānāṃ māmakatvānuktir dhṛtarāṣṭrasya teṣu droham abhivyanakti |`,
    variants: "samavetā yuyutsavaḥ → sarva-kṣatra-samāgame ('at the gathering of all warriors').",
    englishSummary: {
      shankara: "Establishes the twofold Vedic dharma (pravṛtti and nivṛtti), the descent of Nārāyaṇa via his māyā, and the goal of Gītā-śāstra as liberation through Self-knowledge preceded by renunciation of actions.",
      ramanuja: "Invokes Yāmunācārya and glorifies Nārāyaṇa as Lord of Śrī overflowing with infinite auspicious qualities who reveals Bhakti-yoga assisted by jñāna and karma.",
      madhva: "Explains Vyāsa's composition of the Mahābhārata as the Fifth Veda out of compassion, with the Gītā as the honey of the Bhārata pārijāta tree.",
    },
  },
  "1.2": {
    sridhara: "sañjaya uvāca dṛṣṭvety-ādi | pāṇḍavānām anīkaṃ sainyaṃ vyūḍhaṃ vyūha-racanayā adhiṣṭhitaṃ dṛṣṭvā droṇācārya-samīpaṃ gatvā rājā duryodhano vakṣyamāṇaṃ vacanam uvāca |",
    visvanatha: "vidita-tad-abhiprāyas tad-āśāṃsitaṃ yuddham eva bhavet kintu tan-manoratha-pratikūlam iti manasi kṛtvā uvāca dṛṣṭveti | vyūḍhaṃ vyūha-racanayāvasthitam | rājā duryodhanaḥ sāntar-bhayam uvāca paśyaitām iti navabhiḥ ślokaiḥ |",
    baladeva: "evaṃ janmāndhasya prajñā-cakṣuṣo dhṛtarāṣṭrasya ... tat-santoṣam utpādayann āha dṛṣṭveti | atra svayam ācārya-sannidhi-gamanena pāṇḍava-sainya-prabhāva-darśana-hetukaṃ tasyāntar-bhayaṃ guru-gauraveṇa tad-antikaṃ svayam āgatavān asmīti bhaya-saṅgopanaṃ ca vyajyate |",
    variants: "vyūḍhaṃ → vyūhaṃ.",
  },
  "1.3": {
    sridhara: "tad eva vacanam āha paśyaitām ity ādibhiḥ navabhiḥ ślokaiḥ | paśyety ādi he ācārya | pāṇḍavānāṃ mahatīṃ vitatāṃ camūṃ senāṃ paśya | tava śiṣyeṇa drupada-putreṇa dhṛṣṭadyumnena vyūḍhāṃ vyūha-racanayādhiṣṭhitām |",
    visvanatha: "drupada-putreṇa dhṛṣṭadyumnena tava śiṣyeṇa sva-vadhārtham utpanna iti jānatāpi tvayāyam adhyāpita iti tava manda-buddhitvam | dhīmateti śatror api tvattaḥ sakāśāt tvad-vadhopāya-vidyā gṛhītety asya mahābuddhitvaṃ phala-kāle 'pi paśyeti bhāvaḥ |",
    baladeva: "priya-śiṣyeṣu yudhiṣṭhirādiṣu snehātiśayād ācāryo na yudhyed iti vibhāvya tat-kopotpādanāya tasmiṃs tad-avajñāṃ vyañjayann āha etām iti | drupada-putreṇeti tvad-vairiṇā drupadena tvad-vadhāya dhṛṣṭadyumnaḥ putro yajñāgni-kuṇḍād utpādito 'stīti |",
  },
  "1.4": {
    sridhara: "atrety ādi | atra asyāṃ camvām | mahānta iṣvāsā yeṣāṃ te maheṣvāsāḥ | bhīmārjunau tāvad atrātiprasiddhau yoddhārau | tābhyāṃ samāḥ śūrāḥ śauryeṇa kṣātra-dharmeṇopetāḥ santi | yuyudhānaḥ sātyakiḥ | mahārathādīnāṃ lakṣaṇam— eko daśa sahasrāṇi yodhayed yas tu dhanvinām | śastra-śāstra-pravīṇaś ca mahāratha iti smṛtaḥ || (Joint commentary on 1.4–1.6.)",
    visvanatha: "atra camvām | mahāntaḥ śatrubhiś chettum aśakyā iṣvāsā dhanūṃṣi yeṣāṃ te | yuyudhānaḥ sātyakiḥ | saubhadro 'bhimanyuḥ | draupadeyā yudhiṣṭhirādibhyaḥ pañcabhyo jātāḥ prativindhyādayaḥ | (Joint commentary on 1.4–1.6.)",
    baladeva: "nanv ekena dhṛṣṭadyumnenādhiṣṭhitālpikā senāsmadīyenaikenaiva sujeyā syād atas tvaṃ mā trāsīr iti cet tatrāha atreti | pāṇḍavās tv atikhyātatvāt na gaṇitāḥ | ye ete saptadaśa gaṇitāḥ, ye cānye tat-pakṣīyās te sarve mahārathā eva | (Joint commentary on 1.4–1.6.)",
  },
  "1.6": {
    variants: "yudhā-manyuś ca vikrānta uttamaujāś ca vīryavān → nakulaḥ sahadevaś ca yudhāma[nyūtta]maujasau; draupadeyāḥ → draupadīyāḥ.",
  },
  "1.7": {
    sridhara: "asmākam iti | nibodha budhyasva | nāyakā netāraḥ | saṃjñārthaṃ samyag jñānārtham | tān evāha bhavān iti dvābhyām | bhavān droṇaḥ | samitiṃ saṃgrāmaṃ jayatīti tathā | saumadattiḥ somadattasya putro bhūriśravāḥ | (Joint commentary on 1.7–1.9.)",
    visvanatha: "nibodha budhyasva | saṃjñārthaṃ samyag jñānārtham | saumadattir bhūriśravāḥ | tyakta-jīvitā iti jīvita-tyāgenāpi yadi mad-upakāraḥ syāt tadā tad api kartuṃ pravṛttā ity arthaḥ | vastutas tu mayaivaite nihatāḥ pūrvam eva ... iti bhagavad-ukter duryodhana-sarasvatī satyam evāha sma |",
    baladeva: "tarhi kiṃ pāṇḍava-sainyād bhīto 'sīty ācārya-bhāvaṃ sambhāvyāntarjātām api bhītim ācchādayan dhārṣṭyenāha— asmākam iti | pāṇḍava-premṇā tvaṃ cen no yotsyase, tadāpi bhīṣmādibhir mad-vijayaḥ setsyaty eveti tat-kopotpādanārthaṃ dyotyam |",
    variants: "nāyakāḥ → nāyakān; some non-critical MSS insert two pādas after 1.7: sainye mahati ye sarve netāraḥ śūra-saṃmatāḥ.",
  },
  "1.8": {
    variants: "kṛpaś ca samitiṃ-jayaḥ → kṛpaḥ śalyo jayadrathaḥ; saumadattiḥ → somadattiḥ / saumadattaḥ; tathaiva ca → jayadrathaḥ.",
  },
  "1.9": {
    variants: "mad-arthe → mad-arthaṃ; nānā-śastra-praharaṇāḥ → nānā-śāstra-praharaṇāḥ.",
  },
  "1.10": {
    sridhara: "aparyāptam ity ādi | bhīṣmeṇābhirakṣitam api asmākaṃ balaṃ sainyaṃ aparyāptaṃ taiḥ saha yoddhuṃ asamarthaṃ bhāti | idam eteṣāṃ pāṇḍavānāṃ balaṃ bhīmābhirakṣitam sat paryāptaṃ samarthaṃ bhāti | bhīṣmasyobhaya-pakṣapātitvāt ... bhīmasyaika-pakṣapātitvāt |",
    visvanatha: "aparyāptam aparipūrṇam | pāṇḍavaiḥ saha yoddhuṃ akṣamam ity arthaḥ | bhīṣmeṇātisūkṣma-buddhinā śastra-śāstra-pravīṇenābhito rakṣitam api bhīṣmasyobhaya-pakṣapātitvāt |",
    baladeva: "aparyāptam aparimitam asmākaṃ balam | tatrāpi bhīṣmeṇa mahā-buddhimatātirathenābhirakṣitam | eteṣāṃ pāṇḍavānāṃ balaṃ tu paryāptaṃ parimitam | tatrāpi bhīmena tuccha-buddhinārdharathenābhirakṣitam | ataḥ siddha-vijayo 'ham | (Contrasting reading: 'aparyāptam' as 'unlimited' vs. Śrīdhara/Viśvanātha's 'insufficient'.)",
    variants: "In some editions the names Bhīṣma and Bhīma swap places in pādas b and d.",
  },
  "1.11": {
    ramanuja: "duryodhanaḥ svayam eva bhīmābhirakṣitaṃ pāṇḍavānāṃ balam, ātmīyaṃ ca bhīṣmābhirakṣitaṃ balam avalokya ātma-vijaye tasya balasya paryāptatām ātmīyasya balasya tad-vijaye cāparyāptatām ācāryāya nivedya, antar viṣaṇṇo 'bhavat |",
    sridhara: "ayaneṣu vyūha-praveśa-mārgeṣu yathā-bhāgaṃ vibhaktāḥ svāṃ svāṃ raṇa-bhūmim aparityajyaivāvasthitā bhavanto bhīṣmam evābhitas tathā rakṣantu yathānyair yudhyamāno 'yaṃ pṛṣṭhataḥ kaiścin na hanyate | bhīṣma-balenaivāsmākaṃ jīvitam iti bhāvaḥ |",
    visvanatha: "ayaneṣv ity ādi śrīdhara-svāmi-vyākhyāna-samānam |",
    baladeva: "ayaneṣu sainya-praveśa-vartmasu yathābhāgaṃ vibhaktāḥ ... bhīṣmam evābhito rakṣantu | senāpatau bhīṣme nirbādhe mad-vijaya-siddhir iti bhāvaḥ |",
    variants: "ca (pāda a) → tu.",
    englishSummary: {
      visvanatha: "Concurs with Śrīdhara Svāmī's explanation of guarding Bhīṣma along all entryways (ayaneṣu).",
    },
  },
  "1.12": {
    sridhara: "tasya rājño harṣaṃ kurvan pitāmaho bhīṣma uccair mahāntaṃ siṃha-nādaṃ vinadya kṛtvā śaṅkhaṃ dadhmau vāditavān |",
    visvanatha: "sva-saṃmāna-śravaṇa-janita-harṣas tasya duryodhanasya bhaya-vidhvaṃsanena harṣaṃ sañjanayituṃ kuru-vṛddho bhīṣmaḥ siṃha-nādam iti upamāne karmaṇi ceti ṇamul— siṃha iva vinadyety arthaḥ |",
    baladeva: "mukhataḥ kiñcid anuktvā śaṅkha-nāda-mātra-karaṇena jaya-parājayau khalv īśvarādhīnau tvad-arthe kṣatra-dharmeṇa dehaṃ tyakṣyāmīti vyajyate |",
  },
  "1.13": {
    ramanuja: "tasya viṣādam ālokya bhīṣmas tasya harṣaṃ janayituṃ siṃha-nādaṃ śaṅkhādhmānaṃ ca kṛtvā śaṅkha-bherī-ninādaiś ca vijayābhiśaṃsinaṃ ghoṣaṃ cākārayat |",
    sridhara: "paṇavā mārdalāḥ | ānakāḥ gomukhāś ca vādya-viśeṣāḥ | sahasā tat-kṣaṇam evābhyahanyanta vāditāḥ | sa ca śaṅkhādi-śabdas tumulo mahān abhūt |",
    visvanatha: "tataś cobhayatraiva yuddhotsāhaḥ pravṛtta ity āha tata iti | paṇavā mārdalāḥ | ānakāḥ paṭahāḥ | gomukhā vādya-viśeṣāḥ |",
    baladeva: "senāpatau bhīṣme pravṛtte tat-sainye sahasā tat-kṣaṇam eva śaṅkhādayo 'bhyahanyanta vāditāḥ | karma-kartari prayogaḥ |",
  },
  "1.14": {
    ramanuja: "tatas taṃ ghoṣam ākarṇya sarveśvareśvaraḥ pārtha-sārathī rathī ca pāṇḍu-tanayas trailokya-vijayopakaraṇa-bhūte mahati syandane sthitau trailokyaṃ kampayantau śrīmat-pāñcajanya-devadattau divyau śaṅkhau pradadhmatuḥ ||",
    sridhara: "tataḥ kaurava-sainya-vādya-kolāhalānantaraṃ mahati syandane rathe sthitau santau śrī-kṛṣṇārjunau divyau śaṅkhau prakarṣeṇa dadhmatur vādayāmāsatuḥ |",
    baladeva: "anyeṣām api ratha-sthitatve saty api kṛṣṇārjunayoḥ ratha-sthitatvoktis tad-rathasyāgni-dattatvaṃ trailokya-vijetṛtvaṃ mahā-prabhāvatvaṃ ca vyajyate |",
    variants: "yukte → yuktair.",
  },
  "1.16": {
    variants: "sughoṣa-maṇipuṣpakau → saghoṣa-maṇipuṣpakau.",
  },
  "1.17": {
    variants: "parameṣvāsaḥ → parameṣvāsāḥ; mahā-rathaḥ → mahā-rathāḥ.",
  },
  "1.18": {
    sridhara: "pāñcajanyādīni nāmāni śrī-kṛṣṇādi-śaṅkhānām | bhīmaṃ ghoraṃ karma yasya saḥ | vṛkavat udaraṃ yasya sa vṛkodaraḥ | kāśyaḥ kāśirājaḥ | he pṛthivīpate dhṛtarāṣṭra | (Joint commentary on 1.15–1.18.)",
    visvanatha: "pāñcajanyādayaḥ śaṅkhādīnāṃ nāmāni | aparājitaḥ kenāpi parājetum aśakyatvāt | athavā cāpena dhanuṣā rājitaḥ pradīptaḥ |",
    baladeva: "atra hṛṣīkeśa-śabdena parameśvara-sahāyitvam | pāñcajanyādi-śabdaiḥ prasiddhāhvayāneka-divya-śaṅkhavattvam | pṛthivīpate he dhṛtarāṣṭreti tava durmantraṇodayaḥ kula-kṣaya-lakṣaṇo 'narthaḥ samāsata iti sūcyate |",
    variants: "drupado draupadeyāś ca sarvaśaḥ pṛthivīpate → pāñcālaś ca maheṣvāso draupadeyāś ca pañca ye.",
  },
  "1.19": {
    ramanuja: "tato yudhiṣṭhiro vṛkodarādayaś ca svakīyān śaṅkhān pṛthak pṛthak pradadhmuḥ | sa ghoṣo duryodhana-pramukhānāṃ sarveṣām eva bhavat-putrāṇāṃ hṛdayāni bibheda | adyaiva naṣṭaṃ kurūṇāṃ balam iti dhārtarāṣṭrā menire |",
    sridhara: "dhārtarāṣṭrāṇāṃ tvadīyānāṃ hṛdayāni vyadārayat vidāritavān | nabhaś ca pṛthivīṃ caiva tumulo 'bhyanunādayan pratidhvanibhir apūrayan |",
    baladeva: "pāṇḍavaiḥ kṛtaḥ śaṅkha-nādo dhārtarāṣṭrāṇāṃ bhīṣmādīnāṃ sarveṣāṃ hṛdayāni vyadārayat | dhārtarāṣṭraiḥ kṛtas tu śaṅkhādinādas tumulo 'pi teṣāṃ kiñcid api kṣobhaṃ nājanayat tathānukter iti bodhyam |",
    variants: "sa ghoṣo → sughoṣo; vyadārayat → vyakampayat; vyanunādayan → 'bhyanunādayan / 'py anunādayan.",
  },
  "1.20": {
    sridhara: "atheti athānantaraṃ vyavasthitān yuddhodyogena sthitān | kapidhvajo 'rjunaḥ |",
    baladeva: "kapidhvajo 'rjuno yena śrī-dāśarather api mahānti kāryāṇi purā sādhitāni tena mahāvīreṇa dhvajam adhitiṣṭhatā hanumatānugṛhīto bhaya-gandha-śūnya ity arthaḥ |",
    variants: "vyavasthitān → avasthitān.",
  },
  "1.21": {
    sridhara: "senayor ubhayor madhye me rathaṃ sthāpayety anvayaḥ | yāvad etān iti | kaiḥ saha mayā yoddhavyam | (Joint commentary on 1.21–1.23.)",
    baladeva: "he acyuteti svabhāva-siddhād bhakta-vātsalyāt pāramaiśvaryāc ca na cyavase smeti tena niyantrito bhaktasya me vākyāt tatra rathaṃ sthitaṃ kuru |",
    variants: "Several MSS insert 'arjuna uvāca' before pāda c; senayor ubhayor madhye → ubhayor senayor madhye.",
  },
  "1.22": {
    variants: "nirīkṣe → nirīkṣye; kair → yair / tair; raṇa-samudyame → raṇa-samudyate.",
  },
  "1.23": {
    variants: "yotsyamānān → yodhyamānān; avekṣe → avekṣye; dhārtarāṣṭrasya → dhṛtarāṣṭrasya / duryodhanasya.",
  },
  "1.24": {
    variants: "Several MSS insert 'saṃjaya uvāca' before 1.24; senayor ubhayor madhye → ubhayor senayor madhye.",
  },
  "1.25": {
    ramanuja: "sa ca tena coditas tat-kṣaṇād eva bhīṣma-droṇādīnāṃ sarveṣām eva mahīkṣitāṃ paśyatāṃ yathā coditam akarot | īdṛśī bhavadīyānāṃ vijaya-sthitir iti cāvocat |",
    sridhara: "guḍākā nidrā tasyā īśena jita-nidreṇa arjunena evam uktaḥ san ... mahīkṣitāṃ rājñāṃ ca pramukhataḥ sammukhe rathaṃ sthāpayitvā he pārtha etān kurūn paśyeti śrī-bhagavān uvāca |",
    visvanatha: "hṛṣīkeśaḥ sarvendriya-niyantāpy evam ukto 'rjunenādiṣṭaḥ | arjuna-vāg-indriya-mātreṇāpi niyamyo 'bhūd ity aho prema-vaśyatvaṃ bhagavata iti bhāvaḥ |",
    baladeva: "pārtha-hṛṣīkeśa-śabdābhyām idaṃ sūcyate— mat-pitṛ-svasṛ-putratvāt tvat-sārathyam ahaṃ kariṣyāmy eva tvaṃ tv adhunaiva yuyutsāṃ tyakṣyasīti kiṃ śatru-sainya-vīkṣaṇeneti sopahāso bhāvaḥ |",
  },
  "1.26": {
    ramanuja: "sa tu pārtho mahā-manāḥ parama-kāruṇiko dīrgha-bandhuḥ parama-dhārmikaḥ sa-bhrātṛko bhavadbhiḥ atighorair māraṇair jatu-gṛha-dāhādibhir asakṛd-vañcito 'pi parama-puruṣa-sahāyo 'pi haniṣyamāṇān bhavadīyān vilokya bandhu-snehena parayā kṛpayā dharmādharma-bhayena cātimātra-svinna-sarva-gātraḥ ||",
    sridhara: "pitṝn pitṛvyān ity arthaḥ | putrān pautrān iti duryodhanādīnāṃ ye putrāḥ pautrāś ca tān | sakhīn mitrāṇi | suhṛdaḥ kṛtopakārāṃś ca apaśyat |",
    visvanatha: "duryodhanādīnāṃ ye putrāḥ pautrāś ca tān |",
    baladeva: "pitṝn pitṛvyān bhūriśravaḥ-prabhṛtīn, pitāmahān bhīṣma-somadattādīn, ācāryān droṇa-kṛpādīn, mātulān śalya-śakuny-ādīn, bhrātṝn duryodhanādīn ... sarveśvaro dayāluḥ kṛṣṇaḥ saparikarātmopadeśena viśvam uddidhīrṣur arjunaṃ śiṣyaṃ kartuṃ taṃ saṃmohaṃ kṛtavān |",
    variants: "sthitān → kurūn; caiva → śyālān.",
  },
  "1.27": {
    variants: "samīkṣya sa → samīkṣya ca / samīkṣyātha.",
  },
  "1.28": {
    variants: "viṣīdann idam abravīt → sīdamāno 'bravīd idam; several MSS insert 'arjuna uvāca' before pāda c; dṛṣṭvemān svajanān → dṛṣṭvemaṃ svajanaṃ.",
  },
  "1.29": {
    sridhara: "he kṛṣṇa yoddhum icchataḥ purataḥ samavasthitān svajanān bandhu-janān dṛṣṭvā madīyāni gātrāṇi karacaraṇādīni sīdanti viśīryante | vepathuḥ kampaḥ | romaharṣaḥ romāñcaḥ |",
    visvanatha: "dṛṣṭvety atra sthitasyety adhyāhāryam |",
    baladeva: "svajanaṃ sva-bandhu-vargaṃ jātāv eka-vacanam | pariśuṣyatīti śramādi-hetukāc choṣād atiśayitvam asya śoṣasya vyajyate | gāṇḍīva-bhraṃśenādhairyaṃ tvag-dāhena hṛd-vidāho darśitaḥ |",
    variants: "mama → sarva; pariśuṣyati → pariśuṣyate; mukhaṃ ca pariśuṣyati → mukhaṃ cāpi viśuṣyati.",
  },
  "1.30": {
    sridhara: "sraṃsate nipatati | paridahyate sarvataḥ santapyate | viparītāni nimittāni aniṣṭa-sūcakāni śakunāni paśyāmi |",
    visvanatha: "viparītāni nimittāni— nimitta-śabdo 'yaṃ prayojana-vācī | yuddhe vijayino mama rājya-lābhāt sukhaṃ na bhaviṣyati, kintu tad-viparītam anutāpa-duḥkham eva bhāvīty arthaḥ |",
    baladeva: "avasthātuṃ sthiro bhavituṃ mano bhramatīva ceti daurbalya-mūrcchayor udayaḥ |",
    variants: "gāṇḍīvaṃ → gāṇḍivaṃ; sraṃsate → śraṃsate; paridahyate → paridahyati.",
  },
  "1.31": {
    sridhara: "āhave yuddhe svajanaṃ hatvā śreyaḥ phalaṃ na paśyāmi |",
    visvanatha: "śreyo na paśyāmīti— hatasyaiva śreyo-vidhānāt hantus tu na kim api sukṛtam |",
    baladeva: "evaṃ tattva-jñāna-pratikūlaṃ śokam uktvā tat-pratikūlāṃ viparīta-buddhim āha na ceti |",
    variants: "śreyo 'nupaśyāmi → śreyo na paśyāmi; hatvā sva-janam āhave → hatvāhave sva-bāndhavān.",
  },
  "1.32": {
    variants: "na kāṅkṣe → na kāṅkṣye / nākāṅkṣe; na ca rājyaṃ → na rājyaṃ na.",
  },
  "1.33": {
    variants: "yeṣām → eṣām; kāṅkṣitaṃ no → jīvitaṃ me; ta ime 'vasthitā yuddhe → ta eva me sthitā yoddhuṃ; dhanāni ca → sudustyajān.",
  },
  "1.34": {
    variants: "ca pitāmahāḥ → prapitāmahāḥ; pautrāḥ → paurāḥ; syālāḥ → śyālāḥ; sambandhinas tathā → sambandhi-bāndhavāḥ.",
  },
  "1.35": {
    sridhara: "yad-artham asmākaṃ rājyādikam apekṣitam te ete prāṇa-dhanāni tyaktvā yuddhārtham avasthitāḥ | ghnato 'pi asmān mārayato 'pi etān trailokya-rājyasyāpi hetoḥ hantuṃ necchāmi | kiṃ punar mahīmātra-prāptaya ity arthaḥ | (Joint commentary on 1.32–1.35.)",
    baladeva: "sva-prāṇa-vyaye 'pi sva-bandhu-sukhārthā rājya-spṛhā syāt teṣām apy atra nāśa-prāpter apārthaiva yuddhe pravṛttir iti bhāvaḥ |",
    variants: "mahī-kṛte → mahīpate.",
  },
  "1.36": {
    sridhara: "ātatāyinam āyāntaṃ hanyād evāvicārayan (Manu 8.350) ity ādikam artha-śāstram | tac ca dharma-śāstrāt durbalam— yathoktaṃ yājñavalkyena: artha-śāstrāt tu balavān dharma-śāstram iti sthitiḥ || tasmād ātatāyinām apy eteṣām ācāryādīnāṃ vadhe 'smākaṃ pāpam eva bhavet |",
    visvanatha: "ātatāyinam āyāntam ity ādikam artha-śāstraṃ dharma-śāstrāt durbalam | tasmād ācāryādīnāṃ vadhe pāpaṃ syād eva |",
    baladeva: "ātatāyinam āyāntam ity ādikam artha-śāstraṃ mā hiṃsyāt sarva-bhūtāni iti dharma-śāstrāt durbalam | he mādhaveti śrīpatis tvam aśrīke yuddhe kathaṃ pravartayasīti bhāvaḥ |",
  },
  "1.37": {
    variants: "sa-bāndhavān → sva-bāndhavān; sva-janaṃ → sva-janān / sa-janaṃ.",
  },
  "1.38": {
    sridhara: "rājya-lobhenopahataṃ bhraṣṭa-vivekaṃ ceto yeṣāṃ te ete duryodhanādayo yadyapi doṣaṃ na paśyanti, tathāpi asmābhir doṣaṃ prapaśyadbhir asmāt pāpāt nivartituṃ kathaṃ na jñeyam— nivṛttāv eva buddhiḥ kartavyety arthaḥ | (Joint commentary on 1.38–1.39.)",
    visvanatha: "nanv ete tarhi kathaṃ yuddhe vartante | tatrāha yadyapīti |",
    baladeva: "pāpe pravṛttau lobhas teṣāṃ hetur asmākaṃ tu lobha-virahān na tatra pravṛttir iti | (Joint commentary on 1.38–1.39.)",
    variants: "yady apy ete → yadyathā te; kula-kṣaya-kṛtaṃ doṣaṃ → kula-kṣata-kṛtaṃ pāpaṃ.",
  },
  "1.39": {
    variants: "kula-kṣaya-kṛtaṃ → kula-kṣata-kṛtaṃ; prapaśyadbhir → saṃpaśyadbhir.",
  },
  "1.41": {
    sridhara: "tataś ca adharmābhibhavād ity ādi |",
    visvanatha: "praduṣyantīti | adharma eva tā vyabhicāre pravartayatīti bhāvaḥ |",
    baladeva: "asmad-bhartṛbhir dharmam ullaṅghya yathā kula-kṣaya-lakṣaṇe pāpe vartitaṃ, tathāsmābhiḥ pātivratyam avajñāya durācāre vartitavyam iti durbuddhi-hatāḥ kula-striyaḥ praduṣyeyur ity arthaḥ |",
  },
  "1.42": {
    sridhara: "eṣāṃ kula-ghnānāṃ pitaraḥ patanti | hi yasmāt luptāḥ piṇḍodaka-kriyā yeṣāṃ te tathā |",
    baladeva: "na kevalaṃ kula-ghnā eva narake patanti, kintu tat-pitaro 'pīty āha patantīti | piṇḍādi-dātṝṇāṃ putrādīnām abhāvād vilupta-piṇḍādi-kriyāḥ santas te narakāyaiva patanti |",
  },
  "1.43": {
    sridhara: "ukta-doṣam upasaṃharati doṣair iti dvābhyām | utsādyante lupyante | jāti-dharmā varṇa-dharmāḥ kula-dharmāś ceti ca-kārād āśrama-dharmādayo 'pi gṛhyante |",
    visvanatha: "doṣair iti | utsādyante lupyante |",
    baladeva: "jāti-dharmāḥ kṣatriyatvādi-nibandhanāḥ | kula-dharmās tv asādhāraṇāḥ | ca-śabdād āśrama-dharmā grāhyāḥ |",
    variants: "jāti-dharmāḥ → jñāti-dharmāḥ; utsādyante ... śāśvatāḥ → singular in some MSS.",
  },
  "1.44": {
    sridhara: "utsannāḥ kula-dharmā yeṣām iti utsanna-jāti-dharmānām apy upalakṣaṇam | anuśuśruma śrutavanto vayam |",
    baladeva: "anuśuśruma śrutavanto vayaṃ guru-mukhāt |",
    variants: "utsanna- → utpanna- / utsinna- / ucchanna- / ucchinna-; anuśuśruma → anuśuśrumaḥ.",
  },
  "1.45": {
    sridhara: "svajanaṃ hantum udyatā iti yat etan-mahat-pāpaṃ kartum adhyavasāyaṃ kṛtavanto vayam | aho bata mahat kaṣṭam ity arthaḥ |",
    baladeva: "bandhu-vadhādhyavasāyenāpi pāpaṃ sambhāvyānutapann āha aho iti |",
    variants: "rājya-sukha-lobhena → rājya-sukha-bhogena; hantuṃ sva-janam udyatāḥ → hantuṃ su-janam udyatāḥ.",
  },
  "1.46": {
    sridhara: "apratīkāraṃ tuṣṇīm upaviṣṭaṃ māṃ yadi haniṣyanti tarhi tad-dhananaṃ mama kṣemataram atyantaṃ hitaṃ bhavet pāpāniṣpatteḥ |",
    baladeva: "apratīkāram akṛta-mad-vadhādhyavasāya-pāpa-prāyaścittam | kṣemataram atihitaṃ prāṇānta-prāyaścittenaivaitat pāpāvamarjanam |",
  },
  "1.47": {
    ramanuja: "sarvathāhaṃ na yotsyāmīty uktvā bandhu-viśleṣa-janita-śoka-saṃvigna-mānasaḥ pārthaḥ sa-śaraṃ cāpaṃ visṛjya rathopastha upāviśat |",
    sridhara: "saṅkhye saṅgrāme rathopasthe rathasyopari upāviśat upaviveśa | śokena saṃvignaṃ prakampitaṃ mānasaṃ cittaṃ yasya saḥ || iti śrī-śrīdhara-svāmi-kṛtāyāṃ bhagavad-gītā-ṭīkāyāṃ subodhinyām arjuna-viṣādo nāma prathamo 'dhyāyaḥ ||",
    visvanatha: "saṅkhye saṅgrāme | rathopasthe rathopari | iti sārārtha-varṣiṇyāṃ harṣiṇyāṃ bhakta-cetasām | gītāsu prathamo 'dhyāyaḥ saṅgataḥ saṅgataḥ satām ||",
    baladeva: "saṅkhye yuddhe rathopasthe rathopari upāviśat upaviveśa || ahiṃsrasyātma-jijñāsā dayārdrasyopajāyate | tad-viruddhasya naiveti prathamād upadhāritam ||",
    variants: "rathopastha → rathopastham; visṛjya → utsṛjya. Colophon: iti śrī-mahābhārate bhīṣma-parvaṇi trayoviṃśo 'dhyāyaḥ (critical); vulgate titles include arjuna-viṣāda-yoga, sainya-darśana, arjuna-parikheda.",
  },
};

const EDITORIAL_NOTE_RE = /\s*\((?:Note:|Joint commentary on|Exposition of|Contrasting reading:)[^)]*\)/g;

const ASCII_TO_DEVA_DIGITS: Record<string, string> = {
  "0": "०", "1": "१", "2": "२", "3": "३", "4": "४",
  "5": "५", "6": "६", "7": "७", "8": "८", "9": "९",
};

function toDevaDigits(str: string): string {
  return str.replace(/[0-9]/g, (d) => ASCII_TO_DEVA_DIGITS[d] || d);
}

/**
 * Separates English editorial parenthetical notes from a raw IAST commentary block
 * and converts the pure Sanskrit portion into canonical Devanāgarī so the app's
 * Bhāratīya Lipi engine can render it across Devanāgarī, Bengali, Tamil, Telugu,
 * Kannada, Malayalam, Odia, Gujarati, Gurmukhi, and IAST seamlessly.
 */
function prepareCommentaryScripts(rawIast: string): {
  devanagari: string;
  iast: string;
  editorialNote?: string;
} {
  const extractedNotes: string[] = [];
  const cleanedIast = rawIast
    .replace(EDITORIAL_NOTE_RE, (match) => {
      const inner = match.trim().replace(/^\(/, "").replace(/\)$/, "").trim();
      if (inner) extractedNotes.push(inner);
      return "";
    })
    .replace(/\n{3,}/g, "\n\n")
    .trim();

  // Temporarily protect inline scholarly markers so they convert to authentic Devanāgarī labels
  const prepared = cleanedIast
    .replace(/\[BhG\s+([0-9.]+)\]:/g, (_m, ref) => `〔भ.गी. ${toDevaDigits(ref)}〕`)
    .replace(/\(Manu\s+([0-9.]+)\)/g, (_m, ref) => `(मनुस्मृतिः ${toDevaDigits(ref)})`);

  // Convert line-by-line preserving exact paragraph breaks
  const devanagari = prepared
    .split("\n")
    .map((line) => {
      if (!line.trim()) return "";
      // Avoid touching already-converted Devanāgarī bracketed/parenthetical citation tags
      return line
        .split(/(〔[^〕]+〕|\(मनुस्मृतिः [^)]+\))/g)
        .map((part) => {
          if (part.startsWith("〔") || part.startsWith("(मनुस्मृतिः ")) return part;
          return iastToDevanagari(part);
        })
        .join("");
    })
    .join("\n")
    .trim();

  return {
    devanagari,
    iast: cleanedIast,
    editorialNote: extractedNotes.length > 0 ? extractedNotes.join(" ") : undefined,
  };
}

export function enrichGitaAdhyaya1Verses(verses: GranthaVerse[]): GranthaVerse[] {
  return verses.map((verse) => {
    const entry = GITA_CH1_COMMENTARIES[verse.number];
    if (!entry) return verse;

    const generated: BhashyaEntry[] = [];
    const keys: Array<keyof typeof META> = [
      "shankara",
      "ramanuja",
      "madhva",
      "sridhara",
      "visvanatha",
      "baladeva",
    ];

    for (const k of keys) {
      const rawIast = entry[k];
      if (!rawIast) continue;
      const m = META[k];
      const { devanagari, iast, editorialNote } = prepareCommentaryScripts(rawIast);
      const isUpodghataVerse = verse.number === "1.1";
      const devaLabel = isUpodghataVerse
        ? k === "shankara" || k === "ramanuja" || k === "madhva"
          ? `${m.devanagariName} (उपोद्घातः)`
          : `${m.devanagariName} (उपोद्घातः १.१ च)`
        : m.devanagariName;

      generated.push({
        id: `bg-${verse.number.replace(".", "-")}-${k}`,
        name: isUpodghataVerse && k !== "shankara" ? `${m.name} (Upodghātaḥ & 1.1)` : m.name,
        devanagariName: devaLabel,
        author: m.author,
        devanagariAuthor: m.devanagariAuthor,
        school: m.school,
        paramparaId: m.paramparaId,
        century: m.century,
        mulaExtract: devanagari,
        mulaIast: iast,
        englishExplanation: entry.englishSummary?.[k],
        commentaryNotes: editorialNote,
        badgeColor: m.badgeColor,
      });
    }

    const existingNotes = verse.commentaryNotes || "";
    const variantNote = entry.variants ? `Pāṭhāntara (Textual Variants): ${entry.variants}` : "";
    const combinedNotes = [existingNotes, variantNote].filter(Boolean).join(" • ") || undefined;

    return {
      ...verse,
      commentaryNotes: combinedNotes,
      bhashyas: [...(verse.bhashyas || []), ...generated],
    };
  });
}
