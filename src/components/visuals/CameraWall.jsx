"use client";

import React, { useRef } from "react";
import { useLoop } from "../../hooks/useLoop";

const START = 9 * 60;
const clock = (minutes) =>
  `${String(Math.floor(minutes / 60)).padStart(2, "0")}:${String(Math.floor(minutes % 60)).padStart(2, "0")}`;
const lighting = (minutes) => {
  const hour = minutes / 60;
  return {
    "--day": Math.min(Math.max(Math.sin(((hour - 6) / 12) * Math.PI) * 1.5, 0), 1).toFixed(3),
    "--sun": Math.min(Math.max((hour - 12) / 6, -1), 1).toFixed(3),
    "--traffic": ((minutes * 1.7) % 240).toFixed(1),
  };
};
const offline = (minutes) => minutes > 13 * 60 && minutes < 16.5 * 60;

export default function CameraWall() {
  const root = useRef(null);
  const slider = useRef(null);
  const minutes = useRef(START);
  const heldUntil = useRef(0);

  const show = (value) => {
    minutes.current = value;
    Object.entries(lighting(value)).forEach(([key, v]) => root.current.style.setProperty(key, v));
    root.current.querySelector("output").textContent = clock(value);
    root.current.toggleAttribute("data-offline", offline(value));
    root.current.toggleAttribute("data-truck", value > 10 * 60 && value < 15 * 60);
    slider.current.setAttribute("aria-valuetext", clock(value));
  };

  useLoop(root, (_, delta) => {
    if (performance.now() < heldUntil.current) return;
    const next = (minutes.current + delta * 55) % 1440;
    show(next);
    slider.current.value = next;
  });

  return <div className="visual cameras" ref={root} style={lighting(START)}>
    <div className="cameras__grid" role="img" aria-label="Four camera views whose light and shadows change with the time of day">
      <svg viewBox="0 0 200 130" preserveAspectRatio="xMidYMid slice">
        <rect className="cam-ground" width="200" height="130"/>
        <path className="cam-mark" d="M30 0V52M70 0V52M110 0V52M150 0V52M30 130V88M70 130V88M110 130V88M150 130V88"/>
        {[[50, 26], [130, 26], [90, 108], [170, 108]].map(([x, y]) => <g key={x} transform={`translate(${x} ${y})`}>
          <rect className="cam-shadow" x="-12" y="-19" width="24" height="38" rx="6"/>
          <rect className="cam-car" x="-12" y="-19" width="24" height="38" rx="6"/>
          <rect className="cam-glass" x="-8" y="-9" width="16" height="7" rx="2"/>
        </g>)}
      </svg>
      <svg viewBox="0 0 200 130" preserveAspectRatio="xMidYMid slice">
        <rect className="cam-grass" width="200" height="130"/>
        <path className="cam-road" d="M0 78H200V118H0Z"/>
        <path className="cam-mark" strokeDasharray="14 12" d="M0 98H200"/>
        {[36, 104, 168].map((x) => <g key={x} transform={`translate(${x} 38)`}>
          <circle className="cam-shadow" r="18"/><circle className="cam-tree" r="18"/>
        </g>)}
        <g className="cam-traffic"><rect className="cam-car" x="-36" y="82" width="34" height="13" rx="5"/><path className="cam-beam" d="M-2 84L38 76V102L-2 93Z"/></g>
      </svg>
      <svg viewBox="0 0 200 130" preserveAspectRatio="xMidYMid slice">
        <rect className="cam-ground" width="200" height="130"/>
        <path className="cam-building" d="M0 0H200V44H0Z"/>
        <path className="cam-door" d="M26 14H78V44H26ZM114 14H166V44H114Z"/>
        <g className="cam-truck"><rect className="cam-shadow" x="28" y="44" width="48" height="68" rx="4"/><rect className="cam-trailer" x="28" y="44" width="48" height="56" rx="3"/><rect className="cam-car" x="32" y="102" width="40" height="16" rx="5"/></g>
      </svg>
      <svg viewBox="0 0 200 130" preserveAspectRatio="xMidYMid slice">
        <rect className="cam-ground" width="200" height="130"/>
        <path className="cam-building" d="M0 0H62V130H0ZM138 0H200V130H138Z"/>
        <g><rect className="cam-shadow" x="56" y="60" width="88" height="8"/><rect className="cam-gate" x="56" y="60" width="88" height="8" rx="2"/></g>
        <path className="cam-lost" d="M0 0H200V130H0Z"/>
        <text className="cam-ticket" x="100" y="60">No image</text>
        <text className="cam-ticket" x="100" y="82">Ticket raised</text>
      </svg>
    </div>
    <div className="cameras__time">
      <label htmlFor="camera-time">Time-lapse</label>
      <input
        ref={slider}
        id="camera-time"
        type="range"
        min="0"
        max="1439"
        defaultValue={START}
        aria-valuetext={clock(START)}
        onInput={(event) => {
          heldUntil.current = performance.now() + 5000;
          show(Number(event.currentTarget.value));
        }}
      />
      <output htmlFor="camera-time">{clock(START)}</output>
    </div>
  </div>;
}
