import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import PageHeader from "../PageHeader";
import portrait from "../../Assets/collin.jpg";
import Techstack from "./Techstack";
import Aboutcard from "./AboutCard";

import ExperienceTimeline from "./ExperienceTimeline";
import OutsideWork from "./OutsideWork";

function About() {
  return (
    <Container fluid className="about-section">
      <Container>
        <PageHeader title="About me" />
        <div className="bio">
          <img src={portrait} width="650" height="650" alt="Collin Burleigh" />
          <Aboutcard />
        </div>

        <section className="about-block">
          <h2 className="project-heading">Experience</h2>
          <Row style={{ justifyContent: "center" }}>
            <Col lg={10} md={11} sm={12}>
              <ExperienceTimeline />
            </Col>
          </Row>
        </section>

        <section className="about-block skillset-section">
          <h2 className="project-heading">Skills</h2>
          <Techstack />
          <p className="skill-certification">
            HackerRank SQL (Intermediate) certification, earned November 2026. <a href="https://www.hackerrank.com/certificates/C0769D498A02" target="_blank" rel="noopener noreferrer">View verified credential ↗</a>
          </p>
          <p className="skill-certification">
            Registered Scrum Master (RSM), earned December 2023. Expired December 2024.
          </p>
        </section>

        <section className="about-block">
          <h2 className="project-heading">Outside of work</h2>
          <OutsideWork />
        </section>

      </Container>
    </Container>
  );
}

export default About;
