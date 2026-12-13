import React from "react";
import Button from "react-bootstrap/Button";
import { CgWebsite } from "react-icons/cg";
import { BsPlayCircle } from "react-icons/bs";
import Preview from "./Preview";
import { Link } from "react-router-dom";

function ProjectCards(props) {
  return (
    <article className={`work work--${props.visualKind}`}>
      {props.preview && <Preview {...props.preview} title={props.title} className="work-image" eager={props.visualKind === "inventory"} />}
      <div className="work-copy">
        <h2>{props.title}</h2>
        <p className="card-text">{props.description}</p>
        {props.result && <p className="project-card-result">{props.result}</p>}

        <div className="project-actions">
          {props.demoLink && (
            <Button variant="primary" href={props.demoLink} target="_blank" rel="noopener noreferrer">
              <CgWebsite /> &nbsp;{props.buttonText || "Demo"}
            </Button>
          )}

          {props.detailLink && (
            <Link className="btn btn-outline-primary btn-ghost" to={props.detailLink}>
              {props.detailText || "View project"}
            </Link>
          )}

          {props.videoDemo && (
            <Button variant="outline-primary" className="btn-ghost" href={props.videoDemo} target="_blank" rel="noopener noreferrer">
              <BsPlayCircle /> &nbsp;Demo Video
            </Button>
          )}
        </div>
        {props.evidenceLink && (
          <a className="project-evidence-link" href={props.evidenceLink} target="_blank" rel="noopener noreferrer">
            {props.evidenceText || "Read the case study"}
          </a>
        )}
        {Array.isArray(props.tags) && props.tags.length > 0 && (
          <p className="project-stack">{props.tags.join(" · ")}</p>
        )}
      </div>
    </article>
  );
}

export default ProjectCards;
