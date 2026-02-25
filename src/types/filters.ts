export type FiltersState = {
  search: string;
  category: string;
  minPrice: number | null;
  maxPrice: number | null;
};

export const DEFAULT_FILTERS: FiltersState = {
  search: "",
  category: "all",
  minPrice: null,
  maxPrice: null
};
