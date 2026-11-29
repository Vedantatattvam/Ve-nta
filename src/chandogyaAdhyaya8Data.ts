import { GranthaChapter } from "./types";
import { CHANDOGYA_ADHYAYA_8_PART_1 } from "./chandogyaAdhyaya8Part1Data";
import { CHANDOGYA_ADHYAYA_8_PART_2 } from "./chandogyaAdhyaya8Part2Data";

export const CHANDOGYA_ADHYAYA_8: GranthaChapter = {
  id: "chandogya-adhyaya-8",
  chapterTitle: "Adhyāya 8: Dahara Vidyā, Indra-Prajāpati Dialogue & The Supreme Freedom",
  chapterTitleSanskrit: "अष्टमोऽध्यायः (दहरविद्या, हृदयाकाशः, शतमेका च नाड्यः, इन्द्र-विरोचन-प्रजापतिसंवादः, मोक्षप्रशंसा च)",
  summary: "The final Adhyāya of the Chāndogya Upaniṣad spans all 15 Khaṇḍas (62 mantras in 52 verse-groups), presenting the profound Dahara Vidyā (The Meditation on the Space within the Heart Lotus), identifying the microcosm of the heart with the limitless expanse of the cosmos. It reveals the Self as an imperishable fortress and cosmic bridge (Setu) spanning mortality and immortality, along with the yogic departure through the hundred-and-one nāḍīs. Through the celebrated pedagogical narrative of Indra and Virocana, who serve Prajāpati across 101 years of celibate inquiry, the text dialectically exposes and refutes the fallacies of identifying the Self with the physical body (waking reflection), the dream self, or unconscious deep sleep. It unveils the true Self as the bodiless, immortal Uttama Puruṣa untouched by pleasure and pain, and concludes with the immortal assurance of eternal freedom: 'Na ca punarāvartate' (He returns no more).",
  verses: [
    ...CHANDOGYA_ADHYAYA_8_PART_1,
    ...CHANDOGYA_ADHYAYA_8_PART_2,
  ],
};
