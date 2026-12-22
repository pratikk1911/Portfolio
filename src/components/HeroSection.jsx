import React from "react";
import { ArrowDown, Download, MoveUpRight } from "lucide-react";
import { profile } from "../data/portfolio";
import ProfileModel from "./ProfileModel";

export default function HeroSection() {
  return <section className="hero wrap" id="home">
    <div className="hero-grid">
      <div>
        <p className="overline">FULL-STACK ENGINEERING / TECHNICAL LEADERSHIP</p>
        <h1>I build the systems<br/>behind <em>real-world</em><br/>products<span className="hero-stop">.</span></h1>
        <p className="hero-intro">I’m {profile.name}, a {profile.title} with 3+ years building full-stack products across domains—from web applications and platforms to real-time systems. I take ideas from technical planning through production, integrating APIs, services and devices wherever the product needs them.</p>
        <div className="hero-actions">
          <a className="action-primary" href="#work">Explore selected work <MoveUpRight size={16}/></a>
          <a className="action-text" href="/resume.pdf" target="_blank" rel="noreferrer"><Download size={15}/> Download resume</a>
        </div>
      </div>
      <ProfileModel/>
    </div>
    <a className="scroll-link" href="#work"><ArrowDown size={14}/> SELECTED WORK <span>01—07</span></a>
  </section>;
}
