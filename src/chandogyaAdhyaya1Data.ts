import { GranthaChapter } from "./types";
import { CHANDOGYA_ADHYAYA_1_PART_1 } from "./chandogyaAdhyaya1Part1Data";
import { CHANDOGYA_ADHYAYA_1_PART_2 } from "./chandogyaAdhyaya1Part2Data";

export const CHANDOGYA_ADHYAYA_1: GranthaChapter = {
  id: "chandogya-adhyaya-1",
  chapterTitle: "Adhyāya 1: Udgītha Vidyā, The Cosmic Prāṇa & The Golden Puruṣa",
  chapterTitleSanskrit: "प्रथमोऽध्यायः (उद्गीथोपासना, प्राणाङ्गिरसप्रकरणं, हिरण्मयपुरुषविद्या, शौवोद्गीथश्च)",
  summary: "The first Adhyāya of the Chāndogya Upaniṣad focuses on the esoteric meditation on the syllable OM (the Udgītha of the Sāmaveda). It reveals OM as the supreme essence of all essences (Rasānāṁ rasatamaḥ), details the cosmic contest between gods and demons where only the unblemished Mukhya Prāṇa remains impregnable to evil, unveils the Golden Person (Hiraṇmaya Puruṣa) residing in the orb of the Sun and reflected in the pupil of the eye, narrates the philosophical assembly of Śilaka, Dālbhya, and Pravāhaṇa on the ultimate destination of the Sāman (identifying Ākāśa as Brahman), presents the dramatic account of Ūṣasti Cākrāyaṇa defending Vedic rites, and concludes with the mystical canine Udgītha (Śauva Udgītha) and esoteric Sāman syllables (Stobhākṣaras). Complete across all 13 Khaṇḍas (104 Mantras) with Ādi Śaṅkarācārya's verbatim Upodghāta and Śaṅkarabhāṣya.",
  verses: [
    ...CHANDOGYA_ADHYAYA_1_PART_1,
    ...CHANDOGYA_ADHYAYA_1_PART_2
  ]
};
