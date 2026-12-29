import { useDispatch } from "react-redux";
import {
  useGetProductsQuery,
  useDeleteProductMutation,
} from "../features/api/apiSlice";
import { addToCart } from "../features/cart/cartSlice";

/**
 * A QUERY in action. One hook gives you data + every status flag — no
 * useEffect, no useState, no manual loading handling.
 */
export default function ProductList() {
  // This is the whole data layer for the list:
  const { data: products, isLoading, isError, error } = useGetProductsQuery(8);

  const [deleteProduct, { isLoading: isDeleting }] = useDeleteProductMutation();
  const dispatch = useDispatch();

  if (isLoading) return <p className="muted">Loading products…</p>;
  if (isError)
    return <p className="error">Error: {error?.status ?? "failed to load"}</p>;

  return (
    <div className="grid">
      {products.map((p) => (
        <div className="product" key={p.id}>
          <img src={p.thumbnail} alt={p.title} />
          <div className="product__row">
            <strong>{p.title}</strong>
            <span>${p.price}</span>
          </div>
          <div className="row">
            <button className="btn btn--sm" onClick={() => dispatch(addToCart(p))}>
              Add to cart
            </button>
            {/* a MUTATION triggered by a click */}
            <button
              className="btn btn--sm btn--ghost"
              disabled={isDeleting}
              onClick={() => deleteProduct(p.id)}
            >
              Delete
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}
