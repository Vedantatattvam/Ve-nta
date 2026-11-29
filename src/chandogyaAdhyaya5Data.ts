import { GranthaChapter } from "./types";
import { CHANDOGYA_ADHYAYA_5_PART_1 } from "./chandogyaAdhyaya5Part1Data";
import { CHANDOGYA_ADHYAYA_5_PART_2 } from "./chandogyaAdhyaya5Part2Data";

export const CHANDOGYA_ADHYAYA_5: GranthaChapter = {
  id: "chandogya-adhyaya-5",
  chapterTitle: "Adhyāya 5: Prāṇa's Primacy, Pañcāgni Vidyā & The Cosmic Vaiśvānara Ātman",
  chapterTitleSanskrit: "पञ्चमोऽध्यायः (प्राणसंवादः, पञ्चाग्निविद्या, देवयान-पितृयानमार्गो, वैश्वानरात्मविद्या च)",
  summary: "The fifth Adhyāya is one of the most comprehensive doctrinal treatises in the Vedic literature. It opens with the famous parable of the senses, demonstrating the undisputed primacy of the vital breath (Prāṇa-saṁvāda) alongside the Mantha rite. It then presents the landmark Pañcāgni Vidyā (The Science of the Five Cosmic Fires) imparted by King Pravāhaṇa Jaivali to Gautama, delineating the transmutation of life through cosmic faith, rain, food, generative seed, and human birth, along with the two post-mortem pathways: the radiant Northern Path of the Gods (Devayāna) and the cyclic Path of the Fathers (Pitṛyāna). Finally, King Aśvapati Kaikeya instructs six venerable sages on the Cosmic Person (Vaiśvānara Vidyā), uniting heaven, sun, wind, space, water, and earth as the organic body of the Supreme Self, culminating in the sublime inner sacrifice of food (Prāṇāgnihotra). Complete across all 24 Khaṇḍas (88 Mantras) with Ādi Śaṅkarācārya's verbatim Śaṅkarabhāṣya.",
  verses: [
    ...CHANDOGYA_ADHYAYA_5_PART_1,
    ...CHANDOGYA_ADHYAYA_5_PART_2
  ]
};
