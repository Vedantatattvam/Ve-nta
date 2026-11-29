import { GranthaChapter } from "./types";
import { CHANDOGYA_ADHYAYA_4_PART_1 } from "./chandogyaAdhyaya4Part1Data";
import { CHANDOGYA_ADHYAYA_4_PART_2 } from "./chandogyaAdhyaya4Part2Data";

export const CHANDOGYA_ADHYAYA_4: GranthaChapter = {
  id: "chandogya-adhyaya-4",
  chapterTitle: "Adhyāya 4: Saṁvarga Vidyā, Satyakāma Jābāla & Upakosala's Awakening",
  chapterTitleSanskrit: "चतुर्थोऽध्यायः (संवर्गविद्या, सत्यकाम-जाबालोपाख्यानं, उपकोसलविद्या, अक्षीपुरुषोपदेशश्च)",
  summary: "The fourth Adhyāya narrates some of the most dramatic stories of spiritual discovery in the Upanishadic literature. It opens with the Saṁvarga Vidyā, where King Jānaśruti learns humility from Raikva the cart-driver, discovering Vāyu (cosmic wind) and Prāṇa (vital breath) as the great absorbers into which all entities resolve. It recounts the touching story of Satyakāma Jābāla, accepted as a Brāhmaṇa by Sage Gautama purely for his spotless truthfulness, who receives instruction on the sixteen-fold limbs of Brahman directly from nature (a bull, fire, a swan, and a water-bird). It continues with Satyakāma's student Upakosala, who is consoled and taught by the three sacred sacrificial fires ('Kaṁ Brahma, Khaṁ Brahma'), culminating in Satyakāma's revelation of the immortal Person in the eye (Akṣi-Puruṣa) and the radiant path of liberation (Devapatha), before closing with the Brahmā priest's healing expiation of ritual flaws through the Vyāhṛtis. Complete across all 17 Khaṇḍas (78 Mantras) with Ādi Śaṅkarācārya's verbatim Śaṅkarabhāṣya.",
  verses: [
    ...CHANDOGYA_ADHYAYA_4_PART_1,
    ...CHANDOGYA_ADHYAYA_4_PART_2
  ]
};
