"use client";

import { useEffect, useMemo, useState } from "react";
import { ErrorState } from "@/components/error-state";
import { FilterPanel } from "@/components/filter-panel";
import { Header } from "@/components/header";
import { LoadingState } from "@/components/loading-state";
import { ProductGrid } from "@/components/product-grid";
import { SearchBar } from "@/components/search-bar";
import { fetchProducts } from "@/lib/fetch-products";
import { filterProducts } from "@/lib/filter-products";
import { getStorageItem, setStorageItem } from "@/lib/storage";
import { DEFAULT_FILTERS, type FiltersState } from "@/types/filters";
import type { Product } from "@/types/product";

const FILTERS_STORAGE_KEY = "mt:filters";

function parsePrice(value: string): number | null {
  if (value.trim() === "") {
    return null;
  }

  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : null;
}

function isNumberOrNull(value: unknown): value is number | null {
  return value === null || typeof value === "number";
}

function normalizeFilters(value: unknown): FiltersState {
  if (typeof value !== "object" || value === null) {
    return DEFAULT_FILTERS;
  }

  const candidate = value as Partial<FiltersState>;
  return {
    search: typeof candidate.search === "string" ? candidate.search : DEFAULT_FILTERS.search,
    category:
      typeof candidate.category === "string" ? candidate.category : DEFAULT_FILTERS.category,
    minPrice: isNumberOrNull(candidate.minPrice) ? candidate.minPrice : DEFAULT_FILTERS.minPrice,
    maxPrice: isNumberOrNull(candidate.maxPrice) ? candidate.maxPrice : DEFAULT_FILTERS.maxPrice
  };
}

export default function HomePage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [filters, setFilters] = useState<FiltersState>(DEFAULT_FILTERS);
  const [isFiltersHydrated, setIsFiltersHydrated] = useState(false);

  const hasPriceError =
    filters.minPrice !== null &&
    filters.maxPrice !== null &&
    filters.minPrice > filters.maxPrice;

  useEffect(() => {
    const savedFilters = getStorageItem<unknown>(FILTERS_STORAGE_KEY, DEFAULT_FILTERS);
    setFilters(normalizeFilters(savedFilters));
    setIsFiltersHydrated(true);
  }, []);

  useEffect(() => {
    if (!isFiltersHydrated) {
      return;
    }

    setStorageItem(FILTERS_STORAGE_KEY, filters);
  }, [filters, isFiltersHydrated]);

  const loadProducts = async () => {
    setIsLoading(true);
    setErrorMessage(null);

    try {
      const items = await fetchProducts();
      setProducts(items);
    } catch {
      setErrorMessage("Unable to load products. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    void loadProducts();
  }, []);

  const categories = useMemo(() => {
    return Array.from(new Set(products.map((product) => product.category))).sort();
  }, [products]);

  const filteredProducts = useMemo(() => {
    if (hasPriceError) {
      return [];
    }

    return filterProducts(products, filters);
  }, [products, filters, hasPriceError]);

  return (
    <div className="min-h-screen">
      <Header />

      <main className="mx-auto w-full max-w-6xl px-4 py-6 sm:px-6">
        <section className="mb-4">
          <SearchBar
            value={filters.search}
            onChange={(value) =>
              setFilters((previous) => ({
                ...previous,
                search: value
              }))
            }
          />
        </section>

        <section className="mb-6">
          <FilterPanel
            filters={filters}
            categories={categories}
            onCategoryChange={(value) =>
              setFilters((previous) => ({
                ...previous,
                category: value
              }))
            }
            onMinPriceChange={(value) =>
              setFilters((previous) => ({
                ...previous,
                minPrice: parsePrice(value)
              }))
            }
            onMaxPriceChange={(value) =>
              setFilters((previous) => ({
                ...previous,
                maxPrice: parsePrice(value)
              }))
            }
            onReset={() => setFilters(DEFAULT_FILTERS)}
            hasPriceError={hasPriceError}
          />
        </section>

        {isLoading ? <LoadingState /> : null}

        {!isLoading && errorMessage ? (
          <ErrorState message={errorMessage} onRetry={loadProducts} />
        ) : null}

        {!isLoading && !errorMessage ? (
          filteredProducts.length > 0 ? (
            <ProductGrid products={filteredProducts} />
          ) : (
            <section className="rounded-lg border border-slate-200 bg-white p-6 text-center dark:border-slate-700 dark:bg-slate-900">
              <p className="text-sm text-slate-600 dark:text-slate-300">
                No products match the current filters.
              </p>
            </section>
          )
        ) : null}
      </main>
    </div>
  );
}
