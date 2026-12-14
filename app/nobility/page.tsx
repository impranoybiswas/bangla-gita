import { Suspense } from "react";
import { SlideContent } from "@/components/SlideContent";
import { NOBILITY_DATA } from "@/data/nobilityData";

export default function NobilityPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-dvh items-center justify-center bg-slate-950">
          <p className="text-sm text-white/60">লোড হচ্ছে...</p>
        </div>
      }
    >
      <SlideContent
        data={NOBILITY_DATA}
        defaultId={"1"}
        storageKey={"last_nobility_id"}
      />
    </Suspense>
  );
}
