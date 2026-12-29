import { create } from "zustand";
import type { CartItem, Product } from "../types";

/**
 * ZUSTAND store — compare to the Redux slice. No provider, no reducers, no
 * dispatch, no boilerplate: state AND the functions that change it live together
 * in one `create` call. Components subscribe with a selector.
 *
 * `set` replaces/merges top-level state. Updates are plain immutable JS (Zustand
 * has no Immer by default — you spread/map like normal). `get` reads current state.
 */
interface CartState {
  items: CartItem[];
  addToCart: (product: Product) => void;
  removeFromCart: (id: number) => void;
  clearCart: () => void;
}

export const useCartStore = create<CartState>((set) => ({
  items: [],
  addToCart: (product) =>
    set((state) => {
      const existing = state.items.find((i) => i.id === product.id);
      if (existing) {
        return {
          items: state.items.map((i) =>
            i.id === product.id ? { ...i, qty: i.qty + 1 } : i
          ),
        };
      }
      return {
        items: [
          ...state.items,
          { id: product.id, title: product.title, price: product.price, qty: 1 },
        ],
      };
    }),
  removeFromCart: (id) =>
    set((state) => {
      const existing = state.items.find((i) => i.id === id);
      if (!existing) return state;
      if (existing.qty <= 1) return { items: state.items.filter((i) => i.id !== id) };
      return {
        items: state.items.map((i) => (i.id === id ? { ...i, qty: i.qty - 1 } : i)),
      };
    }),
  clearCart: () => set({ items: [] }),
}));

// Selectors kept outside so components (and tests) can reuse them.
export const selectCount = (s: CartState) => s.items.reduce((n, i) => n + i.qty, 0);
export const selectTotal = (s: CartState) =>
  s.items.reduce((sum, i) => sum + i.price * i.qty, 0);
