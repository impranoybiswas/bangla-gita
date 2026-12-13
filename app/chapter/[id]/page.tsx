import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { ShlokaSlideReader } from "@/components/ShlokaSlideReader";
import {
  GITA_CHAPTERS,
  getChapterById,
  toBengaliNumber,
} from "@/data/gitaDatabase";

export function generateStaticParams() {
  return GITA_CHAPTERS.map((chapter) => ({
    id: String(chapter.id),
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const chapterId = Number(id);
  const chapter = getChapterById(chapterId);

  if (!chapter) {
    return {
      title: "অধ্যায় পাওয়া যায়নি",
    };
  }

  return {
    title: `অধ্যায় ${toBengaliNumber(chapter.id)}: ${chapter.bengaliTitle}`,
    description: chapter.detailedSummary,
  };
}

function ReaderFallback() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-10">
      <div className="h-72 animate-pulse rounded-3xl border border-border-warm bg-card" />
    </div>
  );
}

export default async function ChapterPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const chapterId = Number(id);
  const chapter = getChapterById(chapterId);

  if (!Number.isInteger(chapterId) || !chapter) {
    notFound();
  }

  return (
    <Suspense fallback={<ReaderFallback />}>
      <ShlokaSlideReader chapterId={chapterId} />
    </Suspense>
  );
}
