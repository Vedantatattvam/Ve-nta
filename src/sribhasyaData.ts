import { TextEntry } from "./types";
import { SRIBHASHYA_CHAPTERS_PART1 } from "./sribhasyaPart1Data";
import { SRIBHASHYA_CHAPTERS_PART2 } from "./sribhasyaPart2Data";
import { SRIBHASHYA_CHAPTERS_PART3 } from "./sribhasyaPart3Data";
import { SRIBHASHYA_CHAPTERS_PART4 } from "./sribhasyaPart4Data";
import { SRIBHASHYA_PADA_1_REST } from "./sribhasyaPada1Data";
import { SRIBHASHYA_PADA_2 } from "./sribhasyaPada2Data";
import { SRIBHASHYA_PADA_3 } from "./sribhasyaPada3Data";
import { SRIBHASHYA_PADA_4 } from "./sribhasyaPada4Data";
import { SRIBHASHYA_ADHYAYA_2_CHAPTERS } from "./sribhasyaAdhyaya2Data";
import { SRIBHASHYA_ADHYAYA_3_CHAPTERS } from "./sribhasyaAdhyaya3Data";
import { SRIBHASHYA_ADHYAYA_4_CHAPTERS } from "./sribhasyaAdhyaya4Data";

export const SRIBHASHYA_GRANTHA: TextEntry = {
  id: "sribhasya",
  title: "Śrībhāṣya",
  transliteratedTitle: "Śrībhāṣyam (श्रीभाष्यम् — सम्पूर्णम् १.१.१–४.४.२२)",
  author: "Bhagavān Śrī Rāmānujācārya (भगवच्छ्रीरामानुजाचार्यविरचितम्)",
  century: "11th - 12th Century CE (1017–1137 CE)",
  school: "Viśiṣṭādvaita (Śrī Sampradāya — Ubhayavedānta)",
  paramparaId: "visistadvaita",
  schoolTag: "Prasthānatrayī Bhāṣya",
  foundationalText: "Complete Viśiṣṭādvaita Bhāṣya on the Brahma Sūtras (All 4 Adhyāyas, 16 Pādas: 1.1.1–4.4.22)",
  totalVersesOrSutras: "24 Chapters — 8 Dialectical Chapters (1.1.1) + Complete Adhyāyas 1–4, 16 Pādas (545 Sūtras)",
  language: "Classical Philosophical Sanskrit (संस्कृतम्)",
  scriptStyle: "Classical Mīmāṁsā Dialectics with Śrutaprakāśikā Commentary by Śrī Sudarśana Sūri",
  description:
    "The complete Śrībhāṣya of Bhagavān Śrī Rāmānujācārya is the definitive, epoch-making philosophical commentary on all four Adhyāyas (16 Pādas, 545 Sūtras) of the Brahma Sūtras from the Viśiṣṭādvaita perspective, following the ancient Bodhāyana Vṛtti. Beginning with its monumental Jijñāsādhikaraṇam (1.1.1) across 8 dialectical chapters—establishing Eka-śāstratva, Saviśeṣa-Brahman as Śrīnivāsa, Mahāpūrvapakṣa, Mahāsiddhānta, Saptavidha-Anupapatti, Satkhyātivāda, and Śarīra-Śarīrī-Bhāva—this edition spans the entire Samanvayādhyāya (1.1.2–1.4.29), Avirodhādhyāya (2.1.1–2.4.19), Sādhanādhyāya (3.1.1–3.4.51), and Phalādhyāya (4.1.1–4.4.22).",
  refutationsDet:
    "Directly refutes the Nirguna Brahman (attributeless Absolute), Vivartavāda (cosmic illusion), and Anirvacanīya Avidyā of Kevalādvaita via the Saptavidha-Anupapatti; refutes Sāṅkhya Pradhāna, Vaiśeṣika atomism, Bauddha (Sarvāstivāda, Vijñānavāda, Śūnyavāda), Jaina Syādvāda, Pāśupata doctrines, Bhedābhedavāda of Bhāskara and Yādavaprakāśa, and strict Mīmāṁsaka ritualism across Adhyāyas 1–3.",
  supportsDet:
    "Firmly establishes the complete pillars of Viśiṣṭādvaita: Saviśeṣa-Brahmavāda (Brahman as Śrīman Nārāyaṇa possessing infinite Kalyāṇa-guṇas); Śarīra-Śarīrī-Bhāva; Abhinna-Nimittopādāna-Kāraṇatva; Pāñcarātra validity; Jīva as eternal, atomic knower-agent and aṁśa of Brahman; unity of the 32 Upaniṣadic Brahmavidyās; Bhakti-Upāsanā aided by karma; the Arcirādi path; and eternal blissful liberation without return (4.4.22).",
  chapters: [
    ...SRIBHASHYA_CHAPTERS_PART1,
    ...SRIBHASHYA_CHAPTERS_PART2,
    ...SRIBHASHYA_CHAPTERS_PART3,
    ...SRIBHASHYA_CHAPTERS_PART4,
    SRIBHASHYA_PADA_1_REST,
    SRIBHASHYA_PADA_2,
    SRIBHASHYA_PADA_3,
    SRIBHASHYA_PADA_4,
    ...SRIBHASHYA_ADHYAYA_2_CHAPTERS,
    ...SRIBHASHYA_ADHYAYA_3_CHAPTERS,
    ...SRIBHASHYA_ADHYAYA_4_CHAPTERS,
  ]
};

