import { render, screen } from "@testing-library/react";
import App from "./App";

test("renders portfolio identity and current professional role", () => {
  render(<App />);
  expect(screen.getByRole("heading", { level: 1, name: "Keith Gaines" })).toBeInTheDocument();
  expect(screen.getByRole("heading", { name: "Senior Application Engineer" })).toBeInTheDocument();
});
