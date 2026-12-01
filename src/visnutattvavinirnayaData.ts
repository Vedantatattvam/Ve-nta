import { TextEntry } from "./types";
import { VISNUTATTVAVINIRNAYA_P1_PART1_VERSES } from "./visnutattvavinirnayaPariccheda1Part1Data";
import { VISNUTATTVAVINIRNAYA_P1_PART2_VERSES } from "./visnutattvavinirnayaPariccheda1Part2Data";
import { VISNUTATTVAVINIRNAYA_P1_PART3_VERSES } from "./visnutattvavinirnayaPariccheda1Part3Data";
import {
  VISNUTATTVAVINIRNAYA_P2_VERSES,
  VISNUTATTVAVINIRNAYA_P3_VERSES,
} from "./visnutattvavinirnayaPariccheda2And3Data";

export const VISNUTATTVAVINIRNAYA_GRANTHA: TextEntry = {
  id: "visnutattvavinirnaya",
  title: "Viṣṇutattvavinirṇaya",
  transliteratedTitle: "Viṣṇutattvavinirṇayaḥ (विष्णुतत्त्वविनिर्णयः)",
  author: "Śrī Madhvācārya (Ānandatīrtha)",
  century: "13th Century CE",
  school: "Dvaita (Absolute Dualism / Tattvavāda)",
  paramparaId: "dvaita",
  schoolTag: "Brahmā-Mādhva Sampradāya",
  foundationalText: "Daśa Prakaraṇa (Sarvamūla Granthas)",
  totalVersesOrSutras:
    "3 Paricchedas (25 Complete Thematic Sections with Pāṭhāntara & Pramāṇa Apparatus)",
  language: "Rigorous Scholastic Sanskrit",
  scriptStyle: "Southern Nāgarī / Grantha",
  description:
    "The crown jewel of Śrī Madhvācārya's Daśa Prakaraṇas (Ten Philosophical Treatises). Across three Paricchedas, Madhva systematically proves the three foundational epithets of Lord Nārāyaṇa declared in his opening Maṅgala verse: (1) Sadāgamaika-vijñeyatva (known uniquely through the eternal Apauruṣeya Vedas and Panchabheda realism, demolishing Advaita's Anirvacanīya-khyāti, Upādhi-bheda, Ekajīvavāda, and re-reading the nine Chāndogya 'Atat Tvam Asi' analogies); (2) Samatīta-kṣarākṣaratva (absolute supremacy over both perishable Devas and imperishable Śrī Lakṣmī, with Sarvanāmatā of Viṣṇu); and (3) Nirdoṣāśeṣa-sadguṇatva (freedom from all defects, Svarūpa-Viśeṣa uniting infinite attributes without internal division, and graded bliss in liberation).",
  refutationsDet:
    "Refutes Cārvāka materialism, Buddhist Kṣaṇabhaṅga & Śūnyavāda, Prābhākara Kāryānvita-śakti-vāda, Nyāya's inferential Sarvajña-kalpanā, and Advaita's Mithyātva, Anirvacanīya-khyāti, Abheda readings of Mahāvākyas, Ekajīvavāda, and Upādhi-bheda.",
  supportsDet:
    "Establishes Apauruṣeyatva & Svataḥ-Prāmāṇya of Vedas, Upajīvya-Pramāṇa-Prābalya, Sākṣī-Pratyakṣa, Pañcabheda as Padārtha-Svarūpa, 'Atat Tvam Asi', Sarvanāmatā of Viṣṇu, Svarūpa-Viśeṣa, and Ānanda-Tāratamya in Mukti.",
  chapters: [
    {
      id: "vtv-pariccheda-1",
      chapterTitle:
        "Pariccheda 1: Sadāgama-Prāmāṇya, Bheda-Svarūpa & Refutation of Advaita",
      chapterTitleSanskrit:
        "प्रथमः परिच्छेदः — सदागमैकविज्ञेयत्व-भेदनिर्णयः",
      summary:
        "Establishes the Apauruṣeyatva, eternality, and intrinsic validity (Svataḥ-Prāmāṇya) of the Vedas; refutes Advaitic illusionism, Anirvacanīya-khyāti, Ekajīvavāda, and Upādhi-bheda; expounds the nine Chāndogya analogies ('Atat Tvam Asi') and eternal difference even in Mokṣa.",
      verses: [
        ...VISNUTATTVAVINIRNAYA_P1_PART1_VERSES,
        ...VISNUTATTVAVINIRNAYA_P1_PART2_VERSES,
        ...VISNUTATTVAVINIRNAYA_P1_PART3_VERSES,
      ],
    },
    {
      id: "vtv-pariccheda-2",
      chapterTitle:
        "Pariccheda 2: Samatīta-Kṣarākṣaratva & Sarvanāmatā of Lord Viṣṇu",
      chapterTitleSanskrit:
        "द्वितीयः परिच्छेदः — समतीतक्षराक्षरत्व-सर्वनामत्वनिर्णयः",
      summary:
        "Establishes Lord Hari's absolute supremacy over all perishable beings (Brahmā, Rudra, Indra, Sūrya) and over the imperishable Akṣara (Śrī Lakṣmī), reconciling Ambhṛṇī-Sūkta, Puruṣa-Sūkta, and Śvetāśvatara 3.9 via Sarvanāmatā.",
      verses: VISNUTATTVAVINIRNAYA_P2_VERSES,
    },
    {
      id: "vtv-pariccheda-3",
      chapterTitle:
        "Pariccheda 3: Nirdoṣatva, Svarūpa-Viśeṣa, Mukti-Tāratamya & Concluding Balitthā-Sūkta Colophon",
      chapterTitleSanskrit:
        "तृतीयः परिच्छेदः — निर्दोषत्व-विशेष-तारतम्यनिर्णयः",
      summary:
        "Resolves apparent limitations in Viṣṇu's Avatāras (aprākṛta Prādurbhāva), expounds the Dvaita category of Viśeṣa reconciling absolute unity with infinite attributes, establishes hundredfold gradation of bliss in Mokṣa, and closes with Madhva's Balitthā-Sūkta signature.",
      verses: VISNUTATTVAVINIRNAYA_P3_VERSES,
    },
  ],
};
