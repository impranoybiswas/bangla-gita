"use client";

import Link from "next/link";
import { BookOpen, ChevronRight } from "lucide-react";
import { toBanglaDigits } from "@/lib/format";
import { useLastSavedSlide } from "@/lib/useLastSavedSlide";

export default function HomeResumeBanner() {
  const lastSlide = useLastSavedSlide();
  if (!lastSlide) return null;

  return (
    <Link
      href={`/verses?id=${lastSlide.id}`}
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
  );
}
