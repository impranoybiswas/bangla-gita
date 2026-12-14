import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    id: "/",
    name: "শ্রীমদ্ভগবদ্গীতা | বাংলা গীতা",
    short_name: "বাংলা গীতা",
    description:
      "শ্রীমদ্ভগবদ্গীতার ১৮টি অধ্যায়ের ৭০১টি শ্লোক, বাংলা লিপ্যন্তর, সরল বঙ্গানুবাদ ও ৮৪ শ্লোকের শ্রীশ্রীগীতামাহাত্ম্য।",
    start_url: "/",
    scope: "/",
    display: "standalone",
    orientation: "portrait",
    background_color: "#020617",
    theme_color: "#020617",
    lang: "bn",
    icons: [
      {
        src: "/icons/icon-192.png",
        sizes: "192x192",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/icons/icon-512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/icons/icon-512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "maskable",
      },
    ],
  };
}
