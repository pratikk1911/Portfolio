import React from "react";
import { education } from "../data/portfolio";

export default function EducationSection() {
  return <section id="education" className="education">
    <div className="wrap education__grid">
      <h2><span>Learning is part</span> <span>of the trajectory.</span></h2>
      <div className="education__list">
        {education.map(({ dates, title, detail }) => <article key={dates}>
          <p>{dates}</p>
          <div><h3>{title}</h3><p>{detail}</p></div>
        </article>)}
      </div>
    </div>
  </section>;
}
