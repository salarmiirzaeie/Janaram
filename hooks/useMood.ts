import { useAppSelector } from "@/hooks/useAppSelector";
import { IMood, setMood } from "@/redux/mood/mood-slice";
import { format } from "date-fns";
import { useCallback, useMemo } from "react";
import { useDispatch } from "react-redux";

export const todayKey = () => format(new Date(), "yyyy-MM-dd");

// Mood history lives only on the device (redux-persist -> AsyncStorage, newest 30 days).
export function useMood() {
  const moods = useAppSelector((state) => state.mood) as IMood[];
  const dispatch = useDispatch();

  const today = useMemo(() => moods.find((m) => m.date === todayKey()), [moods]);

  // Consecutive days with a registered mood, counting back from today (or yesterday if today isn't logged yet).
  const streak = useMemo(() => {
    const dates = new Set(moods.filter((m) => m.mood !== null).map((m) => m.date));
    const cursor = new Date();
    if (!dates.has(format(cursor, "yyyy-MM-dd"))) cursor.setDate(cursor.getDate() - 1);
    let count = 0;
    while (dates.has(format(cursor, "yyyy-MM-dd"))) {
      count++;
      cursor.setDate(cursor.getDate() - 1);
    }
    return count;
  }, [moods]);

  const saveMood = useCallback(
    (mood: number, note?: string) => {
      const isFirstToday = !moods.some((m) => m.date === todayKey());
      dispatch(setMood({ date: todayKey(), mood, note }));
      return { isTodayFirstMood: isFirstToday };
    },
    [dispatch, moods]
  );

  return { moods, today, streak, saveMood };
}
