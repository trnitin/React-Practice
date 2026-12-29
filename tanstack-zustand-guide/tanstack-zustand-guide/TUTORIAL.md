# TanStack Query + Zustand — a guided tutorial

The same products-and-cart app as the RTK Query repo, rebuilt with **TanStack
Query** (server data) and **Zustand** (local state), in TypeScript. Reading the
two side by side is the fastest way to understand all three tools.

Run `npm run dev`, `npm run typecheck`, `npm test`.

## The mapping (keep this in your head)
```
RTK Query                      TanStack Query
  createApi + endpoints    ->    useQuery / useMutation (you write the fetch fn)
  providesTags: ["X"]      ->    queryKey: ["X"]
  invalidatesTags: ["X"]   ->    queryClient.invalidateQueries({ queryKey: ["X"] })
  generated hooks          ->    you write thin hooks around useQuery/useMutation

Redux slice (local state)      Zustand
  createSlice + reducers   ->    create((set) => ({ ...state, ...actions }))
  dispatch(action())       ->    call the action directly
  useSelector(fn)          ->    useStore(fn)
  <Provider store>         ->    nothing — the hook is global
```

## Part 1 — TanStack Query  → `src/api/products.ts`, `src/queries/useProducts.ts`
- **You own the fetch function** (`api/products.ts`). TanStack doesn't care how
  you fetch; it wraps caching, loading/error, and refetching around your async fn.
- **`useQuery({ queryKey, queryFn })`** (`queries/useProducts.ts`). The
  **query key** is the cache identity: components using the same key share one
  cached result. A key factory (`productKeys`) keeps keys consistent.
- **`staleTime`** — how long data is considered fresh before a background refetch.
- **`useMutation({ mutationFn, onSuccess })`** — writes; in `onSuccess` we call
  `queryClient.invalidateQueries({ queryKey })` to refetch the affected query.
  (This is the exact analogue of RTK Query's `invalidatesTags`.)
- **v5 status flags**: `isPending` = initial load, `isFetching` = any fetch
  (including background), `isError`/`error`. (v4 called the first `isLoading`.)
- Components: `ProductList.tsx` (query), `AddProductForm.tsx` (mutation).

## Part 2 — Zustand  → `src/store/cartStore.ts`
- **One `create<State>()` call** holds state *and* the functions that mutate it.
  No provider, no reducers, no action objects, no dispatch.
- **`set`** merges top-level state; **`get`** reads it. Updates are plain
  immutable JS (spread/map) — no Immer unless you add the middleware.
- **Subscribe with a selector**: `useCartStore((s) => s.items)` re-renders the
  component only when `items` changes. Pulling actions out
  (`useCartStore((s) => s.addToCart)`) is free — they're stable references.
- **Selectors** (`selectCount`, `selectTotal`) live outside the store so
  components and tests reuse them.
- When to pick it: Zustand is great for simple-to-medium local/global state with
  minimal ceremony. Redux Toolkit still shines for large apps needing strict
  structure, middleware, and devtools-driven debugging. TanStack Query (or RTK
  Query) handles server data in *either* case — don't put server data in Zustand.

## Part 3 — Testing  → `src/test/*`
- `cartStore.test.ts` — a Zustand store tests **without React**: `getState()`,
  call an action, assert; `setState({ items: [] })` resets between tests.
- `ProductList.test.tsx` — a TanStack Query component: wrap in a fresh
  `QueryClient` (retries off), mock `fetch` with `vi.stubGlobal`, assert
  loading → loaded with `findBy*`.
- `test-utils.tsx` — `renderWithClient` wraps the component in `QueryClientProvider`.

## How to study
Open each file, read the comments, then rebuild a tiny version from scratch: a
`useQuery` + `useMutation` pair with invalidation, and a 3-field Zustand store
with one selector and one store test. If you did the RTK repo, notice how little
is actually new — the *concepts* transfer, only the API differs.
