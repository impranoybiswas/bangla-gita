import Image from "next/image";
import Link from "next/link";
import { BookOpen, ChevronRight, Layers, Sparkles } from "lucide-react";
import HomeResumeBanner from "@/components/HomeResumeBanner";
import {
  GITA_DHYANA_MANTRAS,
  GITA_FACTS,
  MANGALACHARAN_INTRO,
  MANGALACHARAN_NYASA,
  type MantraItem,
} from "@/data/homeData";

function MantraCard({ item }: { item: MantraItem }) {
  return (
    <article className="p-4 sm:p-6 rounded-2xl bg-white/[0.04] border border-white/10 space-y-3.5">
      <div className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-amber-500/15 border border-amber-400/25 text-amber-300">
        {item.label}
      </div>

      <p className="px-4 py-3 rounded-xl bg-amber-500/[0.08] border border-amber-400/20 text-base sm:text-lg md:text-xl font-semibold leading-relaxed whitespace-pre-line text-amber-100">
        {item.bangla}
      </p>

      <div className="pt-1">
        <p className="text-sm sm:text-base leading-relaxed text-white/85">
          <span className="font-semibold text-amber-300">সরলার্থ: </span>
          {item.meaning}
        </p>
      </div>
    </article>
  );
}

export default function HomePage() {
  return (
    <main className="flex-1 min-h-dvh bg-linear-to-b from-slate-950 via-indigo-950/45 to-slate-950 text-white pt-20 pb-24 px-4">
      <div className="max-w-3xl mx-auto space-y-8">
        {/* Hero Section */}
        <section className="relative overflow-hidden rounded-3xl bg-linear-to-br from-indigo-950/80 via-slate-900 to-slate-950 border border-amber-400/20 p-5 sm:p-8 text-center shadow-2xl">
          <div className="flex flex-col items-center space-y-4">
            <div className="relative w-16 h-16 sm:w-20 sm:h-20 rounded-2xl overflow-hidden border border-amber-400/40 shadow-lg shadow-amber-950/50">
              <Image
                src="/icons/icon-192.png"
                alt="শ্রীমদ্ভগবদ্গীতা"
                fill
                sizes="80px"
                priority
                className="object-cover"
              />
            </div>

            <div className="space-y-1.5">
              <p className="text-xs font-medium tracking-wide text-amber-300/90">
                ওঁ তৎ সৎ • শ্রীকৃষ্ণার্পণমস্তু
              </p>
              <h1 className="text-3xl sm:text-4xl font-bold font-serif text-amber-100">
                শ্রীমদ্ভগবদ্গীতা
              </h1>
              <p className="text-sm sm:text-base text-white/75 max-w-xl mx-auto leading-relaxed">
                ভগবান শ্রীকৃষ্ণ ও অর্জুনের দিব্য সংবাদ—কর্মযোগ, ভক্তিযোগ ও জ্ঞানযোগের শাশ্বত জীবনদর্শন।
              </p>
            </div>

            {/* Stats */}
            <div className="flex flex-wrap items-center justify-center gap-2 text-xs text-amber-200/90">
              <span className="px-3 py-1 rounded-full bg-white/5 border border-white/10">
                ১৮টি অধ্যায়
              </span>
              <span className="px-3 py-1 rounded-full bg-white/5 border border-white/10">
                ৭০১টি শ্লোক
              </span>
              <span className="px-3 py-1 rounded-full bg-white/5 border border-white/10">
                ৮৪ শ্লোক গীতামাহাত্ম্য
              </span>
            </div>

            {/* Primary CTAs */}
            <div className="flex flex-wrap items-center justify-center gap-2.5 pt-1 w-full">
              <Link
                href="/verses"
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-semibold text-sm transition shadow-md"
              >
                <BookOpen className="w-4 h-4" />
                শ্লোক পাঠ করুন
              </Link>
              <Link
                href="/chapters"
                className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/15 border border-white/15 text-white text-sm font-medium transition"
              >
                <Layers className="w-4 h-4 text-amber-300" />
                অধ্যায়সমূহ
              </Link>
              <Link
                href="/nobility"
                className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/15 border border-white/15 text-white text-sm font-medium transition"
              >
                <Sparkles className="w-4 h-4 text-amber-300" />
                গীতামাহাত্ম্য
              </Link>
            </div>

            {/* Section Quick Jump */}
            <div className="flex flex-wrap items-center justify-center gap-2 pt-2 text-xs">
              <a
                href="#about"
                className="px-3 py-1.5 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 text-white/75 hover:text-amber-200 transition"
              >
                গীতা পরিচিতি
              </a>
              <a
                href="#mangalacharan"
                className="px-3 py-1.5 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 text-white/75 hover:text-amber-200 transition"
              >
                মূল মঙ্গলাচরণ
              </a>
              <a
                href="#dhyana"
                className="px-3 py-1.5 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 text-white/75 hover:text-amber-200 transition"
              >
                ধ্যান মন্ত্র (৯ শ্লোক)
              </a>
            </div>
          </div>
        </section>

        {/* Resume Banner */}
        <HomeResumeBanner />

        {/* About Gita */}
        <section id="about" className="scroll-mt-20 space-y-4">
          <div className="space-y-1">
            <h2 className="text-xl sm:text-2xl font-bold font-serif text-amber-200">
              শ্রীমদ্ভগবদ্গীতা পরিচিতি
            </h2>
            <p className="text-xs sm:text-sm text-white/60">
              গীতাপাঠের পূর্বে গীতার কাঠামো ও মূল দর্শন সম্পর্কে সংক্ষিপ্ত ধারণা
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
            {GITA_FACTS.map((fact) => (
              <div
                key={fact.title}
                className="p-4 rounded-2xl bg-white/[0.04] border border-white/10 space-y-2"
              >
                <h3 className="text-sm sm:text-base font-bold text-amber-300">
                  {fact.title}
                </h3>
                <p className="text-xs sm:text-sm text-white/80 leading-relaxed">
                  {fact.detail}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Mangalacharan */}
        <section id="mangalacharan" className="scroll-mt-20 space-y-4">
          <div className="space-y-1">
            <h2 className="text-xl sm:text-2xl font-bold font-serif text-amber-200">
              গীতাপাঠপূর্ব মূল মঙ্গলাচরণ
            </h2>
            <p className="text-xs sm:text-sm text-white/60">
              গীতাপাঠ আরম্ভের পূর্বে প্রারম্ভিক প্রণাম, ঋষ্যাদি-ন্যাস, করন্যাস, অঙ্গন্যাস ও বিনিয়োগ
            </p>
          </div>

          <div className="space-y-4">
            <MantraCard item={MANGALACHARAN_INTRO} />
            {MANGALACHARAN_NYASA.map((item) => (
              <MantraCard key={item.id} item={item} />
            ))}
          </div>
        </section>

        {/* Complete 9 Gita Dhyanam */}
        <section id="dhyana" className="scroll-mt-20 space-y-4">
          <div className="space-y-1">
            <h2 className="text-xl sm:text-2xl font-bold font-serif text-amber-200">
              শ্রীমদ্ভগবদ্গীতার সম্পূর্ণ ধ্যান মন্ত্র
            </h2>
            <p className="text-xs sm:text-sm text-white/60">
              ইতি শ্রীমদ্ভগবদ্গীতা-মঙ্গলধ্যানম্ — সম্পূর্ণ ৯টি ধ্যানশ্লোক ও সরলার্থ
            </p>
          </div>

          <div className="space-y-4">
            {GITA_DHYANA_MANTRAS.map((item) => (
              <MantraCard key={item.id} item={item} />
            ))}
          </div>
        </section>

        {/* Bottom CTA */}
        <div className="pt-2">
          <Link
            href="/verses"
            className="flex items-center justify-between gap-3 p-5 rounded-2xl bg-linear-to-r from-amber-500/15 to-indigo-900/30 hover:from-amber-500/25 hover:to-indigo-900/40 border border-amber-400/35 transition group"
          >
            <div>
              <p className="text-sm sm:text-base font-bold text-amber-100">
                মঙ্গলাচরণ ও ধ্যান শেষে মূল গীতা পাঠ শুরু করুন
              </p>
              <p className="text-xs sm:text-sm text-white/65">
                প্রথম অধ্যায় (অর্জুনবিষাদযোগ) থেকে অষ্টাদশ অধ্যায় পর্যন্ত
              </p>
            </div>
            <ChevronRight className="w-5 h-5 shrink-0 text-amber-300 group-hover:translate-x-0.5 transition-transform" />
          </Link>
        </div>
      </div>
    </main>
  );
}
