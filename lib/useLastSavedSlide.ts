"use client";

import { useMemo, useSyncExternalStore } from "react";
import { VERSES_DATA } from "@/data/versesData";

const STORAGE_KEY = "last_verse_id";
const emptySubscribe = () => () => {};

/** Reads the user's last-viewed verse/chapter slide from localStorage safely. */
export function useLastSavedSlide() {
  const savedId = useSyncExternalStore(
    emptySubscribe,
    () => {
      try {
        return localStorage.getItem(STORAGE_KEY);
      } catch {
        return null;
      }
    },
    () => null
  );

  return useMemo(() => {
    if (!savedId) return null;
    return VERSES_DATA.find((item) => item.id === savedId) ?? null;
  }, [savedId]);
}
