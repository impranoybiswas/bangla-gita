import { DataProps } from "@/types/data";
import { toBanglaDigits } from "@/lib/format";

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
    <div className="max-w-2xl w-full text-center space-y-4 pointer-events-none pt-10">
      {/* Top Badge */}
      <div className="flex flex-col  text-amber-100 ">
        <p className="font-semibold text-3xl md:text-4xl">{badgePrimary}</p>
        {badgeSecondary && <p className="font-semibold text-2xl md:text-3xl">{badgeSecondary}</p>}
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
