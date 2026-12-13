import type { GitaChapter, YogaSection } from "./types";

const BENGALI_DIGITS = ["০", "১", "২", "৩", "৪", "৫", "৬", "৭", "৮", "৯"] as const;

function formatReadingTime(minutes: number): string {
  const bn = String(minutes)
    .split("")
    .map((ch) => BENGALI_DIGITS[Number(ch)] ?? ch)
    .join("");
  return `${bn} মিনিট`;
}

interface RawChapterInput {
  id: number;
  sanskritTitle: string;
  bengaliTitle: string;
  totalVerses: number;
  yogaCategory: string;
  yogaSection: YogaSection;
  coreTheme: string;
  detailedSummary: string;
}

function createChapter(raw: RawChapterInput): GitaChapter {
  const estimatedReadingMinutes = Math.max(8, Math.ceil(raw.totalVerses * 0.4));
  return {
    ...raw,
    estimatedReadingMinutes,
    estimatedReadingTime: formatReadingTime(estimatedReadingMinutes),
  };
}

export const GITA_CHAPTERS: GitaChapter[] = [
  createChapter({
    id: 1,
    sanskritTitle: "अर्जुनविषादयोगः",
    bengaliTitle: "অর্জুনবিষাদযোগ",
    totalVerses: 47,
    yogaCategory: "কর্মযোগ (প্রস্তাবনা)",
    yogaSection: "কর্মযোগ",
    coreTheme:
      "কুরুক্ষেত্রের রণাঙ্গনে আত্মীয়স্বজন দেখে অর্জুনের মোহ, শোক ও যুদ্ধবিরতির সিদ্ধান্ত।",
    detailedSummary:
      "কুরুক্ষেত্রের ধর্মক্ষেত্রে পাণ্ডব ও কৌরব সৈন্য সমাবেশের বর্ণনা। আত্মীয়-স্বজন, গুরুজন ও বন্ধুদের বিপক্ষ দলে দেখে অর্জুনের হৃদয়ে গভীর বিষাদ ও মোহের উদয় হয় এবং তিনি অস্ত্র ত্যাগ করে যুদ্ধ না করার সিদ্ধান্ত নেন।",
  }),
  createChapter({
    id: 2,
    sanskritTitle: "साङ्ख्ययोगः",
    bengaliTitle: "সাংখ্যযোগ",
    totalVerses: 72,
    yogaCategory: "কর্মযোগ",
    yogaSection: "কর্মযোগ",
    coreTheme:
      "আত্মার অবিনশ্বরতা, স্থিতপ্রজ্ঞের লক্ষণ ও নিষ্কাম কর্মের প্রাথমিক উপদেশ।",
    detailedSummary:
      "শ্রীকৃষ্ণ অর্জুনকে আত্মার অবিনশ্বরতা ও দেহের নশ্বরতা সম্পর্কে জ্ঞান দেন। ক্ষত্রিয় ধর্ম স্মরণ করিয়ে নিষ্কাম কর্মযোগের উপদেশ দেন এবং স্থিতপ্রজ্ঞ মানুষের লক্ষণ ব্যাখ্যা করেন।",
  }),
  createChapter({
    id: 3,
    sanskritTitle: "कर्मयोगः",
    bengaliTitle: "কর্মযোগ",
    totalVerses: 43,
    yogaCategory: "কর্মযোগ",
    yogaSection: "কর্মযোগ",
    coreTheme:
      "ফলের আকাঙ্ক্ষা ত্যাগ করে স্বধর্ম ও লোকসংগ্রহের জন্য কর্তব্যকর্ম সম্পাদন।",
    detailedSummary:
      "জ্ঞানের চেয়ে নিষ্কাম কর্মের গুরুত্ব ব্যাখ্যা করা হয়েছে। ফলের আকাঙ্ক্ষা ত্যাগ করে ঈশ্বরের উদ্দেশ্যে ও লোকসংগ্রহের জন্য স্বধর্ম পালন করাই মুক্তির পথ।",
  }),
  createChapter({
    id: 4,
    sanskritTitle: "ज्ञानकर्मसन्न्यासयोगः",
    bengaliTitle: "জ্ঞানকর্মসন্ন্যাসযোগ",
    totalVerses: 42,
    yogaCategory: "কর্মযোগ",
    yogaSection: "কর্মযোগ",
    coreTheme:
      "অবতারতত্ত্ব, দিব্য জন্ম-কর্মের রহস্য এবং জ্ঞানাগ্নিতে কর্মফল ভস্মীভূত হওয়া।",
    detailedSummary:
      "ভগবানের দিব্য জন্ম ও কর্মের রহস্য, যুগে যুগে অবতার গ্রহণের কারণ এবং জ্ঞানাগ্নিতে সকল কর্মফল ভস্মীভূত হওয়ার তত্ত্ব বর্ণিত হয়েছে।",
  }),
  createChapter({
    id: 5,
    sanskritTitle: "कर्मसन्न्यासयोगः",
    bengaliTitle: "কর্মসন্ন্যাসযোগ",
    totalVerses: 29,
    yogaCategory: "কর্মযোগ",
    yogaSection: "কর্মযোগ",
    coreTheme:
      "কর্মসন্ন্যাস ও নিষ্কাম কর্মযোগের তুলনা এবং উভয়ের মাধ্যমে পরম শান্তি লাভ।",
    detailedSummary:
      "কর্মসন্ন্যাস (কর্মত্যাগ) ও নিষ্কাম কর্মযোগের মধ্যে তুলনা করে দেখানো হয়েছে যে উভয় পথই মোক্ষদায়ক, তবে সাধারণ মানুষের জন্য নিষ্কাম কর্মযোগ অধিকতর সহজ ও শ্রেষ্ঠ।",
  }),
  createChapter({
    id: 6,
    sanskritTitle: "आत्मसंयमयोगः",
    bengaliTitle: "আত্মসংযমযোগ (ধ্যানযোগ)",
    totalVerses: 47,
    yogaCategory: "কর্মযোগ",
    yogaSection: "কর্মযোগ",
    coreTheme:
      "মন ও ইন্দ্রিয় সংযম, অষ্টাঙ্গ ধ্যানযোগের পদ্ধতি এবং যোগভ্রষ্টের গতি।",
    detailedSummary:
      "মন ও ইন্দ্রিয় সংযমের কৌশল, অষ্টাঙ্গ ধ্যানযোগের পদ্ধতি, আসন-প্রাণায়াম এবং যোগভ্রষ্ট সাধকের পরবর্তী জন্মের গতি সম্পর্কে বিস্তারিত আলোচনা করা হয়েছে।",
  }),
  createChapter({
    id: 7,
    sanskritTitle: "ज्ञानविज्ञानयोगः",
    bengaliTitle: "জ্ঞানবিজ্ঞানযোগ",
    totalVerses: 30,
    yogaCategory: "ভক্তিযোগ",
    yogaSection: "ভক্তিযোগ",
    coreTheme:
      "পরমেশ্বরের পরা ও অপরা প্রকৃতি, চার প্রকার ভক্ত এবং মায়া উত্তরণের উপায়।",
    detailedSummary:
      "পরমেশ্বরের অপরা (জড়) ও পরা (চেতন) প্রকৃতি, সৃষ্টির মূল কারণ, চার প্রকার ভক্ত (আর্ত, জিজ্ঞাসু, অর্থার্থী, জ্ঞানী) এবং মায়া উত্তরণের উপায় বর্ণিত হয়েছে।",
  }),
  createChapter({
    id: 8,
    sanskritTitle: "अक्षरब्रह्मयोगः",
    bengaliTitle: "অক্ষরব্রহ্মযোগ",
    totalVerses: 28,
    yogaCategory: "ভক্তিযোগ",
    yogaSection: "ভক্তিযোগ",
    coreTheme:
      "অন্তকালে ভগবৎ স্মরণ, ওঁকার জপ, শুক্ল ও কৃষ্ণ গতির বর্ণনা।",
    detailedSummary:
      "ব্রহ্ম, অধ্যাত্ম, কর্ম, অধিভূত ও অধিদৈব তত্ত্বের ব্যাখ্যা। মৃত্যুকালের চিন্তার গুরুত্ব, ওঁকার জপ এবং দেহত্যাগের পর জীবের শুক্ল ও কৃষ্ণ গতির বর্ণনা রয়েছে।",
  }),
  createChapter({
    id: 9,
    sanskritTitle: "राजविद्याराजगुह्ययोगः",
    bengaliTitle: "রাজবিদ্যা-রাজগুহ্যযোগ",
    totalVerses: 34,
    yogaCategory: "ভক্তিযোগ",
    yogaSection: "ভক্তিযোগ",
    coreTheme:
      "পরম গোপনীয় ভক্তিতত্ত্ব, অনন্য ভক্তির মহিমা এবং পত্র-পুষ্প-ফল-জল অর্পণ।",
    detailedSummary:
      "সমগ্র গীতার পরম গোপনীয় রাজবিদ্যা ও রাজগুহ্য তত্ত্ব। অনন্য ভক্তির মহিমা, ভক্তের যোগক্ষেম বহন এবং পত্র-পুষ্প-ফল-জল অর্পণে ভগবানের সন্তুষ্টি লাভের কথা বলা হয়েছে।",
  }),
  createChapter({
    id: 10,
    sanskritTitle: "विभूतियोगः",
    bengaliTitle: "বিভূতিযোগ",
    totalVerses: 42,
    yogaCategory: "ভক্তিযোগ",
    yogaSection: "ভক্তিযোগ",
    coreTheme:
      "সৃষ্টির সর্বত্র ভগবানের ঐশ্বর্য ও শ্রেষ্ঠ বিভূতিসমূহের বিস্তারিত বর্ণনা।",
    detailedSummary:
      "সৃষ্টির সর্বত্র পরমেশ্বরের ঐশ্বর্য ও শ্রেষ্ঠ বিভূতিসমূহের বর্ণনা। জগতের সকল শ্রেষ্ঠ বস্তু ও গুণের মধ্যে ভগবানের প্রকাশ অনুভব করার উপায় শেখানো হয়েছে।",
  }),
  createChapter({
    id: 11,
    sanskritTitle: "विश्वरूपदर्शनयोगः",
    bengaliTitle: "বিশ্বরূপদর্শনযোগ",
    totalVerses: 55,
    yogaCategory: "ভক্তিযোগ",
    yogaSection: "ভক্তিযোগ",
    coreTheme:
      "অর্জুনকে দিব্যচক্ষু দান এবং শ্রীকৃষ্ণের অনন্ত ও ভয়াল বিশ্বরূপ দর্শন।",
    detailedSummary:
      "অর্জুনের প্রার্থনায় শ্রীকৃষ্ণ তাঁকে দিব্যচক্ষু প্রদান করেন এবং নিজের অনন্ত, জ্যোতির্ময় ও ভয়াল বিশ্বরূপ প্রদর্শন করেন, যেখানে সমগ্র ব্রহ্মাণ্ড ও কালচক্র দৃশ্যমান।",
  }),
  createChapter({
    id: 12,
    sanskritTitle: "भक्तियोगः",
    bengaliTitle: "ভক্তিযোগ",
    totalVerses: 20,
    yogaCategory: "ভক্তিযোগ",
    yogaSection: "ভক্তিযোগ",
    coreTheme:
      "সগুণ ও নির্গুণ উপাসনার তুলনা এবং ভগবানের প্রিয় শুদ্ধ ভক্তের গুণাবলি।",
    detailedSummary:
      "সগুণ সাকার ও নির্গুণ নিরাকার উপাসনার তুলনা করে ভক্তিযোগের সহজতা ব্যাখ্যা করা হয়েছে এবং ভগবানের অত্যন্ত প্রিয় শুদ্ধ ভক্তের ৩৫টি মহৎ গুণাবলি বর্ণিত হয়েছে।",
  }),
  createChapter({
    id: 13,
    sanskritTitle: "क्षेत्रक्षेत्रज्ञविभागयोगः",
    bengaliTitle: "ক্ষেত্র-ক্ষেত্রজ্ঞবিভাগযোগ",
    totalVerses: 35,
    yogaCategory: "জ্ঞানযোগ",
    yogaSection: "জ্ঞানযোগ",
    coreTheme:
      "দেহ (ক্ষেত্র) ও আত্মা/পরমাত্মার (ক্ষেত্রজ্ঞ) পার্থক্য এবং প্রকৃতি-পুরুষ তত্ত্ব।",
    detailedSummary:
      "দেহকে 'ক্ষেত্র' এবং দেহস্থ আত্মা ও পরমাত্মাকে 'ক্ষেত্রজ্ঞ' হিসেবে চিহ্নিত করা হয়েছে। প্রকৃতি ও পুরুষের ভেদ এবং প্রকৃত জ্ঞানের লক্ষণ আলোচিত হয়েছে।",
  }),
  createChapter({
    id: 14,
    sanskritTitle: "गुणत्रयविभागयोगः",
    bengaliTitle: "গুণত্রয়বিভাগযোগ",
    totalVerses: 27,
    yogaCategory: "জ্ঞানযোগ",
    yogaSection: "জ্ঞানযোগ",
    coreTheme:
      "সত্ত্ব, রজঃ ও তমঃ—প্রকৃতির এই তিন গুণের বন্ধন এবং ত্রিগুণাতীত হওয়ার উপায়।",
    detailedSummary:
      "প্রকৃতির ত্রিগুণ—সত্ত্ব, রজঃ ও তমঃ কীভাবে জীবকে সংসারে আবদ্ধ করে এবং কীভাবে ভক্তি ও বৈরাগ্যের মাধ্যমে ত্রিগুণাতীত হওয়া যায় তা ব্যাখ্যা করা হয়েছে।",
  }),
  createChapter({
    id: 15,
    sanskritTitle: "पुरुषोत्तमयोगः",
    bengaliTitle: "পুরুষোত্তমযোগ",
    totalVerses: 20,
    yogaCategory: "জ্ঞানযোগ",
    yogaSection: "জ্ঞানযোগ",
    coreTheme:
      "সংসাররূপ অশ্বত্থ বৃক্ষ ছেদন, ক্ষর-অক্ষর পুরুষ এবং পরম পুরুষোত্তম তত্ত্ব।",
    detailedSummary:
      "সংসারকে ঊর্ধ্বমূল ও অধঃশাখা অশ্বত্থ বৃক্ষের সাথে তুলনা করে বৈরাগ্যরূপ অস্ত্র দ্বারা তা ছেদনের উপদেশ দেওয়া হয়েছে। ক্ষর, অক্ষর ও পুরুষোত্তম তত্ত্ব বর্ণিত হয়েছে।",
  }),
  createChapter({
    id: 16,
    sanskritTitle: "दैवासुरसम्पद्विभागयोगः",
    bengaliTitle: "দৈবাসুরসম্পদবিভাগযোগ",
    totalVerses: 24,
    yogaCategory: "জ্ঞানযোগ",
    yogaSection: "জ্ঞানযোগ",
    coreTheme:
      "দৈবী ও আসুরিক স্বভাবের লক্ষণ এবং কাম-ক্রোধ-লোভ ত্যাগের নির্দেশ।",
    detailedSummary:
      "মানুষের মধ্যে বিদ্যমান দৈবী সম্পদ (সদ্গুণ) ও আসুরিক সম্পদের (দুর্গুণ) বিস্তারিত পার্থক্য এবং নরকের তিন দ্বার—কাম, ক্রোধ ও লোভ ত্যাগের নির্দেশ দেওয়া হয়েছে।",
  }),
  createChapter({
    id: 17,
    sanskritTitle: "श्रद्धात्रयविभागयोगः",
    bengaliTitle: "শ্রদ্ধাত্রয়বিভাগযোগ",
    totalVerses: 28,
    yogaCategory: "জ্ঞানযোগ",
    yogaSection: "জ্ঞানযোগ",
    coreTheme:
      "ত্রিগুণ অনুসারে শ্রদ্ধা, আহার, যজ্ঞ, তপস্যা ও দানের প্রকারভেদ এবং ওঁ-তৎ-সৎ।",
    detailedSummary:
      "ত্রিগুণ (সাত্ত্বিক, রাজসিক, তামসিক) অনুসারে মানুষের শ্রদ্ধা, আহার, যজ্ঞ, তপস্যা ও দানের প্রকারভেদ এবং 'ওঁ তৎ সৎ' এই ত্রিবিধ ব্রহ্মনির্দেশের তাৎপর্য বর্ণিত হয়েছে।",
  }),
  createChapter({
    id: 18,
    sanskritTitle: "मोक्षसन्न्यासयोगः",
    bengaliTitle: "মোক্ষসন্ন্যাসযোগ",
    totalVerses: 78,
    yogaCategory: "জ্ঞানযোগ (উপসংহার)",
    yogaSection: "জ্ঞানযোগ",
    coreTheme:
      "ত্যাগ ও সন্ন্যাসের মর্মার্থ, বর্ণাশ্রম ধর্ম, শরণাগতি এবং সমগ্র গীতার সারসংক্ষেপ।",
    detailedSummary:
      "সমগ্র গীতার উপসংহার। ত্যাগ ও সন্ন্যাসের প্রকৃত অর্থ, ত্রিগুণাত্মক কর্ম-কর্তা-বুদ্ধি-ধৃতি, স্বধর্ম পালন এবং সর্বধর্ম পরিত্যাগ করে একান্ত শরণাগতির চরম উপদেশ দেওয়া হয়েছে।",
  }),
];
