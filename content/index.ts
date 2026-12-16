import { audioUrl } from "@/constants/audio";
import { Meditation } from "@/types";
import breathingsJson from "./breathings.json";
import meditationsJson from "./meditations.json";
import testsJson from "./tests.json";

// All content ships inside the app. Meditation/sleep/nature items live in meditations.json; breathing
// exercises and psychological tests are exported from the old database with scripts/export-content.js.

type RawMeditation = {
  id: string;
  title: string;
  type: Meditation["type"];
  file: string;
  image: string;
  description: string;
  duration: number;
  isSuggested?: boolean;
};

const toMeditation = (m: RawMeditation & Record<string, any>): Meditation => ({
  ...m,
  file2: audioUrl(m.file),
  image2: audioUrl(m.image),
  isPro: false,
});

export const meditations: Meditation[] = (meditationsJson as RawMeditation[]).map(toMeditation);
export const breathings: Meditation[] = (breathingsJson as any[]).map(toMeditation);
export const tests: any[] = testsJson as any[];

export const findMeditation = (id: string) => meditations.find((m) => m.id === id);
export const findBreathing = (id: string) => breathings.find((b) => b.id === id);
