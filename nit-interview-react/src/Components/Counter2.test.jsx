import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import Counter2 from "./Counter2"; // already wrapped in HOC
import "@testing-library/jest-dom";

describe("Counter2 with HOC", () => {
  test("renders initial count and button", () => {
    render(<Counter2 />);
    expect(screen.getByText("Wrapped")).toBeInTheDocument(); // from HOC
    expect(screen.getByText("0")).toBeInTheDocument(); // initial count
    expect(screen.getByText("click")).toBeVisible(); // button
  });

  test("increments count when button is clicked", () => {
    render(<Counter2 />);
    const button = screen.getByText("click");
    fireEvent.click(button);
    expect(screen.getByText("1")).toBeInTheDocument(); // count after click
  });
});
