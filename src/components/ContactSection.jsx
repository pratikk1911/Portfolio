import React from "react";
import { Linkedin, Mail } from "lucide-react";
import { profile } from "../data/portfolio";
import WebCanvas from "./WebCanvas";

export default function ContactSection() {
  return <section className="contact" id="contact">
    <WebCanvas anchor="corner"/>
    <div className="wrap">
      <h2><span>Have a complex</span> <span>product problem?</span> <span>Let’s talk.</span></h2>
      <p>Available for product development and integrations across domains, from APIs and third-party services to connected devices, plus ongoing product engineering. Also open to senior and team leadership opportunities.</p>
      <div className="actions">
        <a className="button button--solid" href={profile.mailto}><Mail size={18}/> {profile.email}</a>
        <a className="button" href={profile.linkedin} target="_blank" rel="noreferrer"><Linkedin size={18}/> Connect on LinkedIn</a>
      </div>
    </div>
  </section>;
}
