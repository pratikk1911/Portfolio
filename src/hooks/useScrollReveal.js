import { useEffect } from "react";

const revealSelector = [
  ".hero-kicker",
  ".hero-grid > div:first-child",
  ".hero-index",
  ".proof-inner > *",
  ".section-head",
  ".case",
  ".role-row",
  ".tool-card",
  ".cert-block",
  ".education-list article",
  ".contact-top",
  ".contact-section h2",
  ".contact-copy",
  ".contact-actions",
].join(",");

export function useScrollReveal(rootRef) {
  useEffect(() => {
    const root = rootRef.current;
    const targets = root?.querySelectorAll(revealSelector);
    if (!root || !targets?.length) return;

    targets.forEach((node, index) => {
      node.dataset.reveal = "";
      node.style.setProperty("--reveal-delay", `${Math.min(index % 5, 4) * 65}ms`);
    });
    root.classList.add("motion-ready");

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) {
      targets.forEach((node) => node.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver((entries) => entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    }), { threshold: 0.05, rootMargin: "0px 0px 100px 0px" });
    targets.forEach((node) => observer.observe(node));

    let scrollFrame = 0;
    const revealSkippedTargets = () => {
      scrollFrame = 0;
      targets.forEach((node) => {
        if (!node.classList.contains("is-visible") && node.getBoundingClientRect().top < window.innerHeight) {
          node.classList.add("is-visible");
          observer.unobserve(node);
        }
      });
    };
    const handleScroll = () => {
      if (!scrollFrame) scrollFrame = window.requestAnimationFrame(revealSkippedTargets);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", handleScroll);
      if (scrollFrame) window.cancelAnimationFrame(scrollFrame);
    };
  }, [rootRef]);
}
