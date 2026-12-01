import { GranthaChapter } from "./types";
import { BRHADARANYAKA_ADHYAYA_4_PART_1 } from "./brhadaranyakaAdhyaya4Part1Data";
import { BRHADARANYAKA_ADHYAYA_4_PART_2 } from "./brhadaranyakaAdhyaya4Part2Data";
import { BRHADARANYAKA_ADHYAYA_4_PART_3 } from "./brhadaranyakaAdhyaya4Part3Data";
import { BRHADARANYAKA_ADHYAYA_4_PART_4 } from "./brhadaranyakaAdhyaya4Part4Data";

export const BRHADARANYAKA_ADHYAYA_4: GranthaChapter = {
  id: "brhadaranyaka-adhyaya-4",
  chapterTitle: "Adhyāya 4: Muni-Kāṇḍa (Ṣaḍācārya, Indha-Virāj, Svayañjyotiḥ, Śārīraka, Maitreyī 2 & Vaṁśa — 92 Mantras with Complete Śāṅkarabhāṣya)",
  chapterTitleSanskrit: "चतुर्थोऽध्यायः (मुनिकाण्डम् — षडाचार्य-इन्धविराट्-स्वयञ्ज्योतिः-शारीरक-मैत्रेयी-वंशब्राह्मणानि, समग्रं शाङ्करभाष्यम् च)",
  summary: "The fourth Adhyāya brings the Muni-Kāṇḍa to its supreme philosophical and contemplative consummation across all six Brāhmaṇas and 92 Mantras with Ādi Śaṅkarācārya's complete verbatim Bhāṣyam. Yājñavalkya evaluates the six partial Upāsanās reported by King Janaka and completes each fourfold meditation (4.1), unveils Indha in the right eye, Virāj in the left eye, and 'Neti Neti' conferring absolute fearlessness ('Abhayaṁ vai Janaka prāpto'si', 4.2), conducts the landmark Svayañjyoti-Brāhmaṇa analyzing waking, dream, and deep sleep—refuting materialism and Vijñānavāda, proving the indestructible vision of the Seer ('Na hi draṣṭur dṛṣṭer viparilopo vidyate'), and ascending the hundredfold Calculus of Bliss (4.3), expounds transmigration via the caterpillar and goldsmith analogies while crowning Jīvanmukti ('Brahmaiva san brahmāpyeti', 'Neha nānāsti kiñcana', 4.4), re-establishes Maitreyī-Vidyā with 'Avināśī vā are'yam ātmānucchitti-dharmā' followed by the decisive Mīmāṁsā on Karma and Sannyāsa before Yājñavalkya's departure (4.5), and closes with the Muni-Kāṇḍa Guru-Paramparā Vaṁśa (4.6).",
  verses: [
    ...BRHADARANYAKA_ADHYAYA_4_PART_1,
    ...BRHADARANYAKA_ADHYAYA_4_PART_2,
    ...BRHADARANYAKA_ADHYAYA_4_PART_3,
    ...BRHADARANYAKA_ADHYAYA_4_PART_4
  ]
};
