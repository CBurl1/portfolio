import React from "react";

const experiences = [
  {
    role: "Independent Software Developer",
    org: "Freelance and product development",
    period: "Jun 2023 – Present",
    bullets: [
      "My freelance work includes building web apps and maintaining client sites. For Sentinel Insulation, I turned a custom quote builder into a system for scheduling crews, ordering materials and tracking job costs.",
      "I still add features to M2 InstaCount based on what the team at Historia Emporium needs. I also manage SEO for M2 InstaCount and the WordPress site I rebuilt for Sentinel.",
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
      "I used Python and Beautiful Soup to collect product photos for new arrivals and consignment listings.",
      "I helped build a listing tool that crops and color-corrects photos with OpenCV, fills in product details with the OpenAI API and suggests prices based on past eBay sales. I wrote the script that matches sold items by name, brand, GTIN and MPN.",
      "I mentored a teammate with no technical background on using AI coding tools safely and protecting API keys. I regularly reviewed their system designs and helped them decide what to build and what to leave out.",
    ],
  },
  {
    role: "Application Developer · Grant",
    org: "OpenHome",
    period: "Jan 2024 – Apr 2024",

    bullets: [
      "I built a grant-funded voice prototype with Python and the OpenAI API, adapting it as OpenHome’s operating system changed.",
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
