import { findMeditation, meditations } from "@/content";
import { useLocalLazyQuery, useLocalQuery } from "@/services/local/query";
import { Meditation } from "@/types";

const byType = (type: string) => meditations.filter((m) => m.type === type);

// Same hook names the screens used when these came from the API.
export const useMeditationsWithCategoryQuery = ({ category }: { category: string }) =>
  useLocalQuery(() => ({ meditations: byType(category) }), [category]);

export const useSuggestedMeditationsQuery = (_arg?: null) =>
  useLocalQuery(() => ({ meditations: meditations.filter((m) => m.isSuggested) }), []);

export const useGetMeditationQuery = ({ id }: { id: string }) =>
  useLocalQuery(() => ({ meditation: findMeditation(id) as Meditation }), [id]);

export const useGetMeditationsQuery = (_arg?: null) => useLocalQuery(() => ({ meditations }), []);

export const useGetExploreQuery = (_arg?: null, _options?: unknown) =>
  useLocalQuery(
    () => ({
      meditations: {
        calm: byType("calm"),
        love: byType("love"),
        instrumental: byType("instrumental"),
        sleep: byType("sleep"),
        sleepMusic: byType("sleep-music"),
        nature: byType("nature"),
        story: byType("story"),
        self: byType("self"),
      },
    }),
    []
  );

export const useLazyGetMeditationQuery = () =>
  useLocalLazyQuery(({ id }: { id: string }) => {
    const meditation = findMeditation(id);
    if (!meditation) throw new Error("Meditation not found");
    return { meditation };
  });
