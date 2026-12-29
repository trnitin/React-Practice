/**
 * Testing a component that fetches via RTK Query — Vitest version.
 * Note what changed from the Jest repo: `jest.fn` -> `vi.fn`. That's basically it.
 * We mock global.fetch so no real network is hit, then assert loading -> loaded.
 * `findBy*` waits for the async re-render after the fetch resolves.
 */
import { screen } from "@testing-library/react";
import { renderWithProviders } from "./test-utils";
import ProductList from "../components/ProductList";

const mockPayload = {
  // getProducts does transformResponse: (r) => r.products, so mirror that shape
  products: [
    { id: 1, title: "iPhone 9", price: 549, thumbnail: "a.jpg" },
    { id: 2, title: "Samsung Galaxy", price: 499, thumbnail: "b.jpg" },
  ],
};

beforeEach(() => {
  // `vi` is global because of test.globals = true in vite.config.js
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

test("shows a loading state, then the fetched products", async () => {
  renderWithProviders(<ProductList />);

  expect(screen.getByText(/loading products/i)).toBeInTheDocument();

  expect(await screen.findByText("iPhone 9")).toBeInTheDocument();
  expect(screen.getByText("Samsung Galaxy")).toBeInTheDocument();

  expect(global.fetch).toHaveBeenCalledTimes(1);
});
