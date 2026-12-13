"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState, useSyncExternalStore } from "react";
import {
  GITA_CHAPTERS,
  GITA_SUMMARY,
  getChapterById,
  getDailyShloka,
  getSpeakerLabel,
  getVersesByChapter,
  toBengaliNumber,
  type YogaSection,
} from "@/data/gitaDatabase";
import { useGita } from "./GitaContext";
import {
  BookmarkIcon,
  BookOpenIcon,
  ChevronRightIcon,
  ClockIcon,
  LotusDividerIcon,
  SparklesIcon,
} from "./Icons";

const emptySubscribe = () => () => {};

const PILLAR_STYLES: Record<
  YogaSection,
  { border: string; badge: string; iconBg: string }
> = {
  কর্মযোগ: {
    border: "hover:border-amber-500/60",
    badge:
      "bg-amber-100/80 text-amber-900 dark:bg-amber-950/60 dark:text-amber-200",
    iconBg: "bg-amber-500/15 text-amber-700 dark:text-amber-300",
  },
  ভক্তিযোগ: {
    border: "hover:border-rose-500/60",
    badge:
      "bg-rose-100/80 text-rose-900 dark:bg-rose-950/60 dark:text-rose-200",
    iconBg: "bg-rose-500/15 text-rose-700 dark:text-rose-300",
  },
  জ্ঞানযোগ: {
    border: "hover:border-emerald-500/60",
    badge:
      "bg-emerald-100/80 text-emerald-900 dark:bg-emerald-950/60 dark:text-emerald-200",
    iconBg: "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300",
  },
};

export function HeroSection() {
  const { lastRead, readVerses, isBookmarked, toggleBookmark, fontScale } =
    useGita();
  const [imageFailed, setImageFailed] = useState(false);
  const [selectedYoga, setSelectedYoga] = useState<YogaSection | "ALL">("ALL");

  const isClient = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false,
  );

  const dailyShloka = useMemo(
    () =>
      isClient
        ? getDailyShloka(new Date())
        : getDailyShloka(new Date("2026-01-01T00:00:00Z")),
    [isClient],
  );

  const dailyChapter = getChapterById(dailyShloka.chapterId);
  const lastReadChapter = lastRead
    ? getChapterById(lastRead.chapterId)
    : undefined;

  const filteredChapters = useMemo(() => {
    if (selectedYoga === "ALL") return GITA_CHAPTERS;
    return GITA_CHAPTERS.filter((ch) => ch.yogaSection === selectedYoga);
  }, [selectedYoga]);

  const dailyBookmarked = isBookmarked(dailyShloka.id);

  return (
    <div className="mx-auto w-full max-w-6xl space-y-12 px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
      {/* 1. Majestic Hero Banner */}
      <section className="relative overflow-hidden rounded-3xl border border-gold/40 bg-card shadow-lg">
        {/* Subtle Golden Radial Glow */}
        <div
          aria-hidden="true"
          className="sacred-radial-glow pointer-events-none absolute inset-0"
        />

        <div className="relative grid items-center gap-6 p-5 sm:p-8 lg:grid-cols-12 lg:gap-8 lg:p-10">
          {/* Left Hero Copy */}
          <div className="space-y-5 lg:col-span-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-gold/50 bg-gold-soft/70 px-3.5 py-1 text-xs font-semibold text-maroon dark:text-gold">
              <SparklesIcon className="h-3.5 w-3.5" />
              <span className="font-devanagari tracking-wide">
                ॐ श्रीपरमात्मने नमः
              </span>
            </div>

            <div className="space-y-2.5">
              <h1 className="font-bengali-serif text-3xl font-bold leading-tight tracking-tight text-maroon dark:text-gold sm:text-4xl lg:text-[2.65rem]">
                শ্রীমদ্ভগবদ্গীতা
              </h1>
              <p className="font-devanagari text-lg font-medium text-muted sm:text-xl">
                {GITA_SUMMARY.sanskritTitle} — {toBengaliNumber(18)} অধ্যায় •{" "}
                {toBengaliNumber(700)} শ্লোক
              </p>
              <p className="max-w-xl font-bengali-serif text-base leading-relaxed text-charcoal/90 sm:text-[1.06rem]">
                কুরুক্ষেত্রের ধর্মক্ষেত্রে যোগেশ্বর শ্রীকৃষ্ণের মুখনিঃসৃত
                অমৃতবাণী—মূল সংস্কৃত শ্লোক, বাংলা উচ্চারণ এবং সহজ-সরল
                বঙ্গানুবাদসহ।
              </p>
            </div>

            {/* Hero CTA Buttons */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Link
                href="/chapter/1"
                className="inline-flex items-center gap-2 rounded-2xl bg-maroon px-6 py-3.5 text-sm sm:text-base font-semibold text-white shadow-md transition hover:bg-maroon-hover active:scale-[0.99] dark:bg-gold dark:text-[#1F1F1F] dark:hover:bg-gold/90"
              >
                <BookOpenIcon className="h-5 w-5" />
                <span>পাঠ শুরু করুন</span>
                <ChevronRightIcon className="h-4 w-4" />
              </Link>

              {lastRead && lastReadChapter && (
                <Link
                  href={`/chapter/${lastRead.chapterId}?shloka=${lastRead.verseId}`}
                  className="inline-flex items-center gap-2 rounded-2xl border border-gold/60 bg-parchment/90 px-5 py-3.5 text-sm font-semibold text-maroon shadow-xs transition hover:border-maroon hover:bg-gold-soft/50 dark:text-gold dark:hover:border-gold"
                >
                  <span>সর্বশেষ পঠিত:</span>
                  <span className="font-bold">
                    অধ্যায় {toBengaliNumber(lastRead.chapterId)}
                  </span>
                  <span className="hidden sm:inline text-xs text-muted">
                    ({lastReadChapter.bengaliTitle})
                  </span>
                </Link>
              )}
            </div>
          </div>

          {/* Right Hero Artwork: Krishna & Arjuna at Kurukshetra */}
          <div className="lg:col-span-6">
            <div className="relative mx-auto aspect-16/10 w-full overflow-hidden rounded-2xl border border-gold/50 bg-subtle shadow-xl ring-1 ring-gold/25">
              {/* Golden radial halo behind image */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-4 bg-[radial-gradient(circle_at_45%_40%,rgba(197,155,39,0.38),transparent_68%)]"
              />

              {!imageFailed ? (
                <Image
                  src="/images/krishna-arjuna.png"
                  alt="কুরুক্ষেত্রের রথে শ্রীকৃষ্ণ ও অর্জুন"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  onError={() => setImageFailed(true)}
                  className="object-cover object-center transition-transform duration-700 hover:scale-[1.02]"
                />
              ) : (
                /* Graceful Sacred SVG Fallback Artwork */
                <svg
                  viewBox="0 0 800 500"
                  role="img"
                  aria-label="কুরুক্ষেত্র ও সুদর্শন চক্র প্রতীক"
                  className="h-full w-full"
                >
                  <defs>
                    <radialGradient
                      id="kurukshetraGlow"
                      cx="50%"
                      cy="45%"
                      r="55%"
                    >
                      <stop
                        offset="0%"
                        stopColor="#F5D77F"
                        stopOpacity="0.85"
                      />
                      <stop
                        offset="55%"
                        stopColor="#C59B27"
                        stopOpacity="0.28"
                      />
                      <stop
                        offset="100%"
                        stopColor="#5C1916"
                        stopOpacity="0.92"
                      />
                    </radialGradient>
                  </defs>
                  <rect width="800" height="500" fill="url(#kurukshetraGlow)" />
                  <circle
                    cx="400"
                    cy="225"
                    r="130"
                    fill="none"
                    stroke="#FDF8F5"
                    strokeOpacity="0.5"
                    strokeWidth="2"
                  />
                  <circle
                    cx="400"
                    cy="225"
                    r="95"
                    fill="none"
                    stroke="#FDF8F5"
                    strokeOpacity="0.35"
                    strokeDasharray="6 6"
                    strokeWidth="1.5"
                  />
                  <text
                    x="400"
                    y="245"
                    textAnchor="middle"
                    fill="#FDF8F5"
                    fontSize="82"
                    fontFamily="var(--font-devanagari), serif"
                  >
                    ॐ
                  </text>
                  <text
                    x="400"
                    y="395"
                    textAnchor="middle"
                    fill="#FDF8F5"
                    fontSize="24"
                    fontFamily="var(--font-bengali-serif), serif"
                  >
                    ধর্মক্ষেত্রে কুরুক্ষেত্রে — গীতোপদেশ
                  </text>
                </svg>
              )}

              <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-linear-to-t from-black/65 via-black/20 to-transparent px-4 py-3">
                <p className="text-xs font-medium text-amber-100/95">
                  কুরুক্ষেত্রের রথে পার্থসারথি শ্রীকৃষ্ণ ও ধনুর্ধর অর্জুন
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Shloka of the Day (আজকের শ্লোক) */}
      <section aria-labelledby="daily-shloka-heading">
        <div className="relative overflow-hidden rounded-3xl border border-gold/45 bg-card p-6 sm:p-8 shadow-sm">
          <div
            aria-hidden="true"
            className="sacred-radial-glow pointer-events-none absolute inset-0 opacity-60"
          />

          <div className="relative space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-gold-soft text-maroon dark:text-gold">
                  <SparklesIcon className="h-5 w-5" />
                </span>
                <div>
                  <h2
                    id="daily-shloka-heading"
                    className="font-bengali-serif text-lg sm:text-xl font-bold text-maroon dark:text-gold"
                  >
                    আজকের শ্লোক
                  </h2>
                  <p className="text-xs text-muted">
                    প্রতিদিনের প্রেরণাদায়ক গীতা বাণী
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <span className="rounded-full border border-border-warm bg-subtle px-3 py-1 text-xs font-semibold text-charcoal">
                  অধ্যায় {toBengaliNumber(dailyShloka.chapterId)} • শ্লোক{" "}
                  {toBengaliNumber(dailyShloka.verseNumber)}
                </span>
                <button
                  type="button"
                  onClick={() => toggleBookmark(dailyShloka.id)}
                  aria-label={
                    dailyBookmarked
                      ? "প্রিয় তালিকা থেকে সরান"
                      : "প্রিয় শ্লোকে সংরক্ষণ করুন"
                  }
                  className={`inline-flex h-9 w-9 items-center justify-center rounded-xl border transition ${
                    dailyBookmarked
                      ? "border-maroon bg-maroon/10 text-maroon dark:border-gold dark:bg-gold/15 dark:text-gold"
                      : "border-border-warm bg-parchment text-muted hover:border-gold hover:text-charcoal"
                  }`}
                >
                  <BookmarkIcon filled={dailyBookmarked} className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div className="space-y-4 rounded-2xl border border-border-warm/80 bg-parchment/70 p-5 sm:p-6">
              <p className="text-xs font-semibold uppercase tracking-wider text-maroon/85 dark:text-gold/90">
                {getSpeakerLabel(dailyShloka.speaker)} • {dailyShloka.tag}
              </p>

              <p
                style={{ fontSize: `${1.18 * fontScale}rem` }}
                className="whitespace-pre-line font-devanagari font-medium leading-relaxed text-maroon dark:text-gold"
              >
                {dailyShloka.sanskritDevanagari}
              </p>

              <p
                style={{ fontSize: `${0.96 * fontScale}rem` }}
                className="whitespace-pre-line font-bengali-serif italic leading-relaxed text-muted"
              >
                {dailyShloka.bengaliTransliteration}
              </p>

              <p
                style={{ fontSize: `${1.06 * fontScale}rem` }}
                className="font-bengali-serif leading-relaxed text-charcoal"
              >
                “{dailyShloka.bengaliMeaning}”
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3">
              <span className="text-xs text-muted">
                {dailyChapter
                  ? `${dailyChapter.bengaliTitle} (${dailyChapter.yogaCategory})`
                  : ""}
              </span>
              <Link
                href={`/chapter/${dailyShloka.chapterId}?shloka=${dailyShloka.id}`}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-maroon hover:underline dark:text-gold"
              >
                <span>অধ্যায়ে বিস্তারিত পড়ুন</span>
                <ChevronRightIcon className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Gita Summary & 3 Pillars (গীতার সারমর্ম) */}
      <section aria-labelledby="gita-summary-heading" className="space-y-6">
        <div className="text-center space-y-2">
          <h2
            id="gita-summary-heading"
            className="font-bengali-serif text-2xl sm:text-3xl font-bold text-maroon dark:text-gold"
          >
            গীতার সারমর্ম ও ত্রি-যোগ স্তম্ভ
          </h2>
          <div className="flex justify-center text-gold">
            <LotusDividerIcon />
          </div>
          <p className="mx-auto max-w-3xl font-bengali-serif text-sm sm:text-base leading-relaxed text-muted">
            {GITA_SUMMARY.corePhilosophy}
          </p>
        </div>

        {/* Three Pillars Grid */}
        <div className="grid gap-4 md:grid-cols-3">
          {GITA_SUMMARY.threePillars.map((pillar) => {
            const style = PILLAR_STYLES[pillar.section];
            return (
              <button
                key={pillar.name}
                type="button"
                onClick={() => {
                  setSelectedYoga(pillar.section);
                  document
                    .getElementById("chapters-grid")
                    ?.scrollIntoView({ behavior: "smooth" });
                }}
                className={`group flex flex-col justify-between rounded-2xl border border-border-warm bg-card p-5 text-left shadow-xs transition-all hover:-translate-y-0.5 hover:shadow-md ${style.border}`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`inline-flex rounded-lg px-2.5 py-1 text-xs font-bold ${style.badge}`}
                    >
                      {pillar.chaptersRange}
                    </span>
                    <span className="text-xs font-medium text-muted group-hover:text-maroon dark:group-hover:text-gold">
                      অধ্যায় দেখুন →
                    </span>
                  </div>
                  <h3 className="mt-3 font-bengali-serif text-lg font-bold text-charcoal">
                    {pillar.name}
                  </h3>
                  <p className="mt-2 font-bengali-serif text-sm leading-relaxed text-muted">
                    {pillar.description}
                  </p>
                </div>
              </button>
            );
          })}
        </div>

        {/* Key Takeaways Strip */}
        <div className="rounded-2xl border border-border-warm bg-subtle/60 p-5 sm:p-6">
          <h3 className="font-bengali-serif text-base font-bold text-maroon dark:text-gold">
            গীতার ৬টি শাশ্বত জীবন-দর্শন
          </h3>
          <ul className="mt-3 grid gap-2.5 sm:grid-cols-2">
            {GITA_SUMMARY.keyTakeaways.map((point, index) => (
              <li
                key={point}
                className="flex items-start gap-2.5 text-sm leading-relaxed text-charcoal/90"
              >
                <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-gold/25 text-[11px] font-bold text-maroon dark:text-gold">
                  {toBengaliNumber(index + 1)}
                </span>
                <span className="font-bengali-serif">{point}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 4. All 18 Chapters Grid */}
      <section
        id="chapters-grid"
        aria-labelledby="chapters-grid-heading"
        className="space-y-5 scroll-mt-20"
      >
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2
              id="chapters-grid-heading"
              className="font-bengali-serif text-2xl font-bold text-maroon dark:text-gold"
            >
              সম্পূর্ণ ১৮টি অধ্যায়
            </h2>
            <p className="text-sm text-muted">
              যেকোনো অধ্যায়ে ক্লিক করে স্লাইড আকারে শ্লোক ও সরল বঙ্গানুবাদ পাঠ
              করুন
            </p>
          </div>

          {/* Yoga Category Filter Tabs */}
          <div className="flex flex-wrap gap-1.5">
            {(
              [
                { label: "সকল অধ্যায়", value: "ALL" },
                { label: "কর্মযোগ", value: "কর্মযোগ" },
                { label: "ভক্তিযোগ", value: "ভক্তিযোগ" },
                { label: "জ্ঞানযোগ", value: "জ্ঞানযোগ" },
              ] as const
            ).map((tab) => {
              const active = selectedYoga === tab.value;
              return (
                <button
                  key={tab.value}
                  type="button"
                  onClick={() => setSelectedYoga(tab.value)}
                  className={`rounded-xl px-3.5 py-1.5 text-xs sm:text-sm font-medium transition ${
                    active
                      ? "bg-maroon text-white shadow-xs dark:bg-gold dark:text-[#1F1F1F]"
                      : "border border-border-warm bg-card text-muted hover:border-gold/60 hover:text-charcoal"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {filteredChapters.map((chapter) => {
            const verses = getVersesByChapter(chapter.id);
            const readCount = verses.filter((v) =>
              readVerses.includes(v.id),
            ).length;
            const style = PILLAR_STYLES[chapter.yogaSection];

            return (
              <Link
                key={chapter.id}
                href={`/chapter/${chapter.id}`}
                className="group flex flex-col justify-between rounded-2xl border border-border-warm bg-card p-5 shadow-xs transition-all hover:-translate-y-0.5 hover:border-gold/70 hover:shadow-md"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center rounded-lg bg-maroon/10 px-2.5 py-1 text-xs font-bold text-maroon dark:bg-gold/15 dark:text-gold">
                      অধ্যায় {toBengaliNumber(chapter.id)}
                    </span>
                    <span
                      className={`inline-flex rounded-md px-2 py-0.5 text-[11px] font-semibold ${style.badge}`}
                    >
                      {chapter.yogaCategory}
                    </span>
                  </div>

                  <h3 className="mt-3 font-bengali-serif text-lg font-bold text-charcoal group-hover:text-maroon dark:group-hover:text-gold">
                    {chapter.bengaliTitle}
                  </h3>
                  <p className="font-devanagari text-sm text-muted">
                    {chapter.sanskritTitle}
                  </p>

                  <p className="mt-2.5 line-clamp-2 font-bengali-serif text-sm leading-relaxed text-muted">
                    {chapter.coreTheme}
                  </p>
                </div>

                <div className="mt-4 flex items-center justify-between border-t border-border-warm/80 pt-3 text-xs text-muted">
                  <div className="flex items-center gap-3">
                    <span>
                      মোট {toBengaliNumber(chapter.totalVerses)} শ্লোক
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <ClockIcon className="h-3.5 w-3.5" />
                      {chapter.estimatedReadingTime}
                    </span>
                  </div>
                  <span className="font-semibold text-maroon group-hover:translate-x-0.5 transition-transform dark:text-gold">
                    {readCount > 0
                      ? `${toBengaliNumber(readCount)}/${toBengaliNumber(verses.length)} পঠিত`
                      : "সব শ্লোক পড়ুন →"}
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </section>
    </div>
  );
}
