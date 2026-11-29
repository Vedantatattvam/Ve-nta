import { GranthaChapter } from "./types";
import { CHANDOGYA_ADHYAYA_2_PART_1 } from "./chandogyaAdhyaya2Part1Data";
import { CHANDOGYA_ADHYAYA_2_PART_2 } from "./chandogyaAdhyaya2Part2Data";

export const CHANDOGYA_ADHYAYA_2: GranthaChapter = {
  id: "chandogya-adhyaya-2",
  chapterTitle: "Adhyāya 2: Sāma Upāsanā, The Three Stems of Dharma & The Sovereign OM",
  chapterTitleSanskrit: "द्वितीयोऽध्यायः (सामोपासना, पञ्चविध-सप्तविधसामानि, त्रयो धर्मस्कन्धाः, ओङ्कारप्रशंसा च)",
  summary: "The second Adhyāya broadens the esoteric contemplation of the Sāmaveda. It establishes that all harmonious goodness is Sāman (Sādhu Sāma), maps the fivefold (Pañcavidha) and sevenfold (Saptavidha) divisions of Sāman across the cosmos, meteorology, biology, and the senses. It details specialized Sāman melodies—Gāyatra, Rathantara, Vāmadevya, Bṛhat, Vairūpa, Vairāja, Śakvarī, Revatī, Yajñāyajñīya, Rājana, and the Universal Sāman—and culminates in one of the most celebrated philosophical declarations in the Upaniṣads: the Three Stems of Dharma (Trayo Dharma-skandhāḥ) and the transcendent immortality of the sage steadfast in Brahman (Brahmasaṁstho'mṛtatvam eti), sustained by the all-pervading syllable OM, followed by the secret Sāmans for the three Soma pressings. Complete across all 24 Khaṇḍas (82 Mantras) with Ādi Śaṅkarācārya's verbatim Śaṅkarabhāṣya.",
  verses: [
    ...CHANDOGYA_ADHYAYA_2_PART_1,
    ...CHANDOGYA_ADHYAYA_2_PART_2
  ]
};
