import React from "react";
import { Container } from "react-bootstrap";
import PageHeader from "./PageHeader";

export default function Privacy() {
  return (
    <Container className="project-section site-notice">
      <PageHeader title="Privacy & site use" subtitle="Collin Burleigh’s personal portfolio" />
      <article className="reading-copy">
        <h2>Visiting this site</h2>
        <p>
          You can browse my work and download my résumé without an account.
          This portfolio has no advertising, analytics scripts or tracking cookies.
          Fonts and project previews load from this site.
        </p>
        <p>
          Cloudflare and Vercel help deliver and protect the site. They may log your
          IP address, browser information, the page requested and the time of the visit
          to handle traffic, diagnose errors and prevent abuse. They may also use
          security cookies. Log retention depends on their services and settings.
        </p>
        <h2>Contacting me</h2>
        <p>
          Email links open your mail app. If you send a message, I use your address
          and what you share to reply. I keep correspondence as needed for follow-up
          or to document work we agree to. Please leave out passwords and confidential
          client or customer information.
        </p>
        <p>
          <a href="mailto:me@collinburleigh.com">Email Collin at me@collinburleigh.com</a>{" "}
          with privacy questions, requests to correct or delete a message, or to
          request a different format for anything on this site.
        </p>
        <h2>Projects and credits</h2>
        <p>
          The screenshots and recordings show examples of my work. Some show older
          versions or sample data. They don’t give access to client systems.
          The results I describe come from individual projects and may vary elsewhere.
        </p>
        <p>
          Client names, logos, software and photographs
          belong to their respective owners. Please ask the rights holder before
          reusing their work. External links, including videos and social profiles,
          take you to sites with their own privacy practices.
        </p>
      </article>
    </Container>
  );
}
