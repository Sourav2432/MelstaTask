"use client";

import { useState } from "react";
import Image from "next/image";
import { useFavorites } from "@/contexts/favorites-context";
import type { Product } from "@/types/product";

type ProductCardProps = {
  product: Product;
};

export function ProductCard({ product }: ProductCardProps) {
  const [imageError, setImageError] = useState(false);
  const { isFavorite, toggleFavorite } = useFavorites();
  const favorite = isFavorite(product.id);

  return (
    <article className="flex h-full flex-col rounded-lg border border-slate-200 bg-white p-4 shadow-sm transition hover:shadow-md dark:border-slate-700 dark:bg-slate-900">
      <div className="mb-4 flex h-48 items-center justify-center overflow-hidden rounded-md bg-slate-100 p-3 dark:bg-slate-800">
        {imageError ? (
          <div className="text-center text-sm text-slate-500 dark:text-slate-300">
            Image unavailable
          </div>
        ) : (
          <Image
            src={product.image}
            alt={product.title}
            width={240}
            height={240}
            className="h-full w-full object-contain"
            onError={() => setImageError(true)}
          />
        )}
      </div>

      <h2 className="line-clamp-2 text-base font-semibold text-slate-900 dark:text-slate-100">
        {product.title}
      </h2>
      <p className="mt-2 text-lg font-bold text-slate-800 dark:text-slate-100">
        ${product.price.toFixed(2)}
      </p>

      <button
        type="button"
        onClick={() => toggleFavorite(product.id)}
        aria-pressed={favorite}
        className={`mt-auto rounded-md px-3 py-2 text-sm font-medium transition ${
          favorite
            ? "bg-amber-500 text-amber-950 hover:bg-amber-400"
            : "border border-slate-300 text-slate-800 hover:bg-slate-100 dark:border-slate-600 dark:text-slate-100 dark:hover:bg-slate-800"
        }`}
      >
        {favorite ? "Remove favorite" : "Add favorite"}
      </button>
    </article>
  );
}
