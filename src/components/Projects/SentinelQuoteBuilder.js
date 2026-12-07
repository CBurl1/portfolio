import React from "react";
import { Container } from "react-bootstrap";
import { Link } from "react-router-dom";
import PageHeader from "../PageHeader";
import SentinelGallery from "./SentinelGallery";

const quoteScreens = [
  { file: "01-estimate-builder.jpg", title: "Estimate builder", detail: "Work areas, materials, and a live estimate summary", width: 1280, height: 1923, portrait: true },
  { file: "02-quote-history.jpg", title: "Saved quotes", detail: "Searchable quotes with status and duplication", width: 1280, height: 800 },
  { file: "03-job-paperwork.jpg", title: "Job paperwork", detail: "Scheduling, billing, and installer notes", width: 1280, height: 1980, portrait: true },
  { file: "04-proposal-preview.jpg", title: "Proposal PDF", detail: "A customer proposal generated from the quote", width: 612, height: 792, portrait: true },
];

const phaseOneScreens = [
  { file: "02-phase1-work-area-table.jpg", title: "Work area overview", detail: "A compact view of measured areas, materials, quantities, and line amounts", width: 1890, height: 1008 },
  { file: "05-phase1-quote-history.jpg", title: "Quote history", detail: "Saved quotes show status, duplication, and the linked job", width: 1890, height: 1008 },
  { file: "06-phase1-accepted-quote.jpg", title: "Accepted scope", detail: "The agreed scope and price remain visible as a read-only record", width: 1890, height: 1008 },
  { file: "01-phase1-dashboard.jpg", title: "Operations overview", detail: "The home screen surfaces quotes and jobs that need attention", width: 1890, height: 1008 },
  { file: "04-phase1-job-handoff.jpg", title: "Job handoff", detail: "A four-step office checklist tracks what is ready for the crew", width: 1890, height: 1008 },
  { file: "09-demo-installer-ticket.jpg", title: "Installer work ticket", detail: "A printable crew ticket with the work scope and materials to load", width: 1275, height: 1650, portrait: true },
];

function SentinelQuoteBuilder() {
  return (
    <Container fluid className="project-section sentinel-detail-section">
      <Container>
        <Link className="sentinel-detail-back" to="/project">← All projects</Link>
        <PageHeader
          title="Sentinel"
          accent="quote to job"
          subtitle="How a custom estimator grew into a job handoff workspace, then a broader operations app."
        />
        <div className="sentinel-detail-copy">
          <div>
            <h2>First, a better quote</h2>
            <p>I built an estimator around insulation work areas, material quantities, labor, and pricing rules. Staff could save quotes, search products, reuse templates, and generate a customer proposal.</p>
          </div>
          <div>
            <h2>Then, a job handoff</h2>
            <p>In Phase 1, I connected accepted quotes to jobs. The office could review the agreed scope and price, follow a handoff checklist, and prepare an installer work ticket from the same information.</p>
          </div>
        </div>
        <SentinelGallery
          heading="The quote builder"
          intro="Screens from the earlier version, using fictional customer and pricing data."
          screens={quoteScreens}
          imagePath="/sentinel-quote-demo"
          label="Sentinel quote builder"
        />
        <div className="sentinel-detail-bridge">
          <h2>One accepted quote, one linked job</h2>
          <p>Phase 1 added checks for the details needed to start a job. Saving a complete, accepted quote creates a linked job and preserves a snapshot of the agreed scope and price. Saving it again does not create a duplicate job.</p>
        </div>
        <SentinelGallery
          heading="The Phase 1 workspace"
          intro="Follow the quote into the office handoff. These local demo screens use fictional customers, addresses, and prices."
          screens={phaseOneScreens}
          imagePath="/sentinel-phase1-demo"
          label="Sentinel Phase 1 workspace"
        />
        <p className="sentinel-detail-next">Later work expanded the platform with shared scheduling, installer updates, materials, supplier comparisons, and job finances. Those features are beyond the Phase 1 screens shown here.</p>
      </Container>
    </Container>
  );
}

export default SentinelQuoteBuilder;
