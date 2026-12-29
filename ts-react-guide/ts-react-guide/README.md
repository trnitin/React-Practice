# TypeScript + React — one-stop guide (code + tutorial)

A single Vite + React + **TypeScript** app that teaches TS for React from basics
to advanced, re-typing every component we built plus new pieces (stopwatch, HOC,
generics), typed Redux Toolkit + RTK Query, and a typed test suite.

**Start with [`TUTORIAL.md`](./TUTORIAL.md)** — it's the course. The code is the
worked examples; the teaching is in `TUTORIAL.md` and in each file's comments.

## Run
```bash
npm install
npm run dev        # app at http://localhost:5173
npm run typecheck  # tsc --noEmit — watch TS check everything
npm test           # Vitest suite (in TS)
npm run build      # typecheck + production build
```

## Map
- `src/pages/` — one page per section (TS Basics → Props/State → Hooks/Generics/HOC
  → UI Components → Redux/RTK Query). Sidebar navigates them.
- `src/components/` — every component, typed (Modal, Tabs, Accordion, StarRating,
  Stopwatch, Counter[useReducer], ControlledForm, NestedComments, InfiniteScroll,
  List[generic], withLoading[HOC], plus the RTK Query product/cart components).
- `src/hooks/` — `useToggle` (tuple), `useLocalStorage<T>` (generic).
- `src/features/`, `src/app/` — typed slice, typed RTK Query, typed store & hooks.
- `src/test/` — Vitest + RTL tests, in TS.

## Notes
- Tooling is **Vitest** (Vite-native). Everything transfers to Jest; only the
  runner config and `vi.*`/`jest.*` differ (see the earlier Jest vs Vitest repos).
- `npm run build` runs `tsc --noEmit` first, so a type error fails the build —
  that's the safety TS buys you.
- dummyjson fakes writes (add product won't persist); the request/response and
  cache invalidation are real.
