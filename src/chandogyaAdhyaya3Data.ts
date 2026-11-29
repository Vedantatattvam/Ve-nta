import { GranthaChapter } from "./types";
import { CHANDOGYA_ADHYAYA_3_PART_1 } from "./chandogyaAdhyaya3Part1Data";
import { CHANDOGYA_ADHYAYA_3_PART_2 } from "./chandogyaAdhyaya3Part2Data";

export const CHANDOGYA_ADHYAYA_3: GranthaChapter = {
  id: "chandogya-adhyaya-3",
  chapterTitle: "Adhyāya 3: Madhu Vidyā, Śāṇḍilya Vidyā & The Inner Sun",
  chapterTitleSanskrit: "तृतीयोऽध्यायः (मधुविद्या, गायत्रीविद्या, शाण्डिल्यविद्या, ऐतरेयपुरुषयज्ञश्च)",
  summary: "The third Adhyāya contains some of the most celebrated and profound spiritual intuitions in the entire Vedic canon. It opens with the majestic Madhu Vidyā, depicting the Sun as celestial honey distilled by Vedic hymns and enjoyed by five classes of gods, culminating in the transcendent realm where the Sun neither rises nor sets in eternal non-dual day (Sakṛd-divā). It reveals Gāyatrī as the cosmic matrix and inner heart-space, the Five Gatekeepers of the heart, and the identity of the transcendent Light beyond heaven with the inner light of the human soul. It enshrines the world-renowned Śāṇḍilya Vidyā ('Sarvaṁ khalvidaṁ brahma tajjalān iti'), teaches the Kośa Vidyā, depicts the human lifespan as a sacred 116-year sacrifice exemplified by Sage Mahīdāsa Aitareya, recalls the instruction of Ghora Āṅgirasa to Kṛṣṇa Devakīputra, equates Mind and Space as four-footed Brahman, and concludes with the cosmic hatching of the golden egg of existence. Complete across all 19 Khaṇḍas (95 Mantras) with Ādi Śaṅkarācārya's verbatim Śaṅkarabhāṣya.",
  verses: [
    ...CHANDOGYA_ADHYAYA_3_PART_1,
    ...CHANDOGYA_ADHYAYA_3_PART_2
  ]
};
