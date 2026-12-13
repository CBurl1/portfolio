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
          subtitle="I built Sentinel’s estimator, then connected it to the work tickets installers take on site."
        />
        <SentinelGallery
          heading="The quote builder"
          intro="The office enters measurements, materials and labor to price each work area and generate a proposal. All screens use sample data."
          screens={quoteScreens}
          imagePath="/sentinel-quote-demo"
          label="Sentinel quote builder"
        />
        <div className="sentinel-detail-bridge">
          <h2>One accepted quote, one linked job</h2>
          <p>What happens if someone saves an accepted quote twice? Once the required details are in place, the first save creates a job and preserves the agreed price and scope. Saving again links back to the same job, so the crew doesn’t get a duplicate.</p>
        </div>
        <SentinelGallery
          heading="Getting the job ready"
          intro="In the first release, the office could check the accepted scope, complete a checklist and print a ticket for the crew."
          screens={phaseOneScreens}
          imagePath="/sentinel-phase1-demo"
          label="Sentinel Phase 1 workspace"
        />
        <section className="later">
          <h2>What installers can see</h2>
          <p>After the version shown above, I added scheduling and mobile access. Installers can see assigned jobs, add photos and record materials they brought back. Prices and commissions stay in the office.</p>
          <p>I used Supabase Row Level Security to restrict database access. I also check the user’s role and job assignment on the server before sending a document. That way, forwarding a link doesn’t give someone permission to open it.</p>
        </section>
      </Container>
    </Container>
  );
}

export default SentinelQuoteBuilder;
