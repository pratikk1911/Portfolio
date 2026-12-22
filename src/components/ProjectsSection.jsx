import React from "react";
import { projects } from "../data/portfolio";
import ProjectPocket from "./ProjectPocket";

function ProjectCard({ project }) {
  return <article className="case">
    <div className="case-index"><span>CASE</span><b>{project.mark}</b><span className="case-vertical">{project.category}</span></div>
    <div className="case-body">
      <div className="case-meta"><span>{project.kind}</span><span>{project.category}</span></div>
      <h3>{project.name}</h3>
      <p className="case-summary">{project.summary}</p>
      <div className="case-contribution"><span>PROJECT OVERVIEW</span><p>{project.contribution}</p></div>
      {project.details && <div className="case-details">
        <span>FEATURES / SCOPE</span>
        <ul>{project.details.map((detail) => <li key={detail}>{detail}</li>)}</ul>
      </div>}
      <div className="case-stack">{project.stack.map((item) => <span key={item}>{item}</span>)}</div>
    </div>
    <div className="case-symbol" aria-hidden="true">
      <span>{project.mark}</span>
      <div className="symbol-orbit orbit-one"/>
      <div className="symbol-orbit orbit-two"/>
      <i/>
    </div>
  </article>;
}

export default function ProjectsSection() {
  return <section id="work" className="wrap work-section">
    <div className="section-head">
      <div>
        <p className="overline">01 / CASE FILES</p>
        <h2>Work that connects<br/><em>the whole system.</em></h2>
      </div>
      <div className="work-intro">
        <div className="work-intro-copy">
          <p className="section-intro">A mix of professional products and academic work. My professional contributions were delivered at Integrated Active Monitoring (IAM); confidential product details are kept high-level.</p>
        </div>
        <ProjectPocket/>
      </div>
    </div>
    <div className="case-list" aria-label="Projects presented by the portfolio robot">
      {projects.map((project) => <ProjectCard key={project.id} project={project}/>)}
    </div>
  </section>;
}
