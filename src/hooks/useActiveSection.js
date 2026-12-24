import { useEffect, useState } from "react";

/** The id of the section a third of the way down the screen. */
export function useActiveSection() {
  const [active, setActive] = useState("home");
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => entries.forEach((entry) => {
      if (entry.isIntersecting) setActive(entry.target.id);
    }), { rootMargin: "-34% 0px -65% 0px" });
    document.querySelectorAll("main > section[id]").forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, []);
  return active;
}
