import { TikaEntry } from "./types";
import { BRHADARANYAKA_ADHYAYA_1_ANANDAGIRI_TIKAS } from "./brhadaranyakopanisadAnandagiriAdhyaya1Data";
import { BRHADARANYAKA_ADHYAYA_2_ANANDAGIRI_TIKAS } from "./brhadaranyakopanisadAnandagiriAdhyaya2Data";
import { BRHADARANYAKA_ADHYAYA_3_ANANDAGIRI_TIKAS } from "./brhadaranyakopanisadAnandagiriAdhyaya3Data";
import { BRHADARANYAKA_ADHYAYA_4_ANANDAGIRI_TIKAS } from "./brhadaranyakopanisadAnandagiriAdhyaya4Data";

export const BRHADARANYAKOPANISAD_ANANDAGIRI_TIKAS: Record<string, TikaEntry> = {
  ...BRHADARANYAKA_ADHYAYA_1_ANANDAGIRI_TIKAS,
  ...BRHADARANYAKA_ADHYAYA_2_ANANDAGIRI_TIKAS,
  ...BRHADARANYAKA_ADHYAYA_3_ANANDAGIRI_TIKAS,
  ...BRHADARANYAKA_ADHYAYA_4_ANANDAGIRI_TIKAS,
};

export function getBrhadaranyakopanisadAnandagiriTika(verseId?: string): TikaEntry | undefined {
  if (!verseId) return undefined;
  return BRHADARANYAKOPANISAD_ANANDAGIRI_TIKAS[verseId.toLowerCase().trim()];
}
