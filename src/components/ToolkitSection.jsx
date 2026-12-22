import React from "react";
import { certifications, skillGroups } from "../data/portfolio";

export default function ToolkitSection() {
  return <section id="toolkit" className="wrap toolkit-section">
    <div className="section-head">
      <div>
        <p className="overline">03 / TOOLKIT</p>
        <h2>Technical range.<br/><em>Product perspective.</em></h2>
      </div>
      <div className="toolkit-intro">
        <p className="section-intro">From user-facing workflows through services, data, third-party APIs and devices—choosing the right tools and integrations for each product.</p>
      </div>
    </div>
    <div className="tool-grid">
      {skillGroups.map(([number, title, detail]) => <article className="tool-card" key={title}>
        <span>{number}</span>
        <h3>{title}</h3>
        <p>{detail}</p>
      </article>)}
    </div>
    <div className="cert-block">
      <span className="overline">CERTIFICATIONS & COURSES</span>
      <p>{certifications}</p>
    </div>
  </section>;
}
