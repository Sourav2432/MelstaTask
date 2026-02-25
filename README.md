# Melsta Frontend Assessment

A Next.js + TypeScript product gallery app using the Fake Store API.

## Run locally

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Implemented requirements

- Product fetch from `https://fakestoreapi.com/products`
- Loading and error states
- Responsive product grid with image, title, price, favorite button
- Search by title
- Additional filters: category + min/max price
- `FavoritesContext` for favorite IDs and header count
- `ThemeContext` for light/dark mode toggle
- Shared state handled with React hooks + context
- TypeScript across app
- Local persistence:
  - Favorites: `mt:favorites`
  - Theme: `mt:theme`
  - Filters: `mt:filters`

## State management notes

- Remote data state (`products`, `loading`, `error`) is managed in `src/app/page.tsx`.
- UI filter state is managed in `src/app/page.tsx` and persisted to localStorage.
- Favorites shared state is managed in `src/contexts/favorites-context.tsx`.
- Theme shared state is managed in `src/contexts/theme-context.tsx`.

## LLM usage note

Used ChatGPT (Codex) to:
- scaffold project configuration in a constrained environment,
- define component/context structure,
- implement typed utilities and UI wiring,
- and review edge cases for localStorage validation and theme/favorites behavior.

Learned:
- how to keep context APIs minimal and typed,
- how to separate pure filtering logic from UI state,
- and how to make localStorage hydration resilient to malformed stored values.
