import { GranthaChapter } from "./types";
import { BRHADARANYAKA_ADHYAYA_1_PART_1 } from "./brhadaranyakaAdhyaya1Part1Data";
import { BRHADARANYAKA_ADHYAYA_1_PART_2 } from "./brhadaranyakaAdhyaya1Part2Data";
import { BRHADARANYAKA_ADHYAYA_1_PART_3 } from "./brhadaranyakaAdhyaya1Part3Data";
import { BRHADARANYAKA_ADHYAYA_1_PART_4 } from "./brhadaranyakaAdhyaya1Part4Data";

export const BRHADARANYAKA_ADHYAYA_1: GranthaChapter = {
  id: "brhadaranyaka-adhyaya-1",
  chapterTitle: "Adhyāya 1: Madhu-Kāṇḍa (Aśvamedha, Creation, Udgītha, Puruṣavidha & Sapta-Anna — 80 Mantras with Complete Śāṅkarabhāṣya)",
  chapterTitleSanskrit: "प्रथमोऽध्यायः (मधुकाण्डम् — अश्वमेध-सृष्टि-उद्गीथ-पुरुषविध-सप्तान्न-नामरूपब्राह्मणानि, समग्रं शाङ्करभाष्यम् च)",
  summary: "The opening Adhyāya of the Bṛhadāraṇyakopaniṣad (Madhu-Kāṇḍa) presented across all six Brāhmaṇas and 80 Mantras with Ādi Śaṅkarācārya's complete verbatim Upodghāta and Bhāṣyam. It opens with the cosmic meditation transforming the external Aśvamedha into Virāj-Prajāpati (1.1), unfolds creation from Hunger and Death (Aśanāyā-Mṛtyu, 1.2), relates the Udgītha contest where Āsanya Prāṇa overcomes Asuric evil and reveals the Abhyāroha prayer 'Asato mā sad gamaya' (1.3), proclaims the supreme Puruṣavidha-Brāhmaṇa with 'Ahaṁ Brahmāsmi' and Dharma as Truth (1.4), details the Seven Foods and the triad of Speech, Mind, and Prāṇa (1.5), and concludes by unifying Name, Form, and Action in the Immortal Prāṇa veiled by empirical reality (1.6).",
  verses: [
    ...BRHADARANYAKA_ADHYAYA_1_PART_1,
    ...BRHADARANYAKA_ADHYAYA_1_PART_2,
    ...BRHADARANYAKA_ADHYAYA_1_PART_3,
    ...BRHADARANYAKA_ADHYAYA_1_PART_4
  ]
};
