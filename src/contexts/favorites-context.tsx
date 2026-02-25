"use client";

import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { getStorageItem, removeStorageItem, setStorageItem } from "@/lib/storage";

const FAVORITES_STORAGE_KEY = "mt:favorites";

type FavoritesContextValue = {
  favoriteIds: number[];
  favoritesCount: number;
  isFavorite: (id: number) => boolean;
  toggleFavorite: (id: number) => void;
  clearFavorites: () => void;
};

const FavoritesContext = createContext<FavoritesContextValue | undefined>(undefined);

type FavoritesProviderProps = Readonly<{
  children: React.ReactNode;
}>;

export function FavoritesProvider({ children }: FavoritesProviderProps) {
  const [favoriteIds, setFavoriteIds] = useState<number[]>([]);

  useEffect(() => {
    const savedFavorites = getStorageItem<unknown>(FAVORITES_STORAGE_KEY, []);
    const normalizedFavorites = Array.isArray(savedFavorites)
      ? savedFavorites.filter((item): item is number => typeof item === "number")
      : [];
    setFavoriteIds(normalizedFavorites);
  }, []);

  const toggleFavorite = (id: number) => {
    setFavoriteIds((previous) => {
      const nextFavorites = previous.includes(id)
        ? previous.filter((item) => item !== id)
        : [...previous, id];

      setStorageItem(FAVORITES_STORAGE_KEY, nextFavorites);
      return nextFavorites;
    });
  };

  const clearFavorites = () => {
    setFavoriteIds([]);
    removeStorageItem(FAVORITES_STORAGE_KEY);
  };

  const value = useMemo<FavoritesContextValue>(
    () => ({
      favoriteIds,
      favoritesCount: favoriteIds.length,
      isFavorite: (id: number) => favoriteIds.includes(id),
      toggleFavorite,
      clearFavorites
    }),
    [favoriteIds]
  );

  return <FavoritesContext.Provider value={value}>{children}</FavoritesContext.Provider>;
}

export function useFavorites() {
  const context = useContext(FavoritesContext);

  if (context === undefined) {
    throw new Error("useFavorites must be used within a FavoritesProvider");
  }

  return context;
}
