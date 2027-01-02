import { render, screen } from "@testing-library/react";
import App from "../App";

test("links visitors to projects and experience", () => {
  render(<App />);
  expect(screen.getByRole("link", { name: "Explore Engineering Projects" })).toHaveAttribute("href", "#projects");
  expect(screen.getByRole("link", { name: "Professional Experience" })).toHaveAttribute("href", "#experience");
  expect(document.getElementById("projects")).toBeInTheDocument();
  expect(document.getElementById("experience")).toBeInTheDocument();
});
