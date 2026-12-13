"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import {
  GITA_VERSES,
  getChapterById,
  getSpeakerLabel,
  searchGitaVerses,
  toBengaliNumber,
  type YogaSection,
} from "@/data/gitaDatabase";
import { useGita } from "./GitaContext";
import { CloseIcon, SearchIcon } from "./Icons";

const SECTION_OPTIONS: Array<{ label: string; value: YogaSection | "ALL" }> = [
  { label: "সব যোগ", value: "ALL" },
  { label: "কর্মযোগ", value: "কর্মযোগ" },
  { label: "ভক্তিযোগ", value: "ভক্তিযোগ" },
  { label: "জ্ঞানযোগ", value: "জ্ঞানযোগ" },
];

export function SearchModal() {
  const { isSearchOpen, setSearchOpen } = useGita();
  const [query, setQuery] = useState("");
  const [yogaFilter, setYogaFilter] = useState<YogaSection | "ALL">("ALL");
  const [showAllResults, setShowAllResults] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const quickTags = useMemo(
    () =>
      Array.from(
        new Set(
          GITA_VERSES.filter((v) => v.keywords && v.keywords.length > 0).map(
            (v) => v.tag,
          ),
        ),
      ).slice(0, 8),
    [],
  );

  useEffect(() => {
    if (isSearchOpen) {
      const timer = window.setTimeout(() => {
        inputRef.current?.focus();
      }, 40);
      return () => window.clearTimeout(timer);
    }
  }, [isSearchOpen]);

  const results = useMemo(() => {
    return searchGitaVerses(query, {
      yogaSection: yogaFilter === "ALL" ? undefined : yogaFilter,
    });
  }, [query, yogaFilter]);

  const visibleResults = useMemo(() => {
    if (showAllResults || results.length <= 40) return results;
    return results.slice(0, 40);
  }, [results, showAllResults]);

  if (!isSearchOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="গীতা শ্লোক অনুসন্ধান"
      className="fixed inset-0 z-50 flex items-start justify-center p-3 pt-10 sm:p-6 sm:pt-16"
    >
      {/* Backdrop */}
      <div
        onClick={() => setSearchOpen(false)}
        className="fixed inset-0 bg-black/55 backdrop-blur-xs"
      />

      {/* Modal Container */}
      <div className="relative z-10 flex max-h-[84vh] w-full max-w-2xl flex-col overflow-hidden rounded-2xl border border-gold/40 bg-parchment shadow-2xl">
        {/* Search Input Header */}
        <div className="flex items-center gap-3 border-b border-border-warm bg-card px-4 py-3.5">
          <SearchIcon className="h-5 w-5 shrink-0 text-maroon dark:text-gold" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="শ্লোক নম্বর (যেমন BG-02.47 বা ২.৪৭), বাংলা অর্থ, বা বিষয় লিখুন..."
            className="w-full bg-transparent text-sm sm:text-base text-charcoal placeholder:text-muted/70 focus:outline-none"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery("")}
              className="shrink-0 rounded-lg px-2 py-1 text-xs font-medium text-muted hover:bg-subtle hover:text-charcoal"
            >
              মুছুন
            </button>
          )}
          <button
            type="button"
            onClick={() => setSearchOpen(false)}
            aria-label="অনুসন্ধান বন্ধ করুন"
            className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-border-warm text-muted transition hover:text-charcoal"
          >
            <CloseIcon className="h-4 w-4" />
          </button>
        </div>

        {/* Filter Bar & Theme Chips */}
        <div className="border-b border-border-warm bg-subtle/50 px-4 py-2.5 space-y-2">
          <div className="flex flex-wrap items-center gap-1.5">
            {SECTION_OPTIONS.map((sec) => {
              const active = yogaFilter === sec.value;
              return (
                <button
                  key={sec.value}
                  type="button"
                  onClick={() => setYogaFilter(sec.value)}
                  className={`rounded-lg px-2.5 py-1 text-xs font-medium transition ${
                    active
                      ? "bg-maroon text-white dark:bg-gold dark:text-[#1F1F1F]"
                      : "border border-border-warm bg-card text-muted hover:text-charcoal"
                  }`}
                >
                  {sec.label}
                </button>
              );
            })}
            <span className="ml-auto text-xs text-muted">
              {toBengaliNumber(results.length)}টি শ্লোক
            </span>
          </div>

          <div className="flex items-center gap-1.5 overflow-x-auto pb-0.5 sacred-scroll">
            <span className="shrink-0 text-[11px] font-medium text-muted">
              বিষয়:
            </span>
            {quickTags.map((tag) => (
              <button
                key={tag}
                type="button"
                onClick={() => setQuery(tag)}
                className="shrink-0 rounded-full border border-border-warm bg-card px-2.5 py-0.5 text-[11px] text-charcoal transition hover:border-gold hover:text-maroon dark:hover:text-gold"
              >
                {tag}
              </button>
            ))}
          </div>
        </div>

        {/* Results */}
        <div className="sacred-scroll flex-1 divide-y divide-border-warm overflow-y-auto p-2 sm:p-3">
          {results.length === 0 ? (
            <div className="py-12 text-center">
              <p className="font-bengali-serif text-base font-semibold text-charcoal">
                কোনো শ্লোক খুঁজে পাওয়া যায়নি
              </p>
              <p className="mt-1 text-xs text-muted">
                অন্য কোনো শব্দ, অধ্যায় নম্বর (১-১৮), বা শ্লোক আইডি (যেমন BG-02.47) চেষ্টা করুন।
              </p>
            </div>
          ) : (
            <>
              {visibleResults.map((verse) => {
                const chapter = getChapterById(verse.chapterId);
                return (
                  <Link
                    key={verse.id}
                    href={`/chapter/${verse.chapterId}?shloka=${verse.id}`}
                    onClick={() => setSearchOpen(false)}
                    className="block rounded-xl p-3 transition hover:bg-card"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="inline-flex items-center rounded-md bg-maroon/10 px-2 py-0.5 text-xs font-bold text-maroon dark:bg-gold/15 dark:text-gold">
                          অধ্যায় {toBengaliNumber(verse.chapterId)} • শ্লোক{" "}
                          {toBengaliNumber(verse.verseNumber)}
                        </span>
                        <span className="text-[11px] font-mono text-muted">
                          {verse.id}
                        </span>
                        <span className="text-xs text-muted">
                          • {getSpeakerLabel(verse.speaker)}
                        </span>
                      </div>
                      <span className="rounded-full border border-gold/40 bg-gold-soft/60 px-2 py-0.5 text-[11px] font-medium text-maroon dark:text-gold">
                        {verse.tag}
                      </span>
                    </div>

                    {chapter && (
                      <p className="mt-1 text-[11px] font-medium text-muted">
                        {chapter.bengaliTitle}
                      </p>
                    )}

                    <p className="mt-1.5 line-clamp-1 font-devanagari text-sm text-charcoal/85">
                      {verse.sanskritDevanagari.replace(/\n/g, " ")}
                    </p>
                    <p className="mt-1 line-clamp-2 font-bengali-serif text-sm leading-relaxed text-charcoal">
                      {verse.bengaliMeaning}
                    </p>
                  </Link>
                );
              })}

              {!showAllResults && results.length > visibleResults.length && (
                <div className="py-3 text-center">
                  <button
                    type="button"
                    onClick={() => setShowAllResults(true)}
                    className="rounded-xl border border-border-warm bg-card px-4 py-2 text-xs font-semibold text-maroon transition hover:border-gold dark:text-gold"
                  >
                    বাকি {toBengaliNumber(results.length - visibleResults.length)}টি শ্লোক দেখুন
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}
