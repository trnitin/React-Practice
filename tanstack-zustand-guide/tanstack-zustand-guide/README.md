# TanStack Query + Zustand — tutorial repo (TS)

The RTK Query repo's products-and-cart app, rebuilt with **TanStack Query**
(server data) and **Zustand** (local state), in TypeScript. Built to be read
beside the RTK one so the concepts click.

**Start with [`TUTORIAL.md`](./TUTORIAL.md)** — especially the mapping table.

## Run
```bash
npm install
npm run dev        # app at http://localhost:5173
npm run typecheck  # tsc --noEmit
npm test           # Vitest suite
npm run build      # typecheck + production build
```

## Map
- `src/api/products.ts` — plain fetch functions (you own these).
- `src/queries/useProducts.ts` — `useQuery` + `useMutation` + query keys + invalidation.
- `src/store/cartStore.ts` — the entire Zustand store (state + actions + selectors).
- `src/components/` — `ProductList` (query), `AddProductForm` (mutation), `Cart` (Zustand).
- `src/pages/` — TanStack page, Zustand page, and a "both together" demo.
- `src/test/` — a store test (no React) and a query component test (mock fetch).

## Notes
- TanStack Query v5: use `isPending` for the first load (v4's `isLoading`).
- Don't put server data in Zustand — that's what TanStack Query is for. Zustand
  is for local/client state (cart, UI). They compose, exactly like RTK Query + slice.
- dummyjson fakes writes; request/response and cache invalidation are real.
