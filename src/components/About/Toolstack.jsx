import React from "react";
import { SiAmazonaws, SiAuth0, SiElectron, SiGit, SiJekyll, SiMagento, SiOpenai, SiPytest, SiStripe, SiSupabase, SiVercel, SiWordpress } from "react-icons/si";
const groups = [
  {
    title: "Delivery & integrations",
    tools: [["Git", SiGit], ["Supabase", SiSupabase], ["Vercel", SiVercel], ["AWS", SiAmazonaws], ["Magento 2", SiMagento], ["OpenAI API", SiOpenai], ["pytest", SiPytest]],
  },
  {
    title: "Client & product platforms",
    tools: [["WordPress", SiWordpress], ["Jekyll", SiJekyll], ["Electron", SiElectron], ["Auth0", SiAuth0], ["Stripe", SiStripe]],
  },
];

function Toolstack() {
  return (
    <div className="skill-groups">
      {groups.map((group) => (
        <div className="skill-group" key={group.title}>
          <h3>{group.title}</h3>
          <ul className="skill-list">
            {group.tools.map(([name, Icon]) => (
              <li className="skill-item" key={name}>
                <span className="skill-item__icon" aria-hidden="true"><Icon /></span><span>{name}</span>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}

export default Toolstack;
