import { useCartStore, selectCount } from "../store/cartStore";
import type { Product } from "../types";

/**
 * A Zustand store is testable WITHOUT React: read it with getState(), call
 * actions, assert the new state. Reset between tests with setState.
 */
const product: Product = { id: 1, title: "Phone", price: 100, thumbnail: "" };

beforeEach(() => {
  useCartStore.setState({ items: [] }); // reset (merges, keeps the actions)
});

test("addToCart adds a line with qty 1", () => {
  useCartStore.getState().addToCart(product);
  const { items } = useCartStore.getState();
  expect(items).toHaveLength(1);
  expect(items[0]).toMatchObject({ id: 1, qty: 1 });
});

test("adding twice increments qty; selectCount sums", () => {
  useCartStore.getState().addToCart(product);
  useCartStore.getState().addToCart(product);
  expect(useCartStore.getState().items[0].qty).toBe(2);
  expect(selectCount(useCartStore.getState())).toBe(2);
});

test("removeFromCart drops the item at qty 0", () => {
  useCartStore.getState().addToCart(product);
  useCartStore.getState().removeFromCart(1);
  expect(useCartStore.getState().items).toHaveLength(0);
});
