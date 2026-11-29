import { GranthaChapter } from "./types";
import { CHANDOGYA_ADHYAYA_7_PART_1 } from "./chandogyaAdhyaya7Part1Data";
import { CHANDOGYA_ADHYAYA_7_PART_2 } from "./chandogyaAdhyaya7Part2Data";

export const CHANDOGYA_ADHYAYA_7: GranthaChapter = {
  id: "chandogya-adhyaya-7",
  chapterTitle: "Adhyāya 7: Bhūmā Vidyā — The Infinite Joy Beyond Grief",
  chapterTitleSanskrit: "सप्तमोऽध्यायः (भूमाविद्या, नारद-सनत्कुमारसंवादः, नामादिप्राणपर्यन्तोपासना, आहारशुद्धिः सत्त्वशुद्धिश्च)",
  summary: "The seventh Adhyāya contains the complete Bhūmā Vidyā across all 26 Khaṇḍas (51 mantras in 48 verse-groups), unfolded in the dialogue between the celestial sage Nārada and the enlightened master Sanatkumāra. Despite mastering all sacred Vedas and sciences, Nārada confesses he is only a knower of mantras, not a knower of the Self, and seeks liberation from sorrow. Sanatkumāra guides him through a progressive ladder of fifteen ascending realities—Name, Speech, Mind, Will, Thought, Meditation, Understanding, Strength, Food, Water, Fire, Space, Memory, Hope, and Vital Breath—before leading him beyond Prāṇa to Truth, Understanding, Reflection, Faith, Steadfastness, Activity, Joy, and the Infinite (Bhūmā). Culminating in 'Yo vai bhūmā tat sukham' and 'Āhāra-śuddhau sattva-śuddhiḥ', the chapter reveals complete Self-sovereignty (Svarājya) and unties all knots of the heart.",
  verses: [
    ...CHANDOGYA_ADHYAYA_7_PART_1,
    ...CHANDOGYA_ADHYAYA_7_PART_2,
  ],
};
