import { useProductsQuery } from "../queries/useProducts";
import { useCartStore } from "../store/cartStore";

/**
 * TanStack Query in a component. `useQuery` returns data + status flags.
 * v5 note: `isPending` is the initial-load flag (v4 called it `isLoading`);
 * `isFetching` is true on any fetch incl. background refetches.
 */
export default function ProductList() {
  const { data: products, isPending, isError } = useProductsQuery(6);
  const addToCart = useCartStore((s) => s.addToCart); // Zustand selector

  if (isPending) return <p className="muted">Loading products…</p>;
  if (isError || !products) return <p className="error">Failed to load.</p>;

  return (
    <div className="grid">
      {products.map((p) => (
        <div className="product" key={p.id}>
          <img src={p.thumbnail} alt={p.title} />
          <div className="product__row">
            <strong>{p.title}</strong>
            <span>${p.price}</span>
          </div>
          <button className="btn btn--sm" onClick={() => addToCart(p)}>
            Add to cart
          </button>
        </div>
      ))}
    </div>
  );
}
