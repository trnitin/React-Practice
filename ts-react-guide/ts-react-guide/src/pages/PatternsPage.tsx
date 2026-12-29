import { useToggle } from "../hooks/useToggle";
import { useLocalStorage } from "../hooks/useLocalStorage";
import List from "../components/List";
import { withLoading } from "../components/withLoading";
import type { Product } from "../types";

// --- demo data for the generic List ---
const products: Product[] = [
  { id: 1, title: "Keyboard", price: 49, thumbnail: "" },
  { id: 2, title: "Mouse", price: 25, thumbnail: "" },
  { id: 3, title: "Monitor", price: 180, thumbnail: "" },
];

// --- demo for the HOC: a plain component, then wrapped with withLoading ---
function Profile({ name }: { name: string }) {
  return <p>Profile: {name}</p>;
}
const ProfileWithLoading = withLoading(Profile);

export default function PatternsPage() {
  const [on, toggle] = useToggle(); // tuple from the hook
  const [theme, setTheme] = useLocalStorage<"light" | "dark">("demo-theme", "dark");

  return (
    <div className="page">
      <h1>3 · Hooks, Generics &amp; HOC</h1>

      <h3>Custom hook returning a tuple (useToggle)</h3>
      <button className="btn btn--sm" onClick={toggle}>
        {on ? "ON" : "OFF"}
      </button>

      <h3 style={{ marginTop: 24 }}>Generic custom hook (useLocalStorage&lt;T&gt;)</h3>
      <p className="muted">Persists across refreshes. Current: {theme}</p>
      <button
        className="btn btn--sm btn--ghost"
        onClick={() => setTheme((t) => (t === "dark" ? "light" : "dark"))}
      >
        toggle theme
      </button>

      <h3 style={{ marginTop: 24 }}>Generic component (List&lt;T&gt;)</h3>
      <p className="muted">
        One component, type-safe for any item shape — here Products:
      </p>
      <List
        items={products}
        getKey={(p) => p.id}
        renderItem={(p) => (
          <>
            {p.title} — ${p.price}
          </>
        )}
      />

      <h3 style={{ marginTop: 24 }}>Higher-Order Component (withLoading)</h3>
      <ProfileWithLoading isLoading={false} name="Nithin" />
      <ProfileWithLoading isLoading={true} name="(won't show)" />
    </div>
  );
}
