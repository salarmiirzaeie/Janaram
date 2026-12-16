import { useCallback, useMemo, useState } from "react";

// Tiny stand-ins for RTK Query hooks. The app has no backend any more, so every "query" is
// answered synchronously from bundled content or from persisted state. Screens keep the
// familiar `{ data, isLoading, ... }` shape.
export function useLocalQuery<T>(compute: () => T, deps: unknown[]) {
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const data = useMemo(compute, deps);
  return { data, isLoading: false, isFetching: false, isError: false, error: undefined as any, refetch: () => {} };
}

export function useLocalMutation<A, R>(run: (arg: A) => R | Promise<R>) {
  const [isLoading, setIsLoading] = useState(false);
  const trigger = useCallback(
    (arg: A) => {
      const promise = (async () => {
        setIsLoading(true);
        try {
          return await run(arg);
        } finally {
          setIsLoading(false);
        }
      })();
      return Object.assign(promise, { unwrap: () => promise });
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [run]
  );
  return [trigger, { isLoading }] as const;
}

export function useLocalLazyQuery<A, R>(run: (arg: A) => R) {
  const [isLoading, setIsLoading] = useState(false);
  const trigger = useCallback(
    (arg: A) => {
      setIsLoading(true);
      try {
        const value = run(arg);
        const promise = Promise.resolve(value);
        return Object.assign(promise, { unwrap: () => promise });
      } finally {
        setIsLoading(false);
      }
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [run]
  );
  return [trigger, { isLoading }] as const;
}
