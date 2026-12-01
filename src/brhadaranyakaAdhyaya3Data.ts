import { GranthaChapter } from "./types";
import { BRHADARANYAKA_ADHYAYA_3_PART_1 } from "./brhadaranyakaAdhyaya3Part1Data";
import { BRHADARANYAKA_ADHYAYA_3_PART_2 } from "./brhadaranyakaAdhyaya3Part2Data";
import { BRHADARANYAKA_ADHYAYA_3_PART_3 } from "./brhadaranyakaAdhyaya3Part3Data";
import { BRHADARANYAKA_ADHYAYA_3_PART_4 } from "./brhadaranyakaAdhyaya3Part4Data";

export const BRHADARANYAKA_ADHYAYA_3: GranthaChapter = {
  id: "brhadaranyaka-adhyaya-3",
  chapterTitle: "Adhyāya 3: Muni-Kāṇḍa (Janaka's Assembly: Aśvala, Ārtabhāga, Bhujyu, Uṣasta, Kahola, Gārgī, Antaryāmin, Akṣara & Śākalya — 98 Mantras with Complete Śāṅkarabhāṣya)",
  chapterTitleSanskrit: "तृतीयोऽध्यायः (मुनिकाण्डम् — अश्वल-आर्तभाग-भुज्यु-उषस्त-कहोल-गार्गी-अन्तर्यामि-अक्षर-शाकल्यब्राह्मणानि, समग्रं शाङ्करभाष्यम् च)",
  summary: "The third Adhyāya opens the Muni-Kāṇḍa (Yājñavalkya-Kāṇḍa) across all nine Brāhmaṇas and 98 Mantras with Ādi Śaṅkarācārya's complete verbatim Bhāṣyam. At King Janaka's Bahudakṣiṇa sacrifice, Sage Yājñavalkya claims the thousand gold-horned cows and sequentially answers eight challengers: Aśvala on ritual Atimukti and Sampad (3.1); Ārtabhāga on the eight Grahas-Atigrahas, non-departure of the enlightened sage's prāṇas, and Karma (3.2); Bhujyu on the Sūtrātman realm of Vāyu (3.3); Uṣasta Cākrāyaṇa on the immediate Self ('Na dṛṣṭer draṣṭāram paśyeḥ', 3.4); Kahola Kauṣītakeya on total renunciation of the three cravings, Pāṇḍitya, Bālya, and Mauna (3.5); Gārgī Vācaknavī's first ladder up to Brahmaloka (3.6); Uddālaka Āruṇi on the Cosmic Thread and the Immortal Inner Controller (Antaryāmin) across 21 stations ('Adṛṣṭo draṣṭā... nānyo'to'sti draṣṭā', 3.7); Gārgī's triumphant return with the Akṣara-Brāhmaṇa ('Asthūlam anaṇu...', 3.8); and Vidagdha Śākalya reducing 3,306 gods to One Prāṇa, ending in 'Neti Neti' and Yājñavalkya's final seven verses crowning the Adhyāya with 'Vijñānam Ānandaṁ Brahma' (3.9).",
  verses: [
    ...BRHADARANYAKA_ADHYAYA_3_PART_1,
    ...BRHADARANYAKA_ADHYAYA_3_PART_2,
    ...BRHADARANYAKA_ADHYAYA_3_PART_3,
    ...BRHADARANYAKA_ADHYAYA_3_PART_4
  ]
};
