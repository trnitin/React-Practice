// import { configureStore } from "@reduxjs/toolkit";
// import ProductSlice from "../pages/Products/ProductSlice";
// import CartSlice from "../pages/Cart/CartSlice";
// export const store = configureStore({
//   reducer: { products: ProductSlice, cart: CartSlice },
// });

import { combineReducers } from "@reduxjs/toolkit";
import ProductSlice from "../pages/Products/ProductSlice";
import CartSlice from "../pages/Cart/CartSlice";

export default function createReducer() {
  return combineReducers({
    products: ProductSlice,
    cart: CartSlice,
  });
}
