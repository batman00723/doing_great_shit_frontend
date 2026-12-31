"use client";

import { useCallback, useEffect, useState } from "react";
import { errorText } from "./api";

/** Loads data for a page and keeps its state. `load` has to be stable (useCallback). */
export function useLoad<T>(load: () => Promise<T>) {
  const [state, setState] = useState<{ data: T | null; error: string; loading: boolean }>({
    data: null,
    error: "",
    loading: true,
  });
  const [round, setRound] = useState(0);

  useEffect(() => {
    let current = true;
    load().then(
      (data) => current && setState({ data, error: "", loading: false }),
      (e) => current && setState((s) => ({ ...s, error: errorText(e), loading: false })),
    );
    return () => {
      current = false;
    };
  }, [load, round]);

  /** Asks again and keeps showing the old data meanwhile. */
  const reload = useCallback(() => setRound((n) => n + 1), []);
  const retry = useCallback(() => {
    setState((s) => ({ ...s, error: "", loading: true }));
    reload();
  }, [reload]);

  return { ...state, reload, retry };
}
