import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { CartItem, Product } from "../../types";

/**
 * A typed classic slice.
 *  - the state shape is an interface
 *  - each reducer's `action` is typed with PayloadAction<T>, so action.payload
 *    is known inside the reducer (this is the thing people most often get wrong)
 */
interface CartState {
  items: CartItem[];
}

const initialState: CartState = { items: [] };

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    addToCart: (state, action: PayloadAction<Product>) => {
      const p = action.payload; // typed as Product
      const existing = state.items.find((i) => i.id === p.id);
      if (existing) existing.qty += 1;
      else state.items.push({ id: p.id, title: p.title, price: p.price, qty: 1 });
    },
    removeFromCart: (state, action: PayloadAction<number>) => {
      const id = action.payload; // typed as number
      const existing = state.items.find((i) => i.id === id);
      if (!existing) return;
      existing.qty -= 1;
      if (existing.qty <= 0) state.items = state.items.filter((i) => i.id !== id);
    },
    clearCart: (state) => {
      state.items = [];
    },
  },
});

export const { addToCart, removeFromCart, clearCart } = cartSlice.actions;
export default cartSlice.reducer;
