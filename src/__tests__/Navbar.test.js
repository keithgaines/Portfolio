import { render, screen, within } from "@testing-library/react";
import App from "../App";

test("hero includes professional profile links", () => {
  render(<App />);
  const hero = within(screen.getByRole("region", { name: "Keith Gaines" }));
  expect(hero.getByRole("link", { name: "GitHub" })).toHaveAttribute("href", "https://github.com/keithgaines");
  expect(hero.getByRole("link", { name: "LinkedIn" })).toHaveAttribute("href", "https://www.linkedin.com/in/keithgaines/");
});
