import { GranthaChapter } from "./types";
import { CHANDOGYA_ADHYAYA_6_PART_1 } from "./chandogyaAdhyaya6Part1Data";
import { CHANDOGYA_ADHYAYA_6_PART_2 } from "./chandogyaAdhyaya6Part2Data";

export const CHANDOGYA_ADHYAYA_6: GranthaChapter = {
  id: "chandogya-adhyaya-6",
  chapterTitle: "Adhyāya 6: Sadvidyā & The Immortal Mahāvākya 'Tat Tvam Asi'",
  chapterTitleSanskrit: "षष्ठोऽध्यायः (सद्विद्या, वाचारम्भणवादः, त्रिवृत्करणं, नवकृत्वस्तत्त्वमस्युपदेशश्च)",
  summary: "The sixth Adhyāya of the Chāndogya Upaniṣad—spanning all 16 Khaṇḍas (69 mantras in 65 verse-groups) with Ādi Śaṅkarācārya's complete Śaṅkarabhāṣya—is universally acknowledged as the philosophical zenith of the Sāmaveda and the foundational text of Kevalādvaita Vedānta. Sage Uddālaka Āruṇi instructs his proud son Śvetaketu on 'That Knowledge by which the unheard becomes heard, the unthought thought, the unknown known'. Opening with the revolutionary causality axiom (Vācārambhaṇa-vāda: modifications are mere names, clay alone is real), it establishes Pure Being prior to creation ('Sad eva saumyedam agra āsīd ekam evādvitīyam'). It details cosmic Triplication (Trivṛtkaraṇa), proves that the mind is nourished by food through a 15-day fast, explores deep sleep as reunion with Pure Being, and delivers nine unforgettable analogies culminating in the supreme non-dual Mahāvākya: 'Sa Ya Eṣo'ṇimaitadātmyam Idaṁ Sarvaṁ Tat Satyaṁ Sa Ātmā TAT TVAM ASI Śvetaketo!'",
  verses: [
    ...CHANDOGYA_ADHYAYA_6_PART_1,
    ...CHANDOGYA_ADHYAYA_6_PART_2
  ]
};
