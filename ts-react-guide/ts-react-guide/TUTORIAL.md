# TypeScript for React — a guided tutorial

This repo is a working app **and** a course. Read this file top to bottom; each
section points at the file where the idea is used, with the lesson in that file's
comments. Run `npm run dev` to see it, `npm run typecheck` to watch TS check it.

The golden rule of TS in React: **let inference do the work; annotate the
boundaries** (props, function arguments, API results, refs). You rarely annotate
everything — you annotate where TS can't figure it out on its own.

---

## 1. Basics  → `src/pages/BasicsPage.tsx`, `src/types.ts`

- **Annotations vs inference.** `const v = 1` is already `number`; don't annotate
  what TS infers. Annotate function params/returns and empty containers.
- **`interface` vs `type`.** `interface` for object/props shapes (extendable);
  `type` when you need unions, tuples, or primitives. Either is fine for objects.
- **Union of string literals**: `type Status = "idle" | "loading" | "error"` — a
  fixed set of values, the backbone of typed state machines and action types.
- **Generics**: `function first<T>(arr: T[]): T | undefined` — reusable while
  keeping the type. You'll see `<T>` again on components and hooks.
- **Utility types**: `Partial<T>`, `Pick<T, K>`, `Omit<T, K>`, `Record<K, V>`,
  `keyof T`. These *transform* existing types so you don't repeat yourself.
  (`src/types.ts` uses `Pick` to build `CartItem` from `Product`.)

## 2. Props, State & Events  → `src/pages/StatePage.tsx`, `src/components/Counter.tsx`

- **Props** are an interface: `function Greeting({ name }: GreetingProps)`.
  Optional props use `?`; renderable children are `children: ReactNode`.
- **Events** are typed by element: `React.ChangeEvent<HTMLInputElement>`,
  `React.FormEvent`, `React.MouseEvent`, `React.KeyboardEvent`.
- **useState** infers from the initial value. When it can't (e.g. starts `null`
  but will hold a number), annotate the generic: `useState<number | null>(null)`.
- **useReducer + discriminated unions** (`Counter.tsx`): each action is
  `{ type: "..."; payload?: ... }`; TS narrows `action` per `case`, so
  `action.payload` only exists where it should. This is the #1 typed-reducer
  interview topic — know it cold.

## 3. Hooks, Generics & HOC  → `src/pages/PatternsPage.tsx`

- **Custom hook returning a tuple** (`hooks/useToggle.ts`): end with `as const`
  so the return is the exact tuple `[boolean, () => void]`, not a loose array.
- **Generic custom hook** (`hooks/useLocalStorage.ts`): `useLocalStorage<T>` —
  the type flows from the initial value to the setter.
- **Generic component** (`components/List.tsx`): `function List<T>(props: ListProps<T>)`
  — one list, type-safe for any item shape. TS infers `T` from `items`.
- **Higher-Order Component** (`components/withLoading.tsx`): the pattern is
  `<P extends object>(Wrapped: ComponentType<P>) => (props: P & Extra) => ...`.
  Capture the wrapped props with a generic, inject your own, forward the rest.

## 4. UI Components, typed  → `src/pages/ComponentsPage.tsx` + `src/components/*`

Everything we built earlier, re-typed. The patterns to notice:
- **Modal** — typed `children: ReactNode`, `useRef<HTMLDivElement>(null)`, a
  typed `KeyboardEvent` handler, and `as HTMLElement` where the DOM API is loose.
- **Tabs / Accordion** — an `items` array typed by an exported interface;
  `useState<Set<number>>` shows a generic on a non-trivial state value.
- **Star Rating** — a typed callback prop `onChange: (value: number) => void`.
- **Stopwatch** — timer ids typed as `ReturnType<typeof setInterval>` (works in
  both browser and Node typings — don't hardcode `number`).
- **Nested Comments** — a **recursive type** (`CommentNode` holds `CommentNode[]`)
  with a fully typed immutable tree update.
- **Controlled Form** — `Partial<Record<keyof FormValues, string>>` for the
  errors object: utility types doing real work.

## 5. Redux Toolkit + RTK Query, typed  → `src/features/*`, `src/app/*`

- **Slice** (`cartSlice.ts`): type the state interface and each reducer's action
  with `PayloadAction<T>` so `action.payload` is known.
- **Store** (`store.ts`): export `RootState = ReturnType<typeof store.getState>`
  and `AppDispatch = typeof store.dispatch`. These two inferred types power
  everything else — you never hand-write the state shape.
- **Typed hooks** (`hooks.ts`): `useAppSelector`/`useAppDispatch` wrap the raw
  hooks once so components never annotate state again.
- **RTK Query** (`apiSlice.ts`): annotate endpoints `builder.query<Result, Arg>`
  and `builder.mutation<Result, Arg>`; the generated hooks' `data` and trigger
  arguments are typed automatically.

## 6. Testing in TS  → `src/test/*`

Same RTL skills as the JS version, now type-checked:
- `cartSlice.test.ts` — a pure reducer test; typed fixtures catch wrong shapes.
- `useToggle.test.ts` — `renderHook` + `act` to test a hook in isolation.
- `StarRating.test.tsx` — `vi.fn()` as a typed mock, assert it's called with the
  right value on click.
- `test-utils.tsx` — a typed `renderWithProviders` (options extend RTL's).

---

## How to study this
1. Read a section here, open the file it names, read its comments.
2. In your editor, **hover** variables to see inferred types, and try breaking
   something (wrong prop type, missing action case) to watch TS catch it.
3. Then rebuild one piece from a blank file **without looking** — a typed
   reducer, a generic hook, a typed RTK Query endpoint. That's what makes it stick.

## Reference: the annotations you'll use 90% of the time
```ts
interface Props { title: string; onClose: () => void; children?: React.ReactNode }
const [n, setN] = useState<number | null>(null)
const ref = useRef<HTMLInputElement>(null)
(e: React.ChangeEvent<HTMLInputElement>) => {}
type Action = { type: "add"; payload: number } | { type: "reset" }
function identity<T>(x: T): T { return x }
type Errors = Partial<Record<keyof Values, string>>
builder.query<Product[], number>({ /* ... */ })
```
