import Image from "next/image";
import { DataProps } from "@/types/data";
import { toBanglaDigits } from "@/lib/format";
import { getChapterImageSrc } from "@/lib/chapterImages";

export default function VerseCard({
  currentSlide,
  isChapterIntro,
}: {
  currentSlide: DataProps;
  isChapterIntro: boolean;
}) {
  const isNobility = Boolean(currentSlide.nobility_number);
  const verseNumber = currentSlide.verse_number ?? currentSlide.nobility_number;
  const sanskritText =
    currentSlide.verses_sanskrit ?? currentSlide.nobility_sanskrit;
  const banglaText = currentSlide.verses_bangla ?? currentSlide.nobility_bangla;
  const chapterImgSrc = isChapterIntro
    ? getChapterImageSrc(currentSlide.chapter)
    : null;

  const badgePrimary = isNobility
    ? "গীতামাহাত্ম্য"
    : currentSlide.chapter_name ||
      (currentSlide.chapter
        ? `অধ্যায় ${toBanglaDigits(currentSlide.chapter)}`
        : "শ্রীমদ্ভগবদ্গীতা");

  const badgeSecondary = isNobility
    ? "বৈষ্ণবীয় তন্ত্রসার"
    : currentSlide.yog_name;

  return (
    <div className="max-w-2xl w-full text-center space-y-4 sm:space-y-5 pointer-events-none my-auto">
      {isChapterIntro && chapterImgSrc && (
        <div className="relative w-full max-w-md mx-auto aspect-video rounded-2xl overflow-hidden border border-amber-400/30 shadow-2xl shadow-amber-950/40 bg-slate-900">
          <Image
            src={chapterImgSrc}
            alt={`${currentSlide.chapter_name ?? "অধ্যায়"} — ${currentSlide.yog_name ?? "শ্রীমদ্ভগবদ্গীতা"}`}
            fill
            sizes="(max-width: 640px) 92vw, 448px"
            priority
            unoptimized={chapterImgSrc.endsWith(".svg")}
            className="object-cover"
          />
          <div
            aria-hidden="true"
            className="absolute inset-x-0 bottom-0 h-12 bg-linear-to-t from-slate-950/75 to-transparent"
          />
        </div>
      )}

      {/* Top Badge */}
      <div className="flex flex-col  text-amber-100 ">
        <p className="font-semibold text-3xl md:text-4xl">{badgePrimary}</p>
        {badgeSecondary && verseNumber && <p className="font-semibold text-2xl md:text-3xl">{badgeSecondary}</p>}
        {verseNumber && <p className="text-xl md:text-2xl mt-2">শ্লোক {toBanglaDigits(verseNumber)}</p>}
      </div>

      {isChapterIntro ? (
        /* Chapter Intro Slide View */
        <div className="space-y-4 py-3">
          <h1 className="text-3xl md:text-5xl font-bold text-amber-200 leading-snug">
            {currentSlide.yog_name}
          </h1>
          {currentSlide.verses_count && (
            <p className="text-sm sm:text-base text-white/65">
              মোট শ্লোক: {currentSlide.verses_count}টি
            </p>
          )}
          {currentSlide.chapter_summary && (
            <p className="text-sm sm:text-base md:text-lg text-white/85 leading-relaxed pt-2">
              {currentSlide.chapter_summary}
            </p>
          )}
        </div>
      ) : (
        /* Verse / Mahatmya Slide View */
        <div className="space-y-4 sm:space-y-5">
          {currentSlide.speaker && (
            <p className="text-xl md:text-base font-medium text-amber-400/90">
              {isNobility && currentSlide.speaker === "শৌনকাদি ঋষিগণ"
                ? `— ${currentSlide.speaker} —`
                : `— ${currentSlide.speaker} উবাচ —`}
            </p>
          )}

          {sanskritText && (
            <p className=" text-base md:text-xl text-white/70 leading-relaxed whitespace-pre-line">
              {sanskritText}
            </p>
          )}

          {banglaText && (
            <p className="text-xl md:text-3xl leading-relaxed whitespace-pre-line  text-shadow-xs text-amber-50">
              {banglaText}
            </p>
          )}

          {currentSlide.bengali_meaning && (
            <div className="pt-5 border-t border-white/10">
              <p className="text-lg md:text-lg text-white leading-relaxed">
                {currentSlide.bengali_meaning}
              </p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}