"use client";

import { FavoritesProvider } from "@/contexts/favorites-context";
import { ThemeProvider } from "@/contexts/theme-context";

type AppProvidersProps = Readonly<{
  children: React.ReactNode;
}>;

export function AppProviders({ children }: AppProvidersProps) {
  return (
    <ThemeProvider>
      <FavoritesProvider>{children}</FavoritesProvider>
    </ThemeProvider>
  );
}
