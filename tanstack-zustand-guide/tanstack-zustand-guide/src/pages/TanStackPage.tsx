import ProductList from "../components/ProductList";
import AddProductForm from "../components/AddProductForm";

export default function TanStackPage() {
  return (
    <div className="page">
      <h1>TanStack Query</h1>
      <p className="muted">
        Server data. <code>useQuery</code> fetches + caches; <code>useMutation</code>{" "}
        writes and then invalidates the cache so the list refetches. See{" "}
        <code>src/queries/useProducts.ts</code> and <code>src/api/products.ts</code>.
      </p>
      <AddProductForm />
      <ProductList />
      <h3 style={{ marginTop: 24 }}>What to notice</h3>
      <ul className="notes">
        <li><strong>Query keys</strong> are the cache identity — same key, same cache.</li>
        <li><strong>staleTime</strong> controls how long data is "fresh" before a refetch.</li>
        <li><strong>invalidateQueries(key)</strong> is how a mutation refreshes a query.</li>
        <li>You keep your fetch functions; TanStack wraps loading/error/cache around them.</li>
      </ul>
    </div>
  );
}
