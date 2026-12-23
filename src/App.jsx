import React from "react";
import ContactSection from "./components/ContactSection";
import EducationSection from "./components/EducationSection";
import Footer from "./components/Footer";
import Header from "./components/Header";
import HeroSection from "./components/HeroSection";
import LeadershipSection from "./components/LeadershipSection";
import ProjectsSection from "./components/ProjectsSection";
import SectionGuide from "./components/SectionGuide";
import SpiderThread from "./components/SpiderThread";
import ToolkitSection from "./components/ToolkitSection";

export default function App() {
  return <>
    <a className="skip-link" href="#main">Skip to content</a>
    <Header/>
    <main id="main" tabIndex={-1}>
      <HeroSection/>
      <ProjectsSection/>
      <LeadershipSection/>
      <ToolkitSection/>
      <EducationSection/>
      <ContactSection/>
    </main>
    <Footer/>
    <SpiderThread/>
    <SectionGuide/>
  </>;
}
