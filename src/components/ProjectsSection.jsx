import React from "react";
import { Plus } from "lucide-react";
import { academicProjects, products } from "../data/portfolio";
import AlarmPanel from "./visuals/AlarmPanel";
import CameraWall from "./visuals/CameraWall";
import ConfigHub from "./visuals/ConfigHub";
import PeopleCounter from "./visuals/PeopleCounter";

const visuals = { people: PeopleCounter, camera: CameraWall, alarm: AlarmPanel, config: ConfigHub };

export default function ProjectsSection() {
  return <section id="work" className="work">
    <div className="wrap section-head">
      <h2><span>Work that connects</span> <span>the whole system.</span></h2>
      <p>Four products I helped build at Integrated Active Monitoring (IAM). Confidential details are kept high-level, so the panels here are interactive illustrations with simulated data, not product screenshots.</p>
    </div>

    <div className="wrap cases">
      {products.map(({ name, signal, category, summary, contribution, stack }, index) => {
        const Visual = visuals[signal];
        // The anchor sits outside the sticky card so links land correctly while cards are stacked.
        return <React.Fragment key={name}>
          <span className="case-anchor" id={signal} style={{ "--index": index }}/>
          <article className="case" style={{ "--signal": `var(--${signal})`, "--index": index }}>
            <div className="case__copy">
              <p className="case__category">{category}</p>
              <h3>{name}</h3>
              <p className="case__summary">{summary}</p>
              <p>{contribution}</p>
              <p className="case__stack"><b>Built with</b> {stack.join(", ")}</p>
            </div>
            <Visual/>
          </article>
        </React.Fragment>;
      })}
    </div>

    <div className="wrap academic">
      <h3>Academic projects</h3>
      <div>
        {academicProjects.map(({ name, kind, category, summary, contribution, details, stack }) => <details key={name} name="academic">
          <summary>
            <span><b>{name}</b><small>{category}{kind.includes("published") && ", published 2019"}</small></span>
            <Plus size={26} aria-hidden="true"/>
          </summary>
          <div className="academic__body">
            <div>
              <p>{summary}</p>
              <p>{contribution}</p>
              <p className="case__stack"><b>Built with</b> {stack.join(", ")}</p>
            </div>
            <ul>{details.map((detail) => <li key={detail}>{detail}</li>)}</ul>
          </div>
        </details>)}
      </div>
    </div>
  </section>;
}
