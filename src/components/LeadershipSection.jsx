import React from "react";
import { Layers3, Radio, Users } from "lucide-react";
import { roles } from "../data/portfolio";

export default function LeadershipSection() {
  return <section id="leadership" className="leadership-section">
    <div className="wrap leadership-grid">
      <div>
        <p className="overline">02 / OWNERSHIP & LEADERSHIP</p>
        <h2>Lead by making<br/>the work <em>clear.</em></h2>
        <p className="lead-copy">Leadership, to me, starts with understanding the system, making good technical choices and helping people move through complex work together.</p>
        <div className="lead-tags">
          <span><Users size={15}/> Mentor & guide</span>
          <span><Layers3 size={15}/> Plan technical delivery</span>
          <span><Radio size={15}/> Coordinate OEMs</span>
        </div>
      </div>
      <div className="role-stack">
        {roles.map((role, index) => <article className="role-row" key={role.title}>
          <span className="role-number">0{index + 1}</span>
          <div>
            <div className="role-dates">{role.dates}</div>
            <h3>{role.title}</h3>
            <p>{role.work}</p>
          </div>
        </article>)}
        <div className="company-note">INTEGRATED ACTIVE MONITORING PVT. LTD. <span>· PUNE, INDIA</span></div>
      </div>
    </div>
  </section>;
}
