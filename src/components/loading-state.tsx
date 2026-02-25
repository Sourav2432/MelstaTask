export function LoadingState() {
  return (
    <div>
      <div className="mb-5 flex items-center justify-center gap-3 rounded-lg border border-slate-200 bg-white px-4 py-3 dark:border-slate-700 dark:bg-slate-900">
        <span className="h-5 w-5 animate-spin rounded-full border-2 border-slate-300 border-t-sky-600 dark:border-slate-600 dark:border-t-sky-400" />
        <p className="text-sm font-medium text-slate-700 dark:text-slate-200">Loading products...</p>
      </div>

      <section className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {Array.from({ length: 8 }).map((_, index) => (
          <div
            key={index}
            className="animate-pulse rounded-lg border border-slate-200 bg-white p-4 dark:border-slate-700 dark:bg-slate-900"
          >
            <div className="h-48 rounded-md bg-slate-200 dark:bg-slate-700" />
            <div className="mt-4 h-4 w-4/5 rounded bg-slate-200 dark:bg-slate-700" />
            <div className="mt-2 h-4 w-2/5 rounded bg-slate-200 dark:bg-slate-700" />
            <div className="mt-4 h-9 w-full rounded bg-slate-200 dark:bg-slate-700" />
          </div>
        ))}
      </section>
    </div>
  );
}
