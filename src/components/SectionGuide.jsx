"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { X } from "lucide-react";
import { useActiveSection } from "../hooks/useActiveSection";

const stops = {
  work: ["Selected work", "These are the real systems I helped build across IoT, APIs and product delivery."],
  leadership: ["Experience", "From responsive UI work to owning full-stack delivery and helping teams move together."],
  award: ["Employee of the Year", "Recognized by Integrated Active Monitoring for performance and contribution."],
  toolkit: ["Toolkit", "The right tools, from interface to infrastructure, selected for the product problem."],
  education: ["Learning", "An engineering foundation that continues to grow through real product work."],
};

// Tap the portrait for a note about the current section. The note only opens by itself on
// screens wide enough to have an empty margin for it, so it never covers the content.
export default function SectionGuide() {
  const section = useActiveSection();
  const [open, setOpen] = useState(false);
  const [quiet, setQuiet] = useState(false);
  const stop = stops[section];

  useEffect(() => {
    if (quiet || !stops[section] || !window.matchMedia("(min-width: 1960px)").matches) {
      setOpen(false);
      return;
    }
    setOpen(true);
    const timer = setTimeout(() => setOpen(false), 4500);
    return () => clearTimeout(timer);
  }, [section, quiet]);

  return <aside className="guide" aria-label="Section guide" inert={!stop} data-visible={Boolean(stop)}>
    {stop && open && <div className="guide__note" id="guide-note" key={section}>
      <b>{stop[0]}</b>
      <p>{stop[1]}</p>
      <button type="button" aria-label="Close note" onClick={() => { setOpen(false); setQuiet(true); }}><X size={18}/></button>
    </div>}
    <button
      type="button"
      className="guide__portrait"
      aria-label={open ? "Hide note about this section" : "Show note about this section"}
      aria-expanded={open}
      onClick={() => setOpen((value) => !value)}
    >
      <Image src="/poses/think.webp" alt="" width={191} height={509} unoptimized/>
    </button>
  </aside>;
}
