import { TextEntry } from "./types";
import { PANCADASI_VIVEKA_CHAPTERS } from "./pancadasiVivekaData";
import { PANCADASI_DIPA_CHAPTERS } from "./pancadasiDipaData";
import { PANCADASI_ANANDA_CHAPTERS } from "./pancadasiAnandaData";

export const PANCADASI_GRANTHA: TextEntry = {
  id: "pancadasi",
  title: "Pañcadaśī",
  transliteratedTitle: "Pañcadaśī (पञ्चदशी — श्रीविद्यारण्यमुनिविरचिता)",
  author: "Śrī Vidyāraṇya Svāmī (श्रीमद्विद्यारण्यमुनिः)",
  century: "14th Century CE",
  school: "Advaita Vedānta (Kevalādvaita — Śaṅkara Paramparā)",
  paramparaId: "advaita",
  schoolTag: "Prakaraṇa Grantha",
  foundationalText:
    "Complete 15-Prakaraṇa Comprehensive Manual of Advaita Vedānta in Three Pentads (Vivekapañcaka, Dīpapañcaka, Ānandapañcaka)",
  totalVersesOrSutras:
    "15 Prakaraṇas — 1,556 Classical Ślokas (Ch. 1–5: 286; Ch. 6–10: 846 [v. 8.75 omitted in source]; Ch. 11–15: 424)",
  language: "Classical Philosophical Sanskrit (संस्कृतम्)",
  scriptStyle: "Anuṣṭubh Metre (अनुष्टुप् छन्दः) with Classical Upaniṣadic Citations",
  description:
    "The Pañcadaśī ('Fifteen Chapters') of Śrī Vidyāraṇya Svāmī (14th-century Jagadguru of Śrī Śṛṅgerī Śāradā Pīṭham, traditionally authored in collaboration with his guru Śrī Bhāratī Tīrtha) is the premier encyclopedic prakaraṇa treatise of Advaita Vedānta. Organized into three symmetrical pentads corresponding to Sat, Cit, and Ānanda—Vivekapañcaka (Ch. 1–5, discrimination of Sat), Dīpapañcaka (Ch. 6–10, lamps of Cit), and Ānandapañcaka (Ch. 11–15, exposition of Brahmānanda)—it illuminates the full breadth of non-dual metaphysics, epistemology, meditation, and living liberation (Jīvanmukti) through memorable analogies such as the painted canvas (Citradīpa), theater lamp (Nāṭakadīpa), jewel-luster error (saṁvādi-bhrama), and sunlight on a wall (Kūṭasthadīpa).",
  refutationsDet:
    "Refutes Mādhyamika Śūnyavāda (nihilism), Cārvāka materialism, Nyāya-Vaiśeṣika atomism and real difference (bheda), Sāṅkhya-Yoga dualism of independent Prakṛti and plurality of Puruṣas, Vijñānavāda momentariness, and misidentification of the immutable witness (Kūṭastha) with reflected consciousness (Cidābhāsa) or subjective Jīva-sṛṣṭi.",
  supportsDet:
    "Establishes non-dual Brahman as Saccidānanda via pañcīkaraṇa, pañcakośa-viveka, the distinction between Īśvara-sṛṣṭi and Jīva-sṛṣṭi, the four Upaniṣadic Mahāvākyas, the Vivaraṇa/Ābhāsa analysis of Kūṭastha and Cidābhāsa, the seven stages of ignorance and wisdom, the role of upāsanā alongside jñāna, and threefold bliss (Brahmānanda, Vidyānanda, Viṣayānanda) culminating in effortless Jīvanmukti.",
  chapters: [
    ...PANCADASI_VIVEKA_CHAPTERS,
    ...PANCADASI_DIPA_CHAPTERS,
    ...PANCADASI_ANANDA_CHAPTERS,
  ],
};
