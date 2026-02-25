# Beginner Theory Guide for This Project

This guide is written for someone new to this tech stack.
It explains:
- what technologies are used,
- what common React/Next words mean,
- what each file/folder is doing,
- and the complete end-to-end flow of this app.

## 1) What Stack Is Used Here

## Next.js
- A React framework.
- Gives routing, server features, API routes, and build tooling.
- In this project, `src/app` is used (App Router style).

## React
- Library for building UI with components.
- UI is split into reusable blocks called components.

## TypeScript
- JavaScript + types.
- Types help catch errors early and make code easier to understand.

## Tailwind CSS
- Utility-first CSS framework.
- Styling is done with classes directly in JSX (`p-4`, `text-sm`, `grid`, etc.).

---

## 2) Core Theory You See in Files

## What is a Component?
- A component is a reusable UI function.
- Example: `ProductCard` is one card. `ProductGrid` repeats cards.
- Component returns JSX (HTML-like syntax inside JavaScript/TypeScript).

## What is JSX?
- Syntax that looks like HTML inside React code.
- Example:

```tsx
<div className="p-4">Hello</div>
```

- This is not raw HTML; React converts it into browser DOM updates.

## What is `div`?
- `div` is a generic container box in HTML.
- It has no meaning by itself; used for grouping/layout.
- In this app, `div` is used for:
  - layout wrappers,
  - spacing,
  - flex/grid containers,
  - sections like header/body blocks.

## `className` vs `class`
- In React JSX, you use `className` (not `class`).
- It applies CSS classes (Tailwind classes here).

---

## 3) React Hooks Used Here (Theory)

Hooks are React functions that add behavior to components.

## `useState`
- Stores changing data inside a component.
- When state changes, component re-renders.
- Used for values like:
  - products list,
  - loading flag,
  - error message,
  - filters,
  - image error state.

Example idea:
```tsx
const [isLoading, setIsLoading] = useState(true);
```

## `useEffect`
- Runs side effects (fetch API, localStorage, subscriptions).
- Usually runs after render.
- Common pattern here:
  - on page mount, fetch products,
  - on mount, read localStorage,
  - when state changes, save to localStorage.

## `useMemo`
- Caches computed values so they are not recalculated unnecessarily.
- Used for:
  - category list derived from products,
  - filtered products derived from products + filters,
  - context value object stability.

## `createContext` + `useContext`
- For shared global-like state across components.
- Prevents passing props through many levels (prop drilling).
- Used for:
  - favorites state,
  - theme state.

---

## 4) Next.js Concepts Used Here

## `"use client"`
- Marks a file/component as client-side interactive component.
- Needed when using hooks like `useState`, `useEffect`, click handlers.

## App Router files
- `src/app/layout.tsx`: global page shell.
- `src/app/page.tsx`: home route (`/`).
- `src/app/api/products/route.ts`: backend API endpoint inside same app.

## API Route in Next.js
- `GET()` function in `route.ts` handles server request.
- Browser calls `/api/products`.
- Server code fetches upstream API and returns JSON.

---

## 5) Folder Structure in Theory

## `src/app/`
- Entry point, routing, global layout, API route.

## `src/components/`
- Visual building blocks of the page.

## `src/contexts/`
- Shared state providers (favorites, theme).

## `src/lib/`
- Utility/helper logic (fetching, filtering, storage wrappers).

## `src/types/`
- Type definitions (shape of product/filter objects).

## `src/data/`
- Local fallback product data.

## `public/`
- Static files (images, icons, etc.) served directly.

---

## 6) File-by-File Explanation (What Each Function Does)

## `src/app/layout.tsx`
Purpose:
- Global outer wrapper for all pages.
- Includes providers so all components can access shared state.

Key job:
- Wraps children with `AppProviders`.

## `src/app/page.tsx`
Purpose:
- Main screen logic and composition.

Main functions inside:
- `parsePrice(value)`:
  - Converts string input into number or `null`.
  - Handles empty inputs safely.

- `isNumberOrNull(value)`:
  - Type guard helper for safe filter normalization.

- `normalizeFilters(value)`:
  - Validates saved localStorage filter data.
  - Prevents broken/malformed saved data from crashing UI.

- `loadProducts()`:
  - Sets loading true.
  - Calls `fetchProducts()`.
  - Saves products or error.
  - Stops loading in `finally`.

State used:
- `products`, `isLoading`, `errorMessage`, `filters`, `isFiltersHydrated`.

Effects used:
- Read saved filters on first load.
- Persist filters when changed.
- Fetch products when page loads.

Render logic:
- Shows `LoadingState` while loading.
- Shows `ErrorState` on fetch failure.
- Shows `ProductGrid` or empty-state message after loading.

## `src/app/api/products/route.ts`
Purpose:
- Backend endpoint with reliability handling.

What `GET()` does:
- Tries to fetch from Fake Store API.
- Uses timeout via `AbortController`.
- If upstream fails/invalid/empty, returns fallback products.
- Always returns JSON response.

## `src/components/header.tsx`
Purpose:
- Top bar with app title + favorites count + theme button.

## `src/components/theme-toggle.tsx`
Purpose:
- Calls `toggleTheme()` from theme context when clicked.

## `src/components/search-bar.tsx`
Purpose:
- Controlled input for search text.
- Sends typed value to parent (`page.tsx`).

## `src/components/filter-panel.tsx`
Purpose:
- UI for category/min/max filter controls.
- Calls callbacks passed from parent.

## `src/components/product-grid.tsx`
Purpose:
- Iterates products array and renders one `ProductCard` per item.

## `src/components/product-card.tsx`
Purpose:
- Displays one product.

What it does:
- Shows image/title/price.
- Tracks local image loading error (`imageError`).
- Uses favorites context to add/remove favorite.
- Favorite button is anchored at card bottom.

## `src/components/loading-state.tsx`
Purpose:
- Loading UI while data fetch is in progress.
- Shows looping spinner + skeleton cards.

## `src/components/error-state.tsx`
Purpose:
- Error UI with retry button.
- Parent provides error text and retry handler.

## `src/contexts/app-providers.tsx`
Purpose:
- Combines all providers in one place.
- Current order: ThemeProvider -> FavoritesProvider -> app children.

## `src/contexts/favorites-context.tsx`
Purpose:
- Global favorites management.

Functions:
- `toggleFavorite(id)` add/remove favorite ID.
- `isFavorite(id)` check favorite status.
- `clearFavorites()` remove all favorites.

Also:
- Reads favorites from localStorage on mount.
- Writes updated favorites to localStorage.

## `src/contexts/theme-context.tsx`
Purpose:
- Global theme state management.

Functions:
- `setTheme(theme)` set explicit theme.
- `toggleTheme()` switch light/dark.
- `getSystemTheme()` reads system preference.

Also:
- Hydrates from localStorage.
- Applies class on `<html>` root.

## `src/lib/fetch-products.ts`
Purpose:
- Frontend helper for fetching products.

What it does:
- Calls internal `/api/products` route.
- Uses timeout with abort signal.
- Validates response shape is array.

## `src/lib/filter-products.ts`
Purpose:
- Pure function that applies search/category/price filters.
- Returns filtered product array.

## `src/lib/storage.ts`
Purpose:
- Safe wrappers around localStorage.

Functions:
- `getStorageItem`
- `setStorageItem`
- `removeStorageItem`

Why wrappers?
- Avoid repeated try/catch and SSR/browser checks.

## `src/data/fallback-products.ts`
Purpose:
- Offline/backup product data if remote API is unavailable.

## `src/types/product.ts`
Purpose:
- Product type contract (`id`, `title`, `price`, etc.).

## `src/types/filters.ts`
Purpose:
- Filter state type + default filter values.

---

## 7) End-to-End Flow (How App Works from Start to Screen)

1. User opens site `/`.
2. `layout.tsx` wraps app with providers (theme + favorites).
3. `page.tsx` mounts and:
   - reads saved filters from localStorage,
   - starts product loading.
4. `page.tsx` calls `fetchProducts()`.
5. `fetchProducts()` calls `/api/products`.
6. `route.ts GET()` on server:
   - fetches Fake Store API,
   - if success => return API data,
   - if fail => return fallback data.
7. Frontend receives product array and updates state.
8. Loading UI disappears.
9. `filterProducts()` applies search/category/price rules.
10. `ProductGrid` renders cards.
11. Each card supports favorite toggle via favorites context.
12. Favorites count in header updates automatically.
13. Theme toggle updates global theme and persists in localStorage.
14. Filters/favorites/theme are restored on next visit.

---

## 8) Why This Architecture Is Good

- Separation of concerns:
  - UI in components,
  - shared state in contexts,
  - pure logic in lib,
  - types in types folder,
  - API fallback on server route.

- Easier debugging:
  - each file has clear responsibility.

- More resilient UX:
  - fallback products prevent blank app when external API fails.

- Better reusability:
  - components and helpers can be reused/tested separately.

---

## 9) Suggested Learning Sequence (Beginner Friendly)

1. Read `src/app/page.tsx` fully.
2. Read `src/components/product-card.tsx` and `product-grid.tsx`.
3. Read `src/lib/filter-products.ts`.
4. Read `src/contexts/favorites-context.tsx`.
5. Read `src/contexts/theme-context.tsx`.
6. Read `src/app/api/products/route.ts` + `src/lib/fetch-products.ts`.
7. Read types and storage utilities.

If you want, next I can make another doc called `PAGE_TSX_LINE_BY_LINE.md` that explains `src/app/page.tsx` block-by-block with beginner comments.
