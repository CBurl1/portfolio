import React from "react";

function AboutCard() {
  return (
    <div className="about-card">
      <p>
        I'm <span className="purple">Collin Burleigh</span>. I build{" "}
        <span className="purple">Python backend and full-stack applications</span>{" "}
        for workflows I know firsthand.
      </p>
      <p>
        I moved from order fulfillment into software development at{" "}
        <span className="purple">Historia Emporium</span> in 2023, after completing
        Flatiron School. I built M2 InstaCount for its inventory and receiving
        workflows and still maintain and extend it for the business.
      </p>
      <p>
        My independent work includes <span className="purple">AutoSortPro</span>,
        Sentinel Insulation's quote tool and field operations app, and a site
        redesign and photo feed for Spencer Burleigh.
      </p>
      <p>
        I now work as an order selector at US Foods while continuing software
        work. Direct user feedback, logs, API responses, and database checks
        guide what I fix next.
      </p>
    </div>
  );
}

export default AboutCard;
