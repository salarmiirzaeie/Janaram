import { tests } from "@/content";
import { useLocalMutation, useLocalQuery } from "@/services/local/query";

// Tests are bundled (content/tests.json) and scored on the device, using the same rules the server used:
// sum the answer scores and pick the interpretation range that contains the total.
export const useGetTestsQuery = (_arg?: unknown) =>
  useLocalQuery(
    () => ({ success: true, data: tests.map(({ questions, ...rest }) => rest) }),
    []
  );

export const useGetSingleTestQuery = ({ id }: { id: string }) =>
  useLocalQuery((): { success: boolean; data: any } => {
    const test = tests.find((t) => t.test_id === id);
    return { success: !!test, data: test };
  }, [id]);

export const useSubmitTestMutation = () =>
  useLocalMutation(({ id, data }: { id: string; data: { answers: { questionId: number; score: number }[] } }) => {
    const test = tests.find((t) => t.test_id === id);
    if (!test) throw new Error("test not found");
    const totalScore = data.answers.reduce((sum, a) => sum + a.score, 0);
    const range = test.interpretation?.ranges?.find((r: any) => totalScore >= r.min_score && totalScore <= r.max_score);
    if (!range) throw new Error("score out of range");
    return {
      success: true,
      data: {
        totalScore,
        resultTitle: range.title,
        resultDescription: range.description,
        meditationSuggestion: range.meditation_suggestion,
      },
    };
  });
