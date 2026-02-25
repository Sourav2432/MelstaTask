import type { FiltersState } from "@/types/filters";

type FilterPanelProps = {
  filters: FiltersState;
  categories: string[];
  onCategoryChange: (value: string) => void;
  onMinPriceChange: (value: string) => void;
  onMaxPriceChange: (value: string) => void;
  onReset: () => void;
  hasPriceError: boolean;
};

export function FilterPanel({
  filters,
  categories,
  onCategoryChange,
  onMinPriceChange,
  onMaxPriceChange,
  onReset,
  hasPriceError
}: FilterPanelProps) {
  return (
    <section className="rounded-lg border border-slate-200 bg-white p-4 dark:border-slate-700 dark:bg-slate-900">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <label
            htmlFor="category"
            className="mb-1 block text-sm font-medium text-slate-700 dark:text-slate-200"
          >
            Category
          </label>
          <select
            id="category"
            value={filters.category}
            onChange={(event) => onCategoryChange(event.target.value)}
            className="w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-slate-900 outline-none ring-sky-500 transition focus:ring-2 dark:border-slate-600 dark:bg-slate-900 dark:text-slate-100"
          >
            <option value="all">All categories</option>
            {categories.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="min-price"
            className="mb-1 block text-sm font-medium text-slate-700 dark:text-slate-200"
          >
            Min price
          </label>
          <input
            id="min-price"
            type="number"
            min={0}
            value={filters.minPrice ?? ""}
            onChange={(event) => onMinPriceChange(event.target.value)}
            placeholder="0"
            className="w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-slate-900 outline-none ring-sky-500 transition focus:ring-2 dark:border-slate-600 dark:bg-slate-900 dark:text-slate-100"
          />
        </div>

        <div>
          <label
            htmlFor="max-price"
            className="mb-1 block text-sm font-medium text-slate-700 dark:text-slate-200"
          >
            Max price
          </label>
          <input
            id="max-price"
            type="number"
            min={0}
            value={filters.maxPrice ?? ""}
            onChange={(event) => onMaxPriceChange(event.target.value)}
            placeholder="1000"
            className="w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-slate-900 outline-none ring-sky-500 transition focus:ring-2 dark:border-slate-600 dark:bg-slate-900 dark:text-slate-100"
          />
        </div>

        <div className="flex items-end">
          <button
            type="button"
            onClick={onReset}
            className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm font-medium text-slate-800 transition hover:bg-slate-100 dark:border-slate-600 dark:text-slate-100 dark:hover:bg-slate-800"
          >
            Reset filters
          </button>
        </div>
      </div>
      {hasPriceError ? (
        <p className="mt-3 text-sm font-medium text-red-600 dark:text-red-400">
          Min price cannot be greater than max price.
        </p>
      ) : null}
    </section>
  );
}
