"use client";

import { useEffect, useMemo, useSyncExternalStore } from "react";
import { useRouter, usePathname, useSearchParams } from "next/navigation";
import VersesSlider from "@/components/Slider";
import { DataProps } from "@/types/data";

interface SlideContentProps {
  data: DataProps[];
  defaultId: string;
  storageKey: string;
}

const emptySubscribe = () => () => {};

export function SlideContent({
  data,
  defaultId,
  storageKey,
}: SlideContentProps) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const isClient = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );

  const urlId = searchParams.get("id");

  const resolvedId = useMemo(() => {
    if (!isClient || !data || data.length === 0) return null;

    const isValidId = (id: string | null): id is string =>
      Boolean(id && data.some((item) => item.id === id));

    if (isValidId(urlId)) return urlId;

    let savedId: string | null = null;
    try {
      savedId = localStorage.getItem(storageKey);
    } catch {
      savedId = null;
    }

    if (isValidId(savedId)) return savedId;
    return isValidId(defaultId) ? defaultId : data[0].id;
  }, [isClient, data, urlId, storageKey, defaultId]);

  useEffect(() => {
    if (!resolvedId) return;

    try {
      localStorage.setItem(storageKey, resolvedId);
    } catch {
      // Ignore storage quota or restricted context errors
    }

    if (urlId !== resolvedId) {
      const params = new URLSearchParams(searchParams.toString());
      params.set("id", resolvedId);
      router.replace(`${pathname}?${params.toString()}`, { scroll: false });
    }
  }, [resolvedId, storageKey, urlId, searchParams, pathname, router]);

  if (!resolvedId) {
    return (
      <div className="flex min-h-dvh items-center justify-center bg-slate-950">
        <p className="text-sm text-white/60">লোড হচ্ছে...</p>
      </div>
    );
  }

  return (
    <main className="flex-1 flex flex-col">
      <VersesSlider id={resolvedId} data={data} storageKey={storageKey} />
    </main>
  );
}
