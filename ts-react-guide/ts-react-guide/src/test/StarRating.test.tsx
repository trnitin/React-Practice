import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import StarRating from "../components/StarRating";

test("clicking the 3rd star calls onChange with 3", async () => {
  const user = userEvent.setup();
  const onChange = vi.fn(); // typed mock
  render(<StarRating value={0} onChange={onChange} />);

  // each star button has an aria-label like "3 stars"
  await user.click(screen.getByRole("button", { name: "3 stars" }));

  expect(onChange).toHaveBeenCalledWith(3);
});

test("clicking the current rating again clears it (to 0)", async () => {
  const user = userEvent.setup();
  const onChange = vi.fn();
  render(<StarRating value={2} onChange={onChange} />);

  await user.click(screen.getByRole("button", { name: "2 stars" }));
  expect(onChange).toHaveBeenCalledWith(0);
});
