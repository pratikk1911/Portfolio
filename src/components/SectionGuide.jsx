import React, { useEffect, useRef, useState } from "react";
import think from "../assets/poses/think.webp?inline";

const custom = import.meta.glob("../assets/poses/*.{png,webp}", { eager: true, query: "?inline", import: "default" });
const poseFor = (id) => Object.entries(custom).find(([path]) => path.split("/").pop().startsWith(`${id}.`))?.[1];

const stops = {
  home: { number: "00", label: "Hello", text: "I’m Pratik’s product guide. Use the profile panel to explore." },
  work: { number: "01", label: "Selected work", text: "These are the real systems I helped build across IoT, APIs and product delivery." },
  leadership: { number: "02", label: "Leadership", text: "From responsive UI work to owning full-stack delivery and helping teams move together." },
  toolkit: { number: "03", label: "Toolkit", text: "The right tools, from interface to infrastructure, selected for the product problem." },
  education: { number: "04", label: "Learning", text: "An engineering foundation that continues to grow through real product work." },
  contact: { number: "05", label: "Let’s talk", text: "Have an ambitious product or integration challenge? I’m ready to hear it." },
};

export default function SectionGuide() {
  const ref = useRef(null);
  const [section, setSection] = useState("home");
  const [hidden, setHidden] = useState(false);
  const [messageOpen, setMessageOpen] = useState(false);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => entries.forEach((e) => {
      if (e.isIntersecting) setSection(e.target.id);
    }), { rootMargin: "-40% 0px -45% 0px" });
    Object.keys(stops).forEach((id) => {
      const node = document.getElementById(id);
      if (node) observer.observe(node);
    });
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!window.matchMedia("(max-width: 700px)").matches) {
      setMessageOpen(true);
      return;
    }
    if (section === "home") {
      setMessageOpen(false);
      return;
    }
    setMessageOpen(true);
    const timer = window.setTimeout(() => setMessageOpen(false), 4000);
    return () => window.clearTimeout(timer);
  }, [section]);

  useEffect(() => {
    const place = () => {
      const el = ref.current;
      if (!el) return;
      const { clientWidth: width, clientHeight: height } = document.documentElement;
      const w = el.offsetWidth, h = el.offsetHeight;
      let x = width - w - 8;
      let y = height - h - 6;
      let followsPortrait = false;
      if (section === "home") {
        const photo = document.querySelector(".model-photo-card")?.getBoundingClientRect();
        if (photo) {
          const portraitVisible = photo.bottom > 0 && photo.top < height;
          el.classList.toggle("is-portrait-visible", portraitVisible);
          if (portraitVisible) {
            x = photo.right - w + 8;
            y = photo.bottom - h + 8;
            followsPortrait = true;
          }
        } else {
          el.classList.remove("is-portrait-visible");
        }
      } else {
        el.classList.remove("is-portrait-visible");
      }
      x = Math.max(8, Math.min(x, width - w - 8));
      if (!followsPortrait) y = Math.max(8, Math.min(y, height - h - 8));
      el.style.transform = `translate(${x}px, ${y}px)`;
    };
    place();
    window.addEventListener("scroll", place, { passive: true });
    window.addEventListener("resize", place);
    return () => {
      window.removeEventListener("scroll", place);
      window.removeEventListener("resize", place);
    };
  }, [section, hidden]);

  if (hidden) {
    return <button type="button" className="section-guide-show" onClick={() => setHidden(false)}>
      <span className="section-guide-show__dot"/>
      Show guide
    </button>;
  }

  const stop = stops[section];
  const picture = section === "home"
    ? "/images/pratik-avatar-portrait.png"
    : poseFor(section === "work" || section === "toolkit" ? "think" : "home") ?? think;
  const side = section === "home" ? "home" : "right";

  const handleTilt = (event) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: x * 7, y: y * -7 });
  };
  const handleAvatarClick = () => {
    if (window.matchMedia("(max-width: 700px)").matches) {
      setMessageOpen((isOpen) => !isOpen);
      return;
    }
    setHidden(true);
  };

  return <aside
    ref={ref}
    className={`walker walker--${side}`}
    aria-label="Portfolio section guide"
  >
    {messageOpen && <div className="section-guide__bubble" key={section}>
      <div className="section-guide__meta">
        <span>{stop.number}</span>
        <b>{stop.label}</b>
      </div>
      <p aria-live="polite">{stop.text}</p>
      <button type="button" onClick={() => setHidden(true)}>Hide guide</button>
    </div>}
    <button
      type="button"
      className="walker__stage"
      aria-label={window.matchMedia("(max-width: 700px)").matches
        ? `${messageOpen ? "Hide" : "Show"} ${stop.label} message`
        : `Hide ${stop.label} guide`}
      onMouseMove={handleTilt}
      onMouseLeave={() => setTilt({ x: 0, y: 0 })}
      onClick={handleAvatarClick}
    >
      <span
        className="walker__body"
        style={{ "--tilt-x": `${tilt.x}deg`, "--tilt-y": `${tilt.y}deg` }}
      >
        <img src={picture} alt="Pratik's portfolio guide"/>
      </span>
    </button>
  </aside>;
}
