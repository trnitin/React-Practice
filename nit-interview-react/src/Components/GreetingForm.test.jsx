// GreetingForm.test.jsx
import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import GreetingForm from "./GreetingForm";
import "@testing-library/jest-dom";

// const element = screen.getByTestId('submit-button');
// const button = screen.getByRole('button', { name: /submit/i });
// const img = screen.getByAltText(/profile image/i);
// const input = screen.getByPlaceholderText(/enter username/i);
// const input = screen.getByLabelText(/username/i);
// const button = screen.getByRole('button');
// const button = screen.getByText(/submit/i);

describe("GreetingForm", () => {
  test("uses common query methods", async () => {
    render(<GreetingForm />);

    // getByLabelText
    // const input = screen.getByLabelText(/enter name/i);
    const input = screen.getByPlaceholderText("Your name");
    expect(input).toBeInTheDocument();

    // getByPlaceholderText
    expect(screen.getByPlaceholderText("Your name")).toBeInTheDocument();

    // getByText (button)
    // const button = screen.getByText("Submit");
    const button = screen.getByRole("button");
    expect(button).toBeInTheDocument();

    // queryByText (before submit, greeting should not exist)
    expect(screen.queryByText(/hello/i)).not.toBeInTheDocument();

    const inputField = screen.getByTestId("inputs");
    // Fire event
    fireEvent.change(inputField, { target: { value: "John" } });
    fireEvent.click(button);

    // findByText (after async update)
    const greeting = await screen.findByText("Hello, John!");
    expect(greeting).toBeInTheDocument();

    // getAllByRole (buttons)
    const buttons = screen.getAllByRole("button");
    expect(buttons.length).toBeGreaterThanOrEqual(1);
  });
});
