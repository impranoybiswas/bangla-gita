"use client";

import Link from "next/link";
import { useState } from "react";
import {
  getChapterById,
  getVerseById,
  toBengaliNumber,
  type GitaVerse,
} from "@/data/gitaDatabase";
import { useGita } from "./GitaContext";
import {
  BookmarkIcon,
  CheckIcon,
  CloseIcon,
  CopyIcon,
  TrashIcon,
} from "./Icons";

export function BookmarksDrawer() {
  const {
    bookmarks,
    isBookmarksOpen,
    setBookmarksOpen,
    toggleBookmark,
    clearBookmarks,
  } = useGita();
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const savedVerses = bookmarks
    .map((id) => getVerseById(id))
    .filter((v): v is GitaVerse => Boolean(v));

  const handleCopy = async (verse: GitaVerse) => {
    const text = `শ্রীমদ্ভগবদ্গীতা (${verse.id})\n\n${verse.sanskritDevanagari}\n\nউচ্চারণ:\n${verse.bengaliTransliteration}\n\nসরল অর্থ:\n${verse.bengaliMeaning}`;
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(verse.id);
      window.setTimeout(() => setCopiedId(null), 1800);
    } catch {
      // Clipboard API unavailable
    }
  };

  return (
    <div
      className={`fixed inset-0 z-50 transition-opacity duration-300 ${
        isBookmarksOpen
          ? "pointer-events-auto opacity-100"
          : "pointer-events-none opacity-0"
      }`}
      aria-hidden={!isBookmarksOpen}
    >
      {/* Backdrop */}
      <div
        onClick={() => setBookmarksOpen(false)}
        className="absolute inset-0 bg-black/50 backdrop-blur-xs"
      />

      {/* Right Slide-Over Drawer */}
      <aside
        role="dialog"
        aria-modal="true"
        aria-label="প্রিয় শ্লোক তালিকা"
        className={`absolute right-0 top-0 flex h-full w-[90vw] max-w-md flex-col border-l border-border-warm bg-parchment shadow-2xl transition-transform duration-300 ease-out ${
          isBookmarksOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex h-16 items-center justify-between border-b border-border-warm bg-card px-4">
          <div className="flex items-center gap-2.5">
            <BookmarkIcon
              filled
              className="h-5 w-5 text-maroon dark:text-gold"
            />
            <div>
              <h2 className="font-bengali-serif text-base font-bold text-charcoal">
                প্রিয় শ্লোক ({toBengaliNumber(savedVerses.length)})
              </h2>
              <p className="text-[11px] text-muted">
                সংরক্ষিত শ্লোকসমূহ ব্রাউজারে সংরক্ষিত থাকে
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setBookmarksOpen(false)}
            aria-label="প্রিয় শ্লোক তালিকা বন্ধ করুন"
            className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-border-warm bg-parchment text-charcoal transition hover:border-gold"
          >
            <CloseIcon className="h-4 w-4" />
          </button>
        </div>

        <div className="sacred-scroll flex-1 space-y-3 overflow-y-auto p-4">
          {savedVerses.length === 0 ? (
            <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-border-warm bg-card/60 px-6 py-14 text-center">
              <BookmarkIcon className="h-10 w-10 text-gold/70" />
              <p className="mt-3 font-bengali-serif text-base font-semibold text-charcoal">
                এখনো কোনো প্রিয় শ্লোক সংরক্ষিত নেই
              </p>
              <p className="mt-1.5 text-xs leading-relaxed text-muted">
                পাঠ করার সময় যেকোনো শ্লোকের বুকমার্ক বোতামে ক্লিক করলে তা এখানে যুক্ত হবে।
              </p>
            </div>
          ) : (
            savedVerses.map((verse) => {
              const chapter = getChapterById(verse.chapterId);
              const isCopied = copiedId === verse.id;

              return (
                <div
                  key={verse.id}
                  className="rounded-2xl border border-border-warm bg-card p-4 shadow-xs transition hover:border-gold/60"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <span className="inline-flex items-center rounded-md bg-maroon/10 px-2 py-0.5 text-xs font-bold text-maroon dark:bg-gold/15 dark:text-gold">
                        অধ্যায় {toBengaliNumber(verse.chapterId)} • শ্লোক{" "}
                        {toBengaliNumber(verse.verseNumber)}
                      </span>
                      {chapter && (
                        <p className="mt-1 text-xs font-medium text-muted">
                          {chapter.bengaliTitle}
                        </p>
                      )}
                    </div>

                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        onClick={() => handleCopy(verse)}
                        aria-label="শ্লোক কপি করুন"
                        className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-border-warm text-muted transition hover:border-gold hover:text-charcoal"
                      >
                        {isCopied ? (
                          <CheckIcon className="h-3.5 w-3.5 text-emerald-600" />
                        ) : (
                          <CopyIcon className="h-3.5 w-3.5" />
                        )}
                      </button>
                      <button
                        type="button"
                        onClick={() => toggleBookmark(verse.id)}
                        aria-label="প্রিয় তালিকা থেকে সরান"
                        className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-border-warm text-muted transition hover:border-rose-400 hover:text-rose-600"
                      >
                        <TrashIcon className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>

                  <p className="mt-2.5 font-devanagari text-sm leading-relaxed text-maroon dark:text-gold/95">
                    {verse.sanskritDevanagari}
                  </p>
                  <p className="mt-2 font-bengali-serif text-sm leading-relaxed text-charcoal">
                    {verse.bengaliMeaning}
                  </p>

                  <div className="mt-3 flex items-center justify-between border-t border-border-warm/70 pt-2.5">
                    <span className="text-[11px] text-muted">{verse.tag}</span>
                    <Link
                      href={`/chapter/${verse.chapterId}?shloka=${verse.id}`}
                      onClick={() => setBookmarksOpen(false)}
                      className="text-xs font-semibold text-maroon hover:underline dark:text-gold"
                    >
                      স্লাইডে পড়ুন →
                    </Link>
                  </div>
                </div>
              );
            })
          )}
        </div>

        {savedVerses.length > 0 && (
          <div className="border-t border-border-warm bg-card p-3">
            <button
              type="button"
              onClick={clearBookmarks}
              className="w-full rounded-xl border border-border-warm py-2 text-xs font-medium text-muted transition hover:border-rose-400 hover:text-rose-600"
            >
              সব প্রিয় শ্লোক মুছুন
            </button>
          </div>
        )}
      </aside>
    </div>
  );
}
