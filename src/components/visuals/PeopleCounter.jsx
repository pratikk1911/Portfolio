"use client";

import React, { useRef } from "react";
import { useLoop } from "../../hooks/useLoop";

// A doorway seen from above. Walkers crossing the dashed line are counted, like the real devices do.
const LINE = 200;
const SPAN = 480;
const walkers = [
  { x: 170, speed: 62, start: 40, dir: -1 },
  { x: 224, speed: 50, start: 250, dir: 1 },
  { x: 262, speed: 74, start: 330, dir: -1, pair: true },
  { x: 330, speed: 56, start: 120, dir: 1 },
  { x: 372, speed: 66, start: 210, dir: -1 },
  { x: 196, speed: 58, start: 400, dir: -1 },
  { x: 346, speed: 48, start: 20, dir: -1, pair: true },
];
const place = ({ x, start, dir }, travelled = 0) => {
  const distance = (start + travelled) % SPAN;
  return [x, dir < 0 ? 440 - distance : distance - 40];
};

export default function PeopleCounter() {
  const root = useRef(null);
  const counts = useRef({ in: 0, out: 0, groups: 0 });
  const last = useRef([]);

  useLoop(root, (time) => {
    const nodes = root.current.querySelectorAll("[data-walker]");
    walkers.forEach((walker, index) => {
      const [x, y] = place(walker, time * walker.speed);
      const sway = Math.sin(time * 1.6 + index * 2) * 7;
      nodes[index].setAttribute("transform", `translate(${x + sway} ${y})`);

      const before = last.current[index];
      last.current[index] = y;
      const crossed = before !== undefined && Math.abs(before - y) < 60 && (before - LINE) * (y - LINE) < 0;
      if (!crossed) return;
      const tally = counts.current;
      tally[walker.dir < 0 ? "in" : "out"] += walker.pair ? 2 : 1;
      if (walker.pair) tally.groups += 1;
      Object.entries(tally).forEach(([key, value]) => {
        root.current.querySelector(`[data-count=${key}]`).textContent = value;
      });
      root.current.querySelector("[data-line]").animate(
        [{ strokeWidth: "9px" }, { strokeWidth: "3px" }],
        { duration: 450, easing: "ease-out" },
      );
    });
  });

  return <div className="visual people" ref={root}>
    <svg viewBox="0 0 540 400" role="img" aria-label="Doorway seen from above, with people being counted as they cross a line">
      <path className="people__wall" d={`M0 ${LINE}H120M420 ${LINE}H540`}/>
      <path className="people__line" data-line d={`M128 ${LINE}H412`}/>
      {walkers.map((walker) => <g key={walker.x} data-walker transform={`translate(${place(walker).join(" ")})`}>
        {walker.pair && <rect className="people__group" x="-30" y="-24" width="92" height="48" rx="24"/>}
        <g className={walker.dir < 0 ? "people__in" : "people__out"}>
          <ellipse rx="20" ry="11"/><circle r="9"/>
          {walker.pair && <><ellipse cx="32" rx="20" ry="11"/><circle cx="32" r="9"/></>}
        </g>
      </g>)}
    </svg>
    <dl className="people__counts">
      <div><dt>In</dt><dd data-count="in">0</dd></div>
      <div><dt>Out</dt><dd data-count="out">0</dd></div>
      <div><dt>Groups</dt><dd data-count="groups">0</dd></div>
    </dl>
  </div>;
}
