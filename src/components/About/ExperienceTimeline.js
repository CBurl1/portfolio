import React from "react";

const experiences = [
  {
    role: "Independent Software Developer",
    org: "Client and product work",
    period: "Jun 2023 – Present",
    bullets: [
      "I still add features to M2 InstaCount for Historia Emporium and manage its SEO. I also built Sentinel’s estimating software, rebuilt its WordPress site and manage its SEO.",
    ],
  },
  {
    role: "Order Selector",
    org: "US Foods",
    period: "Aug 2026 – Present",
  },
  {
    role: "Software Developer · Ecommerce Operations",
    org: "Historia Emporium",
    period: "2023 – Aug 2026",
    bullets: [
      "I wrote Python scripts to collect product images with Beautiful Soup and compare new listings with sold items on eBay by name, brand, GTIN and MPN.",
      "I helped build a listing tool that uses OpenCV to crop and color correct photos and the OpenAI API to fill in product details.",
      "I coached a teammate on keeping projects manageable and handling API keys securely.",
    ],
  },
  {
    role: "Application Developer · Contract",
    org: "OpenHome",
    period: "Jan 2024 – Apr 2024",

    bullets: [
      "I adapted a voice app as OpenHome’s new operating system changed during development.",
    ],
  },
];

function ExperienceTimeline() {
  return (
    <div className="timeline">
      {experiences.map((exp) => (
        <div className="timeline__item" key={`${exp.org}-${exp.period}`}>
          <span className="timeline__period">{exp.period}</span>
          <div className="timeline__card">
            <div className="timeline__head">
              <h3 className="timeline__role">{exp.role}</h3>
              <span className="timeline__org">{exp.org}</span>
            </div>

            {exp.bullets && (
              <ul className="timeline__bullets">
                {exp.bullets.map((b) => <li key={b}>{b}</li>)}
              </ul>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}

export default ExperienceTimeline;
