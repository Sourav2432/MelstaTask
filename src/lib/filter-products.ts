import type { FiltersState } from "@/types/filters";
import type { Product } from "@/types/product";

export function filterProducts(products: Product[], filters: FiltersState): Product[] {
  const normalizedSearch = filters.search.trim().toLowerCase();

  return products.filter((product) => {
    if (
      normalizedSearch.length > 0 &&
      !product.title.toLowerCase().includes(normalizedSearch)
    ) {
      return false;
    }

    if (filters.category !== "all" && product.category !== filters.category) {
      return false;
    }

    if (filters.minPrice !== null && product.price < filters.minPrice) {
      return false;
    }

    if (filters.maxPrice !== null && product.price > filters.maxPrice) {
      return false;
    }

    return true;
  });
}
