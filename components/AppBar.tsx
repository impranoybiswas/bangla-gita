import Link from "next/link";
import { BookHeart } from "lucide-react";

export default function AppBar() {
  return (
    <header className="fixed top-0 inset-x-0 h-14 bg-slate-950/75 text-white backdrop-blur-md z-50 border-b border-white/10 shadow-md">
      <div className="max-w-4xl mx-auto h-full px-4 flex items-center justify-between">
        <Link
          href="/"
          className="flex items-center gap-2.5 group focus:outline-none"
        >
          <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-amber-500/15 border border-amber-400/30 text-amber-300 group-hover:bg-amber-500/25 transition">
            <BookHeart className="w-4 h-4" />
          </span>
          <div className="flex flex-col leading-tight">
            <span className="text-base sm:text-lg font-bold tracking-tight text-amber-100">
              শ্রীমদ্ভগবদ্গীতা
            </span>
          </div>
        </Link>

        <span className="text-[11px] sm:text-xs font-medium px-2.5 py-1 rounded-full bg-white/5 border border-white/10 text-amber-300/90">
          বাংলা গীতা
        </span>
      </div>
    </header>
  );
}
