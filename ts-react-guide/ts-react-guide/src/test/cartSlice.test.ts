import reducer, { addToCart, removeFromCart } from "../features/cart/cartSlice";
import type { Product } from "../types";

// Even test fixtures are typed — a wrong-shaped product won't compile.
const product: Product = { id: 1, title: "Phone", price: 100, thumbnail: "" };

describe("cart reducer (typed)", () => {
  test("addToCart adds a new line with qty 1", () => {
    const state = reducer(undefined, addToCart(product));
    expect(state.items).toHaveLength(1);
    expect(state.items[0]).toMatchObject({ id: 1, qty: 1 });
  });

  test("adding twice increments qty", () => {
    let state = reducer(undefined, addToCart(product));
    state = reducer(state, addToCart(product));
    expect(state.items[0].qty).toBe(2);
  });

  test("removeFromCart decrements, then removes at zero", () => {
    let state = reducer(undefined, addToCart(product));
    state = reducer(state, removeFromCart(1));
    expect(state.items).toHaveLength(0);
  });
});
