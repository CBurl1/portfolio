import { expect, test, vi } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import App from "./App";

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
  render(<App />);
  const link = screen.getByRole("link", { name });
  expect(link).toHaveAttribute("href", path);
  fireEvent.click(link);
  const title = screen.getByRole("heading", { name: heading });
  if (window.location.hash) {
    const target = document.getElementById(window.location.hash.slice(1));
    expect(target).toContainElement(title);
    expect(Element.prototype.scrollIntoView.mock.contexts).toContain(target);
  }
});

test("loads About directly and preserves the page metadata and portrait", () => {
  window.history.replaceState({}, "", "/about");
  render(<App />);
  expect(document.title).toBe("About | Collin Burleigh");
  expect(screen.getByRole("img", { name: "Collin Burleigh" })).toHaveAttribute("src", expect.stringContaining("collin"));
  expect(screen.getByText(/Registered Scrum Master/)).toBeInTheDocument();
});

test("mobile résumé keeps both PDF links and the text summary", () => {
  vi.stubGlobal("matchMedia", () => ({
    matches: false, addEventListener: vi.fn(), removeEventListener: vi.fn(),
  }));
  window.history.replaceState({}, "", "/resume");
  render(<App />);
  expect(screen.getByRole("heading", { name: "At a glance" })).toBeInTheDocument();
  const download = screen.getByText("Download PDF").closest("a");
  expect(download).toHaveAttribute("download", "Collin_Burleigh_Software_Engineer_Resume.pdf");
  expect(download.href).toMatch(/\.pdf$/);
  expect(screen.getByText("Open in new tab").closest("a").href).toBe(download.href);
});

test("unknown routes return to the homepage", () => {
  window.history.replaceState({}, "", "/not-a-page");
  render(<App />);
  expect(window.location.pathname).toBe("/");
  expect(screen.getByRole("heading", { name: "Collin Burleigh" })).toBeInTheDocument();
});

test("links to the privacy and contact notice from the footer", () => {
  render(<App />);
  const link = screen.getByRole("link", { name: "Privacy & site use" });
  expect(link).toHaveAttribute("href", "/privacy");
  fireEvent.click(link);
  expect(document.title).toBe("Privacy & site use | Collin Burleigh");
  expect(screen.getByRole("heading", { name: "Privacy & site use" })).toBeInTheDocument();
  expect(screen.getByRole("main")).toHaveFocus();
  expect(screen.getByText(/Cloudflare and Vercel/)).toBeInTheDocument();
  expect(screen.getByRole("link", { name: /Email Collin/ })).toHaveAttribute("href", "mailto:me@collinburleigh.com");
});

test("mobile visitors can read the complete résumé without loading the PDF", () => {
  vi.stubGlobal("matchMedia", () => ({
    matches: false, addEventListener: vi.fn(), removeEventListener: vi.fn(),
  }));
  window.history.replaceState({}, "", "/resume");
  render(<App />);
  for (const name of ["Technical skills", "Engineering experience", "Education and certifications", "Additional experience"]) {
    expect(screen.getByRole("heading", { name })).toBeVisible();
  }
  expect(screen.getByText(/US Foods/)).toBeVisible();
  expect(screen.getByText(/22% less time/)).toBeVisible();
  expect(document.querySelector(".resume-frame")).toBeNull();
});

test("project screenshots keep a direct link without a native dialog", () => {
  window.history.replaceState({}, "", "/project");
  render(<App />);
  const opener = screen.getByRole("link", { name: "Open full M2 InstaCount screenshot" });
  expect(opener).toHaveAttribute("href", "/project-previews/m2-receiving-demo.jpg");
  expect(opener.querySelector("img")).toHaveAccessibleName(/receiving screen/);
  expect(screen.getByRole("link", {name:"View the photo feed"})).toHaveAttribute("rel", "noopener noreferrer");
});
