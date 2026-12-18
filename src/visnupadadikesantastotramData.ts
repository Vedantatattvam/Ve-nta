import { TextEntry, GranthaVerse } from "./types";
import { VISNUPADADIKESANTA_PART1 } from "./visnupadadikesantaPart1";
import { VISNUPADADIKESANTA_PART2 } from "./visnupadadikesantaPart2";

export const VISNUPADADIKESANTA_COLOPHON =
  "इति श्रीमत्परमहंसपरिव्राजकाचार्यस्य श्रीगोविन्दभगवत्पूज्यपादशिष्यस्य श्रीमच्छङ्करभगवतः कृतौ श्रीविष्णुपादादिकेशान्तस्तोत्रं सम्पूर्णम् ॥";

const part2WithColophon: GranthaVerse[] = VISNUPADADIKESANTA_PART2.map((v, idx) =>
  idx === VISNUPADADIKESANTA_PART2.length - 1
    ? { ...v, bhashyaExtract: `${v.bhashyaExtract}\n\n${VISNUPADADIKESANTA_COLOPHON}` }
    : v
);

export const VISNUPADADIKESANTA_VERSES: GranthaVerse[] = [
  ...VISNUPADADIKESANTA_PART1,
  ...part2WithColophon,
];

export const VISNUPADADIKESANTA_GRANTHA: TextEntry = {
  id: "visnupadadikesantastotram",
  title: "Viṣṇupādādikeśāntastotram",
  transliteratedTitle:
    "Viṣṇupādādikeśāntastotram (विष्णुपादादिकेशान्तस्तोत्रम् — श्रीमच्छङ्करभगवत्पूज्यपादविरचितम्)",
  author: "Śrīmad Ādi Śaṅkarācārya (श्रीमच्छङ्करभगवत्पूज्यपादः)",
  century: "8th Century CE",
  school: "Advaita Vedānta (Kevalādvaita — Śaṅkara Paramparā)",
  paramparaId: "advaita",
  schoolTag: "Stotra / Pādādikeśānta",
  foundationalText:
    "Grand Fifty-Two-Verse Sragdharā Contemplation of Lord Viṣṇu from His Weapons & Lotus Feet to His Crown & Nirguṇa Brahman",
  totalVersesOrSutras: "52 Classical Ślokas (Sragdharā Metre, 2 Parts)",
  language: "Classical Philosophical Sanskrit (संस्कृतम्)",
  scriptStyle: "Sragdharā Metre (21 syllables per pāda)",
  description:
    "Śrī Viṣṇupādādikeśāntastotram is one of the grandest architectural hymns in the entire Sanskrit tradition, attributed to Śrīmad Ādi Śaṅkarācārya. Composed in fifty-two opulent Sragdharā verses, it begins by invoking Viṣṇu's five weapons, Garuḍa, Ādiśeṣa, and Lakṣmī (vv. 1–9), then ascends in luminous head-to-toe contemplation from the dust of the lotus feet, Trivikrama stride, nails, shins, knees, thighs, golden silk, navel-lotus, and space-like abdomen (vv. 10–26) through the chest, Śrīvatsa, Kaustubha, Vaijayantī, arms, smile, eyes, the crystal Śivaliṅga-like ūrdhvapuṇḍra (v. 43), crown, and Daśāvatāras (vv. 27–49)—before culminating directly in Nirguṇa Brahman beyond speech and mind (v. 50) and entry into one's own Self as Supreme Bliss (vv. 51–52).",
  refutationsDet:
    "Transcends sectarian division by hailing Lakṣmī as Vāk-Bhū-Gaurī (v. 8) and Viṣṇu's vertical tilaka as a crystal Śivaliṅga (v. 43), while moving from form to the formless beyond speech (v. 50).",
  supportsDet:
    "Saguṇa-to-nirguṇa Advaita meditation (pādādikeśānta-dhyāna), Hari-Hara unity, Daśāvatāra reverence, and Self-knowledge culminating in paramānandam ātma-svarūpam.",
  chapters: [
    {
      id: "vpdk-ch1",
      chapterTitle: "Part I: Āyudhas, Lakṣmī & Feet to Abdomen (Verses 1–26)",
      chapterTitleSanskrit: "प्रथमो भागः — आयुध-लक्ष्मी-पादाद्युदरवर्णनम् (श्लोकाः १–२६)",
      summary:
        "Invocation of Pāñcajanya, Sudarśana, Śārṅga, Nandaka, Kaumodakī, Garuḍa, Ādiśeṣa, and Mahālakṣmī, followed by radiant contemplation from the dust of Viṣṇu's feet upward through His navel-lotus and ocean-like abdomen.",
      verses: VISNUPADADIKESANTA_PART1,
    },
    {
      id: "vpdk-ch2",
      chapterTitle: "Part II: Chest to Crown, Avatāras & Nirguṇa Brahman (Verses 27–52)",
      chapterTitleSanskrit: "द्वितीयो भागः — वक्षः-किरीट-अवतार-निर्गुणब्रह्मवर्णनम् (श्लोकाः २७–५२)",
      summary:
        "Contemplation of the chest, Śrīvatsa, Kaustubha, Vaijayantī, arms, gracious smile, eyes, Śivaliṅga-tilaka, crown, and Daśāvatāras, ascending into Nirguṇa Brahman beyond speech and entering Supreme Bliss.",
      verses: part2WithColophon,
    },
  ],
};
