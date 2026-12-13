import { fireEvent, render, screen } from "@testing-library/react";
import App from "./App";
import HeroVisual from "./components/Home/HeroVisual";
import { MemoryRouter } from "react-router-dom";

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

test("built and shipped shows the selected project's real workflow", () => {
  render(<MemoryRouter><HeroVisual /></MemoryRouter>);

  expect(screen.getByRole("button", { name: "M2 InstaCount" })).toHaveAttribute("aria-pressed", "true");
  const click = name => fireEvent.click(screen.getByRole("button", { name }));
  click("Scan a roll");
  click("Scan next roll");
  click("Finish count");
  expect(screen.getByText("1 roll short")).toBeInTheDocument();
  click("Reset demo");
  expect(screen.getByText("Scan a roll")).toBeInTheDocument();
  click("AutoSortPro");
  click("Read text with OCR");
  click("File receipt");
  expect(screen.getByText("2026-04-12_Pine-Supply.pdf")).toBeInTheDocument();
  expect(screen.getByRole("link", { name: /View AutoSortPro project/ })).toHaveAttribute("href", "/project#project-autosortpro");
  click("Sentinel ERP");
  expect(screen.getByText(/1,800/)).toBeInTheDocument();
  click("Accept quote");
  click("View installer ticket");
  expect(screen.queryByText(/1,800/)).not.toBeInTheDocument();
  expect(screen.getByText("12 Maple Lane")).toBeInTheDocument();
});
