import React, { useRef } from "react";
import ContactSection from "./components/ContactSection";
import EducationSection from "./components/EducationSection";
import Footer from "./components/Footer";
import Header from "./components/Header";
import HeroSection from "./components/HeroSection";
import LeadershipSection from "./components/LeadershipSection";
import SectionGuide from "./components/SectionGuide";
import ProofBand from "./components/ProofBand";
import ProjectsSection from "./components/ProjectsSection";
import ToolkitSection from "./components/ToolkitSection";
import { usePortfolioTheme } from "./hooks/usePortfolioTheme";
import { useScrollReveal } from "./hooks/useScrollReveal";

export default function App() {
  const portfolioRef = useRef(null);
  const { theme, toggleTheme } = usePortfolioTheme();
  useScrollReveal(portfolioRef);

  return <div ref={portfolioRef} className="portfolio" data-theme={theme}>
    <Header theme={theme} onToggleTheme={toggleTheme}/>
    <main>
      <HeroSection/>
      <ProofBand/>
      <ProjectsSection/>
      <LeadershipSection/>
      <ToolkitSection/>
      <EducationSection/>
      <ContactSection/>
    </main>
    <Footer/>
    <SectionGuide/>
  </div>;
}
