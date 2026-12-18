import { TextEntry, GranthaVerse } from "./types";
import { TRIPURASUNDARIVEDAPADA_PART1 } from "./tripurasundarivedapadaPart1";
import { TRIPURASUNDARIVEDAPADA_PART2 } from "./tripurasundarivedapadaPart2";
import { TRIPURASUNDARIVEDAPADA_PART3 } from "./tripurasundarivedapadaPart3";

export const TRIPURASUNDARIVEDAPADASTOTRAM_COLOPHON =
  "इति श्रीमत्परमहंसपरिव्राजकाचार्यस्य श्रीगोविन्दभगवत्पूज्यपादशिष्यस्य श्रीमच्छङ्करभगवतः कृतौ श्रीत्रिपुरसुन्दरीवेदपादस्तोत्रं सम्पूर्णम् ॥";

const allRaw: GranthaVerse[] = [
  ...TRIPURASUNDARIVEDAPADA_PART1,
  ...TRIPURASUNDARIVEDAPADA_PART2,
  ...TRIPURASUNDARIVEDAPADA_PART3,
];

export const TRIPURASUNDARIVEDAPADASTOTRAM_VERSES: GranthaVerse[] = allRaw.map((v, idx) =>
  idx === allRaw.length - 1
    ? { ...v, bhashyaExtract: `${v.bhashyaExtract}\n\n${TRIPURASUNDARIVEDAPADASTOTRAM_COLOPHON}` }
    : v
);

export const TRIPURASUNDARIVEDAPADASTOTRAM_GRANTHA: TextEntry = {
  id: "tripurasundarivedapadastotram",
  title: "Tripurasundarīvedapādastotram",
  transliteratedTitle:
    "Tripurasundarīvedapādastotram (त्रिपुरसुन्दरीवेदपादस्तोत्रम् — श्रीमच्छङ्करभगवत्पूज्यपादविरचितम्)",
  author: "Śrīmad Ādi Śaṅkarācārya (श्रीमच्छङ्करभगवत्पूज्यपादः)",
  century: "8th Century CE",
  school: "Advaita Vedānta (Kevalādvaita — Śaṅkara Paramparā)",
  paramparaId: "advaita",
  schoolTag: "Stotra / Vedapāda",
  foundationalText:
    "110-Verse Śruti-Woven Hymn to Śrī Tripurasundarī (Each Verse Culminating in a Vedic/Upaniṣadic Pāda)",
  totalVersesOrSutras: "110 Classical Ślokas (3 Parts)",
  language: "Classical & Vedic Sanskrit (संस्कृतम्)",
  scriptStyle: "Varied Classical Metres (Anuṣṭubh, Upajāti, Āryā) with Vedic Fourth Pādas",
  description:
    "Śrī Tripurasundarīvedapādastotram (110 verses) is a celebrated Śruti-woven devotional-philosophical hymn traditionally attributed to Śrīmad Ādi Śaṅkarācārya (explicitly named in v. 109). In the classical Vedapāda form, nearly every stanza culminates with a verbatim phrase from the Ṛgveda, Yajurveda (Śrī Rudram, Durgāsūkta, Śrīsūkta), or the Principal Upaniṣads (Īśa, Kena, Kaṭha, Muṇḍaka, Taittirīya, Śvetāśvatara, Kaivalya). Across three chapters, it invokes Gaṇapati, Subrahmaṇya, and Sarasvatī, envisions Maṇidvīpa, Kāmeśvara, and Mahātripurasundarī (vv. 1–37), unfolds Śrīcakra worship, Kuṇḍalinī ascent, and Kādi/Oṁ contemplation (vv. 38–74), and culminates in non-dual Advaita realization ('neha nānāsti kiñcana', v. 79; 'etāvad anuśāsanam', v. 90), phalaśruti, and the immortal closing verse 'yatraiva yatraiva mano madīyam' (v. 110).",
  refutationsDet:
    "Refutes lifeless ritualism divorced from devotion (v. 33), dualistic fragmentation of Consciousness (v. 79), and neglect of the innermost Self (v. 77).",
  supportsDet:
    "Veda-Śrīvidyā synthesis, Advaita non-duality, Śrīcakra-deha-ātma aikya, Guru-kṛpā, Oṁ and Pañcadaśī contemplation, and omnipresent surrender.",
  chapters: [
    {
      id: "tsvp-ch1",
      chapterTitle: "Part I: Invocations, Maṇidvīpa & Cosmic Mother (Verses 1–37)",
      chapterTitleSanskrit: "प्रथमो भागः — मङ्गलाचरण-मणिद्वीप-जगज्जननी-स्तुतिः (श्लोकाः १–३७)",
      summary:
        "Vedic invocations to Gaṇapati, Ṣaṇmukha, and Sarasvatī, vision of the Ocean of Nectar, Maṇidvīpa, Cintāmaṇi palace, Kāmeśvara, Mahālakṣmī, and the Cosmic Lords empowered by Her grace.",
      verses: TRIPURASUNDARIVEDAPADASTOTRAM_VERSES.slice(0, 37),
    },
    {
      id: "tsvp-ch2",
      chapterTitle: "Part II: Vidyā, Śrīcakra & Inner Realization (Verses 38–74)",
      chapterTitleSanskrit: "द्वितीयो भागः — ब्रह्मविद्या-श्रीचक्र-अन्तःसाधना (श्लोकाः ३८–७४)",
      summary:
        "Śrīcakra meditation, Citśakti as the supreme goal, sādhana-catuṣṭaya, Oṁ and Kādi Vidyā, Kuṇḍalinī ascent, fearlessness, maternal refuge, and all gods abiding inside the Śrīcakra.",
      verses: TRIPURASUNDARIVEDAPADASTOTRAM_VERSES.slice(37, 74),
    },
    {
      id: "tsvp-ch3",
      chapterTitle: "Part III: Non-Dual Vision, Upāsanā & Phalaśruti (Verses 75–110)",
      chapterTitleSanskrit: "तृतीयो भागः — अद्वैतदर्शन-उपासना-फलश्रुतिः (श्लोकाः ७५–११०)",
      summary:
        "Advaita non-duality ('neha nānāsti kiñcana'), freedom from karma and rebirth, HRĪṀ and Pañcadaśī glory, Śrīcakra-Self oneness, light beyond sun and moon, phalaśruti, attribution to Śaṅkara, and 'yatraiva yatraiva'.",
      verses: TRIPURASUNDARIVEDAPADASTOTRAM_VERSES.slice(74, 110),
    },
  ],
};
