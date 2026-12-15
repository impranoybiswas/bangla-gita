import { Suspense } from "react";
import { VERSES_DATA } from "@/data/versesData";
import { SlideContent } from "@/components/SlideContent";

export default function VersesPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-dvh items-center justify-center bg-slate-950">
          <p className="text-sm text-white/60">লোড হচ্ছে...</p>
        </div>
      }
    >
      <SlideContent
        data={VERSES_DATA}
        defaultId={"000"}
        storageKey={"last_verse_id"}
      />
    </Suspense>
  );
}
