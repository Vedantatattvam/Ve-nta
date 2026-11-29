import { TikaEntry } from "./types";
import { AITAREYOPANISAD_ANANDAGIRI_PART1_TIKAS } from "./aitareyopanisadAnandagiriPart1Data";
import { AITAREYOPANISAD_ANANDAGIRI_PART2_TIKAS } from "./aitareyopanisadAnandagiriPart2Data";

export const AITAREYOPANISAD_ANANDAGIRI_TIKAS: Record<string, TikaEntry> = {
  ...AITAREYOPANISAD_ANANDAGIRI_PART1_TIKAS,
  ...AITAREYOPANISAD_ANANDAGIRI_PART2_TIKAS,
};

export function getAitareyopanisadAnandagiriTika(verseId?: string): TikaEntry | undefined {
  if (!verseId) return undefined;
  return AITAREYOPANISAD_ANANDAGIRI_TIKAS[verseId.toLowerCase().trim()];
}
