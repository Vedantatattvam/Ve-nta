import { GranthaChapter } from "./types";
import { BRHADARANYAKA_ADHYAYA_6_PART_1 } from "./brhadaranyakaAdhyaya6Part1Data";
import { BRHADARANYAKA_ADHYAYA_6_PART_2 } from "./brhadaranyakaAdhyaya6Part2Data";

export const BRHADARANYAKA_ADHYAYA_6: GranthaChapter = {
  id: "brhadaranyaka-adhyaya-6",
  chapterTitle: "Adhyāya 6: Khila-Kāṇḍa (Prāṇa-Saṁvāda, Pañcāgni-Vidyā, Śrī-Mantha, Putramantha & Mātṛ-Vaṁśa — 75 Mantras with Complete Śāṅkarabhāṣya)",
  chapterTitleSanskrit: "षष्ठोऽध्यायः (खिलकाण्डम् — प्राणसंवाद-पञ्चाग्निविद्या-श्रीमन्थ-पुत्रमन्थ-मातृवंशब्राह्मणानि, समग्रं शाङ्करभाष्यम् च)",
  summary: "The sixth and final Adhyāya concludes the Khila-Kāṇḍa and the entire Bṛhadāraṇyakopaniṣad across all five Brāhmaṇas and 75 Mantras with Ādi Śaṅkarācārya's complete verbatim Bhāṣyam. It opens with the sensory dispute establishing the primacy of Prāṇa as oldest and best through the Sindh warhorse parable (6.1), expounds King Pravāhaṇa Jaivali's Pañcāgni-Vidyā to Uddālaka Gautama mapping the five cosmic fires and the two diverging post-mortem paths—Devayāna leading beyond lightning to the Brahma-worlds without return ('Teṣāṁ na punarāvṛttiḥ') and Pitṛyāna cyclic rebirth (6.2), details the Śrī-Mantha domestic rite paired with Gāyatrī and Madhu hymns able to revive even a withered stump (6.3), sets forth the sacred Putramantha Gṛhya-saṁskāras, marital hymns ('Amoham asmi, sā tvam'), and newborn Jātakarma blessings (6.4), and culminates in the grand matronymic teacher-lineage (Mātṛ-Vaṁśa) tracing the Śukla Yajurveda revelation from Āditya through Yājñavalkya back to Svayambhu Brahman ('Brahmaṇe Namaḥ', 6.5).",
  verses: [
    ...BRHADARANYAKA_ADHYAYA_6_PART_1,
    ...BRHADARANYAKA_ADHYAYA_6_PART_2
  ]
};
