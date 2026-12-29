import Cart from "../components/Cart";
import { useCartStore } from "../store/cartStore";
import type { Product } from "../types";

// a couple of hardcoded products so this page works without any network
const DEMO: Product[] = [
  { id: 101, title: "Demo Keyboard", price: 49, thumbnail: "" },
  { id: 102, title: "Demo Mouse", price: 25, thumbnail: "" },
];

export default function ZustandPage() {
  const addToCart = useCartStore((s) => s.addToCart);

  return (
    <div className="page">
      <h1>Zustand</h1>
      <p className="muted">
        Local state with no provider and no boilerplate. The whole store is in{" "}
        <code>src/store/cartStore.ts</code>. Add items and watch the cart update.
      </p>

      <div className="row">
        {DEMO.map((p) => (
          <button key={p.id} className="btn btn--sm" onClick={() => addToCart(p)}>
            Add {p.title}
          </button>
        ))}
      </div>

      <div className="layout" style={{ marginTop: 16 }}>
        <Cart />
      </div>

      <h3 style={{ marginTop: 24 }}>What to notice</h3>
      <ul className="notes">
        <li>State and the actions that change it live together in one <code>create()</code>.</li>
        <li>No <code>&lt;Provider&gt;</code> — the hook is importable anywhere.</li>
        <li>Subscribe with a <strong>selector</strong> so a component only re-renders on the slice it reads.</li>
        <li>Updates are plain immutable JS (no Immer by default).</li>
      </ul>
    </div>
  );
}
