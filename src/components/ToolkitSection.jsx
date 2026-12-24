"use client";

import React, { useState } from "react";
import { certifications, projects, skillGroups } from "../data/portfolio";

const signalVar = (signal) => (signal ? `var(--${signal})` : "var(--academic)");

export default function ToolkitSection() {
  const [selected, setSelected] = useState(null);
  const active = projects.find(({ name }) => name === selected);

  return <section id="toolkit" className="toolkit">
    <div className="wrap section-head">
      <h2><span>Technical range.</span> <span>Product perspective.</span></h2>
      <p>From user-facing workflows through services, data, third-party APIs and devices, choosing the right tools for each project. Pick a project to see what it runs on.</p>
    </div>
    <div className="wrap" style={active && { "--signal": signalVar(active.signal) }}>
      <div className="toolkit__filter" role="group" aria-label="Highlight the tools used in a project">
        <button type="button" aria-pressed={!selected} onClick={() => setSelected(null)}>Everything</button>
        {projects.map(({ name, signal }) => <button
          key={name}
          type="button"
          aria-pressed={selected === name}
          style={{ "--signal": signalVar(signal) }}
          onClick={() => setSelected(selected === name ? null : name)}
        >{name}</button>)}
      </div>
      <dl className="toolkit__groups">
        {skillGroups.map(([title, skills]) => <div key={title}>
          <dt>{title}</dt>
          <dd><ul>
            {skills.map((skill) => <li key={skill} data-state={!active ? undefined : active.stack.includes(skill) ? "on" : "off"}>{skill}</li>)}
          </ul></dd>
        </div>)}
      </dl>
      <div className="certificates">
        <h3>Certifications and courses</h3>
        <ul>{certifications.map((item) => <li key={item}>{item}</li>)}</ul>
      </div>
    </div>
  </section>;
}
