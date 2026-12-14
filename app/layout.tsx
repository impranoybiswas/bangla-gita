import { Suspense } from "react";
import type { Metadata, Viewport } from "next";
import {
  Geist,
  Geist_Mono,
  Noto_Sans_Bengali,
  Noto_Serif_Bengali,
} from "next/font/google";
import "./globals.css";
import AppBar from "@/components/AppBar";
import FootNav from "@/components/FootNav";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const notoSansBengali = Noto_Sans_Bengali({
  variable: "--font-noto-bengali",
  subsets: ["bengali", "latin"],
  weight: ["400", "500", "600", "700"],
});

const notoSerifBengali = Noto_Serif_Bengali({
  variable: "--font-noto-bengali-serif",
  subsets: ["bengali", "latin"],
  weight: ["600", "700"],
});

export const metadata: Metadata = {
  title: {
    default: "শ্রীমদ্ভগবদ্গীতা | বাংলা গীতা",
    template: "%s | শ্রীমদ্ভগবদ্গীতা",
  },
  applicationName: "বাংলা গীতা",
  description:
    "শ্রীমদ্ভগবদ্গীতার ১৮টি অধ্যায়ের ৭০১টি শ্লোক, বাংলা লিপ্যন্তর, সরল বঙ্গানুবাদ ও ৮৪ শ্লোকের শ্রীশ্রীগীতামাহাত্ম্য।",
  keywords: [
    "শ্রীমদ্ভগবদ্গীতা",
    "বাংলা গীতা",
    "গীতামাহাত্ম্য",
    "Bhagavad Gita Bangla",
  ],
  appleWebApp: {
    capable: true,
    statusBarStyle: "black-translucent",
    title: "বাংলা গীতা",
  },
  openGraph: {
    title: "শ্রীমদ্ভগবদ্গীতা | বাংলা গীতা",
    description:
      "১৮টি অধ্যায়ের সম্পূর্ণ শ্লোক, বাংলা লিপ্যন্তর, সরল অর্থ ও ৮৪ শ্লোকের গীতামাহাত্ম্য।",
    locale: "bn_BD",
    type: "website",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#020617",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="bn"
      className={`${geistSans.variable} ${geistMono.variable} ${notoSansBengali.variable} ${notoSerifBengali.variable} h-full antialiased`}
    >
      <body className="min-h-dvh flex flex-col bg-slate-950 text-white overflow-x-hidden">
        <AppBar />
        <div className="flex-1 flex flex-col">{children}</div>
        <Suspense fallback={null}>
          <FootNav />
        </Suspense>
      </body>
    </html>
  );
}
