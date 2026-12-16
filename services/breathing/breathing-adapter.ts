import { breathings, findBreathing } from "@/content";
import { useLocalLazyQuery, useLocalQuery } from "@/services/local/query";
import { Meditation } from "@/types";

export const useGetBreathingsQuery = (_arg?: null) =>
  useLocalQuery(() => ({ success: true, data: breathings as Meditation[] }), []);

export const useGetBreathingQuery = ({ id }: { id: string }) =>
  useLocalQuery(() => ({ success: true, meditation: findBreathing(id) as Meditation }), [id]);

export const useLazyGetBreathingQuery = () =>
  useLocalLazyQuery(({ id }: { id: string }) => {
    const meditation = findBreathing(id);
    if (!meditation) throw new Error("Breathing exercise not found");
    return { success: true, meditation };
  });
