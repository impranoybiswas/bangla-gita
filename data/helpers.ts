import { GITA_CHAPTERS } from "./chapters";
import { GITA_VERSES } from "./verses";
import type {
  AdjacentVersesResult,
  GitaChapter,
  GitaVerse,
  SearchGitaOptions,
  Speaker,
} from "./types";

const BENGALI_NUMERALS = ["০", "১", "২", "৩", "৪", "৫", "৬", "৭", "৮", "৯"];
const BENGALI_TO_ASCII_MAP: Record<string, string> = {
  "০": "0",
  "১": "1",
  "২": "2",
  "৩": "3",
  "৪": "4",
  "৫": "5",
  "৬": "6",
  "৭": "7",
  "৮": "8",
  "৯": "9",
};

// Precomputed O(1) lookup indices that scale effortlessly to all 700 verses
const CHAPTER_BY_ID = new Map<number, GitaChapter>(
  GITA_CHAPTERS.map((ch) => [ch.id, ch]),
);

const VERSE_BY_ID = new Map<string, GitaVerse>();
const VERSE_GLOBAL_INDEX = new Map<string, number>();
const VERSES_BY_CHAPTER = new Map<number, GitaVerse[]>();

GITA_VERSES.forEach((verse, index) => {
  const key = verse.id.toLowerCase();
  VERSE_BY_ID.set(key, verse);
  VERSE_GLOBAL_INDEX.set(key, index);

  const list = VERSES_BY_CHAPTER.get(verse.chapterId);
  if (list) {
    list.push(verse);
  } else {
    VERSES_BY_CHAPTER.set(verse.chapterId, [verse]);
  }
});

/** Convert Arabic digits in a number or string into Bengali numerals */
export function toBengaliNumber(value: number | string): string {
  return String(value)
    .split("")
    .map((ch) => {
      const code = ch.charCodeAt(0);
      if (code >= 48 && code <= 57) {
        return BENGALI_NUMERALS[code - 48];
      }
      return ch;
    })
    .join("");
}

/** Normalize Bengali numerals in a string to ASCII digits for search matching */
export function normalizeNumerals(value: string): string {
  return value
    .split("")
    .map((ch) => BENGALI_TO_ASCII_MAP[ch] ?? ch)
    .join("");
}

/** Format a speaker name with traditional Sanskrit-Bengali 'উবাচ' attribution */
export function getSpeakerLabel(speaker: Speaker): string {
  return `${speaker} উবাচ`;
}

/** Get a single chapter metadata & summary by chapter number (1-18) */
export function getChapterById(chapterId: number): GitaChapter | undefined {
  return CHAPTER_BY_ID.get(chapterId);
}

/** Get all verses belonging to a specific chapter */
export function getVersesByChapter(chapterId: number): GitaVerse[] {
  return VERSES_BY_CHAPTER.get(chapterId) ?? [];
}

/** Get a specific verse by its formatted ID (e.g., 'BG-02.47') */
export function getVerseById(verseId: string): GitaVerse | undefined {
  return VERSE_BY_ID.get(verseId.trim().toLowerCase());
}

/**
 * Get previous & next verse both across the entire Gita and within the same chapter.
 */
export function getNextAndPrevVerse(verseId: string): AdjacentVersesResult {
  const normalized = verseId.trim().toLowerCase();
  const globalIndex = VERSE_GLOBAL_INDEX.get(normalized);

  if (globalIndex === undefined) {
    return {
      prev: null,
      next: null,
      prevInChapter: null,
      nextInChapter: null,
      indexInChapter: -1,
      totalInChapter: 0,
    };
  }

  const current = GITA_VERSES[globalIndex];
  const chapterVerses = getVersesByChapter(current.chapterId);
  const indexInChapter = chapterVerses.findIndex(
    (v) => v.id.toLowerCase() === normalized,
  );

  return {
    prev: globalIndex > 0 ? GITA_VERSES[globalIndex - 1] : null,
    next:
      globalIndex < GITA_VERSES.length - 1
        ? GITA_VERSES[globalIndex + 1]
        : null,
    prevInChapter:
      indexInChapter > 0 ? chapterVerses[indexInChapter - 1] : null,
    nextInChapter:
      indexInChapter >= 0 && indexInChapter < chapterVerses.length - 1
        ? chapterVerses[indexInChapter + 1]
        : null,
    indexInChapter,
    totalInChapter: chapterVerses.length,
  };
}

/**
 * Search verses across chapter numbers, shloka IDs (e.g. BG-02.47 or 2.47 / ২.৪৭),
 * Bengali meaning, transliteration, Sanskrit Devanagari, theme tags, and speaker.
 */
export function searchGitaVerses(
  query: string,
  options: SearchGitaOptions = {},
): GitaVerse[] {
  const { chapterId, yogaSection, speaker, limit } = options;
  const rawQuery = query.trim().toLowerCase();
  const asciiQuery = normalizeNumerals(rawQuery);

  // Support shorthand like "2.47", "2:47", "০২.৪৭"
  const chapterVerseMatch = asciiQuery.match(/^(\d{1,2})[.:/-](\d{1,3})$/);

  const filtered = GITA_VERSES.filter((v) => {
    if (chapterId !== undefined && v.chapterId !== chapterId) return false;
    if (speaker !== undefined && v.speaker !== speaker) return false;
    if (yogaSection !== undefined) {
      const ch = getChapterById(v.chapterId);
      if (!ch || ch.yogaSection !== yogaSection) return false;
    }

    if (!rawQuery) return true;

    if (chapterVerseMatch) {
      const qCh = Number(chapterVerseMatch[1]);
      const qVerse = Number(chapterVerseMatch[2]);
      if (v.chapterId === qCh && v.verseNumber === qVerse) return true;
    }

    const chapterMeta = getChapterById(v.chapterId);
    const chapterNumberMatch =
      /^\d{1,2}$/.test(asciiQuery) &&
      (v.chapterId === Number(asciiQuery) ||
        v.verseNumber === Number(asciiQuery));

    if (chapterNumberMatch) return true;

    return (
      v.id.toLowerCase().includes(asciiQuery) ||
      v.id.toLowerCase().includes(rawQuery) ||
      v.bengaliMeaning.toLowerCase().includes(rawQuery) ||
      v.bengaliTransliteration.toLowerCase().includes(rawQuery) ||
      v.sanskritDevanagari.toLowerCase().includes(rawQuery) ||
      v.tag.toLowerCase().includes(rawQuery) ||
      v.speaker.toLowerCase().includes(rawQuery) ||
      (v.keywords?.some((kw) => kw.toLowerCase().includes(rawQuery)) ?? false) ||
      (chapterMeta?.bengaliTitle.toLowerCase().includes(rawQuery) ?? false) ||
      (chapterMeta?.coreTheme.toLowerCase().includes(rawQuery) ?? false)
    );
  });

  return limit !== undefined ? filtered.slice(0, limit) : filtered;
}

/**
 * Deterministic daily shloka selector.
 * Uses local calendar day count so every day consistently surfaces an inspiring shloka.
 */
export function getDailyShloka(date: Date = new Date()): GitaVerse {
  if (GITA_VERSES.length === 0) {
    throw new Error("GITA_VERSES cannot be empty");
  }
  const dayNumber = Math.floor(
    Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()) / 86_400_000,
  );
  const index =
    ((dayNumber % GITA_VERSES.length) + GITA_VERSES.length) %
    GITA_VERSES.length;
  return GITA_VERSES[index];
}

/** Get unique theme tags across all verses for quick filter pills */
export function getUniqueVerseTags(): string[] {
  return Array.from(new Set(GITA_VERSES.map((v) => v.tag)));
}

/** Get adjacent chapter IDs (1-18) for seamless inter-chapter transitions */
export function getAdjacentChapterIds(chapterId: number): {
  prevChapterId: number | null;
  nextChapterId: number | null;
} {
  return {
    prevChapterId: chapterId > 1 ? chapterId - 1 : null,
    nextChapterId: chapterId < GITA_CHAPTERS.length ? chapterId + 1 : null,
  };
}
