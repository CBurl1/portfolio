import React from "react";
import { DiCss3, DiHtml5, DiJavascript1, DiPython, DiReact } from "react-icons/di";
import { SiFastapi, SiFlask, SiNextdotjs, SiPostgresql, SiTailwindcss, SiTypescript } from "react-icons/si";
import { FiDatabase } from "react-icons/fi";
const groups = [
  {
    title: "Backend & data",
    skills: [["Python", DiPython], ["FastAPI", SiFastapi], ["Flask", SiFlask], ["PostgreSQL", SiPostgresql], ["SQL", FiDatabase]],
  },
  {
    title: "Frontend",
    skills: [["TypeScript", SiTypescript], ["JavaScript", DiJavascript1], ["React", DiReact], ["Next.js", SiNextdotjs], ["Tailwind CSS", SiTailwindcss], ["HTML", DiHtml5], ["CSS", DiCss3]],
  },
];

function Techstack() {
  return (
    <div className="skill-groups">
      {groups.map((group) => (
        <div className="skill-group" key={group.title}>
          <h3>{group.title}</h3>
          <ul className="skill-list">
            {group.skills.map(([name, Icon]) => (
              <li className={`skill-item${name === "Python" ? " skill-item--featured" : ""}`} key={name}>
                <span className="skill-item__icon" aria-hidden="true"><Icon /></span><span>{name}</span>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}

export default Techstack;
