import { TikaEntry } from "./types";
import { CHANDOGYA_ADHYAYA_1_ANANDAGIRI_TIKAS } from "./chandogyopanisadAnandagiriAdhyaya1Data";

export const CHANDOGYOPANISAD_ANANDAGIRI_TIKAS: Record<string, TikaEntry> = {
  ...CHANDOGYA_ADHYAYA_1_ANANDAGIRI_TIKAS,
};

export function getChandogyopanisadAnandagiriTika(verseId?: string): TikaEntry | undefined {
  if (!verseId) return undefined;
  return CHANDOGYOPANISAD_ANANDAGIRI_TIKAS[verseId.toLowerCase().trim()];
}
