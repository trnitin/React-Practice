/**
 * Testing a component that fetches via RTK Query.
 * We mock global.fetch so no real network is hit, then assert the UI goes
 * loading -> loaded. `findBy*` waits for async updates (the re-render after the
 * fetch resolves).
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
  global.fetch = jest.fn(() =>
    Promise.resolve(
      new Response(JSON.stringify(mockPayload), {
        status: 200,
        headers: { "Content-Type": "application/json" },
      })
    )
  );
});

afterEach(() => jest.restoreAllMocks());

test("shows a loading state, then the fetched products", async () => {
  renderWithProviders(<ProductList />);

  // first paint: loading
  expect(screen.getByText(/loading products/i)).toBeInTheDocument();

  // after fetch resolves: items appear
  expect(await screen.findByText("iPhone 9")).toBeInTheDocument();
  expect(screen.getByText("Samsung Galaxy")).toBeInTheDocument();

  // and fetch was actually called
  expect(global.fetch).toHaveBeenCalledTimes(1);
});
