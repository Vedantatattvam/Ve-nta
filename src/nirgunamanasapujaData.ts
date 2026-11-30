import { TextEntry } from "./types";
import { NIRGUNAMANASAPUJA_PART1 } from "./nirgunamanasapujaPart1Data";
import { NIRGUNAMANASAPUJA_PART2 } from "./nirgunamanasapujaPart2Data";

export const NIRGUNAMANASAPUJA_GRANTHA: TextEntry = {
  id: "nirgunamanasapuja",
  title: "Nirguṇamānasapūjā",
  transliteratedTitle: "Nirguṇamānasapūjā (निर्गुणमानसपूजा — शङ्कराचार्यविरचिता)",
  author: "Śrīmad Ādi Śaṅkarācārya (श्रीमच्छङ्कराचार्यः)",
  century: "8th Century CE",
  school: "Advaita Vedānta (Kevalādvaita — Śaṅkara Paramparā)",
  paramparaId: "advaita",
  schoolTag: "Stotra / Mānasapūjā",
  foundationalText:
    "Dialogue-Hymn on Non-Dual Contemplative Worship of the Attributeless Self (33 Verses + Colophon)",
  totalVersesOrSutras: "33 Verses (८ शिष्यप्रश्नश्लोकाः + २५ गुरूपदेशश्लोकाः)",
  language: "Classical Philosophical Sanskrit (संस्कृतम्)",
  scriptStyle: "Anuṣṭubh & Vasantatilakā Guru–Śiṣya Saṁvāda with Advaita Vivaraṇa",
  description:
    "The Nirguṇamānasapūjā ('Mental Worship of the Attributeless Absolute'), attributed in its traditional colophon to Bhagavān Śrī Śaṅkarācārya (disciple of Śrī Govinda Bhagavatpāda), is a radiant Guru–Śiṣya dialogue reconciling liturgical devotion with strict Advaita Non-Dualism. In the first eight stanzas (Śiṣya Uvāca), the disciple raises a razor-sharp question: when Reality is indivisible, all-full, spotless, formless, and non-dual, how can one offer invocation, seat, bath, clothing, flowers, lamp, food, circumambulation, or dismissal? In verses 9–33 (Gurur Uvāca), the Guru transforms every single one of the classical ritual upacāras into a direct act of Advaitic realization—culminating in 'Īśvaro gurur ātmeti' (the trifoliate Bilva offering), 'Brahmāṇḍākhyaṁ mahodanam' (offering the cosmos itself), and the effortless repose of Samādhi in non-dual Brahman.",
  refutationsDet:
    "Exposes the literal contradiction of external, dualistic ritualism when applied naively to an omnipresent, spotless, formless Absolute (Śiṣya Uvāca vv. 1–8), and rejects restless mental distraction ('cittasya vibhramaḥ') mistaken for true Samādhi.",
  supportsDet:
    "Establishes contemplative Mānasapūjā uniting Bhakti and Advaita Jñāna: reinterpreting every ṣoḍaśopacāra offering—āvāhana, āsana, pādya, arghya, ācamana, abhiṣeka, vastra, upavīta, candana, tilākṣata, bilvapatra, dhūpa, dīpa, naivedya, tāmbūla, nīrājana, puṣpāñjali, pradakṣiṇa, vandana—culminating in śravaṇa, manana, nididhyāsana, samādhi, and Mokṣānanda.",
  chapters: [
    {
      id: "nmp-sisya-uvaca",
      chapterTitle: "Part 1: Śiṣya Uvāca — Paradoxes of Worshipping the Attributeless (Verses 1–8)",
      chapterTitleSanskrit: "प्रथमः भागः — शिष्य उवाच (द्वैतपूजाक्षेपः, श्लोकाः १–८)",
      summary:
        "The disciple challenges the possibility of performing traditional ritual offerings (invocation, seat, washing, garments, ornaments, incense, lamps, food, āratī, circumambulation, prostration, praise, and dismissal) toward an indivisible, all-pervading, non-dual Brahman.",
      verses: NIRGUNAMANASAPUJA_PART1
    },
    {
      id: "nmp-gurur-uvaca",
      chapterTitle: "Part 2: Gurur Uvāca — Non-Dual Contemplative Worship of Ātmaliṅga (Verses 9–33)",
      chapterTitleSanskrit: "द्वितीयः भागः — गुरुरुवाच (अद्वैतज्ञानमयमानसपूजा, श्लोकाः ९–३३)",
      summary:
        "The Guru resolves every paradox by reinterpreting each ritual step as non-dual contemplation of the crystal-like Ātmaliṅga within the heart-lotus, culminating in the Vedāntic practice of śravaṇa, manana, nididhyāsana, effortless Samādhi, and Mokṣānanda, followed by the colophon.",
      verses: NIRGUNAMANASAPUJA_PART2
    }
  ]
};
