import React from "react";
import { education } from "../data/portfolio";

export default function EducationSection() {
  return <section id="education" className="education-section">
    <div className="wrap education-grid">
      <div>
        <p className="overline">04 / EDUCATION & RECOGNITION</p>
        <h2>Learning is part<br/>of the <em>trajectory.</em></h2>
        <p className="education-note">Computer engineering foundation · Product work · Continuous growth</p>
      </div>
      <div className="education-list">
        {education.map((item) => <article key={item.dates}>
          <span>{item.dates}</span>
          <h3>{item.title}</h3>
          <p>{item.detail}</p>
        </article>)}
      </div>
    </div>
  </section>;
}
