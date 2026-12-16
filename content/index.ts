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

// file2/image2 are getters so the Backblaze download token (fetched at app start) is picked up
// at the moment an item is rendered or played, not when this module loads.
const toMeditation = (m: RawMeditation & Record<string, any>): Meditation =>
  Object.defineProperties({ ...m, isPro: false } as any, {
    file2: { get: () => audioUrl(m.file), enumerable: true },
    image2: { get: () => audioUrl(m.image), enumerable: true },
  }) as Meditation;

export const meditations: Meditation[] = (meditationsJson as RawMeditation[]).map(toMeditation);
export const breathings: Meditation[] = (breathingsJson as any[]).map(toMeditation);
export const tests: any[] = testsJson as any[];

export const findMeditation = (id: string) => meditations.find((m) => m.id === id);
export const findBreathing = (id: string) => breathings.find((b) => b.id === id);
