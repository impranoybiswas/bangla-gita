"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import {
  GITA_CHAPTERS,
  getVersesByChapter,
  toBengaliNumber,
  type YogaSection,
} from "@/data/gitaDatabase";
import { useGita } from "./GitaContext";
import { CheckIcon, CloseIcon, HomeIcon } from "./Icons";

const YOGA_FILTERS: Array<{ label: string; value: YogaSection | "ALL" }> = [
  { label: "সকল", value: "ALL" },
  { label: "কর্মযোগ", value: "কর্মযোগ" },
  { label: "ভক্তিযোগ", value: "ভক্তিযোগ" },
  { label: "জ্ঞানযোগ", value: "জ্ঞানযোগ" },
];

const YOGA_BADGE_CLASS: Record<YogaSection, string> = {
  কর্মযোগ:
    "bg-amber-100/80 text-amber-900 border-amber-300/60 dark:bg-amber-950/50 dark:text-amber-200 dark:border-amber-800/60",
  ভক্তিযোগ:
    "bg-rose-100/80 text-rose-900 border-rose-300/60 dark:bg-rose-950/50 dark:text-rose-200 dark:border-rose-800/60",
  জ্ঞানযোগ:
    "bg-emerald-100/80 text-emerald-900 border-emerald-300/60 dark:bg-emerald-950/50 dark:text-emerald-200 dark:border-emerald-800/60",
};

function SidebarContent({ onNavigate }: { onNavigate?: () => void }) {
  const pathname = usePathname();
  const { readVerses } = useGita();
  const [filter, setFilter] = useState<YogaSection | "ALL">("ALL");

  const activeChapterMatch = pathname.match(/^\/chapter\/(\d+)/);
  const activeChapterId = activeChapterMatch
    ? Number(activeChapterMatch[1])
    : null;

  const chapters =
    filter === "ALL"
      ? GITA_CHAPTERS
      : GITA_CHAPTERS.filter((ch) => ch.yogaSection === filter);

  return (
    <div className="flex h-full flex-col">
      {/* Home Link */}
      <div className="border-b border-border-warm p-3">
        <Link
          href="/"
          onClick={onNavigate}
          className={`flex items-center gap-2.5 rounded-xl px-3 py-2.5 text-sm font-semibold transition ${
            pathname === "/"
              ? "bg-maroon text-white shadow-sm dark:bg-gold dark:text-[#1F1F1F]"
              : "text-charcoal hover:bg-subtle"
          }`}
        >
          <HomeIcon className="h-4 w-4 shrink-0" />
          <span>মূল পাতা ও গীতার সারমর্ম</span>
        </Link>

        {/* Yoga Section Filter Pills */}
        <div className="mt-3 flex flex-wrap gap-1.5">
          {YOGA_FILTERS.map((item) => {
            const active = filter === item.value;
            return (
              <button
                key={item.value}
                type="button"
                onClick={() => setFilter(item.value)}
                className={`rounded-lg px-2.5 py-1 text-xs font-medium transition ${
                  active
                    ? "bg-gold-soft text-maroon border border-gold/60 dark:text-gold"
                    : "border border-border-warm bg-card text-muted hover:text-charcoal"
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* 18 Chapters Scrollable List */}
      <nav
        aria-label="গীতার ১৮টি অধ্যায়"
        className="sacred-scroll flex-1 space-y-1.5 overflow-y-auto p-3"
      >
        {chapters.map((chapter) => {
          const isActive = activeChapterId === chapter.id;
          const chapterVerses = getVersesByChapter(chapter.id);
          const readCount = chapterVerses.filter((v) =>
            readVerses.includes(v.id),
          ).length;
          const availableCount = chapterVerses.length;
          const isCompleted =
            availableCount > 0 && readCount >= availableCount;
          const progressPercent =
            availableCount > 0
              ? Math.round((readCount / availableCount) * 100)
              : 0;

          return (
            <Link
              key={chapter.id}
              href={`/chapter/${chapter.id}`}
              onClick={onNavigate}
              aria-current={isActive ? "page" : undefined}
              className={`group block rounded-xl border p-2.5 transition-all ${
                isActive
                  ? "border-maroon bg-maroon/8 shadow-sm ring-1 ring-gold/50 dark:border-gold/60 dark:bg-gold/10"
                  : "border-transparent bg-card/70 hover:border-border-warm hover:bg-card"
              }`}
            >
              <div className="flex items-start gap-2.5">
                {/* Chapter Number Circle */}
                <span
                  className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-xs font-bold transition ${
                    isActive
                      ? "bg-maroon text-gold dark:bg-gold dark:text-[#1F1F1F]"
                      : isCompleted
                        ? "bg-emerald-600/15 text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-300"
                        : "bg-subtle text-maroon dark:text-gold"
                  }`}
                >
                  {isCompleted && !isActive ? (
                    <CheckIcon className="h-4 w-4" />
                  ) : (
                    toBengaliNumber(String(chapter.id).padStart(2, "0"))
                  )}
                </span>

                {/* Chapter Titles & Badges */}
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-1.5">
                    <h3
                      className={`truncate font-bengali-serif text-sm font-bold ${
                        isActive
                          ? "text-maroon dark:text-gold"
                          : "text-charcoal group-hover:text-maroon dark:group-hover:text-gold"
                      }`}
                    >
                      {chapter.bengaliTitle}
                    </h3>
                    <span className="shrink-0 text-[11px] font-medium text-muted">
                      {toBengaliNumber(chapter.totalVerses)} শ্লোক
                    </span>
                  </div>

                  <p className="truncate font-devanagari text-xs text-muted">
                    {chapter.sanskritTitle}
                  </p>

                  <div className="mt-2 flex items-center justify-between gap-2">
                    <span
                      className={`inline-flex items-center rounded-md border px-1.5 py-0.5 text-[10px] font-medium ${YOGA_BADGE_CLASS[chapter.yogaSection]}`}
                    >
                      {chapter.yogaSection}
                    </span>

                    {/* Reading completion indicator */}
                    <span className="text-[10px] font-medium text-muted">
                      {readCount > 0
                        ? `${toBengaliNumber(readCount)}/${toBengaliNumber(availableCount)} পঠিত`
                        : `মোট ${toBengaliNumber(availableCount)}টি শ্লোক`}
                    </span>
                  </div>

                  {/* Subtle progress bar */}
                  {readCount > 0 && (
                    <div className="mt-1.5 h-1 w-full overflow-hidden rounded-full bg-subtle">
                      <div
                        className="h-full rounded-full bg-gold transition-all duration-300"
                        style={{ width: `${progressPercent}%` }}
                      />
                    </div>
                  )}
                </div>
              </div>
            </Link>
          );
        })}
      </nav>
    </div>
  );
}

export function ChapterSidebar() {
  const { isSidebarOpen, setSidebarOpen } = useGita();

  return (
    <>
      {/* Desktop Persistent Sidebar */}
      <aside className="hidden lg:block lg:w-80 lg:shrink-0">
        <div className="sticky top-16 h-[calc(100vh-4rem)] border-r border-border-warm bg-parchment/75">
          <SidebarContent />
        </div>
      </aside>

      {/* Mobile Slide-Over Drawer */}
      <div
        className={`fixed inset-0 z-50 lg:hidden transition-opacity duration-300 ${
          isSidebarOpen
            ? "pointer-events-auto opacity-100"
            : "pointer-events-none opacity-0"
        }`}
        aria-hidden={!isSidebarOpen}
      >
        {/* Backdrop */}
        <div
          onClick={() => setSidebarOpen(false)}
          className="absolute inset-0 bg-black/50 backdrop-blur-xs"
        />

        {/* Drawer Panel */}
        <aside
          className={`relative flex h-full w-[86vw] max-w-80 flex-col border-r border-border-warm bg-parchment shadow-2xl transition-transform duration-300 ease-out ${
            isSidebarOpen ? "translate-x-0" : "-translate-x-full"
          }`}
        >
          <div className="flex h-16 items-center justify-between border-b border-border-warm px-4">
            <div>
              <p className="font-bengali-serif text-base font-bold text-maroon dark:text-gold">
                অধ্যায়সমূহ (১৮টি)
              </p>
              <p className="text-[11px] text-muted">
                পাঠের জন্য একটি অধ্যায় নির্বাচন করুন
              </p>
            </div>
            <button
              type="button"
              onClick={() => setSidebarOpen(false)}
              aria-label="অধ্যায় তালিকা বন্ধ করুন"
              className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-border-warm bg-card text-charcoal transition hover:border-gold"
            >
              <CloseIcon className="h-4 w-4" />
            </button>
          </div>

          <div className="min-h-0 flex-1">
            <SidebarContent onNavigate={() => setSidebarOpen(false)} />
          </div>
        </aside>
      </div>
    </>
  );
}
