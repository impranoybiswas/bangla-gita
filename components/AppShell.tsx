"use client";

import type { ReactNode } from "react";
import { BookmarksDrawer } from "./BookmarksDrawer";
import { ChapterSidebar } from "./ChapterSidebar";
import { GitaProvider } from "./GitaContext";
import { Navbar } from "./Navbar";
import { SearchModal } from "./SearchModal";

export function AppShell({ children }: { children: ReactNode }) {
  return (
    <GitaProvider>
      <div className="flex min-h-screen flex-col bg-parchment text-charcoal">
        <Navbar />
        <div className="mx-auto flex w-full max-w-360 flex-1">
          <ChapterSidebar />
          <main className="min-w-0 flex-1 pb-12">{children}</main>
        </div>
        <SearchModal />
        <BookmarksDrawer />
      </div>
    </GitaProvider>
  );
}
