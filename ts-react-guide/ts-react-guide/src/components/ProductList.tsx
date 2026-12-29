import { useGetProductsQuery } from "../features/api/apiSlice";
import { addToCart } from "../features/cart/cartSlice";
import { useAppDispatch } from "../app/hooks";

/**
 * RTK Query in a component. Because getProducts was annotated
 * builder.query<Product[], ...>, `data` here is already `Product[] | undefined`
 * — no casting, no manual typing.
 */
export default function ProductList() {
  const { data: products, isLoading, isError } = useGetProductsQuery(6);
  const dispatch = useAppDispatch();

  if (isLoading) return <p className="muted">Loading products…</p>;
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
          <button className="btn btn--sm" onClick={() => dispatch(addToCart(p))}>
            Add to cart
          </button>
        </div>
      ))}
    </div>
  );
}
