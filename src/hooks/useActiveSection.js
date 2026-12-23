import { useEffect, useState } from "react";

/** The id of the section crossing the middle of the screen. */
export function useActiveSection() {
  const [active, setActive] = useState("home");
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => entries.forEach((entry) => {
      if (entry.isIntersecting) setActive(entry.target.id);
    }), { rootMargin: "-45% 0px -50% 0px" });
    document.querySelectorAll("main > section[id]").forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, []);
  return active;
}
