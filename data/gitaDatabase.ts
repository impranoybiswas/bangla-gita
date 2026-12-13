// ============================================================================
// Shrimad Bhagavad Gita Complete Structured Database (Modular Barrel Export)
// ============================================================================

export type {
  AdjacentVersesResult,
  GitaChapter,
  GitaPillar,
  GitaSummary,
  GitaVerse,
  SearchGitaOptions,
  Speaker,
  YogaSection,
} from "./types";

export { GITA_SUMMARY } from "./summary";
export { GITA_CHAPTERS } from "./chapters";
export { GITA_VERSES } from "./verses";

export {
  getAdjacentChapterIds,
  getChapterById,
  getDailyShloka,
  getNextAndPrevVerse,
  getSpeakerLabel,
  getUniqueVerseTags,
  getVerseById,
  getVersesByChapter,
  normalizeNumerals,
  searchGitaVerses,
  toBengaliNumber,
} from "./helpers";
