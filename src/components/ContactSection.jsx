import React from "react";
import { ArrowUpRight, Linkedin, Mail } from "lucide-react";
import { profile } from "../data/portfolio";

export default function ContactSection() {
  return <section className="wrap contact-section" id="contact">
    <div className="contact-top">
      <p className="overline">05 / WORK WITH ME</p>
      <span>FREELANCE · COLLABORATION · ENGINEERING LEADERSHIP</span>
    </div>
    <h2>Have a complex product<br/>problem? <em>Let’s talk.</em></h2>
    <p className="contact-copy">Available for product development and integrations across domains—from APIs and third-party services to connected devices—plus ongoing product engineering. Also open to senior and team leadership opportunities.</p>
    <div className="contact-actions">
      <a className="action-primary" href={`mailto:${profile.email}?subject=Let%E2%80%99s%20talk%20about%20a%20project`}>
        <Mail size={16}/> {profile.email} <ArrowUpRight size={16}/>
      </a>
      <a className="action-secondary" href={profile.linkedin} target="_blank" rel="noreferrer">
        <Linkedin size={16}/> Connect on LinkedIn <ArrowUpRight size={15}/>
      </a>
    </div>
  </section>;
}
