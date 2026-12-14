import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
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

export const metadata: Metadata = {
  title: "শ্রীমদ্ভগবদ্গীতা | বাংলা গীতা",
  description:
    "শ্রীমদ্ভগবদ্গীতার ১৮টি অধ্যায়ের ৭০১টি শ্লোক, বাংলা লিপ্যন্তর, সরল বঙ্গানুবাদ ও ৮৪ শ্লোকের শ্রীশ্রীগীতামাহাত্ম্য।",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#020617",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="bn"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-dvh flex flex-col bg-slate-950 text-white">
        <AppBar />
        <div className="flex-1 flex flex-col">{children}</div>
        <FootNav />
      </body>
    </html>
  );
}
