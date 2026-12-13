"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  useSyncExternalStore,
  type ReactNode,
} from "react";

export type ReadingTheme = "light" | "dark";

export interface LastReadPosition {
  chapterId: number;
  verseId: string;
  updatedAt: number;
}

interface PersistedPreferences {
  theme: ReadingTheme;
  fontScale: number;
  bookmarks: string[];
  readVerses: string[];
  lastRead: LastReadPosition | null;
  showSanskrit: boolean;
  showTransliteration: boolean;
}

const STORAGE_KEY = "bangla_gita_prefs_v1";
const MIN_FONT_SCALE = 0.85;
const MAX_FONT_SCALE = 1.45;
const FONT_STEP = 0.1;

const DEFAULT_PREFS: PersistedPreferences = {
  theme: "light",
  fontScale: 1,
  bookmarks: [],
  readVerses: [],
  lastRead: null,
  showSanskrit: true,
  showTransliteration: true,
};

let cachedPrefs: PersistedPreferences = DEFAULT_PREFS;
let initializedFromStorage = false;
const listeners = new Set<() => void>();

function readPrefsFromStorage(): PersistedPreferences {
  if (typeof window === "undefined") return DEFAULT_PREFS;
  if (initializedFromStorage) return cachedPrefs;
  initializedFromStorage = true;

  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      // Check OS dark mode preference if no saved preference exists
      const prefersDark =
        window.matchMedia &&
        window.matchMedia("(prefers-color-scheme: dark)").matches;
      cachedPrefs = prefersDark
        ? { ...DEFAULT_PREFS, theme: "dark" }
        : DEFAULT_PREFS;
      return cachedPrefs;
    }
    const parsed = JSON.parse(raw) as Partial<PersistedPreferences>;
    cachedPrefs = {
      theme: parsed.theme === "dark" ? "dark" : "light",
      fontScale:
        typeof parsed.fontScale === "number"
          ? Math.min(MAX_FONT_SCALE, Math.max(MIN_FONT_SCALE, parsed.fontScale))
          : 1,
      bookmarks: Array.isArray(parsed.bookmarks)
        ? parsed.bookmarks.filter((x): x is string => typeof x === "string")
        : [],
      readVerses: Array.isArray(parsed.readVerses)
        ? parsed.readVerses.filter((x): x is string => typeof x === "string")
        : [],
      lastRead:
        parsed.lastRead &&
        typeof parsed.lastRead.chapterId === "number" &&
        typeof parsed.lastRead.verseId === "string"
          ? parsed.lastRead
          : null,
      showSanskrit:
        typeof parsed.showSanskrit === "boolean" ? parsed.showSanskrit : true,
      showTransliteration:
        typeof parsed.showTransliteration === "boolean"
          ? parsed.showTransliteration
          : true,
    };
  } catch {
    cachedPrefs = DEFAULT_PREFS;
  }

  return cachedPrefs;
}

function writePrefs(next: PersistedPreferences) {
  cachedPrefs = next;
  if (typeof window !== "undefined") {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Ignore quota / private browsing storage failures
    }
  }
  listeners.forEach((listener) => listener());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

function getSnapshot(): PersistedPreferences {
  return readPrefsFromStorage();
}

function getServerSnapshot(): PersistedPreferences {
  return DEFAULT_PREFS;
}

interface GitaContextValue extends PersistedPreferences {
  isSidebarOpen: boolean;
  isSearchOpen: boolean;
  isBookmarksOpen: boolean;
  setSidebarOpen: (open: boolean) => void;
  setSearchOpen: (open: boolean) => void;
  setBookmarksOpen: (open: boolean) => void;
  toggleTheme: () => void;
  increaseFontScale: () => void;
  decreaseFontScale: () => void;
  resetFontScale: () => void;
  toggleBookmark: (verseId: string) => void;
  isBookmarked: (verseId: string) => boolean;
  clearBookmarks: () => void;
  markVerseAsRead: (chapterId: number, verseId: string) => void;
  toggleSanskrit: () => void;
  toggleTransliteration: () => void;
  canIncreaseFont: boolean;
  canDecreaseFont: boolean;
}

const GitaContext = createContext<GitaContextValue | null>(null);

export function GitaProvider({ children }: { children: ReactNode }) {
  const prefs = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  const [isSidebarOpen, setSidebarOpen] = useState(false);
  const [isSearchOpen, setSearchOpen] = useState(false);
  const [isBookmarksOpen, setBookmarksOpen] = useState(false);

  // Sync dark mode class on <html>
  useEffect(() => {
    const root = document.documentElement;
    if (prefs.theme === "dark") {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }
  }, [prefs.theme]);

  // Global keyboard shortcut: Ctrl/Cmd + K or '/' opens Search
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const isEditable =
        target &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.tagName === "SELECT" ||
          target.isContentEditable);

      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      } else if (!isEditable && e.key === "/" && !isSearchOpen) {
        e.preventDefault();
        setSearchOpen(true);
      } else if (e.key === "Escape") {
        setSearchOpen(false);
        setBookmarksOpen(false);
        setSidebarOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isSearchOpen]);

  const toggleTheme = useCallback(() => {
    const current = readPrefsFromStorage();
    writePrefs({
      ...current,
      theme: current.theme === "dark" ? "light" : "dark",
    });
  }, []);

  const increaseFontScale = useCallback(() => {
    const current = readPrefsFromStorage();
    const next = Math.min(
      MAX_FONT_SCALE,
      Math.round((current.fontScale + FONT_STEP) * 100) / 100,
    );
    writePrefs({ ...current, fontScale: next });
  }, []);

  const decreaseFontScale = useCallback(() => {
    const current = readPrefsFromStorage();
    const next = Math.max(
      MIN_FONT_SCALE,
      Math.round((current.fontScale - FONT_STEP) * 100) / 100,
    );
    writePrefs({ ...current, fontScale: next });
  }, []);

  const resetFontScale = useCallback(() => {
    const current = readPrefsFromStorage();
    writePrefs({ ...current, fontScale: 1 });
  }, []);

  const toggleBookmark = useCallback((verseId: string) => {
    const current = readPrefsFromStorage();
    const exists = current.bookmarks.includes(verseId);
    const bookmarks = exists
      ? current.bookmarks.filter((id) => id !== verseId)
      : [verseId, ...current.bookmarks];
    writePrefs({ ...current, bookmarks });
  }, []);

  const clearBookmarks = useCallback(() => {
    const current = readPrefsFromStorage();
    writePrefs({ ...current, bookmarks: [] });
  }, []);

  const isBookmarked = useCallback(
    (verseId: string) => prefs.bookmarks.includes(verseId),
    [prefs.bookmarks],
  );

  const markVerseAsRead = useCallback((chapterId: number, verseId: string) => {
    const current = readPrefsFromStorage();
    const alreadyRead = current.readVerses.includes(verseId);
    const isSameLast =
      current.lastRead?.chapterId === chapterId &&
      current.lastRead?.verseId === verseId;

    if (alreadyRead && isSameLast) return;

    writePrefs({
      ...current,
      readVerses: alreadyRead
        ? current.readVerses
        : [...current.readVerses, verseId],
      lastRead: {
        chapterId,
        verseId,
        updatedAt: Date.now(),
      },
    });
  }, []);

  const toggleSanskrit = useCallback(() => {
    const current = readPrefsFromStorage();
    writePrefs({ ...current, showSanskrit: !current.showSanskrit });
  }, []);

  const toggleTransliteration = useCallback(() => {
    const current = readPrefsFromStorage();
    writePrefs({
      ...current,
      showTransliteration: !current.showTransliteration,
    });
  }, []);

  const value = useMemo<GitaContextValue>(
    () => ({
      ...prefs,
      isSidebarOpen,
      isSearchOpen,
      isBookmarksOpen,
      setSidebarOpen,
      setSearchOpen,
      setBookmarksOpen,
      toggleTheme,
      increaseFontScale,
      decreaseFontScale,
      resetFontScale,
      toggleBookmark,
      isBookmarked,
      clearBookmarks,
      markVerseAsRead,
      toggleSanskrit,
      toggleTransliteration,
      canIncreaseFont: prefs.fontScale < MAX_FONT_SCALE - 0.01,
      canDecreaseFont: prefs.fontScale > MIN_FONT_SCALE + 0.01,
    }),
    [
      prefs,
      isSidebarOpen,
      isSearchOpen,
      isBookmarksOpen,
      toggleTheme,
      increaseFontScale,
      decreaseFontScale,
      resetFontScale,
      toggleBookmark,
      isBookmarked,
      clearBookmarks,
      markVerseAsRead,
      toggleSanskrit,
      toggleTransliteration,
    ],
  );

  return <GitaContext.Provider value={value}>{children}</GitaContext.Provider>;
}

export function useGita() {
  const ctx = useContext(GitaContext);
  if (!ctx) {
    throw new Error("useGita must be used within a GitaProvider");
  }
  return ctx;
}
