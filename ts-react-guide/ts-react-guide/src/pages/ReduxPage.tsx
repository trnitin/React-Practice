import ProductList from "../components/ProductList";
import AddProductForm from "../components/AddProductForm";
import Cart from "../components/Cart";

export default function ReduxPage() {
  return (
    <div className="page">
      <h1>5 · Redux Toolkit + RTK Query (typed)</h1>
      <p className="muted">
        Products come from a typed RTK Query endpoint; the cart is a typed
        createSlice read via the pre-typed <code>useAppSelector</code>. See{" "}
        <code>features/api/apiSlice.ts</code>, <code>features/cart/cartSlice.ts</code>,{" "}
        <code>app/store.ts</code> and <code>app/hooks.ts</code>.
      </p>

      <AddProductForm />
      <div className="layout">
        <ProductList />
        <Cart />
      </div>
    </div>
  );
}
