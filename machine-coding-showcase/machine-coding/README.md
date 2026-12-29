# Machine Coding Showcase

One React (Vite) repo with the common senior-frontend machine-coding patterns,
one page each, behind a flexbox sidebar layout. Each file is self-contained and
commented with the specific things interviewers push on.

## Run
```bash
npm install
npm run dev     # http://localhost:5173
```

## What's inside
| Page | File | The point of it |
|------|------|-----------------|
| Modal | `components/Modal.jsx` + `pages/ModalPage.jsx` | Portal, focus trap, Escape, overlay-click, scroll lock, focus restore |
| Infinite Scroll | `pages/InfiniteScrollPage.jsx` | `IntersectionObserver` + sentinel, loading guard, end state |
| Nested Comments | `pages/NestedCommentsPage.jsx` | Recursive render, collapse, immutable tree update by id |
| Tabs | `components/Tabs.jsx` | `role=tablist/tab/tabpanel`, `aria-selected`, ←/→ nav |
| Accordion | `components/Accordion.jsx` | Open-set state, single vs multiple, `aria-expanded` |
| Star Rating | `components/StarRating.jsx` | Hover preview vs value, click-to-clear, keyboard |
| Toast | `context/ToastContext.jsx` | Context + `useToast()`, auto-dismiss, portal stack |
| Controlled Form | `pages/ControlledFormPage.jsx` | Controlled inputs, hand-rolled validation, blur/submit errors |

## How to use this for prep
Don't just read it — **rebuild each one from scratch, without looking**, then
diff against this. The commented notes at the top of each file are the checklist
of what an interviewer will probe. Being able to *explain why* each piece exists
(why a portal, why the loading guard, why controlled vs uncontrolled) matters as
much as getting it working.

## Notes
- Plain JS/JSX (no TypeScript) to keep it quick to run. Converting a couple of
  these to TS — typing the props and the comment tree — is a good extra rep.
- In dev, React 18 StrictMode double-invokes effects once on mount; harmless here.
- Not included: the streaming chat UI (that one pairs with your WebSocket app).
