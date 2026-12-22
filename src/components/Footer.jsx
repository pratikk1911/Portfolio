import React from "react";
import { profile } from "../data/portfolio";

export default function Footer() {
  return <footer className="wrap footer">
    <a className="wordmark" href="#home">
      <span className="monogram">PK</span>
      <span>{profile.name}<span className="wordmark-period">.</span></span>
    </a>
    <span>© {new Date().getFullYear()} Pratik Kulkarni · Built with purpose in Pune.</span>
    <a href="#home">BACK TO TOP ↑</a>
  </footer>;
}
