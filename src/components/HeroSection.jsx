import React from "react";
import Image from "next/image";
import { ArrowDown, Download } from "lucide-react";
import { products, profile } from "../data/portfolio";
import Skyline from "./Skyline";
import WebCanvas from "./WebCanvas";

export default function HeroSection() {
  return <section className="hero" id="home">
    <WebCanvas anchor="figure" shoot/>
    <Skyline/>
    <div className="wrap hero__grid">
      <div className="hero__copy">
        <h1>
          <span>I build the</span> <span>systems behind</span> <span>real-world</span> <span>products.</span>
        </h1>
        <p>I’m {profile.name}, a {profile.title} with 3+ years building full-stack products across domains, from web applications and platforms to real-time systems. I take ideas from technical planning through production, integrating APIs, services and devices wherever the product needs them.</p>
        <div className="actions">
          <a className="button button--solid" href="#work">Explore selected work <ArrowDown size={18}/></a>
          <a className="button" href="/resume.pdf" target="_blank" rel="noreferrer"><Download size={18}/> Download resume</a>
        </div>
      </div>
      <div className="hero__figure" data-figure>
        <Image src="/images/pratik-avatar-portrait.png" alt="Illustrated portrait of Pratik Kulkarni, arms crossed" width={596} height={1294} sizes="(max-width: 860px) 300px, 520px" preload fetchPriority="high"/>
        <p className="hero__hint">Tap anywhere to shoot a web</p>
      </div>
      <ul className="hero__legend">
        {products.map(({ name, signal, does }) => <li key={name}>
          <a href={`#${signal}`} style={{ "--signal": `var(--${signal})` }}><b>{name}</b> {does}</a>
        </li>)}
      </ul>
    </div>
  </section>;
}
