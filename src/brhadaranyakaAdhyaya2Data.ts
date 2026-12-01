import { GranthaChapter } from "./types";
import { BRHADARANYAKA_ADHYAYA_2_PART_1 } from "./brhadaranyakaAdhyaya2Part1Data";
import { BRHADARANYAKA_ADHYAYA_2_PART_2 } from "./brhadaranyakaAdhyaya2Part2Data";
import { BRHADARANYAKA_ADHYAYA_2_PART_3 } from "./brhadaranyakaAdhyaya2Part3Data";

export const BRHADARANYAKA_ADHYAYA_2: GranthaChapter = {
  id: "brhadaranyaka-adhyaya-2",
  chapterTitle: "Adhyāya 2: Madhu-Kāṇḍa (Gārgya-Ajātaśatru, Śiśu, Neti Neti, Maitreyī-Vidyā, Madhu & Vaṁśa — 66 Mantras with Complete Śāṅkarabhāṣya)",
  chapterTitleSanskrit: "द्वितीयोऽध्यायः (मधुकाण्डम् — गार्ग्याजातशत्रु-शिशु-मूर्तामूर्त-'नेति नेति'-मैत्रेयी-मधु-वंशब्राह्मणानि, समग्रं शाङ्करभाष्यम् च)",
  summary: "The second Adhyāya of the Bṛhadāraṇyakopaniṣad brings the Madhu-Kāṇḍa to its philosophical zenith across all six Brāhmaṇas and 66 Mantras with Ādi Śaṅkarācārya's complete verbatim Bhāṣyam. It opens with proud Bālāki Gārgya offering twelve/thirteen conditioned meditations to King Ajātaśatru of Kāśī, who demonstrates the transcendent witness of waking, dream, and deep sleep as 'Satyasya Satyam' while establishing non-dual Jīva-Brahman identity (2.1), expounds the Śiśu meditation on Prāṇa and the seven ṛṣis in the head (2.2), classifies the gross (Mūrta) and subtle (Amūrta) forms of Brahman culminating in 'NETI NETI' (2.3), records Yājñavalkya's immortal dialogue with Maitreyī on renunciation, Śravaṇa-Manana-Nididhyāsana, and 'Vijñātāram are kena vijānīyāt' (2.4), crowns the teaching with the Madhu-Vidyā and the Mahāvākya 'AYAM ĀTMĀ BRAHMA' (2.5), and concludes with the unbroken Guru-paramparā Vaṁśa (2.6).",
  verses: [
    ...BRHADARANYAKA_ADHYAYA_2_PART_1,
    ...BRHADARANYAKA_ADHYAYA_2_PART_2,
    ...BRHADARANYAKA_ADHYAYA_2_PART_3
  ]
};
