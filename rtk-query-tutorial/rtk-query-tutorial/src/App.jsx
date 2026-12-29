import ProductList from "./components/ProductList.jsx";
import AddProductForm from "./components/AddProductForm.jsx";
import Cart from "./components/Cart.jsx";

export default function App() {
  return (
    <div className="app">
      <header>
        <h1>RTK Query + Toolkit</h1>
        <p className="muted">
          Products come from RTK Query (server cache). The cart is a classic
          createSlice (local state). Both live in one store.
        </p>
      </header>

      <AddProductForm />

      <div className="layout">
        <ProductList />
        <Cart />
      </div>
    </div>
  );
}
