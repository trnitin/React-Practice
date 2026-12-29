# RTK Query + Redux Toolkit + Testing (Vitest/RTL) — tutorial

Same app as the Jest version, but tested with **Vitest**. A small products app
teaching two things at once:
1. **RTK Query** (server data: queries, mutations, caching, auto-refetch) living
   next to a **classic `createSlice`** (local cart state) — both in one store.
2. **Testing with Vitest + React Testing Library** — from config to running tests.

Every file is commented in plain English.

## Run
```bash
npm install
npm run dev        # the app at http://localhost:5173
npm test           # run the Vitest suite once
npm run test:watch # watch mode
```

## Part 1 — RTK Query + Toolkit (read in this order)
1. `src/features/api/apiSlice.js` — **the heart of RTK Query.** One `createApi`
   declares endpoints and generates the hooks. A query (`getProducts`), two
   mutations (`addProduct`, `deleteProduct`), and **cache tags**: the mutations
   `invalidatesTags: ["Products"]`, so the list re-fetches itself after a write.
2. `src/features/cart/cartSlice.js` — a **classic slice** for local state (Immer
   syntax + selectors). RTK Query = server data; createSlice = your own state.
3. `src/app/store.js` — one store wires both (plus RTK Query middleware).
   `makeStore()` is exported so tests get a fresh store each time.
4. `src/components/ProductList.jsx` — a **query** in use (`useGetProductsQuery`).
5. `src/components/AddProductForm.jsx` — a **mutation** in use (`.unwrap()`).
6. `src/components/Cart.jsx` — reads the local slice via selectors.

## Part 2 — Testing (Vitest + RTL)
- `vite.config.js` — note the `test` block. **Vitest reads your Vite config**, so
  there's no separate Babel/transform setup (the big difference from Jest). It sets
  the jsdom environment, `globals: true`, and the setup file.
- `src/test/setupTests.js` — jest-dom matchers (they work under Vitest) + a fetch
  polyfill for jsdom.
- `src/test/test-utils.jsx` — `renderWithProviders()`: a fresh Redux `<Provider>`
  per test.
- `src/test/cartSlice.test.js` — **start here.** A reducer is a pure function; call
  it and assert. (Note: this file is byte-for-byte the same as the Jest version —
  pure-logic tests don't care which runner you use.)
- `src/test/ProductList.test.jsx` — mock `global.fetch` (with `vi.fn`), assert
  loading → loaded using `findBy*`.
- `src/test/Cart.test.jsx` — `user-event` clicks "Add to cart", assert the cart
  updated.

### What actually changed from the Jest repo
This is the point of having both side by side — it's almost nothing:
- **Config:** deleted `jest.config.cjs` + `babel.config.cjs`; added a `test` block
  to `vite.config.js`. No Babel, no transform config.
- **Deps:** dropped `jest`, `jest-environment-jsdom`, `babel-jest`, the Babel
  presets, `identity-obj-proxy`; added `vitest` + `jsdom`.
- **Test code:** `jest.fn` → `vi.fn`, `jest.restoreAllMocks` → `vi.restoreAllMocks`.
  `describe/test/expect/beforeEach` are identical (both global). The reducer test
  didn't change at all.

Everything you learned about RTL — `getBy` vs `findBy` vs `queryBy`, querying by
role/text, mocking the network, a fresh store per test — is exactly the same. The
runner changed; the testing skills didn't.

## Note on dummyjson
The add/delete mutations hit dummyjson, which fakes writes — the request, response
and cache invalidation genuinely happen, but data resets on refresh.
