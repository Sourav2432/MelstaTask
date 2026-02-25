"use client";

import { useFavorites } from "@/contexts/favorites-context";
import { ThemeToggle } from "@/components/theme-toggle";

export function Header() {
  const { favoritesCount } = useFavorites();

  return (
    <header className="sticky top-0 z-10 border-b border-slate-200 bg-white/90 backdrop-blur dark:border-slate-700 dark:bg-slate-950/90">
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between gap-3 px-4 py-4 sm:px-6">
        <h1 className="text-lg font-bold text-slate-900 dark:text-slate-50">
          Fake Store Gallery
        </h1>
        <div className="flex items-center gap-3">
          <span className="rounded-md bg-sky-100 px-3 py-2 text-sm font-semibold text-sky-800 dark:bg-sky-900 dark:text-sky-100">
            Favorites: {favoritesCount}
          </span>
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
