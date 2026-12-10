import React from "react";
import { Container } from "react-bootstrap";
import ProjectCard from "./ProjectCards";
import PageHeader from "../PageHeader";

function Projects() {
  return (
    <Container fluid className="project-section">
      <Container>
        <PageHeader
          title="Selected"
          accent="projects"
          subtitle="Applications and client work built around practical problems."
        />

        <div className="projects-grid">
          <div className="project-card project-card--feature" id="project-m2">
            <ProjectCard
              visualKind="inventory"
              visualLabel="M2 InstaCount"
              visualSubtitle="Python · barcode workflows"
              preview={{ src: "/project-previews/m2-receiving-demo.jpg", alt: "M2 InstaCount receiving screen from a public demo recording, showing barcode scanning and a scanned-item summary", width: 1200, height: 668 }}
              category="Full-stack ecommerce tool"
              title="M2 InstaCount"
              description="I built barcode counts, receiving, discrepancy review, and scanner-based picking around Magento 2 and Veeqo. I still maintain and extend the app."
              result="One roughly 4,500-SKU year-end count took 22 hours, down from 42. Four timed picks averaged 22% less time."
              tags={["Python", "Flask", "React", "PostgreSQL", "Magento 2 API", "Veeqo API"]}
              demoLink="https://m2instacount.com"
              buttonText="Visit product"
              evidenceLink="https://m2instacount.com/magento-inventory-case-study/"
              evidenceText="Results and methodology"
              videoDemo="https://www.youtube.com/watch?v=m02yoiAsPDY"
            />
          </div>

          <div className="project-card" id="project-sentinel">
            <ProjectCard
              visualKind="field"
              visualLabel="Sentinel Insulation"
              visualSubtitle="Quotes · scheduling · field operations"
              preview={{ src: "/sentinel-phase1-demo/01-phase1-dashboard.jpg", alt: "Fictional-data Sentinel Phase 1 operations overview showing quotes and jobs needing attention", width: 1890, height: 1008 }}
              category="Client platform and website"
              title="Sentinel Insulation"
              description="I built a quote tool that grew into a mobile-friendly field and office app for schedules, work tickets, materials, supplier comparisons, and job finances. I also rebuilt the WordPress site."
              result="Assigned-job access and office-only financial records are enforced with Supabase Row Level Security and server checks."
              tags={["Next.js", "React", "TypeScript", "Supabase", "PostgreSQL", "Vercel", "WordPress"]}
              demoLink="https://sentinelinsulation.com/"
              buttonText="Visit website"
              detailLink="/project/sentinel-quote-builder"
              detailText="From quote to job"
            />
          </div>

          <div className="project-card" id="project-autosortpro">
            <ProjectCard
              visualKind="files"
              visualLabel="AutoSortPro"
              visualSubtitle="Python · file intelligence"
              preview={{ src: "/project-previews/autosortpro-upload-demo.webp", alt: "AutoSortPro demo upload interface with sample files selected for processing", width: 1200, height: 907 }}
              category="Desktop and web application"
              title="AutoSortPro"
              description="I built a Python and FastAPI file organizer with OCR, editable metadata, search, batch processing, and export. The service has since shut down."
              result="During operation, 132 active users organized 12.5K+ files."
              tags={["Python", "FastAPI", "Electron", "React", "PostgreSQL", "Auth0", "Stripe", "OpenAI", "AWS"]}
              demoLink="https://autosortpro.com/#impact"
              buttonText="View case study"
              videoDemo="https://www.youtube.com/watch?v=VLEiTljMmFk"
            />
          </div>

          <div className="project-card">
            <ProjectCard
              visualKind="photography"
              visualLabel="Spencer Burleigh"
              visualSubtitle="Jekyll · S3 photo feed"
              preview={{ src: "/project-previews/spencer-photo-feed.jpg", alt: "Spencer Burleigh's photo feed showing a three-column gallery of architecture and travel photographs", width: 890, height: 300 }}
              category="Client website"
              title="Spencer Burleigh"
              description="I redesigned and maintained a Jekyll site for a year, fixed image and path bugs, and built an S3-backed photo feed."
              tags={["Jekyll", "JavaScript", "AWS S3", "Frontend"]}
              demoLink="https://spencerburleigh.com/"
              buttonText="Visit website"
              evidenceLink="https://spencerburleigh.com/photos/"
              evidenceText="View the photo feed"
            />
          </div>

          <div className="project-card">
            <ProjectCard
              visualKind="home"
              visualLabel="OpenHome"
              visualSubtitle="Python · voice OS prototype"
              category="Python prototype"
              title="OpenHome"
              description="I built a small therapist-style voice app on OpenHome's evolving OS. It used the OpenAI API and summarized stored JSON conversations for longer chats."
              tags={["Python", "OpenAI API", "Voice", "Prototype"]}
              videoDemo="https://www.loom.com/share/a29cbce183324c6fa0dc31b8ea0389e8"
            />
          </div>
        </div>
      </Container>
    </Container>
  );
}

export default Projects;
