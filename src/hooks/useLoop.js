import { useEffect, useRef, useState } from "react";

export const prefersReducedMotion = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** True while the element is on screen. */
export function useInView(ref) {
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting));
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, [ref]);
  return inView;
}

/**
 * Calls onFrame(elapsedSeconds, deltaSeconds) every frame, only while the element
 * is on screen. With reduced motion it draws nothing after the first frame.
 */
export function useLoop(ref, onFrame) {
  const inView = useInView(ref);
  const elapsed = useRef(0);
  const callback = useRef(onFrame);
  useEffect(() => { callback.current = onFrame; });

  useEffect(() => {
    if (!inView || prefersReducedMotion()) return;
    let frame;
    let last;
    const tick = (now) => {
      const delta = last === undefined ? 0 : Math.min((now - last) / 1000, 0.05);
      last = now;
      elapsed.current += delta;
      callback.current(elapsed.current, delta);
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [inView]);
}
