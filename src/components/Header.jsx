import React, { useState } from "react";
import { ArrowUpRight, Menu, Moon, Sun, X } from "lucide-react";
import { navigation, profile } from "../data/portfolio";

export default function Header({ theme, onToggleTheme }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);

  return <header className="topbar wrap">
    <a className="wordmark" href="#home" onClick={closeMenu}>
      <span className="monogram">PK</span>
      <span>{profile.name}<span className="wordmark-period">.</span></span>
    </a>
    <nav id="primary-navigation" className={menuOpen ? "navigation navigation-open" : "navigation"}>
      {navigation.map(([label, href]) => <a key={label} href={href} onClick={closeMenu}>{label}</a>)}
      <a className="nav-contact" href="#contact" onClick={closeMenu}>Start a project <ArrowUpRight size={14}/></a>
    </nav>
    <div className="header-actions">
      <button
        className="theme-toggle"
        type="button"
        onClick={onToggleTheme}
        aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
        title={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
      >
        {theme === "dark" ? <Moon size={19}/> : <Sun size={19}/>}
      </button>
      <button
        className="menu-button"
        aria-label="Toggle navigation"
        aria-expanded={menuOpen}
        aria-controls="primary-navigation"
        onClick={() => setMenuOpen((isOpen) => !isOpen)}
      >
        {menuOpen ? <X/> : <Menu/>}
      </button>
    </div>
  </header>;
}
