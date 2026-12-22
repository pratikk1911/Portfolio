import React, { useState } from "react";
import { ArrowUpRight, Briefcase, Code2, GraduationCap, Layers3, Mail, UserRound } from "lucide-react";
import { education, profile, projects, roles, skillGroups } from "../data/portfolio";

const profileTopics = [
  {
    id: "profile",
    label: "Profile",
    icon: UserRound,
    eyebrow: "ABOUT / PROFILE",
    title: "Ideas into working products.",
    description: "Senior Full-Stack Developer based in Pune, building end-to-end products across domains.",
    items: ["3+ years of experience", "Technical planning through production"],
    href: "#home",
    action: "Back to introduction",
  },
  {
    id: "projects",
    label: "Projects",
    icon: Briefcase,
    eyebrow: "SELECTED WORK / 01—07",
    title: "A range of real-world work.",
    description: "Professional products and academic projects across software, platforms, research, and connected systems.",
    items: projects.map(({ name }) => name),
    href: "#work",
    action: "Explore all projects",
  },
  {
    id: "experience",
    label: "Experience",
    icon: Layers3,
    eyebrow: "CAREER / 4 ROLES",
    title: "Growing with the work.",
    description: "Progressed from UI development into full-stack product delivery and technical ownership.",
    items: roles.map(({ title, dates }) => `${title} · ${dates}`),
    href: "#leadership",
    action: "View experience",
  },
  {
    id: "skills",
    label: "Skills",
    icon: Code2,
    eyebrow: "TOOLKIT / 06 AREAS",
    title: "Full-stack range.",
    description: "Choosing the right tools and integrations for the product, from interface to backend and delivery.",
    items: skillGroups.map(([, title]) => title),
    href: "#toolkit",
    action: "Explore skills",
  },
  {
    id: "education",
    label: "Education",
    icon: GraduationCap,
    eyebrow: "LEARNING / RECOGNITION",
    title: "A foundation in computer engineering.",
    description: "B.Tech and diploma studies, continued product learning, and recognition for professional contribution.",
    items: education.map(({ dates, title }) => `${dates} · ${title}`),
    href: "#education",
    action: "View education",
  },
  {
    id: "contact",
    label: "Contact",
    icon: Mail,
    eyebrow: "LET'S CONNECT",
    title: "Have a product to build?",
    description: "Available for freelance product development, integrations, and ongoing engineering collaboration.",
    items: [profile.email, "Pune, Maharashtra, India"],
    href: `mailto:${profile.email}?subject=Let%E2%80%99s%20talk%20about%20a%20project`,
    action: "Start a conversation",
  },
];

export default function ProfileModel() {
  const [activeId, setActiveId] = useState("profile");
  const activeTopic = profileTopics.find(({ id }) => id === activeId) ?? profileTopics[0];

  return <aside className="hero-index profile-model" aria-label="Interactive profile model">
    <div id="avatar-home" className="model-portrait-stage">
      <div className="model-orbit model-orbit-one"/>
      <div className="model-orbit model-orbit-two"/>
      <div className="model-photo-card">
        <img src="/images/pratik-kulkarni.jpeg" alt="Pratik Kulkarni"/>
      </div>
      <span className="model-float-label model-float-label-top">{activeTopic.label}</span>
      <span className="model-float-label model-float-label-bottom">PUNE · INDIA</span>
      <span className="model-star model-star-one" aria-hidden="true">✳</span>
      <span className="model-star model-star-two" aria-hidden="true">✦</span>
    </div>

    <nav className="model-topic-list" aria-label="Explore profile information">
      {profileTopics.map(({ id, label, icon: Icon }) => <button
        className={id === activeId ? "model-topic is-active" : "model-topic"}
        key={id}
        type="button"
        aria-pressed={id === activeId}
        onClick={() => setActiveId(id)}
      >
        <Icon size={15}/>
        <span>{label}</span>
      </button>)}
    </nav>

    <div className="model-info-panel" aria-live="polite">
      <div className="model-panel-heading"><span>{activeTopic.eyebrow}</span></div>
      <h3>{activeTopic.title}</h3>
      <p>{activeTopic.description}</p>
      <ul>{activeTopic.items.map((item) => <li key={item}>{item}</li>)}</ul>
      <a className="model-panel-link" href={activeTopic.href}>{activeTopic.action}<ArrowUpRight size={14}/></a>
    </div>
  </aside>;
}
