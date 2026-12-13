export type Speaker = "শ্রীভগবান" | "অর্জুন" | "সঞ্জয়" | "ধৃতরাষ্ট্র";

export type YogaSection = "কর্মযোগ" | "ভক্তিযোগ" | "জ্ঞানযোগ";

export interface GitaPillar {
  name: string;
  section: YogaSection;
  chaptersRange: string;
  description: string;
}

export interface GitaSummary {
  title: string;
  sanskritTitle: string;
  totalChapters: number;
  totalVerses: number;
  speakerBreakdown: {
    shriBhagavan: number;
    arjuna: number;
    sanjaya: number;
    dhritarashtra: number;
  };
  corePhilosophy: string;
  threePillars: GitaPillar[];
  keyTakeaways: string[];
}

export interface GitaChapter {
  id: number;
  sanskritTitle: string;
  bengaliTitle: string;
  totalVerses: number;
  yogaCategory: string;
  yogaSection: YogaSection;
  coreTheme: string;
  detailedSummary: string;
  estimatedReadingMinutes: number;
  estimatedReadingTime: string;
}

export interface GitaVerse {
  id: string;
  chapterId: number;
  verseNumber: number;
  speaker: Speaker;
  sanskritDevanagari: string;
  bengaliTransliteration: string;
  bengaliMeaning: string;
  tag: string;
  keywords?: string[];
}

export interface AdjacentVersesResult {
  prev: GitaVerse | null;
  next: GitaVerse | null;
  prevInChapter: GitaVerse | null;
  nextInChapter: GitaVerse | null;
  indexInChapter: number;
  totalInChapter: number;
}

export interface SearchGitaOptions {
  chapterId?: number;
  yogaSection?: YogaSection;
  speaker?: Speaker;
  limit?: number;
}
