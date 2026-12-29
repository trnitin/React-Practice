// import { screen, render } from "@testing-library/react";
// import "@testing-library/jest-dom";
// import ProductsList from "../product-list/Product-list";
// import Homepage from "./Homepage";

// describe("homepage test", () => {
//   test("Homepage Header rendered", () => {
//     render(<Homepage />);
//     const header = screen.getByText("Homepage");
//     expect(header).toBeInTheDocument();
//   });
// });

import { render, screen } from "@testing-library/react";
import "@testing-library/jest-dom";
import Homepage from "./Homepage";
import { BrowserRouter } from "react-router-dom";
import { ProductProvider } from "../../contexts/product-context"; // adjust the import path as needed

describe("homepage test", () => {
  test("Homepage Header rendered", () => {
    // Wrap Homepage with the ProductContext.Provider and provide mock value
    render(
      <BrowserRouter>
        <ProductProvider>
          <Homepage />
        </ProductProvider>
      </BrowserRouter>
    );

    const header = screen.getByText("Homepage");
    expect(header).toBeInTheDocument();
  });

  test("slider rendered", async () => {
    // Wrap Homepage with the ProductContext.Provider and provide mock value
    render(
      <BrowserRouter>
        <ProductProvider>
          <Homepage />
        </ProductProvider>
      </BrowserRouter>
    );

    const header = await screen.findByTestId("sliderDiv");
    expect(header).toBeInTheDocument();
  });
});
