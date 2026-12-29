/**
 * The simplest kind of test: a reducer is a pure function
 * (currentState, action) => newState. No React, no DOM — just call it and
 * assert on the result. Start here when learning testing.
 */
import reducer, {
  addToCart,
  removeFromCart,
  selectCartCount,
} from "../features/cart/cartSlice";

const product = { id: 1, title: "Phone", price: 100 };

describe("cart reducer", () => {
  test("addToCart adds a new item with qty 1", () => {
    const state = reducer(undefined, addToCart(product));
    expect(state.items).toHaveLength(1);
    expect(state.items[0]).toMatchObject({ id: 1, title: "Phone", qty: 1 });
  });

  test("adding the same product twice increments qty", () => {
    let state = reducer(undefined, addToCart(product));
    state = reducer(state, addToCart(product));
    expect(state.items).toHaveLength(1);
    expect(state.items[0].qty).toBe(2);
  });

  test("removeFromCart decrements, then drops the item at zero", () => {
    let state = reducer(undefined, addToCart(product));
    state = reducer(state, addToCart(product)); // qty 2
    state = reducer(state, removeFromCart(1)); // qty 1
    expect(state.items[0].qty).toBe(1);
    state = reducer(state, removeFromCart(1)); // qty 0 -> removed
    expect(state.items).toHaveLength(0);
  });

  test("selectCartCount sums quantities across items", () => {
    const state = reducer(undefined, addToCart(product));
    expect(selectCartCount({ cart: state })).toBe(1);
  });
});
