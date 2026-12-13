import type { Metadata, Viewport } from "next";
import {
  Hind_Siliguri,
  Noto_Serif_Bengali,
  Noto_Serif_Devanagari,
} from "next/font/google";
import { AppShell } from "@/components/AppShell";
import "./globals.css";

const notoSerifBengali = Noto_Serif_Bengali({
  variable: "--font-noto-serif-bengali",
  subsets: ["bengali", "latin"],
  display: "swap",
});

const hindSiliguri = Hind_Siliguri({
  variable: "--font-hind-siliguri",
  weight: ["300", "400", "500", "600", "700"],
  subsets: ["bengali", "latin"],
  display: "swap",
});

const notoSerifDevanagari = Noto_Serif_Devanagari({
  variable: "--font-noto-serif-devanagari",
  subsets: ["devanagari", "latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "শ্রীমদ্ভগবদ্গীতা — সংস্কৃত ও সরল বঙ্গানুবাদ",
    template: "%s | শ্রীমদ্ভগবদ্গীতা",
  },
  description:
    "শ্রীমদ্ভগবদ্গীতার ১৮টি অধ্যায়ের মূল সংস্কৃত শ্লোক, বাংলা উচ্চারণ এবং সহজ-সরল বঙ্গানুবাদ—শান্ত, পবিত্র ও মোবাইল-বান্ধব পাঠ অভিজ্ঞতা।",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#FDF8F5" },
    { media: "(prefers-color-scheme: dark)", color: "#130F0D" },
  ],
};

const THEME_INIT_SCRIPT = `
(function(){
  try {
    var raw = localStorage.getItem('bangla_gita_prefs_v1');
    if (raw) {
      var parsed = JSON.parse(raw);
      if (parsed && parsed.theme === 'dark') {
        document.documentElement.classList.add('dark');
      }
    } else if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
      document.documentElement.classList.add('dark');
    }
  } catch (e) {}
})();
`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="bn"
      suppressHydrationWarning
      className={`${notoSerifBengali.variable} ${hindSiliguri.variable} ${notoSerifDevanagari.variable} h-full antialiased`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
      </head>
      <body className="min-h-full bg-parchment text-charcoal">
        <AppShell>{children}</AppShell>
      </body>
    </html>
  );
}
