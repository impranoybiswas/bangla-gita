const SVG_CHAPTERS = new Set(["11", "13", "14", "15", "16", "17", "18"]);

/** Returns the public chapter artwork URL for a given chapter number ("1"-"18"). */
export function getChapterImageSrc(chapter?: string): string | null {
  if (!chapter) return null;
  const num = Number(chapter);
  if (!Number.isInteger(num) || num < 1 || num > 18) return null;
  const ext = SVG_CHAPTERS.has(String(num)) ? "svg" : "jpg";
  return `/chapters/chapter-${num}.${ext}`;
}
