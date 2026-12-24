import React from "react";
import Image from "next/image";
import { award } from "../data/portfolio";

export default function AwardSection() {
  return <section id="award" className="award">
    <div className="wrap">
      <div className="award__cover">
        <div className="award__rays" aria-hidden="true"/>
        <div className="award__copy">
          <h2><span>Employee</span> <span>of the year</span></h2>
          <p className="award__company">{award.company}</p>
          <p>{award.detail}</p>
        </div>
        <div className="award__picture">
          <Image src="/images/pratik-kulkarni.jpeg" alt="Pratik Kulkarni, Employee of the Year" width={400} height={400} sizes="(max-width: 860px) 80vw, 420px"/>
          <p className="award__badge"><span>{award.year}</span></p>
        </div>
      </div>
    </div>
  </section>;
}
