# Sembark Store

A production-quality e-commerce web application built with React, TypeScript, and modern tooling. Powered by the [Platzi Fake Store API](https://fakeapi.platzi.com/en/about/introduction/).

## Tech Stack

- **React 19** with Vite 8
- **TypeScript** (strict mode)
- **React Router v7** — client-side routing with URL-driven state
- **Tailwind CSS v4** — utility-first styling via Vite plugin
- **Context API** + `useReducer` — cart state management
- **Playwright** — end-to-end testing

## Getting Started

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Run E2E tests (installs browsers on first run)
npx playwright install --with-deps chromium
npx playwright test
```

## Architecture

```
src/
├── components/
│   ├── ui/              # Reusable primitives: Button, Card, Skeleton, Badge, Select, Grid
│   ├── layout/          # Navbar, PageLayout
│   └── ErrorBoundary.tsx
├── features/
│   ├── products/
│   │   ├── components/  # ProductCard, ProductGrid, ProductFilters, ProductSort
│   │   └── hooks/       # useProducts, useProduct, useCategories
│   └── cart/
│       ├── components/  # CartItem, CartSummary
│       ├── context/     # CartContext (useReducer + localStorage)
│       └── hooks/       # useCart
├── pages/               # HomePage, ProductDetailPage, CartPage
├── services/api/        # Centralized API client + service modules
├── hooks/               # useUrlState (URL query param sync)
├── types/               # Shared TypeScript interfaces
├── utils/               # formatCurrency
├── router.tsx           # Route definitions with React.lazy
├── App.tsx              # App shell with providers
└── main.tsx             # Entry point
e2e/                     # Playwright E2E tests
```

### Key Design Decisions

**Feature-based structure** — Code is organized by domain (products, cart) rather than by file type, making it easier to navigate and scale.

**URL-driven filters** — Category and sort state lives in URL query params (`?category=1,3&sort=price-asc`). This means filters persist on refresh, back/forward navigation works correctly, and URLs are shareable.

**API layer separation** — All API calls go through `services/api/client.ts`, a generic typed wrapper around `fetch`. Components never call `fetch` directly.

**Cart persistence** — Cart state is managed with `useReducer` inside a Context provider and synced to `localStorage` on every change. Cart survives page refreshes and browser restarts.

**Performance optimizations**:

- `React.lazy` + `Suspense` for route-level code splitting
- `useMemo` for derived data (sorted products, cart totals)
- `useCallback` for stable handler references passed to memoized children
- `React.memo` on leaf components (ProductCard, ProductFilters, ProductSort)
- Loading skeletons instead of spinners for better perceived performance
- Image lazy loading via native `loading="lazy"`

## API

This app uses the **Platzi Fake Store API** (`https://api.escuelajs.co/api/v1`).

Key endpoints consumed:

- `GET /products` — list products with optional `categoryId`, `offset`, `limit` params
- `GET /products/:id` — single product detail
- `GET /categories` — all categories

### Assumptions

- **Multi-category filtering**: The API only accepts a single `categoryId` per request. When multiple categories are selected, the app fires parallel requests (one per category) via `Promise.all` and merges results. This keeps filtering server-side.
- **Price sorting**: The API has no sort-by-price parameter. Price sorting is applied client-side using `useMemo` after fetching. This is documented as a known trade-off.
- **Image URLs**: The API occasionally returns malformed image URLs. The app includes `onError` fallbacks on all `<img>` tags to handle broken images gracefully.

## Routes

| Path                   | Page                                     |
| ---------------------- | ---------------------------------------- |
| `/`                    | Product listing with filters and sorting |
| `/product/:id/details` | Product detail with add-to-cart          |
| `/cart`                | Shopping cart with quantity controls     |

## Future Improvements

- Pagination ("Load More" or page numbers) using the API's `offset`/`limit`
- Search by product title using the API's `title` filter
- Price range filter using `price_min`/`price_max`
- Wishlist functionality
- Optimistic cart updates
- Service worker for offline support
- Automated CI pipeline running Playwright tests
