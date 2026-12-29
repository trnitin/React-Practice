import { screen } from "@testing-library/react";
import { renderWithClient } from "./test-utils";
import ProductList from "../components/ProductList";

const payload = {
  products: [{ id: 1, title: "iPhone 9", price: 549, thumbnail: "a.jpg" }],
  total: 1,
};

beforeEach(() => {
  // vi.stubGlobal avoids TS friction with fetch's type when assigning a mock
  vi.stubGlobal(
    "fetch",
    vi.fn(async () =>
      new Response(JSON.stringify(payload), {
        status: 200,
        headers: { "Content-Type": "application/json" },
      })
    )
  );
});

afterEach(() => vi.unstubAllGlobals());

test("shows loading, then renders fetched products", async () => {
  renderWithClient(<ProductList />);
  expect(screen.getByText(/loading products/i)).toBeInTheDocument();
  expect(await screen.findByText("iPhone 9")).toBeInTheDocument();
});
