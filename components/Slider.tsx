"use client";

import React, { useEffect, useState, useCallback, useMemo } from "react";
import { useRouter, usePathname, useSearchParams } from "next/navigation";
import { motion, AnimatePresence, PanInfo } from "motion/react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { DataProps } from "@/types/data";
import { toBanglaDigits } from "@/lib/format";
import VerseCard from "./VerseCard";

interface VersesSliderProps {
  data: DataProps[];
  id: string;
  storageKey: string;
}

const SLIDE_VARIANTS = {
  enter: (dir: number) => ({
    x: dir > 0 ? "100%" : "-100%",
    opacity: 0,
  }),
  center: {
    x: 0,
    opacity: 1,
  },
  exit: (dir: number) => ({
    x: dir < 0 ? "100%" : "-100%",
    opacity: 0,
  }),
};

export default function VersesSlider({
  id,
  data,
  storageKey,
}: VersesSliderProps) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [direction, setDirection] = useState(0);

  const currentIndex = useMemo(() => {
    if (!data || data.length === 0) return -1;
    const foundIndex = data.findIndex((item) => item.id === id);
    return foundIndex !== -1 ? foundIndex : 0;
  }, [data, id]);

  const currentSlide = currentIndex >= 0 ? data[currentIndex] : null;

  const goToSlide = useCallback(
    (newIndex: number, newDirection: number) => {
      if (!data || newIndex < 0 || newIndex >= data.length) return;

      setDirection(newDirection);
      const nextItem = data[newIndex];

      try {
        localStorage.setItem(storageKey, nextItem.id);
      } catch {
        // Ignore storage quota or private-browsing errors
      }

      const params = new URLSearchParams(searchParams.toString());
      params.set("id", nextItem.id);

      router.replace(`${pathname}?${params.toString()}`, { scroll: false });
    },
    [data, storageKey, searchParams, pathname, router]
  );

  const handleNext = useCallback(() => {
    if (currentIndex < data.length - 1) {
      goToSlide(currentIndex + 1, 1);
    }
  }, [currentIndex, data.length, goToSlide]);

  const handlePrev = useCallback(() => {
    if (currentIndex > 0) {
      goToSlide(currentIndex - 1, -1);
    }
  }, [currentIndex, goToSlide]);

  const handleDragEnd = (
    _event: MouseEvent | TouchEvent | PointerEvent,
    info: PanInfo
  ) => {
    const swipeThreshold = 50;
    const { offset, velocity } = info;

    if (offset.x < -swipeThreshold || velocity.x < -500) {
      handleNext();
    } else if (offset.x > swipeThreshold || velocity.x > 500) {
      handlePrev();
    }
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement)?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA") return;

      if (e.key === "ArrowRight") handleNext();
      if (e.key === "ArrowLeft") handlePrev();
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [handleNext, handlePrev]);

  if (!currentSlide) {
    return (
      <div className="flex h-dvh w-full items-center justify-center bg-slate-950 text-white/70 pt-14 pb-16">
        কোনো তথ্য পাওয়া যায়নি।
      </div>
    );
  }

  const verseNo = currentSlide.verse_number ?? currentSlide.nobility_number;
  const isChapterIntro =
    !verseNo &&
    Boolean(currentSlide.chapter_summary || currentSlide.verses_count);
  const progressPercent = ((currentIndex + 1) / data.length) * 100;

  return (
    <div className="relative flex flex-col w-full h-dvh pt-14 pb-[calc(4rem+env(safe-area-inset-bottom))] overflow-hidden bg-slate-950 text-white select-none">
      {/* Main Slide Area */}
      <div className="relative flex-1 overflow-hidden bg-linear-to-br from-slate-900 via-indigo-950 to-slate-900">
        <AnimatePresence initial={false} custom={direction} mode="popLayout">
          <motion.div
            key={currentSlide.id}
            custom={direction}
            variants={SLIDE_VARIANTS}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{
              x: { type: "spring", stiffness: 300, damping: 30 },
              opacity: { duration: 0.2 },
            }}
            drag="x"
            dragDirectionLock
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.8}
            onDragEnd={handleDragEnd}
            className="absolute inset-0 flex flex-col items-center px-5 py-6 sm:px-10 md:px-20 overflow-y-auto cursor-grab active:cursor-grabbing"
          >
            <VerseCard
              currentSlide={currentSlide}
              isChapterIntro={isChapterIntro}
            />
          </motion.div>
        </AnimatePresence>

        {/* Desktop Floating Prev/Next Buttons */}
        <button
          type="button"
          onClick={handlePrev}
          disabled={currentIndex === 0}
          className="hidden md:inline-flex items-center justify-center absolute left-6 top-1/2 -translate-y-1/2 p-3 rounded-full bg-white/10 hover:bg-white/20 disabled:opacity-20 disabled:cursor-not-allowed backdrop-blur-md transition z-10"
          aria-label="পূর্ববর্তী শ্লোক"
        >
          <ChevronLeft className="w-6 h-6" />
        </button>

        <button
          type="button"
          onClick={handleNext}
          disabled={currentIndex === data.length - 1}
          className="hidden md:inline-flex items-center justify-center absolute right-6 top-1/2 -translate-y-1/2 p-3 rounded-full bg-white/10 hover:bg-white/20 disabled:opacity-20 disabled:cursor-not-allowed backdrop-blur-md transition z-10"
          aria-label="পরবর্তী শ্লোক"
        >
          <ChevronRight className="w-6 h-6" />
        </button>
      </div>

      {/* Bottom Controls & Progress Bar (cleanly seated above FootNav) */}
      <div className="shrink-0 bg-slate-950/80 border-t border-white/10 px-4 py-2.5 z-10">
        <div className="max-w-md mx-auto flex items-center gap-3">
          <button
            type="button"
            onClick={handlePrev}
            disabled={currentIndex === 0}
            className="md:hidden inline-flex items-center justify-center w-9 h-9 rounded-full bg-white/10 active:bg-white/20 disabled:opacity-25 disabled:cursor-not-allowed transition shrink-0"
            aria-label="পূর্ববর্তী শ্লোক"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          <div className="flex-1 flex flex-col items-center gap-1.5">
            <span className="text-xs font-medium text-white/70">
              {toBanglaDigits(currentIndex + 1)} / {toBanglaDigits(data.length)}
            </span>
            <div className="w-full h-1.5 bg-white/15 rounded-full overflow-hidden">
              <div
                className="h-full bg-amber-400 transition-all duration-300"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
          </div>

          <button
            type="button"
            onClick={handleNext}
            disabled={currentIndex === data.length - 1}
            className="md:hidden inline-flex items-center justify-center w-9 h-9 rounded-full bg-white/10 active:bg-white/20 disabled:opacity-25 disabled:cursor-not-allowed transition shrink-0"
            aria-label="পরবর্তী শ্লোক"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
}
