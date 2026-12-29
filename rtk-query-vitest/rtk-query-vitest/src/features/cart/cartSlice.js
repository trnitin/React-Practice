import { createSlice } from "@reduxjs/toolkit";

/**
 * CLASSIC REDUX TOOLKIT SLICE — for LOCAL state (the cart), as opposed to
 * server data. This is the contrast worth understanding:
 *   - RTK Query  = server/remote data (fetched, cached, re-fetched)
 *   - createSlice = your own client state (cart, UI toggles, etc.)
 *
 * Note the "mutating" syntax (state.items.push). Redux Toolkit uses Immer under
 * the hood, so this is safe — Immer turns it into an immutable update for you.
 */
const cartSlice = createSlice({
  name: "cart",
  initialState: { items: [] }, // items: [{ id, title, price, qty }]
  reducers: {
    addToCart: (state, action) => {
      const product = action.payload;
      const existing = state.items.find((i) => i.id === product.id);
      if (existing) {
        existing.qty += 1;
      } else {
        state.items.push({
          id: product.id,
          title: product.title,
          price: product.price,
          qty: 1,
        });
      }
    },
    removeFromCart: (state, action) => {
      const id = action.payload;
      const existing = state.items.find((i) => i.id === id);
      if (!existing) return;
      existing.qty -= 1;
      if (existing.qty <= 0) {
        state.items = state.items.filter((i) => i.id !== id);
      }
    },
    clearCart: (state) => {
      state.items = [];
    },
  },
});

export const { addToCart, removeFromCart, clearCart } = cartSlice.actions;

// Selectors — derive values from state in one place so components stay simple.
export const selectCartItems = (state) => state.cart.items;
export const selectCartCount = (state) =>
  state.cart.items.reduce((sum, i) => sum + i.qty, 0);
export const selectCartTotal = (state) =>
  state.cart.items.reduce((sum, i) => sum + i.price * i.qty, 0);

export default cartSlice.reducer;
