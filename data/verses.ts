import gitaVersesJson from "./gitaVerses.json";
import type { GitaVerse } from "./types";

const RAW_GITA_VERSES = gitaVersesJson as GitaVerse[];

/**
 * Complete chronologically sorted verse database (all 18 chapters, 701 verses).
 */
export const GITA_VERSES: GitaVerse[] = [...RAW_GITA_VERSES].sort((a, b) => {
  if (a.chapterId !== b.chapterId) return a.chapterId - b.chapterId;
  return a.verseNumber - b.verseNumber;
});
