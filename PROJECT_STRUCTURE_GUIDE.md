# MelstaTask File Structure Guide (Layman Explanation)

This document explains your project in simple language: what each folder/file is for, and how everything works together.

## Big Picture
Think of this app like a small shop website:
- It gets product data.
- It shows products in cards.
- You can search/filter products.
- You can mark products as favorites.
- You can switch light/dark theme.

The app is built with **Next.js + React + TypeScript + Tailwind CSS**.

---

## Root-Level Files (Project Setup)

### `package.json`
- The app's control panel.
- Lists project dependencies (Next.js, React, etc.).
- Defines commands like `npm run dev`, `npm run build`, `npm run lint`.

### `package-lock.json`
- Locks exact versions of dependencies so installs stay consistent.

### `README.md`
- Basic project notes, run instructions, and what features are implemented.

### `tsconfig.json`
- TypeScript settings.
- Controls how strict typing behaves and path aliases like `@/`.

### `next.config.mjs`
- Next.js configuration.
- Includes image domain settings and app behavior toggles.

### `next-env.d.ts`
- Type support file auto-used by Next.js.

### `tailwind.config.ts`
- Tailwind CSS setup.
- Defines where Tailwind should scan class names.

### `postcss.config.js`
- CSS processing configuration used by Tailwind.

### `.eslintrc.json`
- Code quality/lint rules.

### `.gitignore`
- Tells git which files/folders to not track (like `node_modules`, build output, etc.).

---

## Runtime/Generated Folders (Do Not Manually Learn First)

### `.next/`
- Auto-generated build/dev output from Next.js.
- Not hand-written source code.

### `node_modules/`
- Installed third-party packages.
- Usually not where you learn your app logic.

---

## Static Assets

### `public/images/product-placeholder.svg`
- Fallback image used when real product images are unavailable.
- `public/` files are served directly by URL.

---

## Main App Code (`src/`)

## 1) `src/app/` (App Router Entry)

### `src/app/layout.tsx`
- Global HTML wrapper for every page.
- Adds global styles and wraps the app in context providers.
- Think of it as the common outer shell.

### `src/app/page.tsx`
- The **main home page** and the most important file to understand first.
- Handles:
  - loading state
  - error state
  - fetching products
  - applying filters
  - rendering components (header, search, filter panel, product grid)
- Also persists filter choices in localStorage.

### `src/app/globals.css`
- Global styles shared across the app.

### `src/app/api/products/route.ts`
- Server-side API endpoint inside your own app.
- It tries to fetch products from Fake Store API.
- If API fails/slow/empty, returns local fallback product data.
- This makes your UI more reliable.

---

## 2) `src/components/` (UI Building Blocks)

### `src/components/header.tsx`
- Top bar with app title, favorites count, and theme toggle button.

### `src/components/theme-toggle.tsx`
- Button to switch between light and dark mode.

### `src/components/search-bar.tsx`
- Search input for product title text.

### `src/components/filter-panel.tsx`
- Filter controls:
  - category dropdown
  - min price
  - max price
  - reset filters button

### `src/components/product-grid.tsx`
- Grid container that maps product list into multiple product cards.

### `src/components/product-card.tsx`
- Single product UI card.
- Shows image, title, price, and favorite button.
- Favorite button is pinned at the bottom of each card.

### `src/components/loading-state.tsx`
- Shown while products are loading.
- Includes looping spinner + skeleton cards.

### `src/components/error-state.tsx`
- Shown when product fetch fails.
- Displays message + retry button.

---

## 3) `src/contexts/` (Shared App State)

Contexts let many components share data without passing props through every level.

### `src/contexts/app-providers.tsx`
- Combines all providers in one place.
- Wraps the app with Theme and Favorites providers.

### `src/contexts/favorites-context.tsx`
- Stores favorite product IDs globally.
- Provides helper functions:
  - add/remove favorite
  - check if favorite
  - count favorites
  - clear favorites
- Syncs favorites to localStorage.

### `src/contexts/theme-context.tsx`
- Stores current theme globally (`light`/`dark`).
- Reads saved theme from localStorage.
- Falls back to system preference.
- Updates `<html>` class for dark/light styling.

---

## 4) `src/lib/` (Reusable Logic/Utilities)

### `src/lib/fetch-products.ts`
- Frontend fetch helper.
- Calls your own API route (`/api/products`) with timeout.
- Returns product list to page component.

### `src/lib/filter-products.ts`
- Pure logic that filters product list based on:
  - search text
  - category
  - min/max price

### `src/lib/storage.ts`
- Safe wrappers around localStorage operations:
  - get item
  - set item
  - remove item
- Handles browser-only checks and error safety.

---

## 5) `src/data/` (Local Data)

### `src/data/fallback-products.ts`
- Local hardcoded products used when external API is not available.
- Keeps UI functional instead of blank.

---

## 6) `src/types/` (Type Definitions)

### `src/types/product.ts`
- TypeScript shape for each product (id, title, price, category, image, rating, etc.).

### `src/types/filters.ts`
- TypeScript shape for filter state and default values.

---

## Data Flow: From Load to UI (Simple)

1. App starts at `src/app/page.tsx`.
2. Page calls `fetchProducts()` from `src/lib/fetch-products.ts`.
3. That calls `/api/products` route.
4. API route tries Fake Store API.
5. If external API fails, it sends `fallback-products`.
6. Page stores data in state and applies filters.
7. `product-grid` renders many `product-card` components.
8. Favorites and theme are handled by context providers globally.
9. Filters/favorites/theme are remembered in localStorage.

---

## What To Learn First (Recommended Path)

1. `src/app/page.tsx` (core flow)
2. `src/lib/fetch-products.ts` + `src/app/api/products/route.ts` (data fetching reliability)
3. `src/components/product-card.tsx` + `product-grid.tsx` (main UI)
4. `src/contexts/favorites-context.tsx` + `theme-context.tsx` (shared state)
5. `src/lib/filter-products.ts` + `src/types/*` (logic + typing)
6. Remaining components (`loading-state`, `error-state`, `filter-panel`, `search-bar`)

---

## Quick Mental Model
- `app/` = entry and routing
- `components/` = what users see
- `contexts/` = shared state
- `lib/` = helper logic
- `types/` = data contracts
- `data/` = backup data
- `public/` = static assets

If you want, I can also create a second file with a **line-by-line walkthrough** of `src/app/page.tsx` (the most important file).
