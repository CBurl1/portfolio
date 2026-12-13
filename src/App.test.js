import { fireEvent, render, screen } from "@testing-library/react";
import App from "./App";

jest.mock("./components/Particle", () => function MockParticle() {
  return null;
});

jest.mock("./components/ScrollToTop", () => function MockScrollToTop() {
  return null;
});

test("presents software engineering work and navigates to projects", () => {
  render(<App />);

  expect(screen.getByRole("heading", { name: /Collin Burleigh/i })).toBeInTheDocument();
  expect(screen.getByRole("link", { name: "Skip to content" })).toHaveAttribute("href", "#main-content");

  fireEvent.click(screen.getByRole("link", { name: /View projects/i }));
  expect(document.title).toBe("Projects | Collin Burleigh");
  expect(screen.getByRole("heading", { name: /Selected projects/i })).toBeInTheDocument();
  expect(screen.getByRole("link", { name: "Projects" })).toHaveAttribute("aria-current", "page");
  expect(screen.getAllByText("AutoSortPro").length).toBeGreaterThan(0);
  expect(screen.getAllByText("M2 InstaCount").length).toBeGreaterThan(0);
  expect(screen.getByText(/132 active users organized 12.5K\+ files/i)).toBeInTheDocument();
  expect(screen.getByRole("link", { name: /Results and methodology/i })).toHaveAttribute("href", "https://m2instacount.com/magento-inventory-case-study/");
  expect(screen.getAllByText("OpenHome").length).toBeGreaterThan(0);
  expect(screen.getAllByText("Sentinel Insulation").length).toBeGreaterThan(0);
  expect(screen.getAllByText("Spencer Burleigh").length).toBeGreaterThan(0);
  expect(screen.getByText(/Supabase Row Level Security and server checks/i)).toBeInTheDocument();

  fireEvent.click(screen.getByRole("link", { name: "From quote to job" }));
  expect(screen.getByRole("heading", { name: /Sentinel quote to job/i })).toBeInTheDocument();
  expect(screen.getByRole("link", { name: "Open full Estimate builder screenshot" })).toHaveAttribute("href", "/sentinel-quote-demo/01-estimate-builder.jpg");
  fireEvent.click(screen.getByRole("button", { name: "Saved quotes" }));
  expect(screen.getByRole("link", { name: "Open full Saved quotes screenshot" })).toHaveAttribute("href", "/sentinel-quote-demo/02-quote-history.jpg");
  expect(screen.getByRole("link", { name: "Open full Work area overview screenshot" })).toHaveAttribute("href", "/sentinel-phase1-demo/02-phase1-work-area-table.jpg");
  fireEvent.click(screen.getByRole("button", { name: "Job handoff" }));
  expect(screen.getByRole("link", { name: "Open full Job handoff screenshot" })).toHaveAttribute("href", "/sentinel-phase1-demo/04-phase1-job-handoff.jpg");
});

test.each([
  [/M2 InstaCount/, "/project#project-m2", "M2 InstaCount"],
  [/Sentinel Insulation/, "/project/sentinel-quote-builder", "Sentinel quote to job"],
  [/AutoSortPro/, "/project#project-autosortpro", "AutoSortPro"],
])("links the homepage preview directly to %s", (name, path, heading) => {
  window.history.replaceState({}, "", "/");
  render(<App />);
  const link = screen.getByRole("link", { name });
  expect(link).toHaveAttribute("href", path);
  fireEvent.click(link);
  const title = screen.getByRole("heading", { name: heading });
  if (window.location.hash) {
    expect(document.getElementById(window.location.hash.slice(1))).toContainElement(title);
  }
});
