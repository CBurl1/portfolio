import React from "react";
import experience from "./experience.json";

function Highlights({ item }) {
  return (
    <>
      <p className="resume-detail">{item.detail}</p>
      <ul>{item.bullets.map(text => <li key={text}>{text}</li>)}</ul>
    </>
  );
}

export default function ResumeText() {
  return (
    <article className="reading-copy resume-text" aria-label="Software engineer résumé">
      <h2>At a glance</h2>
      <p>Collin Burleigh · Software engineer · Python backend</p>
      <p>New Hampshire, USA · <a href="mailto:me@collinburleigh.com">me@collinburleigh.com</a></p>
      <h2>Technical skills</h2>
      <dl>
        {Object.entries(experience.skills).map(([label, skills]) => (
          <div key={label}><dt>{label}</dt><dd>{skills}</dd></div>
        ))}
      </dl>
      <h2>Engineering experience</h2>
      <h3>Independent Software Developer</h3>
      <p>June 2023 – Present</p>
      {experience.projects.map(project => (
        <section key={project.title}>
          <h4><a href={project.href}>{project.title}</a></h4>
          <Highlights item={project} />
        </section>
      ))}
      {experience.roles.map(role => (
        <section key={role.title}>
          <h3>{role.title}</h3>
          <Highlights item={role} />
        </section>
      ))}
      <h2>Education and certifications</h2>
      <ul>
        <li>Flatiron School · Software Engineering Bootcamp, 2023</li>
        <li><a href="https://www.hackerrank.com/certificates/C0769D498A02">HackerRank SQL (Intermediate)</a>, 2026</li>
        <li>Registered Scrum Master (RSM), 2023 · Expired in 2024</li>
      </ul>
      <h2>Additional experience</h2>
      <p>US Foods · Order Selector · August 2026 – Present</p>
    </article>
  );
}
