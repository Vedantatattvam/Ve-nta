import { TextEntry, GranthaVerse } from "./types";
import { SAUNDARYALAHARI_PART1 } from "./saundaryalahariPart1";
import { SAUNDARYALAHARI_PART2 } from "./saundaryalahariPart2";

export const SAUNDARYALAHARI_COLOPHON =
  "इति श्रीमत्परमहंसपरिव्राजकाचार्यस्य श्रीगोविन्दभगवत्पूज्यपादशिष्यस्य श्रीमच्छङ्करभगवतः कृतौ श्रीसौन्दर्यलहरी (आनन्दलहरी-समेता) सम्पूर्णा ॥";

const allRaw: GranthaVerse[] = [
  ...SAUNDARYALAHARI_PART1,
  ...SAUNDARYALAHARI_PART2,
];

export const SAUNDARYALAHARI_VERSES: GranthaVerse[] = allRaw.map((v, idx) =>
  idx === allRaw.length - 1
    ? { ...v, bhashyaExtract: `${v.bhashyaExtract}\n\n${SAUNDARYALAHARI_COLOPHON}` }
    : v
);

export const SAUNDARYALAHARI_GRANTHA: TextEntry = {
  id: "saundaryalahari",
  title: "Saundaryalaharī",
  transliteratedTitle:
    "Saundaryalaharī (सौन्दर्यलहरी / आनन्दलहरी — श्रीमच्छङ्करभगवत्पूज्यपादविरचितम्)",
  author: "Śrīmad Ādi Śaṅkarācārya (श्रीमच्छङ्करभगवत्पूज्यपादः)",
  century: "8th Century CE",
  school: "Advaita Vedānta (Kevalādvaita — Śaṅkara Paramparā)",
  paramparaId: "advaita",
  schoolTag: "Stotra / Laharī",
  foundationalText:
    "Classic Hundred-Verse Hymn of Bliss & Beauty (Ānandalaharī vv. 1–41 + Saundaryalaharī vv. 42–100)",
  totalVersesOrSutras: "100 Classical Śikhariṇī Ślokas (2 Parts)",
  language: "Classical Philosophical Sanskrit (संस्कृतम्)",
  scriptStyle: "Śikhariṇī Metre (17 syllables per pāda)",
  description:
    "Śrī Saundaryalaharī ('Wave of Beauty', comprising Ānandalaharī vv. 1–41 and Saundaryalaharī vv. 42–100) is the crown jewel of Śākta-Advaita devotional poetry in Śikhariṇī metre attributed to Śrīmad Ādi Śaṅkarācārya. Its first wave unveils the inseparable union of Śiva and Śakti (v. 1), Maṇidvīpa (v. 8), Kuṇḍalinī ascent through the six cakras (vv. 9–10, 36–41), the Śrīcakra geometry (v. 11), the Pañcadaśī mantra (v. 32), the celebrated samarpaṇa verse (v. 27), and the non-dual 'Bhavāni tvam' (v. 22). Its second wave unfolds an exquisite crown-to-foot (keśādi-pādānta) meditation upon Mother Tripurasundarī culminating in pure Turīya Parabrahman (v. 97), Jīvanmukti bliss (v. 99), and the immortal closing offering of Her own words (v. 100).",
  refutationsDet:
    "Refutes dualistic separation of Śiva from Śakti, sectarian hierarchy among the Trimūrti, and attachment to outward siddhis over inner devotion.",
  supportsDet:
    "Śiva-Śakti advaita, Śrīcakra & Samayācāra internal contemplation, Kāmakalā, universal karma-samarpaṇa, and Jīvanmukti bliss.",
  chapters: [
    {
      id: "sldl-ananda",
      chapterTitle: "Part I: Ānandalaharī — Wave of Bliss (Verses 1–41)",
      chapterTitleSanskrit: "प्रथमो भागः — आनन्दलहरी (श्लोकाः १–४१)",
      summary:
        "Śiva-Śakti non-duality, the dust of Her lotus feet, Maṇidvīpa, Śrīcakra geometry, mantras, universal self-surrender (v. 27), and the six cakra meditations.",
      verses: SAUNDARYALAHARI_VERSES.slice(0, 41),
    },
    {
      id: "sldl-saundarya",
      chapterTitle: "Part II: Saundaryalaharī — Wave of Beauty (Verses 42–100)",
      chapterTitleSanskrit: "द्वितीयो भागः — सौन्दर्यलहरी (श्लोकाः ४२–१००)",
      summary:
        "Luminous crown-to-foot (keśādi-pādānta) meditation upon Mother Tripurasundarī culminating in Turīyā Parabrahman (v. 97), Jīvanmukti (v. 99), and self-effacing dedication (v. 100).",
      verses: SAUNDARYALAHARI_VERSES.slice(41, 100),
    },
  ],
};
