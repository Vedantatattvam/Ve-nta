import { GranthaVerse } from "./types";

/**
 * Critical apparatus (Pāṭhāntara textual variants, Sanskrit compound vigrahas,
 * and Mahābhārata/vulgate chapter colophon) for Bhagavad Gītā Adhyāya 2 (2.1–2.72).
 * Source notes cleaned of boilerplate, stray Polish glosses, and scraping artifacts.
 */
export interface Gita2ApparatusEntry {
  variants?: string;
  compounds?: string;
  colophon?: string;
}

export const GITA_ADHYAYA_2_APPARATUS: Record<string, Gita2ApparatusEntry> = {
  "2.1": {
    "compounds": "aśru-pūrṇākulekṣaṇam (BV: yasyāśrubhiḥ pūrṇa ākula īkṣaṇe stas tam)",
    "variants": "aśru-pūrṇākulekṣaṇaṃ → aśru-pūrṇa-mukhekṣaṇaṃ (to one with eyes and face full of tears); viṣīdantam → sīdamānam (to one sunk into grief)"
  },
  "2.2": {
    "compounds": "śrī-bhagavān (TP: śriyā yukto bhagavān iti); anārya-juṣṭam (TP: anāryair juṣṭam iti); akīrti-karam (TP: akīrtiṁ karam iti)",
    "variants": "tvā → tvāṃ (to you)"
  },
  "2.3": {
    "compounds": "hṛdaya-daurbalyam (TP: hṛdayasya daurbalyam iti)",
    "variants": "klaibyaṃ mā sma gamaḥ → mā klaibyaṃ gaccha kaunteya (O son of Kuntī, do not go into weakness)"
  },
  "2.4": {
    "compounds": "pūjārhau (TP: pūjāyām arhāv iti); ari-sūdana (TP: arīṇām sūdana iti)"
  },
  "2.5": {
    "compounds": "mahānubhāvān (BV: yeṣāṁ mahān anubhāvaḥ santi tān); artha-kāmān (BV: yeṣām arthānāṁ kāmo'sti tān); rudhira-pradigdhān (TP: rudhireṇa pradigdhān iti)",
    "variants": "śreyo bhoktuṁ → śreyaś cartuṁ / śreyas karaṁ / śreyo bhuktaṁ (better to practice / better acting / better food); bhaikṣam → bhaikṣyam (that which is to be begged); hatvārtha-kāmāṁs tu → hatvārtha-kāmāṁś ca / hatvārtha-kāmyāṁs tu (and after killing those desiring wealth / but after destroying the desired wealth); hatvārtha-kāmāṁs tu gurūn ihaiva → na tvārtha-kāmaṁs tu gurūn nihatya (after not killing the masters desiring wealth); bhuñjīya → bhuṁjīta (he would enjoy); rudhira-pradigdhān → rudhira-pradagdhān (destroyed by blood)"
  },
  "2.6": {
    "variants": "na caitad vidmaḥ → naitad vidmaḥ / naitad viduḥ (this we do not know / this they do not know); te'vasthitāḥ → te naḥ sthitāḥ / tenāsthitāḥ (they standing in front of us / therefore standing); pramukhe dhārtarāṣṭrāḥ → praty-anīkeṣu yodhāḥ (warriors int he opposite ranks)"
  },
  "2.7": {
    "compounds": "kārpaṇya-doṣopahata-svabhāvaḥ (BV: yasya kārpaṇyasya doṣenopahataḥ svabhāvo'sti saḥ); dharma-saṁmūḍha-cetāḥ (BV: yasya dharme sammūḍhaṁ ceto'sti saḥ)",
    "variants": "tvā → tvaṃ (you); tvāṃ → tvaṃ (you)"
  },
  "2.8": {
    "variants": "yat → yaḥ (that which)"
  },
  "2.9": {
    "compounds": "govindam (BV: yo gā vindati tam)",
    "variants": "paraṁtapa → paraṁtapaḥ (the slayer of enemies); na yotsya iti → na yotsyāmīti (I will not fight); tūṣṇīm → tūṣṇī (silent)"
  },
  "2.10": {
    "variants": "senayor ubhayor madhye → ubhayoḥ senayor madhye (in the middle of the two armies); viṣīdantam → sīdamānam (to one sunk into grief)"
  },
  "2.11": {
    "compounds": "śrī-bhagavān (TP: śriyā yukto bhagavān iti); prajñā-vādān (TP: prajñāyā vādān iti); gatāsūn (BV: yeṣām asavo gatāḥ santi tān); agatāsūn (BV: yeṣām asavo'gatāḥ santi tān)",
    "variants": "anvaśocas tvaṁ → anuśocaṁs tvaṁ / anvaśocyas tvaṁ / avaśocas tvaṁ (you are grieving / is being grieved, you… / you lament); prajñā-vādāṁś ca bhāṣase → prājñavan nābhibhāṣase / prajñāvān nābhibhāṣase (having knowledge you do not speak…). Non-critical additional verse after 2.11: tvaṁ mānuṣyeṇopahatāntarātmā viṣāda-mohābhibhavād visaṁjñaḥ kṛpā-gṛhītaḥ samavekṣya bandhūn abhiprapannān mukham antakasya You, whose inner nature is rendered helpless by humanity, are unconscious because of the grief and bewilderment, grasped by the pity after seeing your relatives, who got close to the lips of death."
  },
  "2.12": {
    "compounds": "janādhipāḥ (TP: janānām adhipā iti)",
    "variants": "na tv evāhaṁ → na hy evāhaṁ / na evāhaṁ / na tv enāhaṁ (certainly indeed not me / certainly not me / but not this me); neme → nāmī (named, bent); caiva → caivaṁ (and thus); vayam ataḥ → vayam itaḥ (we from here)"
  },
  "2.13": {
    "compounds": "dehāntara-prāptiḥ (TP: dehasya antarasya prāptir iti)",
    "variants": "dhīras → vīras (heroic)"
  },
  "2.14": {
    "compounds": "mātrā-sparśāḥ (TP: mātrāṇāṁ sparśā iti)"
  },
  "2.15": {
    "compounds": "puruṣa-rṣabha (KD: puruṣo ṛṣabha iva); sama-duḥkha-sukham (BV: yasya duḥkhaṁ ca sukhaṁ ca same stas tam)",
    "variants": "puruṣaṁ puruṣa-rṣabha → puruṣāḥ puruṣa-rṣabha (people, O bull among men); sama-duḥkha-sukhaṁ → sama-sukhaṁ-duḥkha (equally treating pleasure and distress); dhīraṁ → dhīrāḥ (they wise); kalpate → kaṁpate (he trembles)"
  },
  "2.16": {
    "compounds": "tattva-darśibhiḥ (TP: tattvaṁ darśibhiḥ iti)",
    "variants": "vidyate bhāvo → vidyate'bhāvo (there is non-existence); ubhayor api → ubhayor aṁtaraṁ (inside of the two); tattva-darśibhiḥ → vastu-darśibhiḥ (by the seers of things)"
  },
  "2.17": {
    "variants": "kaś-cit → kiṃ-cit (something); arhati → arhasi (you are able)"
  },
  "2.18": {
    "variants": "anāśino → vināśino (destructible); anāśino'prameyasya → vināśam avyayasyāsya (destruction of the unchangeable)"
  },
  "2.19": {
    "variants": "vetti → veda (he knows); vijānīto → vijānītau / vijānīte (he understands)"
  },
  "2.20": {
    "variants": "bhavitā → ‘bhavitā (not becoming; one who will not exist); vā na bhūyaḥ → vā kadā-cit / nāvabhūyaḥ (or whenever / not to become); śarīre → atīte (in the dead)"
  },
  "2.21": {
    "variants": "puruṣaḥ pārtha → puruṣa-vyāghra (O tiger among men); kaṁ → kim (what?); kaṁ ghātayati hanti kam → hanyate haṁti vā kathaṁ (in what way he is killed or kills?)"
  },
  "2.22": {
    "variants": "gṛhṇāti → saṃyāti (he attains)"
  },
  "2.23": {
    "variants": "kledayanty → kleśayanty (they torment)"
  },
  "2.24": {
    "compounds": "sarvagataḥ (TP: sarvatra gata iti)",
    "variants": "sarvagataḥ → satata-gaḥ / sarva-gata- / sarvatra-gaḥ (always moving / gone everywhere / going into everything)"
  },
  "2.25": {
    "variants": "tasmād evaṁ → tasmād enaṁ (therefore this); viditvainaṁ → viciṁtyainaṁ / viditveha (after thinking of this / after knowing here)"
  },
  "2.26": {
    "compounds": "mahā-bāho (BV: yasya bāhū mahāntau staḥ saḥ)",
    "variants": "cainaṃ → vainaṃ (or this); nainaṁ → naivaṁ (certainly not)"
  },
  "2.27": {
    "variants": "jātasya hi → jātasyaiva (just for the one who is born); dhruvo → dhruvaṁ (certainly av.); aparihārye'rthe → aparihāryarthe (whe the matter is unavoidable)"
  },
  "2.28": {
    "compounds": "avyaktādīni (BV: yeṣām ādir avyakto'sti tāni); vyakta-madhyāni (BV: yeṣāṁ madhyaṁ vyaktam asti tāni); avyakta-nidhanāni (BV: yeṣāṁ nidhanam avyaktam asti tāni)",
    "variants": "paridevanā → parivedanā (consideration)"
  },
  "2.29": {
    "variants": "tathaiva cānyaḥ → tathainam anyaḥ / tathaivam anyaḥ (thus him the other / thus indeed the other)"
  },
  "2.30": {
    "variants": "na tvaṃ śocitum → nānuśocitum / nātra śocitum (not to lament / here not to lament)"
  },
  "2.31": {
    "compounds": "sva-dharmam (TP: svasya dharmam iti)",
    "variants": "vikampitum → tvaṃ kampitum / prakampitum (you to shake / to shake); dharmyād dhi → dharmād dhi (indeed than the duty)"
  },
  "2.32": {
    "compounds": "svarga-dvāram (TP: svargasya dvāram iti)",
    "variants": "copapannaṃ → copanataṃ (and having led close); sukhinaḥ → sukṛtāt (because of the virtues)"
  },
  "2.33": {
    "compounds": "sva-dharmam (TP: svasya dharmam iti)",
    "variants": "tvam imaṃ dharmyaṃ → tvam imaṃ dharmaṃ / tvam dharmyaṃ imaṃ (you this law / you lawful this); sva-dharmaṁ → su-dharmaṁ / sva-dharmyam (right law / own lawful)"
  },
  "2.34": {
    "variants": "te'vyayām → te vyayām (your perishable); cākīrtir → sākīrtir (this infamy)"
  },
  "2.35": {
    "compounds": "mahā-rathāḥ (BV: yeṣāṁ rathā mahāntaḥ santi te)",
    "variants": "maṃsyante → manyaṃte (they think); tvāṁ → tvā (you); yeṣāṁ → eṣāṁ / keṣāṁ (of those / of whom?)"
  },
  "2.36": {
    "compounds": "avācya-vādān (TP: avācyān vādān iti)",
    "variants": "avācya-vādāṃś → avācya-vācāṃś (improper words); nindantas → viṁdaṁtas (finding)"
  },
  "2.37": {
    "compounds": "kṛta-niścayaḥ (BV: yena niścayaḥ kṛto'sti saḥ)",
    "variants": "prāpsyasi → prāpsyase (you will obtain); mahīm → bhuvam (space); kṛta-niścayaḥ → kṛta-niścayam (certainty)"
  },
  "2.38": {
    "compounds": "sukha-duḥkhe (DV: sukhaṁ ca duḥkhaṁ ceti); lābhālābhau (DV: lābhaṁ ca alābhaṁ ceti); jayājayau (DV: jayaṁ ca ajayaṁ ceti)",
    "variants": "yujyasva → yudhyasva (you must fight); naivaṁ → nainaṁ (not that)"
  },
  "2.39": {
    "compounds": "karma-bandham (TP: karmaṇo bandham iti)",
    "variants": "yayā → yathā (as)"
  },
  "2.40": {
    "compounds": "abhikrama-nāśaḥ (TP: abhikramasya karmaṇo nāśaḥ iti)",
    "variants": "nehābhikrama-nāśo → nehātikrama-nāśo (not here the loss in overcoming); vidyate → dṛśyate (is seen)"
  },
  "2.41": {
    "compounds": "kuru-nandana (TP: kurūṇāṁ nandaneti); bahu-śākhāḥ (BV: yāsāṁ bahvaḥ śākhāḥ santi tāḥ)",
    "variants": "vyavasāyātmikā → vyavasāyātmakā / vyavasāyātikā (whose essence is certainty); ekeha → ekaiva (one indeed)"
  },
  "2.42": {
    "compounds": "veda-vāda-ratāḥ (TP: vedānāṁ vāde ratā iti)",
    "variants": "avipaścitaḥ → vipaścitaḥ (those who are wise); veda-vāda-ratāḥ → veda-vāda-parāḥ (those who consider the speech of the Vedas the supreme)"
  },
  "2.43": {
    "compounds": "kāmātmānaḥ (BV: yeṣām ātmā kāmo'sti te); svarga-parāḥ (BV: yeṣāṁ svargaḥ paro'sti te); kriyā-viśeṣa-bahulāṁ (BV: yasyāḥ kriyā-viśeṣāṇāṁ bahulo'sti tāṁ); bhogaiśvarya-gatiṁ (TP: bhogasya caiśvaryasya ca gatim iti)",
    "variants": "janma-karma-phala-pradām → janma-karma-phalepsavaḥ / janma-karma-phala-pradāḥ (desiring to attain the birth and the results of action / giving the birth and the results of action); kriyā-viśeṣa-bahulāṁ → kriyā-viśeṣa-bahulā / kriyā-viśeṣa-bahulo (doing numerous peculiar rites); bhogaiśvarya-gatiṁ → bhogaiśvarya-gatīḥ / bhogaiśvarya-gatiḥ (those who obtain luxuries and power as a result)"
  },
  "2.44": {
    "compounds": "bhogaiśvarya-prasaktānām (TP: bhoga aiśvarye ca prasaktānām iti); apahṛta-cetasām (BV: yeṣāṁ ceto'pahṛtam asti teṣām)",
    "variants": "tayāpahṛta-cetasām → tathāpahṛta-cetasām / tayāpahata-cetasām / tayā ca hṛta-cetasām / tayāpakṛta-cetasām (thus of stolen minds / of minds hit by that / and of mind stolen by that / of minds made wrong by that); vyavasāyātmikā → vyavasāyātmakā (of fixed nature)"
  },
  "2.45": {
    "compounds": "traiguṇya-viṣayāḥ (BV: yeṣām trayāṇāṁ guṇānāṁ viṣayo'sti te); niryoga-kṣemaḥ (BV: yasya yogaḥ ca kṣemaḥ ca nāsti saḥ)",
    "variants": "traiguṇya-viṣayā → traiguṇyo viṣayā / traiguṇa-viṣayā / tri-guṇya-viṣayā (whose scope is the state of three guṇas / whose scope is the three guṇas); nistraiguṇyo → nistraiguṇye (in the state of lack of relation to the three guṇas); nirdvaṁdvo → nirdvaṁdve (in the lack of opposites); niryoga-kṣema → niryogaḥ kṣema (without gain, comfort); ātmavān → ātmanaḥ (of the self)"
  },
  "2.46": {
    "variants": "udapāne → udak-pāne (in a drink flowing north or upwards); vedeṣu → bhuteṣu (in creatures); brāhmaṇasya → brāhmaṇyasya (suitable for a brāhmaṇa, collection of brahmaṇas)"
  },
  "2.47": {
    "compounds": "karma-phala-hetuḥ (BV: yasya karmaṇaḥ phalānāṁ hetur asti saḥ)",
    "variants": "karmaṇy evādhikāras te → karmaṇy astv adhikāras te (in activity is your privilege)"
  },
  "2.48": {
    "compounds": "siddhy-asiddhyoḥ (DV: siddhyāṁ ca asiddhyāṁ ca iti)",
    "variants": "samatvaṁ → samarthaṁ (suitability, capability). Non-critical additional verse after 2.48: yasya sarve samārambhā nirāśīr-bandhanās tv iha tyāge yasya hutaṁ sarvaṁ sa tyāgī sa ca buddhimān But whose all undertakings in this world are devoid of desires and bonds, whose every oblation [is offered] in austerity, that one is an ascetic and a wise man."
  },
  "2.49": {
    "compounds": "buddhi-yogād (TP: buddhyā kṛtād yogād iti); phala-hetavaḥ (BV: yeṣāṁ phalānāṁ hetur asti te)",
    "variants": "hy avaraṁ → hy aparaṁ (indeed inferior); anviccha → anvicchan (seeking, desiring)"
  },
  "2.50": {
    "compounds": "buddhi-yuktaḥ (TP: buddhyā yukta iti); sukṛta-duṣkṛte (DV: sukṛtaṁ ca duṣkṛtaṁ ceti)",
    "variants": "buddhi-yukto → buddhyā yukto (yoked by intelligence); jahātīha → jahātīme (he abandons these two); yogaḥ karmasu → yoga-karmasu (in the activities of yoga)"
  },
  "2.51": {
    "compounds": "buddhi-yuktāḥ (TP: buddhyā yukta iti); janma-bandha-vinirmuktāḥ (TP: ye janmanām bandhād vinirmuktās te)",
    "variants": "buddhi-yuktā hi → buddhi-yuktātmā (whose self is yoked by intelligence); janma-bandha-vinirmuktāḥ → karma-bandha-vinirmuktāḥ (liberated from the bondage of action)"
  },
  "2.52": {
    "compounds": "moha-kalilam (TP: mohasya kalilam iti)",
    "variants": "vyatitariṣyati → vyavatariṣyati / vyvatariṣyasi / vyatitariṣyate / vyavakariṣyati (it will cross / you will cross / it will cross / it will scatter)"
  },
  "2.53": {
    "compounds": "śruti-viprati-pannā (TP: yā śrutibhir / śrutiṣu vipratipannā tā)",
    "variants": "yadā → yathā (as); niścalā → niścitā / niṣphalā / niścalaṁ (certain / without fruit / motionless [yoga]); avāpsyasi → avāpsyati (it will obain)"
  },
  "2.54": {
    "compounds": "sthita-prajñasya (BV: yasya prajñā sthitāsti tasya); sthita-dhīḥ (BV: yasya dhīḥ sthitāsti saḥ)",
    "variants": "sthita-prajñasya → sthira-prajñasya (of one whose wisdom is fixed); sthitadhīḥ → sthiradhīḥ (who has a fixed thought); prabhāṣeta → vibhāṣeta (he would speak); vrajeta → vrajec ca (and he would walk); kim āsīta vrajeta kim → samāseta vrajeta kāṁ (he would sit together, he would walk, what)"
  },
  "2.55": {
    "compounds": "śrī-bhagavān (TP: śriyā yukto bhagavān iti); mano-gatān (TP: manasi gatān iti); sthita-prajñaḥ (BV: yasya prajñā sthitāsti saḥ)",
    "variants": "śrī-bhagavān → śrī-kṛṣṇa / bhagavān (the glorious Kṛṣṇa / the Lord); mano-gatān → mano-harān (those which have stolen the mind); tuṣṭaḥ → tuṣṭiḥ (satisfaction); sthita-prajñas → sthira-prajñas / sthitaḥ prajñas (one who has fixed wisdom / steady, wise); tadocyate → tathocyate (thus it is called)"
  },
  "2.56": {
    "compounds": "anudvigna-manāḥ (BV: yasya mana udvigno nāsti saḥ); vigata-spṛhaḥ (BV: yasya spṛhā vigatāsti saḥ); sthita-dhīḥ (BV: yasya dhīḥ sthitāsti saḥ)",
    "variants": "sthitadhīr → sthiradhīr (who's thought is fixed)"
  },
  "2.57": {
    "compounds": "śubhāśubham (DV: śubhaṁ ca aśubhaṁ ceti)",
    "variants": "tasya prajñā pratiṣṭhitā → sthita-prajñas tadocyate (then he is called one with a steady wisdom)"
  },
  "2.58": {
    "compounds": "indriyārthebhyaḥ (TP: indriyāṇām arthebhya iti)",
    "variants": "‘ ṅgānīva → ‘ṅgāni ca (and limbs); sarvaśaḥ → sarvataḥ (everywhere); tasya prajñā pratiṣṭhitā → sthita-prajñas tadocyate (then he is called one with a steady wisdom)"
  },
  "2.59": {
    "variants": "rasa-varjaṃ → rasa-varjyaṃ (except the taste)"
  },
  "2.60": {
    "variants": "yatato hy api → yattasyapi hi / yatatopi hi / yatayo hyapi (indeed even of one who is endeavouring); puruṣasya → narasya tu (but of a person); puruṣasya vipaścitaḥ → puruṣasyāvipaścitaḥ (of a person who lacks thought)"
  },
  "2.61": {
    "variants": "saṁyamya → saṁgamya (after joining together); tāni sarvāṇi saṁyamya → tāni saṁyamya manasā (them with the mind after restraining); yukta → yata (restrained, controlled); mat-paraḥ → tat-paraḥ (devoted to that); tasya prajñā pratiṣṭhitā → sthita-prajñaḥ sa ucyate (he is called the one with fixed wisdom)"
  },
  "2.62": {
    "variants": "saṅgas teṣūpajāyate → saṅgas teṣv abhijāyate / saṅgas teṣv apajāyate (attachment to them is born); krodho'bhijāyate → krodho'pi jāyate (moreover anger arises)"
  },
  "2.63": {
    "compounds": "smṛti-vibhramaḥ (TP: smṛter vibhrama iti); smṛti-bhraṁśāt (TP: smṛter bhraṁśāt iti); buddhi-nāśaḥ (TP: buddher nāśa iti); buddhi-nāśāt (TP: buddher nāśād iti)",
    "variants": "smṛti-vibhramaḥ → vismṛti-bhramaḥ (confusion of forgetfulness); praṇaśyati → viṇaśyati (he perishes)"
  },
  "2.64": {
    "compounds": "rāga-dveṣa-viyuktaiḥ (TP: ye rāgena ca dveṣena ca viyukto'sti taiḥ); ātma-vaśyaiḥ (TP: ātmano vaśyair iti); vidheyātmā (BV: yasyātmā vidheyo'sti saḥ)",
    "variants": "rāga-dveṣa-viyuktas tu → rāga-dveṣa-vimuktais tu / rāga-dveṣa-vimuktas tu / rāga-dveṣa-viyuktaiś ca (but by these free from passion and hatred / but free from passion and hatred / and by these free from passion and hatred); viṣayān indriyaiś caran → viṣayāṇīndriyaiś caran (going with the senses to the objects)"
  },
  "2.65": {
    "compounds": "prasanna-cetasaḥ (BV: yasya cetas prasannam asti tasya)",
    "variants": "paryavatiṣṭhate → paryavatiṣṭhati (it becomes steady)"
  },
  "2.67": {
    "variants": "hi caratāṁ → vicaratāṁ (of those which are moving apart); harati → harate / harataṁ (it carries away)"
  },
  "2.68": {
    "compounds": "mahā-bāho (BV: yasya bāhū mahāntau staḥ saḥ); indriyārthebhyaḥ (TP: indriyāṇām arthebhya iti)",
    "variants": "sarvaśaḥ → sarvataḥ (from all, completely); tasya prajñā pratiṣṭhitā → sthita-prajñā ca sa smṛtā (he is known as the one with steady wisdom)"
  },
  "2.69": {
    "variants": "jāgarti → jāgrati (they are awake); yasyāṁ → tasyāṁ (in that); jāgrati → jāgarti / jāgraṁti (is awake / are awake); niśā → rātriḥ (night)"
  },
  "2.70": {
    "compounds": "acala-pratiṣṭham (BV: yasya pratiṣṭhācalāsti tam); kāma-kāmī (TP: kāmānāṁ kāmī)",
    "variants": "āpūryamāṇam → āpūrvamāṇam (which is primeval); acala-pratiṣṭhaṁ → acalaṁ pratiṣṭhaṁ / acala-pratiṣṭhitaṁ (unmoved, position / standing and unmoved)"
  },
  "2.71": {
    "variants": "niḥspṛhaḥ → nispṛhaḥ (without longings); sa śāntim → sa śāntam (he peace); adhigacchati → abhigacchati (he obtains)"
  },
  "2.72": {
    "compounds": "anta-kāle (TP: antasya kālaiti); brahma-nirvāṇam (TP: brahmaṇi nirvāṇam iti)",
    "variants": "brāhmī → brahmī (sacred); vimuhyati → vimuhyasi / vimucyati / na muhyati (you get bewildered / it liberates / he is not bewildered); anta-kāle'pi → anta-kāle tu (but at the time of death); brahma-nirvāṇam → brahma-niryāṇam (going away into brahman); ṛcchati → ṛcchasi / icchati / ṛcchatu (you reach / he wants / he should reach)",
    "colophon": "Colophon (Critical Edition): iti śrī-mahābhārate bhīṣma-parvaṇi caturviṁśo'dhyāyaḥ (\"Thus ends the twenty-fourth chapter in the Bhīṣma-parvan of the venerable Mahābhārata\"). Colophon (Vulgate / Śrīdhara Svāmī Subodhinī): iti śrī-mahābhārate śata-sāhasryāṁ saṁhitāyāṁ vaiyāsikyāṁ bhīṣma-parvaṇi śrīmad-bhagavad-gītāsūpaniṣatsu brahma-vidyāyāṁ yoga-śāstre śrī-kṛṣṇārjuna-saṁvāde sāṁkhya-yogo nāma dvitīyo'dhyāyaḥ (variant title: indriya-saṁyama-yogaḥ)."
  }
};

function formatApparatusNote(entry: Gita2ApparatusEntry): string {
  const parts: string[] = [];
  if (entry.compounds) {
    parts.push(`Samāsa (Compounds): ${entry.compounds}.`);
  }
  if (entry.variants) {
    parts.push(`Pāṭhāntara (Textual Variants): ${entry.variants}.`);
  }
  if (entry.colophon) {
    parts.push(entry.colophon);
  }
  return parts.join(" ");
}

export function enrichGitaAdhyaya2Verses(verses: GranthaVerse[]): GranthaVerse[] {
  return verses.map((verse) => {
    const app = GITA_ADHYAYA_2_APPARATUS[verse.number];
    if (!app) return verse;
    const note = formatApparatusNote(app);
    if (!note) return verse;
    const combined = verse.commentaryNotes
      ? `${verse.commentaryNotes} ${note}`
      : note;
    return {
      ...verse,
      commentaryNotes: combined
    };
  });
}
