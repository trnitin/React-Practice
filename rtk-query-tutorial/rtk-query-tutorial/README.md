# RTK Query + Redux Toolkit + Testing (Jest/RTL) — tutorial

A small products app that teaches two things at once:
1. **RTK Query** (server data: queries, mutations, caching, auto-refetch) living
   next to a **classic `createSlice`** (local cart state) — both in one store.
2. **Testing with Jest + React Testing Library** — from config to running tests.

Every file is commented in plain English. Read them in the order below.

## Run
```bash
npm install
npm run dev     # the app at http://localhost:5173
npm test        # run the Jest test suite
npm run test:watch
```

## Part 1 — RTK Query + Toolkit (read in this order)
1. `src/features/api/apiSlice.js` — **the heart of RTK Query.** One `createApi`
   call declares endpoints; it generates the hooks. Shows a query
   (`getProducts`), two mutations (`addProduct`, `deleteProduct`), and **cache
   tags**: the mutations `invalidatesTags: ["Products"]`, so the list re-fetches
   itself after a write. No manual refetch.
2. `src/features/cart/cartSlice.js` — a **classic slice** for local state, with
   the Immer "mutating" syntax and selectors. This is the contrast: RTK Query for
   *server* data, createSlice for *your* data.
3. `src/app/store.js` — one store wires both together (plus RTK Query's
   middleware). `makeStore()` is exported so tests get a fresh store each time.
4. `src/components/ProductList.jsx` — a **query** in use: `useGetProductsQuery()`
   gives `data`, `isLoading`, `isError` with no useEffect/useState.
5. `src/components/AddProductForm.jsx` — a **mutation** in use:
   `useAddProductMutation()` + `.unwrap()`; the list refreshes via tag invalidation.
6. `src/components/Cart.jsx` — reads the local slice via selectors.

**The one-line mental model:** *RTK Query is your data-fetching + cache layer;
createSlice is your local state. Queries read, mutations write, tags keep the
reads fresh.*

## Part 2 — Testing (Jest + RTL)
Config first, then tests simplest → hardest:
- `jest.config.cjs` + `babel.config.cjs` — how Jest runs: jsdom environment,
  Babel to understand JSX, CSS imports stubbed.
- `src/test/setupTests.js` — jest-dom matchers + a fetch polyfill for jsdom.
- `src/test/test-utils.jsx` — `renderWithProviders()`: wraps components in a
  fresh Redux `<Provider>` per test (the standard RTK testing pattern).
- `src/test/cartSlice.test.js` — **start here.** A reducer is a pure function;
  call it and assert. No React at all.
- `src/test/ProductList.test.jsx` — a component that fetches: mock `global.fetch`,
  assert loading → loaded with `findBy*` (which waits for the async re-render).
- `src/test/Cart.test.jsx` — an interaction test: `user-event` clicks "Add to
  cart", then assert the cart updated. Integration of UI + store.

### The testing ideas to take away
- **Reducers**: pure in/out — the easiest, highest-value tests.
- **`getBy` vs `findBy` vs `queryBy`**: `getBy` = must exist now; `findBy` = wait
  for it (async); `queryBy` = may be absent (returns null, for "not there" asserts).
- **Query by role/text, not by class** — tests should mimic how a user finds things.
- **Mock the network, not your components** — here we stub `fetch`; a fresh store
  per test keeps them isolated.

## Note on Jest vs Vitest
You asked for Jest, so this is set up with Jest (+ Babel). For a Vite project,
**Vitest** is the common alternative — nearly the same API (`describe/test/expect`,
same RTL usage) but Vite-native, so no Babel/transform config. If you later want,
switching is mostly: swap the config, `import { test, expect, vi } from "vitest"`,
and `vi.fn()` instead of `jest.fn()`. Everything you learned here carries over.
