import { TextEntry, GranthaVerse } from "./types";
import { TRIPURASUNDARIMANASAPUJA_PART1 } from "./tripurasundarimanasapujaPart1";
import { TRIPURASUNDARIMANASAPUJA_PART2 } from "./tripurasundarimanasapujaPart2";
import { TRIPURASUNDARIMANASAPUJA_PART3 } from "./tripurasundarimanasapujaPart3";

export const TRIPURASUNDARIMANASAPUJASTOTRAM_COLOPHON =
  "इति श्रीमत्परमहंसपरिव्राजकाचार्यस्य श्रीगोविन्दभगवत्पूज्यपादशिष्यस्य श्रीमच्छङ्करभगवतः कृतौ श्रीत्रिपुरसुन्दरीमानसपूजास्तोत्रं सम्पूर्णम् ॥";

const allRaw: GranthaVerse[] = [
  ...TRIPURASUNDARIMANASAPUJA_PART1,
  ...TRIPURASUNDARIMANASAPUJA_PART2,
  ...TRIPURASUNDARIMANASAPUJA_PART3,
];

export const TRIPURASUNDARIMANASAPUJASTOTRAM_VERSES: GranthaVerse[] = allRaw.map((v, idx) =>
  idx === allRaw.length - 1
    ? { ...v, bhashyaExtract: `${v.bhashyaExtract}\n\n${TRIPURASUNDARIMANASAPUJASTOTRAM_COLOPHON}` }
    : v
);

export const TRIPURASUNDARIMANASAPUJASTOTRAM_GRANTHA: TextEntry = {
  id: "tripurasundarimanasapujastotram",
  title: "Tripurasundarīmānasapūjāstotram",
  transliteratedTitle:
    "Tripurasundarīmānasapūjāstotram (त्रिपुरसुन्दरीमानसपूजास्तोत्रम् — श्रीमच्छङ्करभगवत्पूज्यपादविरचितम्)",
  author: "Śrīmad Ādi Śaṅkarācārya (श्रीमच्छङ्करभगवत्पूज्यपादः)",
  century: "8th Century CE",
  school: "Advaita Vedānta (Kevalādvaita — Śaṅkara Paramparā)",
  paramparaId: "advaita",
  schoolTag: "Stotra / Mānasapūjā",
  foundationalText:
    "Complete 127-Verse Internal Worship of Śrī Tripurasundarī in Maṇidvīpa & the Śrīcakra",
  totalVersesOrSutras: "127 Classical Ślokas (4 Parts)",
  language: "Classical Philosophical Sanskrit (संस्कृतम्)",
  scriptStyle: "Varied Classical Metres (Mālinī, Śārdūlavikrīḍita, Śikhariṇī, Pṛthvī, Rathoddhatā, Anuṣṭubh)",
  description:
    "Śrī Tripurasundarīmānasapūjāstotram (127 verses) is an extraordinary masterwork of contemplative Advaita-Śrīvidyā worship traditionally attributed to Śrīmad Ādi Śaṅkarācārya. Beginning with a humble offering of sweet words (v. 1), it guides the seeker through a vivid four-part inner pilgrimage: crossing the Ocean of Nectar into Maṇidvīpa and its jeweled gateways (vv. 1–27); offering the sacred bath, silk vestments, and crown-to-toe royal adornments (vv. 28–62); processing to the Sabhāmaṇḍapa, saluting the Oghatraya and Twin Śarabhas, ascending the Bindu Lion-Throne, and honoring all nine Śrīcakra āvaraṇas (vv. 63–98); and culminating in floral offerings, Kāmakalā contemplation (v. 103), the grand sattvic banquet, Annapūrṇā, unstruck nāda and unmanī stillness (vv. 113–117), aṣṭāṅga surrender, and absolute reliance on Her grace (vv. 99–127).",
  refutationsDet:
    "Refutes reliance on outward ritual display without inward devotion, egoistic authorship of praise, and dualistic separation between devotee, deity, and the Śrīcakra.",
  supportsDet:
    "Mānasapūjā (interiorized worship), Śrīcakra navāvaraṇa contemplation, Kāmakalā, guru-lineage reverence (Oghatraya), unmanī absorption, and non-dual grace (tad-abhinnatā).",
  chapters: [
    {
      id: "tsmp-ch1",
      chapterTitle: "Part I: Maṇidvīpa & Shrine Approach (Verses 1–27)",
      chapterTitleSanskrit: "प्रथमो भागः — मणिद्वीप-प्राकार-द्वार-प्रवेशः (श्लोकाः १–२७)",
      summary:
        "Humble opening of mental worship, the rosy Ocean of Nectar, Maṇidvīpa, gardens, gem ramparts, and approaching the inner sanctum of Śrī Tripurasundarī.",
      verses: TRIPURASUNDARIMANASAPUJASTOTRAM_VERSES.slice(0, 27),
    },
    {
      id: "tsmp-ch2",
      chapterTitle: "Part II: Sacred Bath & Royal Adornment (Verses 28–62)",
      chapterTitleSanskrit: "द्वितीयो भागः — मज्जन-वस्त्र-आभरण-समर्पणम् (श्लोकाः २८–६२)",
      summary:
        "Abhiṣeka, silks, garlands, crown, ear-tāṭaṅkas, necklaces, armlets, rings, girdle, anklets, kahlāra garland, nectar goblet, mirror, and jeweled sandals.",
      verses: TRIPURASUNDARIMANASAPUJASTOTRAM_VERSES.slice(27, 62),
    },
    {
      id: "tsmp-ch3",
      chapterTitle: "Part III: Royal Court, Śrīcakra & Āvaraṇa Worship (Verses 63–98)",
      chapterTitleSanskrit: "तृतीयो भागः — सभा-मण्डप-श्रीचक्र-आवरण-पूजा (श्लोकाः ६३–९८)",
      summary:
        "Procession to the Sabhāmaṇḍapa, greetings to Brahmā-Viṣṇu-Śambhu, Oghatraya instruction, twin Śarabhas, Lion-Throne on the Bindu, Pañca-Pretas, Nityās, and all nine Śrīcakra āvaraṇas.",
      verses: TRIPURASUNDARIMANASAPUJASTOTRAM_VERSES.slice(62, 98),
    },
    {
      id: "tsmp-ch4",
      chapterTitle: "Part IV: Floral Offerings, Feast, Unmanī & Surrender (Verses 99–127)",
      chapterTitleSanskrit: "चतुर्थो भागः — पुष्प-नैवेद्य-उन्मनी-समर्पणम् (श्लोकाः ९९–१२७)",
      summary:
        "Campaka, ketakī, jātī, and bakula offerings, Kāmakalā meditation, the grand sattvic banquet, Annapūrṇā, anāhata-nāda, unmanī contemplation, non-dual identity, aṣṭāṅga prostration, and humble colophon.",
      verses: TRIPURASUNDARIMANASAPUJASTOTRAM_VERSES.slice(98, 127),
    },
  ],
};
