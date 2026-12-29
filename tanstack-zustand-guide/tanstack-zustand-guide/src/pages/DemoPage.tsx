import ProductList from "../components/ProductList";
import AddProductForm from "../components/AddProductForm";
import Cart from "../components/Cart";

export default function DemoPage() {
  return (
    <div className="page">
      <h1>Both together</h1>
      <p className="muted">
        Products come from <strong>TanStack Query</strong> (server cache); the cart
        is <strong>Zustand</strong> (local state). Exactly the RTK repo's screen,
        different tools underneath.
      </p>
      <AddProductForm />
      <div className="layout">
        <ProductList />
        <Cart />
      </div>
    </div>
  );
}
