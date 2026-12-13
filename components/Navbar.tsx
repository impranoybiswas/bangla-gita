"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { toBengaliNumber } from "@/data/gitaDatabase";
import { useGita } from "./GitaContext";
import {
  BookmarkIcon,
  MenuIcon,
  MoonIcon,
  OmEmblemIcon,
  SearchIcon,
  SunIcon,
} from "./Icons";

export function Navbar() {
  const pathname = usePathname();
  const {
    theme,
    toggleTheme,
    fontScale,
    increaseFontScale,
    decreaseFontScale,
    canIncreaseFont,
    canDecreaseFont,
    bookmarks,
    setSidebarOpen,
    setSearchOpen,
    setBookmarksOpen,
  } = useGita();

  const isHome = pathname === "/";

  return (
    <header className="sticky top-0 z-40 h-16 w-full border-b border-border-warm bg-parchment/90 backdrop-blur-md transition-colors">
      <div className="mx-auto flex h-full max-w-360 items-center justify-between gap-2 px-3 sm:px-6">
        {/* Left: Hamburger (mobile) + Sacred Brand */}
        <div className="flex items-center gap-2 sm:gap-3 min-w-0">
          <button
            type="button"
            onClick={() => setSidebarOpen(true)}
            aria-label="অধ্যায় তালিকা খুলুন"
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-border-warm bg-card text-charcoal transition hover:border-gold/60 hover:text-maroon lg:hidden"
          >
            <MenuIcon className="h-5 w-5" />
          </button>

          <Link
            href="/"
            className="group flex items-center gap-2.5 min-w-0 rounded-xl py-1 pr-2 transition"
          >
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-maroon text-gold shadow-sm ring-1 ring-gold/40 transition-transform group-hover:scale-105">
              <OmEmblemIcon className="h-6 w-6" />
            </span>
            <div className="min-w-0">
              <p className="truncate font-bengali-serif text-base sm:text-lg font-bold leading-tight text-maroon dark:text-gold">
                শ্রীমদ্ভগবদ্গীতা
              </p>
              <p className="hidden sm:block truncate text-[11px] font-medium tracking-wide text-muted">
                {isHome ? "সংস্কৃত ও সরল বঙ্গানুবাদ" : "মূল পাতায় ফিরুন"}
              </p>
            </div>
          </Link>
        </div>

        {/* Right: Search, Bookmarks, Font Scale, Night Mode */}
        <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
          {/* Instant Search Trigger */}
          <button
            type="button"
            onClick={() => setSearchOpen(true)}
            aria-label="শ্লোক অনুসন্ধান করুন"
            className="inline-flex h-9 sm:h-10 items-center gap-2 rounded-xl border border-border-warm bg-card px-2.5 sm:px-3.5 text-sm font-medium text-muted transition hover:border-gold/70 hover:text-charcoal"
          >
            <SearchIcon className="h-4 w-4 text-maroon dark:text-gold" />
            <span className="hidden md:inline">শ্লোক অনুসন্ধান...</span>
            <kbd className="hidden lg:inline-flex items-center rounded border border-border-warm bg-subtle px-1.5 py-0.5 text-[10px] font-sans text-muted">
              Ctrl K
            </kbd>
          </button>

          {/* Font Size Adjuster A- / A+ */}
          <div
            role="group"
            aria-label="অক্ষরের আকার পরিবর্তন"
            className="flex h-9 sm:h-10 items-center rounded-xl border border-border-warm bg-card p-0.5"
          >
            <button
              type="button"
              onClick={decreaseFontScale}
              disabled={!canDecreaseFont}
              aria-label="অক্ষর ছোট করুন"
              title="অক্ষর ছোট করুন"
              className="flex h-8 w-8 items-center justify-center rounded-lg text-xs font-bold text-charcoal transition hover:bg-subtle disabled:opacity-35 disabled:cursor-not-allowed"
            >
              A-
            </button>
            <span className="hidden sm:inline-block px-1 text-[11px] font-medium text-muted tabular-nums">
              {toBengaliNumber(Math.round(fontScale * 100))}%
            </span>
            <button
              type="button"
              onClick={increaseFontScale}
              disabled={!canIncreaseFont}
              aria-label="অক্ষর বড় করুন"
              title="অক্ষর বড় করুন"
              className="flex h-8 w-8 items-center justify-center rounded-lg text-xs font-bold text-charcoal transition hover:bg-subtle disabled:opacity-35 disabled:cursor-not-allowed"
            >
              A+
            </button>
          </div>

          {/* Bookmarks Drawer Button */}
          <button
            type="button"
            onClick={() => setBookmarksOpen(true)}
            aria-label="প্রিয় শ্লোক দেখুন"
            title="প্রিয় শ্লোক"
            className="relative inline-flex h-9 sm:h-10 items-center gap-1.5 rounded-xl border border-border-warm bg-card px-2.5 sm:px-3 text-sm font-medium text-charcoal transition hover:border-gold/70 hover:text-maroon dark:hover:text-gold"
          >
            <BookmarkIcon
              filled={bookmarks.length > 0}
              className={`h-4 w-4 ${
                bookmarks.length > 0
                  ? "text-maroon dark:text-gold"
                  : "text-muted"
              }`}
            />
            <span className="hidden sm:inline">প্রিয়</span>
            {bookmarks.length > 0 && (
              <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-maroon px-1 text-[11px] font-semibold text-white dark:bg-gold dark:text-[#1F1F1F]">
                {toBengaliNumber(bookmarks.length)}
              </span>
            )}
          </button>

          {/* Dark / Night Reading Mode Toggle */}
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={
              theme === "dark"
                ? "দিনের আলোয় পড়ুন (Light Mode)"
                : "রাত্রিকালীন পাঠ মোড চালু করুন (Dark Mode)"
            }
            title={theme === "dark" ? "দিবা পাঠ মোড" : "রাত্রিকালীন পাঠ মোড"}
            className="inline-flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-xl border border-border-warm bg-card text-charcoal transition hover:border-gold/70 hover:text-maroon dark:hover:text-gold"
          >
            {theme === "dark" ? (
              <SunIcon className="h-4 w-4 text-gold" />
            ) : (
              <MoonIcon className="h-4 w-4 text-maroon" />
            )}
          </button>
        </div>
      </div>
    </header>
  );
}
