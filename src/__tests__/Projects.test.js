import { render, screen, within } from "@testing-library/react";
import App from "../App";

test("presents the four selected projects in priority order", () => {
  render(<App />);
  const projects = within(screen.getByRole("region", { name: "Selected engineering projects" }));
  expect(projects.getAllByRole("heading", { level: 3 }).map(heading => heading.textContent)).toEqual([
    "PaymentsOps — Payment Operations Platform",
    "Photosnap Platform Modernization",
    "StreamerOps — Stream Scheduler",
    "Galleria — Interactive Art Gallery Experience"
  ]);
  const stream = projects.getAllByRole("article").find(article => article.textContent.includes("StreamerOps"));
  expect(within(stream).getByRole("link", { name: "Live Demo" })).toHaveAttribute("href", "https://streamerops-mvp.vercel.app/schedule");
  expect(within(stream).queryByRole("link", { name: "View Code" })).not.toBeInTheDocument();
});
