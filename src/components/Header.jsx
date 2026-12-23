"use client";

import React, { useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import { navigation, profile } from "../data/portfolio";
import { useActiveSection } from "../hooks/useActiveSection";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButton = useRef(null);
  const active = useActiveSection();
  const closeMenu = () => setMenuOpen(false);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (event) => {
      if (event.key !== "Escape") return;
      setMenuOpen(false);
      menuButton.current?.focus();
    };
    const desktop = window.matchMedia("(min-width: 861px)");
    document.body.classList.add("menu-open");
    window.addEventListener("keydown", onKeyDown);
    desktop.addEventListener("change", closeMenu);
    return () => {
      document.body.classList.remove("menu-open");
      window.removeEventListener("keydown", onKeyDown);
      desktop.removeEventListener("change", closeMenu);
    };
  }, [menuOpen]);

  return <header className="topbar">
    <div className="wrap topbar__inner">
      <a className="wordmark" href="#home" onClick={closeMenu}>{profile.name}</a>
      <div className="topbar__actions">
        <button
          ref={menuButton}
          className="icon-button menu-button"
          type="button"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          aria-controls="primary-navigation"
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <X size={22}/> : <Menu size={22}/>}
        </button>
      </div>
      <nav id="primary-navigation" className={menuOpen ? "navigation is-open" : "navigation"} aria-label="Main">
        {navigation.map(([label, href]) => <a
          key={label}
          href={href}
          onClick={closeMenu}
          aria-current={href === `#${active}` ? "true" : undefined}
        >{label}</a>)}
      </nav>
    </div>
    <div className="topbar__progress" aria-hidden="true"/>
  </header>;
}
