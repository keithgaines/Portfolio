import { render, screen } from "@testing-library/react";
import App from "../App";

test("links visitors to projects and omits employment history", () => {
  render(<App />);
  expect(screen.getByRole("link", { name: "Explore Engineering Projects" })).toHaveAttribute("href", "#projects");
  expect(document.getElementById("projects")).toBeInTheDocument();
  expect(screen.queryByRole("link", { name: "Professional Experience" })).not.toBeInTheDocument();
  expect(screen.queryByRole("heading", { name: "Engineering & Operational Experience" })).not.toBeInTheDocument();
});
