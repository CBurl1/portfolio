import { useEffect } from "react";
import { useLocation } from "react-router-dom";

const pages = {
  "/": {
    title: "Collin Burleigh | Software Engineer",
    description:
      "Python backend and full-stack software by Collin Burleigh. Explore M2 InstaCount, Sentinel Insulation, AutoSortPro, and client work.",
  },
  "/about": {
    title: "About | Collin Burleigh",
    description:
      "Learn about Collin Burleigh's Python and full-stack development work, including inventory software, client platforms, and ecommerce operations.",
  },
  "/project": {
    title: "Projects | Collin Burleigh",
    description:
      "Explore M2 InstaCount, Sentinel Insulation, AutoSortPro, Spencer Burleigh, and OpenHome projects by Collin Burleigh.",
  },
  "/project/sentinel-quote-builder": {
    title: "Sentinel Quote to Job | Collin Burleigh",
    description:
      "See how Collin Burleigh's Sentinel Insulation quote builder expanded into an accepted-quote and job handoff workspace, with fictional demo screenshots.",
  },
  "/privacy": {
    title: "Privacy & site use | Collin Burleigh",
    description: "How this portfolio handles visits and email, plus project credits and contact information.",
  },
  "/resume": {
    title: "Résumé | Collin Burleigh",
    description:
      "View Collin Burleigh's software engineering résumé, featured projects, technical skills, and professional experience.",
  },
};

function setContent(selector, value) {
  const element = document.head.querySelector(selector);
  if (element) element.setAttribute("content", value);
}

function PageMeta() {
  const { pathname } = useLocation();

  useEffect(() => {
    const path = pathname.replace(/\/+$/, "") || "/";
    const page = pages[path] || pages["/"];
    const url = `https://www.collinburleigh.com${path}`;

    document.title = page.title;
    setContent('meta[name="description"]', page.description);
    setContent('meta[property="og:title"]', page.title);
    setContent('meta[property="og:description"]', page.description);
    setContent('meta[property="og:url"]', url);
    setContent('meta[name="twitter:title"]', page.title);
    setContent('meta[name="twitter:description"]', page.description);
    const canonical = document.head.querySelector('link[rel="canonical"]');
    if (canonical) canonical.setAttribute("href", url);
  }, [pathname]);

  return null;
}

export default PageMeta;
