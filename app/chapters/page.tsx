"use client";

import { useMemo, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { BookOpen, ChevronRight, Search, Sparkles } from "lucide-react";
import { VERSES_DATA } from "@/data/versesData";
import { toBanglaDigits } from "@/lib/format";

const STORAGE_KEY = "last_verse_id";

const emptySubscribe = () => () => {};
function useLastSavedSlide() {
  const savedId = useSyncExternalStore(
    emptySubscribe,
    () => {
      try {
        return localStorage.getItem(STORAGE_KEY);
      } catch {
        return null;
      }
    },
    () => null
  );

  return useMemo(() => {
    if (!savedId) return null;
    return VERSES_DATA.find((item) => item.id === savedId) ?? null;
  }, [savedId]);
}

export default function ChaptersPage() {
  const [query, setQuery] = useState("");
  const lastSlide = useLastSavedSlide();

  const chapters = useMemo(
    () => VERSES_DATA.filter((item) => !item.verse_number),
    []
  );

  const filteredChapters = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return chapters;
    return chapters.filter((ch) => {
      const bnNum = ch.chapter ? toBanglaDigits(ch.chapter) : "";
      return (
        ch.chapter?.toLowerCase().includes(q) ||
        bnNum.includes(q) ||
        ch.chapter_name?.toLowerCase().includes(q) ||
        ch.yog_name?.toLowerCase().includes(q) ||
        ch.chapter_summary?.toLowerCase().includes(q)
      );
    });
  }, [chapters, query]);

  return (
    <main className="flex-1 min-h-dvh bg-linear-to-b from-slate-950 via-indigo-950/50 to-slate-950 text-white pt-20 pb-24 px-4">
      <div className="max-w-4xl mx-auto space-y-6">
        {/* Header */}
        <div className="text-center space-y-2">
          <p className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-amber-500/15 border border-amber-400/25 text-amber-300">
            <Sparkles className="w-3.5 h-3.5" />
            ১৮টি অধ্যায় • ৭০১টি শ্লোক
          </p>
          <h1 className="text-2xl sm:text-3xl font-bold text-amber-100">
            অধ্যায়সমূহ
          </h1>
          <p className="text-sm text-white/65 max-w-lg mx-auto">
            যেকোনো অধ্যায় নির্বাচন করে সরাসরি সেই অধ্যায়ের ভূমিকা ও শ্লোক পাঠ শুরু করুন।
          </p>
        </div>

        {/* Resume reading card */}
        {lastSlide && (
          <Link
            href={`/?id=${lastSlide.id}`}
            className="flex items-center justify-between gap-3 p-4 rounded-2xl bg-amber-500/10 hover:bg-amber-500/15 border border-amber-400/30 transition group"
          >
            <div className="flex items-center gap-3 min-w-0">
              <span className="shrink-0 inline-flex items-center justify-center w-10 h-10 rounded-xl bg-amber-400/20 text-amber-300">
                <BookOpen className="w-5 h-5" />
              </span>
              <div className="min-w-0">
                <p className="text-xs font-medium text-amber-300">
                  সর্বশেষ পঠিত অংশ থেকে চালিয়ে যান
                </p>
                <p className="text-sm sm:text-base font-semibold text-white truncate">
                  {lastSlide.chapter_name}
                  {lastSlide.yog_name ? ` • ${lastSlide.yog_name}` : ""}
                  {lastSlide.verse_number
                    ? ` • শ্লোক ${toBanglaDigits(lastSlide.verse_number)}`
                    : ""}
                </p>
              </div>
            </div>
            <ChevronRight className="w-5 h-5 shrink-0 text-amber-300 group-hover:translate-x-0.5 transition-transform" />
          </Link>
        )}

        {/* Search input */}
        <div className="relative">
          <Search className="w-4 h-4 text-white/45 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="অধ্যায় বা যোগের নাম খুঁজুন (যেমন: কর্মযোগ, ১৮)..."
            aria-label="অধ্যায় খুঁজুন"
            className="w-full pl-10 pr-4 py-3 rounded-xl bg-white/5 border border-white/10 text-sm text-white placeholder:text-white/40 focus:outline-none focus:border-amber-400/50 focus:bg-white/10 transition"
          />
        </div>

        {/* Chapters Grid */}
        {filteredChapters.length === 0 ? (
          <div className="text-center py-12 rounded-2xl bg-white/5 border border-white/10 text-white/60 text-sm">
            আপনার অনুসন্ধানের সাথে মিলে এমন কোনো অধ্যায় পাওয়া যায়নি।
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
            {filteredChapters.map((ch) => (
              <Link
                key={ch.id}
                href={`/?id=${ch.id}`}
                className="flex flex-col justify-between gap-3 p-4 sm:p-5 rounded-2xl bg-white/[0.04] hover:bg-white/[0.08] active:scale-[0.99] border border-white/10 hover:border-amber-400/35 transition group"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-2 text-xs font-semibold text-amber-300">
                      <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-amber-400/15 border border-amber-400/30 text-amber-200">
                        {ch.chapter ? toBanglaDigits(ch.chapter) : ""}
                      </span>
                      <span>{ch.chapter_name}</span>
                    </span>
                    {ch.verses_count && (
                      <span className="text-xs px-2.5 py-0.5 rounded-full bg-white/5 border border-white/10 text-white/70">
                        {ch.verses_count}টি শ্লোক
                      </span>
                    )}
                  </div>

                  <h2 className="text-lg font-bold text-amber-100 group-hover:text-amber-200 transition-colors">
                    {ch.yog_name}
                  </h2>

                  {ch.chapter_summary && (
                    <p className="text-xs sm:text-sm text-white/70 leading-relaxed line-clamp-3">
                      {ch.chapter_summary}
                    </p>
                  )}
                </div>

                <div className="flex items-center justify-end text-xs font-medium text-amber-300/85 group-hover:text-amber-200 pt-1">
                  <span>পাঠ শুরু করুন</span>
                  <ChevronRight className="w-4 h-4 ml-0.5 group-hover:translate-x-0.5 transition-transform" />
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
