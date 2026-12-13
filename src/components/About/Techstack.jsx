import React from "react";
import { DiPython, DiReact, DiJavascript1 } from "react-icons/di";
import { FiDatabase } from "react-icons/fi";
import {
  SiFastapi, SiFlask, SiNextdotjs, SiPostgresql, SiTailwindcss, SiTypescript,
  SiAmazonaws, SiGit, SiSupabase, SiVercel, SiElectron, SiOpencv, SiPytest,
} from "react-icons/si";

const groups = [
  ["Backend", [["Python", DiPython], ["Flask", SiFlask], ["FastAPI", SiFastapi], ["PostgreSQL", SiPostgresql], ["SQL", FiDatabase]]],
  ["Frontend", [["JavaScript", DiJavascript1], ["TypeScript", SiTypescript], ["React", DiReact], ["Next.js", SiNextdotjs], ["Tailwind CSS", SiTailwindcss]]],
  ["Infrastructure", [["AWS", SiAmazonaws], ["Supabase", SiSupabase], ["Vercel", SiVercel], ["Git", SiGit]]],
  ["Other tools", [["Electron", SiElectron], ["OpenCV", SiOpencv], ["Beautiful Soup", DiPython], ["pytest", SiPytest]]],
];

export default function Techstack() {
  return <div className="skill-groups">
    {groups.map(([title, skills]) => <div className="skill-group" key={title}>
      <h3>{title}</h3>
      <ul className="skill-list">
        {skills.map(([name, Icon]) => <li className={name === "Python" ? "skill-item skill-item--featured" : "skill-item"} key={name}>
          <span className="skill-item__icon" aria-hidden="true"><Icon /></span>{name}
        </li>)}
      </ul>
    </div>)}
  </div>;
}
