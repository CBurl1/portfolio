import React from "react";
import { Container } from "react-bootstrap";
import { Link } from "react-router-dom";
import HeroVisual from "./HeroVisual";
import Home2 from "./Home2";

export default function Home() {
  return <>
    <Container className="landing">
      <header>
        <h1>Collin Burleigh</h1>
        <p className="byline">Software engineer in New Hampshire</p>
        <p>I used to pick and ship orders at an ecommerce business. When our picking software kept breaking, I wrote a replacement that ran on the same handheld scanner.</p>
        <p>These days I work mostly in Python. I’m looking for a backend role where I can build software with a team.</p>
        <div className="home-cta-row">
          <Link to="/project" className="btn-gradient">View projects</Link>
          <Link to="/resume" className="btn-ghost">Résumé</Link>
        </div>
      </header>
      <HeroVisual />
    </Container>
    <Home2 />
  </>;
}
