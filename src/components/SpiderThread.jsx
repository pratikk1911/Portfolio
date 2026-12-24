"use client";

import React, { useEffect, useRef, useState } from "react";

const START = 46; // Thread showing at the top of the page, so the spider can always be grabbed.

/** A spider on a thread that works as a scrollbar: it follows the page, and dragging it scrolls. */
export default function SpiderThread() {
  const track = useRef(null);
  const line = useRef(null);
  const spider = useRef(null);
  const grab = useRef(null);
  const [dragging, setDragging] = useState(false);

  const pageLength = () => document.documentElement.scrollHeight - window.innerHeight;
  const travel = () => track.current.clientHeight - START;

  useEffect(() => {
    let frame = 0;
    const place = () => {
      frame = 0;
      const progress = Math.min(Math.max(window.scrollY / Math.max(pageLength(), 1), 0), 1);
      line.current.style.transform = `translateY(${(progress - 1) * travel()}px)`;
      spider.current.setAttribute("aria-valuenow", Math.round(progress * 100));
    };
    const request = () => { frame ||= requestAnimationFrame(place); };
    place();
    window.addEventListener("scroll", request, { passive: true });
    // The page also changes length when an academic project is opened.
    const observer = new ResizeObserver(request);
    observer.observe(document.body);
    observer.observe(track.current);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", request);
      observer.disconnect();
    };
  }, []);

  const start = (event) => {
    if (event.button) return;
    event.currentTarget.setPointerCapture(event.pointerId);
    grab.current = { y: event.clientY, scroll: window.scrollY };
    setDragging(true);
  };
  const move = (event) => {
    if (!grab.current) return;
    const moved = (event.clientY - grab.current.y) / travel();
    window.scrollTo({ top: grab.current.scroll + moved * pageLength(), behavior: "instant" });
  };
  const stop = () => {
    grab.current = null;
    setDragging(false);
  };

  return <div className="thread" ref={track} data-dragging={dragging}>
    <div className="thread__line" ref={line}>
      {/* Arrow, Page Up/Down, Home and End already scroll the page while this has focus. */}
      <div
        ref={spider}
        className="thread__spider"
        role="scrollbar"
        tabIndex={0}
        aria-label="Scroll the page"
        aria-controls="main"
        aria-orientation="vertical"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={0}
        title="Drag me to scroll"
        onPointerDown={start}
        onPointerMove={move}
        onPointerUp={stop}
        onPointerCancel={stop}
      >
        <svg viewBox="0 0 60 64" width="46" height="49" aria-hidden="true">
          <g className="thread__legs">
            <path d="M26 30Q12 26 8 8M26 33Q8 32 3 22M26 36Q9 40 5 54M27 39Q16 46 16 62"/>
            <path d="M34 30Q48 26 52 8M34 33Q52 32 57 22M34 36Q51 40 55 54M33 39Q44 46 44 62"/>
          </g>
          <ellipse cx="30" cy="22" rx="9.5" ry="12.5"/><circle cx="30" cy="39" r="7"/>
        </svg>
      </div>
    </div>
  </div>;
}
