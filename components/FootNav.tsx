"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { BookOpen, Home, Layers, Sparkles } from "lucide-react";

const NAV_ITEMS = [
  { href: "/", label: "হোম", icon: Home },
  { href: "/verses", label: "শ্লোক", icon: BookOpen },
  { href: "/chapters", label: "অধ্যায়", icon: Layers },
  { href: "/nobility", label: "মাহাত্ম্য", icon: Sparkles },
] as const;

export default function FootNav() {
  const pathname = usePathname();

  return (
    <nav
      aria-label="প্রধান নেভিগেশন"
      className="fixed bottom-0 inset-x-0 bg-slate-950/85 backdrop-blur-md z-50 border-t border-white/10 pb-[env(safe-area-inset-bottom)]"
    >
      <div className="max-w-2xl mx-auto grid grid-cols-4 h-16">
        {NAV_ITEMS.map(({ href, label, icon: Icon }) => {
          const isActive =
            href === "/" ? pathname === "/" : pathname.startsWith(href);

          return (
            <Link
              key={href}
              href={href}
              aria-current={isActive ? "page" : undefined}
              className={`relative flex flex-col items-center justify-center gap-1 text-xs font-medium transition-colors ${
                isActive
                  ? "text-amber-300"
                  : "text-white/60 hover:text-white/90 active:text-amber-200"
              }`}
            >
              {isActive && (
                <span
                  aria-hidden="true"
                  className="absolute top-0 w-9 h-0.5 rounded-full bg-amber-400"
                />
              )}
              <Icon className="w-5 h-5" />
              <span>{label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
