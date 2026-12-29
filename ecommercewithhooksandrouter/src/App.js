import "./styles.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { ProductProvider } from "../contexts/product-context";
import { AuthProvider } from "../contexts/Auth-context.jsx";
import ProtectedRoute from "../routes/ProtectedRoutes";
import Navbar from "../components/Navbar";
import Homepage from "../containers/homepage/Homepage";
import ProductDetail from "../containers/products-detail/Product-Detail";
import ProductList from "../containers/product-list/Product-list";
import Cart from "../containers/cart/Cart";

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <ProductProvider>
          <Navbar />
          <Routes>
            {/* Route for the Home page */}
            <Route path="/" element={<Homepage />} />

            {/* Route for the Product List page */}
            <Route path="/products" element={<ProductList />} />

            {/* Route for the Product Detail page */}
            {/* The :productId is a URL parameter that can be dynamic */}
            <Route path="/products/:productId" element={<ProductDetail />} />

            {/* Route for the Cart page */}
            {/* <Route path="/cart" element={<Cart />} /> */}

            <Route element={<ProtectedRoute />}>
              {/* Any routes nested here are only rendered if ProtectedRoute allows it */}
              <Route path="/cart" element={<Cart />} />
              <Route path="/sdsd" element={<ProductDetail />} />
            </Route>

            {/* Optional: A route for pages that don't exist (404 Not Found) */}
            <Route path="*" element={<h2>404 Page Not Found</h2>} />
          </Routes>
        </ProductProvider>
      </AuthProvider>
    </BrowserRouter>
  );
}
