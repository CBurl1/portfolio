import React from "react";
import { Container } from "react-bootstrap";
import ProjectCard from "./ProjectCards";
import PageHeader from "../PageHeader";

function Projects() {
  return (
    <Container fluid className="project-section">
      <Container>
        <PageHeader title="Selected projects" />
        <div className="projects-grid">
          <div className="project-card project-card--feature" tabIndex={-1} id="project-m2">
            <ProjectCard
              visualKind="inventory"
              preview={{ src: "/project-previews/m2-receiving-demo.jpg", alt: "M2 InstaCount receiving screen from a public demo recording, showing barcode scanning and a scanned-item summary", width: 1200, height: 668 }}
              title="M2 InstaCount"
              description="I built M2 InstaCount for the team at Historia Emporium to receive shipments, count inventory and review discrepancies. When Veeqo’s picking tool kept breaking, I added a picking screen that ran in the browser on our Android barcode scanner. It pulled order and inventory data from the Magento and Veeqo APIs."
              result="One year-end count of about 4,500 SKUs took 22 hours, down from 42. In four timed runs, picking took 22% less time on average."
              tags={["Python", "Flask", "React", "PostgreSQL"]}
              demoLink="https://m2instacount.com"
              buttonText="Visit product"
              evidenceLink="https://m2instacount.com/magento-inventory-case-study/"
              evidenceText="Results and methodology"
              videoDemo="https://www.youtube.com/watch?v=m02yoiAsPDY"
            />
          </div>

          <div className="project-card" tabIndex={-1} id="project-sentinel">
            <ProjectCard
              visualKind="field"
              preview={{ src: "/sentinel-phase1-demo/01-phase1-dashboard.jpg", alt: "Fictional-data Sentinel Phase 1 operations overview showing quotes and jobs needing attention", width: 1890, height: 1008 }}
              title="Sentinel Insulation"
              description="I started with an insulation quote builder. Now the office can compare prices from three suppliers, schedule crews and track job costs. Installers can open their work tickets and record materials on their phones."
              result="I used Supabase Row Level Security and server checks so even a direct document link won’t give an installer access to pricing or someone else’s job."
              tags={["Next.js", "TypeScript", "Supabase", "PostgreSQL"]}
              demoLink="https://sentinelinsulation.com/"
              buttonText="Visit website"
              detailLink="/project/sentinel-quote-builder"
              detailText="From quote to job"
            />
          </div>

          <div className="project-card" tabIndex={-1} id="project-autosortpro">
            <ProjectCard
              visualKind="files"
              preview={{ src: "/project-previews/autosortpro-upload-demo.webp", alt: "AutoSortPro demo upload interface with sample files selected for processing", width: 1200, height: 907 }}
              title="AutoSortPro"
              description="With AutoSortPro, you could drop in a batch of scans, search the text with OCR and correct the details before exporting. I built the API with FastAPI and the desktop app with Electron."
              result="Before it closed, 132 active users organized 12.5K+ files."
              tags={["Python", "FastAPI", "Electron", "PostgreSQL"]}
              demoLink="https://autosortpro.com/#impact"
              buttonText="View case study"
              videoDemo="https://www.youtube.com/watch?v=VLEiTljMmFk"
            />
          </div>

          <div className="project-card">
            <ProjectCard
              visualKind="photography"
              preview={{ src: "/project-previews/spencer-photo-feed.jpg", alt: "Spencer Burleigh's photo feed showing a three-column gallery of architecture and travel photographs", width: 890, height: 300 }}
              title="Spencer Burleigh"
              description="Spencer Burleigh’s photography is featured in this gallery. I redesigned his site and maintained it for a year. I set up an S3 bucket and its access policy so the gallery could fetch photos directly."
              tags={["Jekyll", "JavaScript", "Amazon S3"]}
              demoLink="https://spencerburleigh.com/"
              buttonText="Visit website"
              evidenceLink="https://spencerburleigh.com/photos/"
              evidenceText="View the photo feed"
            />
          </div>

          <div className="project-card">
            <ProjectCard
              visualKind="home"
              title="OpenHome"
              description="With grant funding, I built a voice prototype on OpenHome’s new OS using the OpenAI API. To give longer conversations context, I saved chats as JSON and included summaries in later prompts."
              tags={["Python", "OpenAI API"]}
              videoDemo="https://www.loom.com/share/a29cbce183324c6fa0dc31b8ea0389e8"
            />
          </div>
        </div>
      </Container>
    </Container>
  );
}

export default Projects;
