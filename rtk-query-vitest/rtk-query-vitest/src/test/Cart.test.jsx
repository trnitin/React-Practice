/**
 * Interaction/integration test — Vitest version (only `jest.*` -> `vi.*` changed).
 * Render list + cart against one store, wait for load, click "Add to cart",
 * assert the cart (local slice state) updated. user-event simulates real clicks.
 */
import { screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { renderWithProviders } from "./test-utils";
import ProductList from "../components/ProductList";
import Cart from "../components/Cart";

const mockPayload = {
  products: [{ id: 1, title: "iPhone 9", price: 549, thumbnail: "a.jpg" }],
};

beforeEach(() => {
  global.fetch = vi.fn(() =>
    Promise.resolve(
      new Response(JSON.stringify(mockPayload), {
        status: 200,
        headers: { "Content-Type": "application/json" },
      })
    )
  );
});

afterEach(() => vi.restoreAllMocks());

test("clicking Add to cart updates the cart", async () => {
  const user = userEvent.setup();
  renderWithProviders(
    <>
      <ProductList />
      <Cart />
    </>
  );

  await screen.findByText("iPhone 9");
  expect(screen.getByText(/cart \(0\)/i)).toBeInTheDocument();

  await user.click(screen.getByRole("button", { name: /add to cart/i }));

  expect(screen.getByText(/cart \(1\)/i)).toBeInTheDocument();
  expect(screen.getByText(/iPhone 9 × 1/)).toBeInTheDocument();
});
