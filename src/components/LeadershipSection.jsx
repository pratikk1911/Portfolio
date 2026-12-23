import React from "react";
import Image from "next/image";
import { Layers3, Radio, Users } from "lucide-react";
import { roles } from "../data/portfolio";

export default function LeadershipSection() {
  return <section id="leadership" className="leadership">
    <div className="wrap leadership__grid">
      <div className="leadership__intro">
        <h2><span>Lead by making</span> <span>the work clear.</span></h2>
        <p>Leadership, to me, starts with understanding the system, making good technical choices and helping people move through complex work together.</p>
        <Image src="/images/pratik-kulkarni.jpeg" alt="Pratik Kulkarni" width={400} height={400} sizes="320px"/>
        <ul>
          <li><Users size={20}/> Mentor and guide</li>
          <li><Layers3 size={20}/> Plan technical delivery</li>
          <li><Radio size={20}/> Coordinate OEMs</li>
        </ul>
      </div>
      <div>
        <p className="leadership__company">Integrated Active Monitoring Pvt. Ltd., Pune</p>
        <ol className="roles">
          {roles.map(({ title, dates, work }) => <li key={title}>
            <p className="roles__dates">{dates}</p>
            <h3>{title}</h3>
            <p>{work}</p>
          </li>)}
        </ol>
      </div>
    </div>
  </section>;
}
