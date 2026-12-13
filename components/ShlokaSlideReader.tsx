"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  getAdjacentChapterIds,
  getChapterById,
  getSpeakerLabel,
  getVersesByChapter,
  toBengaliNumber,
  type GitaVerse,
} from "@/data/gitaDatabase";
import { useGita } from "./GitaContext";
import {
  BookmarkIcon,
  BookOpenIcon,
  CheckIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  ClockIcon,
  CopyIcon,
  EyeIcon,
  EyeOffIcon,
  LotusDividerIcon,
  ShareIcon,
} from "./Icons";

interface ShlokaSlideReaderProps {
  chapterId: number;
}

type ReaderViewMode = "slide" | "list";

export function ShlokaSlideReader({ chapterId }: ShlokaSlideReaderProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const requestedShlokaId = searchParams.get("shloka");

  const chapter = getChapterById(chapterId);
  const verses = useMemo(() => getVersesByChapter(chapterId), [chapterId]);
  const { prevChapterId, nextChapterId } = useMemo(
    () => getAdjacentChapterIds(chapterId),
    [chapterId],
  );
  const prevChapter = prevChapterId ? getChapterById(prevChapterId) : null;
  const nextChapter = nextChapterId ? getChapterById(nextChapterId) : null;

  const {
    fontScale,
    increaseFontScale,
    decreaseFontScale,
    canIncreaseFont,
    canDecreaseFont,
    showSanskrit,
    showTransliteration,
    toggleSanskrit,
    toggleTransliteration,
    isBookmarked,
    toggleBookmark,
    bookmarks,
    readVerses,
    markVerseAsRead,
    isSearchOpen,
    isBookmarksOpen,
    isSidebarOpen,
  } = useGita();

  // Compute initial index from ?shloka= query param when present
  const resolvedIndexFromQuery = useMemo(() => {
    if (!requestedShlokaId || verses.length === 0) return 0;
    const idx = verses.findIndex(
      (v) => v.id.toLowerCase() === requestedShlokaId.toLowerCase(),
    );
    return idx >= 0 ? idx : 0;
  }, [requestedShlokaId, verses]);

  const [manualSelection, setManualSelection] = useState<{
    chapterId: number;
    queryKey: string | null;
    index: number;
  }>({
    chapterId,
    queryKey: requestedShlokaId,
    index: resolvedIndexFromQuery,
  });

  const currentIndex =
    manualSelection.chapterId === chapterId &&
    manualSelection.queryKey === requestedShlokaId
      ? Math.min(manualSelection.index, Math.max(0, verses.length - 1))
      : resolvedIndexFromQuery;

  const setCurrentIndex = useCallback(
    (nextIdx: number) => {
      const clamped = Math.max(0, Math.min(nextIdx, verses.length - 1));
      setManualSelection({
        chapterId,
        queryKey: requestedShlokaId,
        index: clamped,
      });
    },
    [chapterId, requestedShlokaId, verses.length],
  );

  const [viewMode, setViewMode] = useState<ReaderViewMode>("slide");
  const [showChapterSummary, setShowChapterSummary] = useState(false);
  const [showIndexGrid, setShowIndexGrid] = useState(false);
  const [copiedVerseId, setCopiedVerseId] = useState<string | null>(null);
  const [shareToast, setShareToast] = useState<string | null>(null);
  const [swipeOffset, setSwipeOffset] = useState(0);

  const touchStartRef = useRef<{
    x: number;
    y: number;
    locked: "h" | "v" | null;
  } | null>(null);

  const currentVerse: GitaVerse | undefined = verses[currentIndex];

  // Record last-read position & mark verse as read in slide mode
  useEffect(() => {
    if (viewMode === "slide" && currentVerse) {
      markVerseAsRead(chapterId, currentVerse.id);
    }
  }, [chapterId, currentVerse, markVerseAsRead, viewMode]);

  const goToPrevious = useCallback(() => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
    } else if (prevChapterId) {
      router.push(`/chapter/${prevChapterId}`);
    }
  }, [currentIndex, prevChapterId, router, setCurrentIndex]);

  const goToNext = useCallback(() => {
    if (currentIndex < verses.length - 1) {
      setCurrentIndex(currentIndex + 1);
    } else if (nextChapterId) {
      router.push(`/chapter/${nextChapterId}`);
    }
  }, [currentIndex, nextChapterId, router, setCurrentIndex, verses.length]);

  // Keyboard arrow navigation (Left / Right) in slide mode
  useEffect(() => {
    if (viewMode !== "slide") return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (isSearchOpen || isBookmarksOpen || isSidebarOpen) return;
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.tagName === "SELECT" ||
          target.isContentEditable)
      ) {
        return;
      }

      if (e.key === "ArrowLeft") {
        e.preventDefault();
        goToPrevious();
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        goToNext();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [
    goToNext,
    goToPrevious,
    isBookmarksOpen,
    isSearchOpen,
    isSidebarOpen,
    viewMode,
  ]);

  // Touch swipe handlers for mobile slide experience
  const handleTouchStart = (e: React.TouchEvent) => {
    if (e.touches.length !== 1) return;
    touchStartRef.current = {
      x: e.touches[0].clientX,
      y: e.touches[0].clientY,
      locked: null,
    };
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    const start = touchStartRef.current;
    if (!start || e.touches.length !== 1) return;

    const dx = e.touches[0].clientX - start.x;
    const dy = e.touches[0].clientY - start.y;

    if (!start.locked && (Math.abs(dx) > 10 || Math.abs(dy) > 10)) {
      start.locked = Math.abs(dx) > Math.abs(dy) ? "h" : "v";
    }

    if (start.locked === "h") {
      setSwipeOffset(Math.max(-64, Math.min(64, dx * 0.45)));
    }
  };

  const handleTouchEnd = () => {
    const start = touchStartRef.current;
    if (start?.locked === "h") {
      if (swipeOffset < -26) {
        goToNext();
      } else if (swipeOffset > 26) {
        goToPrevious();
      }
    }
    touchStartRef.current = null;
    setSwipeOffset(0);
  };

  const formatVerseForSharing = (verse: GitaVerse) => {
    const chName = chapter ? ` (${chapter.bengaliTitle})` : "";
    return `শ্রীমদ্ভগবদ্গীতা — অধ্যায় ${toBengaliNumber(verse.chapterId)}, শ্লোক ${toBengaliNumber(verse.verseNumber)}${chName} [${verse.id}]\n\n${verse.sanskritDevanagari}\n\nবাংলা উচ্চারণ:\n${verse.bengaliTransliteration}\n\nসরল বঙ্গানুবাদ:\n${verse.bengaliMeaning}`;
  };

  const handleCopy = async (verse: GitaVerse) => {
    try {
      await navigator.clipboard.writeText(formatVerseForSharing(verse));
      setCopiedVerseId(verse.id);
      window.setTimeout(() => setCopiedVerseId(null), 2000);
    } catch {
      setShareToast("কপি করা সম্ভব হয়নি");
      window.setTimeout(() => setShareToast(null), 2200);
    }
  };

  const handleShare = async (verse: GitaVerse) => {
    const text = formatVerseForSharing(verse);
    const shareUrl =
      typeof window !== "undefined"
        ? `${window.location.origin}/chapter/${chapterId}?shloka=${verse.id}`
        : "";

    if (typeof navigator !== "undefined" && navigator.share) {
      try {
        await navigator.share({
          title: `শ্রীমদ্ভগবদ্গীতা — ${verse.id}`,
          text,
          url: shareUrl,
        });
        return;
      } catch (err) {
        if ((err as Error)?.name === "AbortError") return;
      }
    }

    try {
      await navigator.clipboard.writeText(`${text}\n\n${shareUrl}`);
      setShareToast("শেয়ার করার জন্য লিংক ও শ্লোক কপি হয়েছে");
      window.setTimeout(() => setShareToast(null), 2400);
    } catch {
      setShareToast("শেয়ার করা সম্ভব হয়নি");
      window.setTimeout(() => setShareToast(null), 2400);
    }
  };

  if (!chapter) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-16 text-center">
        <h1 className="font-bengali-serif text-2xl font-bold text-maroon dark:text-gold">
          অধ্যায়টি পাওয়া যায়নি
        </h1>
        <p className="mt-2 text-sm text-muted">
          শ্রীমদ্ভগবদ্গীতায় ১ থেকে ১৮ পর্যন্ত অধ্যায় রয়েছে।
        </p>
        <Link
          href="/"
          className="mt-5 inline-flex items-center rounded-xl bg-maroon px-5 py-2.5 text-sm font-semibold text-white dark:bg-gold dark:text-[#1F1F1F]"
        >
          মূল পাতায় ফিরুন
        </Link>
      </div>
    );
  }

  const progressPercent =
    verses.length > 0 ? ((currentIndex + 1) / verses.length) * 100 : 0;
  const bookmarked = currentVerse ? isBookmarked(currentVerse.id) : false;
  const isCopied = currentVerse ? copiedVerseId === currentVerse.id : false;

  return (
    <div className="mx-auto flex w-full max-w-4xl flex-col gap-5 px-3 py-5 sm:px-6 sm:py-7">
      {/* Chapter Header, View Switcher & Progress Bar */}
      <section className="rounded-2xl border border-border-warm bg-card p-4 sm:p-5 shadow-xs">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center rounded-lg bg-maroon/10 px-2.5 py-0.5 text-xs font-bold text-maroon dark:bg-gold/15 dark:text-gold">
                অধ্যায় {toBengaliNumber(chapter.id)}
              </span>
              <span className="rounded-md border border-border-warm bg-subtle px-2 py-0.5 text-[11px] font-medium text-muted">
                {chapter.yogaCategory}
              </span>
              <span className="inline-flex items-center gap-1 text-[11px] text-muted">
                <ClockIcon className="h-3.5 w-3.5" />
                {chapter.estimatedReadingTime}
              </span>
            </div>

            <h1 className="font-bengali-serif text-xl sm:text-2xl font-bold text-charcoal">
              {chapter.bengaliTitle}
            </h1>
            <p className="font-devanagari text-sm text-muted">
              {chapter.sanskritTitle} • সম্পূর্ণ{" "}
              {toBengaliNumber(verses.length)}টি শ্লোক
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 self-start">
            {/* View Mode Toggle: Slide vs All Chapter Shlokas */}
            <div
              role="group"
              aria-label="পাঠের ধরন"
              className="inline-flex rounded-xl border border-border-warm bg-parchment p-0.5"
            >
              <button
                type="button"
                onClick={() => setViewMode("slide")}
                className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                  viewMode === "slide"
                    ? "bg-maroon text-white shadow-xs dark:bg-gold dark:text-[#1F1F1F]"
                    : "text-muted hover:text-charcoal"
                }`}
              >
                স্লাইড পাঠ
              </button>
              <button
                type="button"
                onClick={() => setViewMode("list")}
                className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                  viewMode === "list"
                    ? "bg-maroon text-white shadow-xs dark:bg-gold dark:text-[#1F1F1F]"
                    : "text-muted hover:text-charcoal"
                }`}
              >
                সকল শ্লোক ({toBengaliNumber(verses.length)})
              </button>
            </div>

            <button
              type="button"
              onClick={() => setShowChapterSummary((prev) => !prev)}
              className="rounded-xl border border-border-warm bg-parchment px-3 py-1.5 text-xs font-semibold text-maroon transition hover:border-gold dark:text-gold"
            >
              {showChapterSummary ? "সারসংক্ষেপ লুকান" : "সারসংক্ষেপ"}
            </button>
          </div>
        </div>

        {showChapterSummary && (
          <div className="mt-3 rounded-xl border border-border-warm/80 bg-parchment/80 p-3.5 text-sm leading-relaxed text-charcoal/90 font-bengali-serif">
            {chapter.detailedSummary}
          </div>
        )}

        {/* Top Progress Bar + Quick Shloka Jump Controls (Slide Mode) */}
        {viewMode === "slide" && verses.length > 0 && (
          <div className="mt-4 space-y-3 border-t border-border-warm/70 pt-3.5">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
              <span className="font-semibold text-charcoal">
                শ্লোক অগ্রগতি:{" "}
                <span className="text-maroon dark:text-gold">
                  {toBengaliNumber(currentIndex + 1)} /{" "}
                  {toBengaliNumber(verses.length)}
                </span>
              </span>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => setShowIndexGrid((prev) => !prev)}
                  className={`rounded-lg border px-2.5 py-1 text-xs font-semibold transition ${
                    showIndexGrid
                      ? "border-maroon bg-maroon/10 text-maroon dark:border-gold dark:bg-gold/15 dark:text-gold"
                      : "border-border-warm bg-parchment text-charcoal hover:border-gold"
                  }`}
                >
                  {showIndexGrid
                    ? "শ্লোক সূচি বন্ধ করুন"
                    : `শ্লোক সূচি (১–${toBengaliNumber(verses.length)})`}
                </button>

                {/* Quick Shloka Jump Dropdown */}
                <label className="flex items-center gap-1.5">
                  <span className="hidden sm:inline text-muted">যান:</span>
                  <select
                    aria-label="শ্লোক নির্বাচন করুন"
                    value={currentIndex}
                    onChange={(e) => setCurrentIndex(Number(e.target.value))}
                    className="max-w-48 rounded-lg border border-border-warm bg-parchment px-2.5 py-1 text-xs font-semibold text-charcoal focus:border-gold focus:outline-none"
                  >
                    {verses.map((v, idx) => (
                      <option key={v.id} value={idx}>
                        শ্লোক {toBengaliNumber(v.verseNumber)} — {v.speaker}
                      </option>
                    ))}
                  </select>
                </label>
              </div>
            </div>

            <div className="h-1.5 w-full overflow-hidden rounded-full bg-subtle">
              <div
                className="h-full rounded-full bg-linear-to-r from-maroon to-gold transition-all duration-300 dark:from-gold dark:to-amber-300"
                style={{ width: `${progressPercent}%` }}
              />
            </div>

            {/* Expandable Chapter-Wise Shloka Number Grid */}
            {showIndexGrid && (
              <div className="rounded-xl border border-border-warm bg-parchment/85 p-3">
                <div className="mb-2 flex items-center justify-between text-[11px] text-muted">
                  <span>যেকোনো শ্লোক নম্বরে ক্লিক করে সরাসরি পাঠ করুন</span>
                  <span>মোট {toBengaliNumber(verses.length)}টি শ্লোক</span>
                </div>
                <div className="grid grid-cols-6 gap-1.5 sm:grid-cols-10 md:grid-cols-12">
                  {verses.map((v, idx) => {
                    const active = idx === currentIndex;
                    const read = readVerses.includes(v.id);
                    const saved = bookmarks.includes(v.id);
                    return (
                      <button
                        key={v.id}
                        type="button"
                        onClick={() => {
                          setCurrentIndex(idx);
                          setShowIndexGrid(false);
                        }}
                        title={`শ্লোক ${toBengaliNumber(v.verseNumber)} (${v.speaker})`}
                        className={`relative flex h-8 items-center justify-center rounded-lg text-xs font-semibold transition ${
                          active
                            ? "bg-maroon text-white shadow-xs ring-2 ring-gold/60 dark:bg-gold dark:text-[#1F1F1F]"
                            : read
                              ? "border border-emerald-500/40 bg-emerald-500/10 text-emerald-800 hover:border-gold dark:text-emerald-300"
                              : "border border-border-warm bg-card text-charcoal hover:border-gold hover:text-maroon dark:hover:text-gold"
                        }`}
                      >
                        {toBengaliNumber(v.verseNumber)}
                        {saved && (
                          <span
                            aria-hidden="true"
                            className="absolute right-0.5 top-0.5 h-1.5 w-1.5 rounded-full bg-gold"
                          />
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        )}
      </section>

      {/* MODE A: Distraction-Free Shloka Slide Viewport */}
      {viewMode === "slide" && (
        <>
          {currentVerse ? (
            <article
              key={currentVerse.id}
              onTouchStart={handleTouchStart}
              onTouchMove={handleTouchMove}
              onTouchEnd={handleTouchEnd}
              style={{
                transform: swipeOffset
                  ? `translateX(${swipeOffset}px)`
                  : undefined,
                transition: swipeOffset ? "none" : "transform 0.25s ease-out",
              }}
              className="animate-shloka-enter relative overflow-hidden rounded-3xl border border-gold/45 bg-card shadow-md select-text"
            >
              <div className="h-1.5 w-full bg-linear-to-r from-maroon via-gold to-maroon opacity-85" />

              {/* Reader Toolbar inside Card */}
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border-warm/80 bg-parchment/60 px-4 py-3 sm:px-6">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center rounded-full bg-maroon px-3 py-1 text-xs font-bold text-white dark:bg-gold dark:text-[#1F1F1F]">
                    অধ্যায় {toBengaliNumber(currentVerse.chapterId)} • শ্লোক{" "}
                    {toBengaliNumber(currentVerse.verseNumber)}
                  </span>
                  <span className="rounded-full border border-gold/50 bg-gold-soft/70 px-3 py-1 text-xs font-semibold text-maroon dark:text-gold">
                    {getSpeakerLabel(currentVerse.speaker)}
                  </span>
                  <span className="hidden sm:inline-block rounded-full border border-border-warm bg-card px-2.5 py-0.5 text-[11px] font-medium text-muted">
                    {currentVerse.tag}
                  </span>
                </div>

                {/* Visibility Toggles + Quick Font Controls */}
                <div className="flex flex-wrap items-center gap-1.5">
                  <button
                    type="button"
                    onClick={toggleSanskrit}
                    aria-pressed={showSanskrit}
                    className={`inline-flex items-center gap-1 rounded-lg border px-2.5 py-1 text-xs font-medium transition ${
                      showSanskrit
                        ? "border-gold/60 bg-gold-soft/70 text-maroon dark:text-gold"
                        : "border-border-warm bg-card text-muted"
                    }`}
                  >
                    {showSanskrit ? (
                      <EyeIcon className="h-3.5 w-3.5" />
                    ) : (
                      <EyeOffIcon className="h-3.5 w-3.5" />
                    )}
                    <span>সংস্কৃত</span>
                  </button>

                  <button
                    type="button"
                    onClick={toggleTransliteration}
                    aria-pressed={showTransliteration}
                    className={`inline-flex items-center gap-1 rounded-lg border px-2.5 py-1 text-xs font-medium transition ${
                      showTransliteration
                        ? "border-gold/60 bg-gold-soft/70 text-maroon dark:text-gold"
                        : "border-border-warm bg-card text-muted"
                    }`}
                  >
                    {showTransliteration ? (
                      <EyeIcon className="h-3.5 w-3.5" />
                    ) : (
                      <EyeOffIcon className="h-3.5 w-3.5" />
                    )}
                    <span>উচ্চারণ</span>
                  </button>

                  <div className="hidden sm:flex items-center rounded-lg border border-border-warm bg-card">
                    <button
                      type="button"
                      onClick={decreaseFontScale}
                      disabled={!canDecreaseFont}
                      aria-label="অক্ষর ছোট করুন"
                      className="px-2 py-1 text-xs font-bold text-charcoal disabled:opacity-35"
                    >
                      A-
                    </button>
                    <button
                      type="button"
                      onClick={increaseFontScale}
                      disabled={!canIncreaseFont}
                      aria-label="অক্ষর বড় করুন"
                      className="border-l border-border-warm px-2 py-1 text-xs font-bold text-charcoal disabled:opacity-35"
                    >
                      A+
                    </button>
                  </div>
                </div>
              </div>

              {/* Slide Body */}
              <div className="relative px-5 py-7 sm:px-10 sm:py-10">
                <div
                  aria-hidden="true"
                  className="sacred-radial-glow pointer-events-none absolute inset-0 opacity-45"
                />

                <div className="relative mx-auto max-w-2xl space-y-7 text-center">
                  <div className="sm:hidden">
                    <span className="inline-block rounded-full border border-border-warm bg-subtle px-3 py-0.5 text-[11px] font-medium text-muted">
                      {currentVerse.tag}
                    </span>
                  </div>

                  {showSanskrit && (
                    <div className="space-y-2">
                      <p className="text-[11px] font-semibold uppercase tracking-widest text-muted">
                        মূল সংস্কৃত শ্লোক
                      </p>
                      <p
                        style={{ fontSize: `${1.38 * fontScale}rem` }}
                        className="whitespace-pre-line font-devanagari font-semibold leading-[1.9] text-maroon dark:text-gold"
                      >
                        {currentVerse.sanskritDevanagari}
                      </p>
                    </div>
                  )}

                  {showTransliteration && (
                    <div className="space-y-2">
                      <p className="text-[11px] font-semibold uppercase tracking-widest text-muted">
                        বাংলা উচ্চারণ
                      </p>
                      <p
                        style={{ fontSize: `${1.08 * fontScale}rem` }}
                        className="whitespace-pre-line font-bengali-serif leading-[1.85] text-charcoal/85"
                      >
                        {currentVerse.bengaliTransliteration}
                      </p>
                    </div>
                  )}

                  <div className="flex justify-center text-gold">
                    <LotusDividerIcon className="h-5 w-28" />
                  </div>

                  <div className="rounded-2xl border border-border-warm/90 bg-parchment/85 p-5 sm:p-6 text-left sm:text-center shadow-2xs">
                    <p className="mb-2 text-[11px] font-semibold uppercase tracking-widest text-maroon/80 dark:text-gold/85">
                      সরল বঙ্গানুবাদ
                    </p>
                    <p
                      style={{ fontSize: `${1.16 * fontScale}rem` }}
                      className="font-bengali-serif font-medium leading-[1.85] text-charcoal"
                    >
                      {currentVerse.bengaliMeaning}
                    </p>
                  </div>
                </div>
              </div>

              {/* Card Footer Actions */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border-warm/80 bg-parchment/50 px-4 py-3 sm:px-6">
                <span className="font-mono text-xs text-muted">
                  {currentVerse.id}
                </span>

                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => toggleBookmark(currentVerse.id)}
                    className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-semibold transition ${
                      bookmarked
                        ? "border-maroon bg-maroon text-white dark:border-gold dark:bg-gold dark:text-[#1F1F1F]"
                        : "border-border-warm bg-card text-charcoal hover:border-gold"
                    }`}
                  >
                    <BookmarkIcon filled={bookmarked} className="h-3.5 w-3.5" />
                    <span>{bookmarked ? "সংরক্ষিত" : "প্রিয় শ্লোক"}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => handleCopy(currentVerse)}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-border-warm bg-card px-3 py-1.5 text-xs font-semibold text-charcoal transition hover:border-gold"
                  >
                    {isCopied ? (
                      <>
                        <CheckIcon className="h-3.5 w-3.5 text-emerald-600" />
                        <span>কপি হয়েছে</span>
                      </>
                    ) : (
                      <>
                        <CopyIcon className="h-3.5 w-3.5" />
                        <span>কপি</span>
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={() => handleShare(currentVerse)}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-border-warm bg-card px-3 py-1.5 text-xs font-semibold text-charcoal transition hover:border-gold"
                  >
                    <ShareIcon className="h-3.5 w-3.5" />
                    <span>শেয়ার</span>
                  </button>
                </div>
              </div>

              {shareToast && (
                <div className="border-t border-gold/40 bg-gold-soft px-4 py-2 text-center text-xs font-medium text-maroon dark:text-gold">
                  {shareToast}
                </div>
              )}
            </article>
          ) : (
            <div className="rounded-2xl border border-border-warm bg-card p-8 text-center">
              <p className="font-bengali-serif text-base text-muted">
                এই অধ্যায়ে এখনো কোনো শ্লোক যুক্ত করা হয়নি।
              </p>
            </div>
          )}

          {/* Slide Navigation Controls */}
          <div className="flex flex-col gap-3">
            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={goToPrevious}
                disabled={currentIndex === 0 && !prevChapter}
                className="inline-flex items-center justify-center gap-2 rounded-2xl border border-border-warm bg-card px-4 py-3.5 text-sm font-semibold text-charcoal shadow-xs transition hover:border-gold hover:text-maroon disabled:cursor-not-allowed disabled:opacity-40 dark:hover:text-gold"
              >
                <ChevronLeftIcon className="h-4 w-4 shrink-0" />
                <span className="truncate">
                  {currentIndex > 0
                    ? "পূর্ববর্তী শ্লোক"
                    : prevChapter
                      ? `অধ্যায় ${toBengaliNumber(prevChapter.id)}`
                      : "পূর্ববর্তী শ্লোক"}
                </span>
              </button>

              <button
                type="button"
                onClick={goToNext}
                disabled={currentIndex >= verses.length - 1 && !nextChapter}
                className="inline-flex items-center justify-center gap-2 rounded-2xl bg-maroon px-4 py-3.5 text-sm font-semibold text-white shadow-sm transition hover:bg-maroon-hover disabled:cursor-not-allowed disabled:opacity-40 dark:bg-gold dark:text-[#1F1F1F] dark:hover:bg-gold/90"
              >
                <span className="truncate">
                  {currentIndex < verses.length - 1
                    ? "পরবর্তী শ্লোক"
                    : nextChapter
                      ? `পরবর্তী: অধ্যায় ${toBengaliNumber(nextChapter.id)}`
                      : "সমাপ্ত"}
                </span>
                <ChevronRightIcon className="h-4 w-4 shrink-0" />
              </button>
            </div>

            <p className="text-center text-[11px] text-muted">
              মোবাইলে ডান-বাম সোয়াইপ করুন অথবা কিবোর্ডের ← / → তীর ব্যবহার করুন
            </p>
          </div>
        </>
      )}

      {/* MODE B: Organized All Chapter Shlokas List View */}
      {viewMode === "list" && (
        <section className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-border-warm bg-subtle/60 px-4 py-2.5 text-xs">
            <span className="font-semibold text-charcoal">
              অধ্যায় {toBengaliNumber(chapter.id)}-এর সকল{" "}
              {toBengaliNumber(verses.length)}টি শ্লোক
            </span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={toggleSanskrit}
                className={`rounded-lg border px-2.5 py-1 font-medium ${
                  showSanskrit
                    ? "border-gold/60 bg-gold-soft/70 text-maroon dark:text-gold"
                    : "border-border-warm bg-card text-muted"
                }`}
              >
                সংস্কৃত
              </button>
              <button
                type="button"
                onClick={toggleTransliteration}
                className={`rounded-lg border px-2.5 py-1 font-medium ${
                  showTransliteration
                    ? "border-gold/60 bg-gold-soft/70 text-maroon dark:text-gold"
                    : "border-border-warm bg-card text-muted"
                }`}
              >
                উচ্চারণ
              </button>
            </div>
          </div>

          <div className="space-y-4">
            {verses.map((verse, idx) => {
              const saved = isBookmarked(verse.id);
              const copied = copiedVerseId === verse.id;
              return (
                <article
                  key={verse.id}
                  className="rounded-2xl border border-border-warm bg-card p-5 shadow-2xs transition hover:border-gold/60"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border-warm/70 pb-3">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="inline-flex items-center rounded-lg bg-maroon px-2.5 py-0.5 text-xs font-bold text-white dark:bg-gold dark:text-[#1F1F1F]">
                        শ্লোক {toBengaliNumber(verse.verseNumber)}
                      </span>
                      <span className="rounded-full border border-gold/40 bg-gold-soft/60 px-2.5 py-0.5 text-xs font-semibold text-maroon dark:text-gold">
                        {getSpeakerLabel(verse.speaker)}
                      </span>
                      <span className="font-mono text-[11px] text-muted">
                        {verse.id}
                      </span>
                    </div>

                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => toggleBookmark(verse.id)}
                        aria-label="প্রিয় শ্লোক"
                        className={`inline-flex h-8 w-8 items-center justify-center rounded-lg border transition ${
                          saved
                            ? "border-maroon bg-maroon/10 text-maroon dark:border-gold dark:bg-gold/15 dark:text-gold"
                            : "border-border-warm bg-parchment text-muted hover:text-charcoal"
                        }`}
                      >
                        <BookmarkIcon filled={saved} className="h-3.5 w-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleCopy(verse)}
                        aria-label="কপি করুন"
                        className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-border-warm bg-parchment text-muted transition hover:text-charcoal"
                      >
                        {copied ? (
                          <CheckIcon className="h-3.5 w-3.5 text-emerald-600" />
                        ) : (
                          <CopyIcon className="h-3.5 w-3.5" />
                        )}
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setCurrentIndex(idx);
                          setViewMode("slide");
                          window.scrollTo({ top: 0, behavior: "smooth" });
                        }}
                        className="inline-flex items-center gap-1 rounded-lg border border-border-warm bg-parchment px-2.5 py-1.5 text-xs font-semibold text-maroon transition hover:border-gold dark:text-gold"
                      >
                        <BookOpenIcon className="h-3.5 w-3.5" />
                        <span>স্লাইডে পড়ুন</span>
                      </button>
                    </div>
                  </div>

                  <div className="mt-4 space-y-3">
                    {showSanskrit && (
                      <p
                        style={{ fontSize: `${1.16 * fontScale}rem` }}
                        className="whitespace-pre-line font-devanagari font-medium leading-relaxed text-maroon dark:text-gold"
                      >
                        {verse.sanskritDevanagari}
                      </p>
                    )}

                    {showTransliteration && (
                      <p
                        style={{ fontSize: `${0.98 * fontScale}rem` }}
                        className="whitespace-pre-line font-bengali-serif leading-relaxed text-charcoal/85"
                      >
                        {verse.bengaliTransliteration}
                      </p>
                    )}

                    <p
                      style={{ fontSize: `${1.04 * fontScale}rem` }}
                      className="rounded-xl bg-parchment/80 p-3.5 font-bengali-serif leading-relaxed text-charcoal"
                    >
                      {verse.bengaliMeaning}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>

          {/* Chapter Prev / Next Navigation at bottom of list */}
          <div className="grid grid-cols-2 gap-3 pt-2">
            {prevChapter ? (
              <Link
                href={`/chapter/${prevChapter.id}`}
                className="inline-flex items-center justify-center gap-2 rounded-2xl border border-border-warm bg-card px-4 py-3 text-sm font-semibold text-charcoal transition hover:border-gold"
              >
                <ChevronLeftIcon className="h-4 w-4" />
                <span>অধ্যায় {toBengaliNumber(prevChapter.id)}</span>
              </Link>
            ) : (
              <div />
            )}

            {nextChapter && (
              <Link
                href={`/chapter/${nextChapter.id}`}
                className="inline-flex items-center justify-center gap-2 rounded-2xl bg-maroon px-4 py-3 text-sm font-semibold text-white transition hover:bg-maroon-hover dark:bg-gold dark:text-[#1F1F1F]"
              >
                <span>পরবর্তী: অধ্যায় {toBengaliNumber(nextChapter.id)}</span>
                <ChevronRightIcon className="h-4 w-4" />
              </Link>
            )}
          </div>
        </section>
      )}
    </div>
  );
}
