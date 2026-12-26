import { render, screen } from "@testing-library/react";
import { CheckoutButton } from "./CheckoutButton";

test("renders checkout button label", () => {
  render(<CheckoutButton onClick={() => {}} />);
  expect(screen.getByRole("button", { name: "Complete Order" })).toBeInTheDocument();
});
