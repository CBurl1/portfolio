import React from "react";
import { Container } from "react-bootstrap";
import { FiArrowRight } from "react-icons/fi";
import { Link } from "react-router-dom";

const projects = [
  {
    name: "M2 InstaCount",
    path: "/project#project-m2",
    image: "/project-previews/m2-receiving-demo.jpg",
    detail: "I built a barcode app for receiving and counting stock. Our year-end count went from 42 hours to 22.",
  },
  {
    name: "Sentinel Insulation",
    path: "/project/sentinel-quote-builder",
    image: "/sentinel-phase1-demo/04-phase1-job-handoff.jpg",
    detail: "What started as a quote builder now lets the office schedule crews and send work tickets to installers’ phones.",
  },
  {
    name: "AutoSortPro",
    path: "/project#project-autosortpro",
    image: "/project-previews/autosortpro-upload-demo.webp",
    detail: "I built a desktop app for searching scanned documents. Its 132 users organized over 12,500 files.",
  },
];

export default function Home() {
  return (
    <Container className="landing">
      <header className="intro">
        <div>
          <h1>Collin Burleigh</h1>
          <p className="byline">Software engineer in New Hampshire</p>
        </div>
        <div>
          <p>At Historia Emporium, I went from picking orders with a barcode scanner to writing the software that ran on it.</p>
          <p>I work mostly in Python and I’m looking for a backend engineering role.</p>
          <div className="home-cta-row">
            <Link to="/project" className="btn-gradient">View projects</Link>
            <Link to="/resume" className="btn-ghost">Résumé</Link>
          </div>
        </div>
      </header>

      <section className="showcase" aria-label="Featured projects">
        {projects.map(({ name, path, image, detail }) => (
          <Link key={path} to={path} className="showcase-link">
            <div className="showcase-screen">
              <img src={image} alt="" />
            </div>
            <h2>{name} <FiArrowRight aria-hidden="true" /></h2>
            <p>{detail}</p>
          </Link>
        ))}
      </section>
    </Container>
  );
}
