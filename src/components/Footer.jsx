import React from "react";
import { ArrowUp } from "lucide-react";
import { profile } from "../data/portfolio";

export default function Footer() {
  return <footer className="footer">
    <div className="wrap">
      <span>© {new Date().getFullYear()} {profile.name}. Built with purpose in Pune.</span>
      <a href="#home">Back to top <ArrowUp size={16}/></a>
    </div>
  </footer>;
}
