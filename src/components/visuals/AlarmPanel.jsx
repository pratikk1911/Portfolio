"use client";

import React, { useEffect, useRef, useState } from "react";
import { prefersReducedMotion, useInView } from "../../hooks/useLoop";

const zones = [
  { name: "Entrance", x: 20, y: 20, w: 190, h: 150 },
  { name: "Stock room", x: 210, y: 20, w: 150, h: 150 },
  { name: "Office", x: 360, y: 20, w: 160, h: 150 },
  { name: "Shop floor", x: 20, y: 170, w: 340, h: 150 },
  { name: "Back door", x: 360, y: 170, w: 160, h: 150 },
];
const order = [1, 4, 0, 2, 3];
const next = { armed: "alert", alert: "acknowledged", acknowledged: "armed" };
const wait = { armed: 2600, alert: 5200, acknowledged: 2800 };
const action = { armed: "Trigger alert", alert: "Acknowledge", acknowledged: "Reset panel" };

export default function AlarmPanel() {
  const root = useRef(null);
  const inView = useInView(root);
  const [{ status, turn }, setPanel] = useState({ status: "armed", turn: 0 });
  const [manual, setManual] = useState(false);
  const zone = zones[order[turn % order.length]];

  const advance = () => setPanel((panel) => ({
    status: next[panel.status],
    turn: panel.status === "acknowledged" ? panel.turn + 1 : panel.turn,
  }));

  // Plays by itself until someone presses the button, then waits for them.
  useEffect(() => {
    if (!inView || manual || prefersReducedMotion()) return;
    const timer = setTimeout(advance, wait[status]);
    return () => clearTimeout(timer);
  }, [inView, manual, status, turn]);

  const message = {
    armed: "All zones armed",
    alert: `Intrusion: ${zone.name}`,
    acknowledged: `Acknowledged: ${zone.name}`,
  }[status];

  return <div className="visual alarm" data-status={status} ref={root}>
    <svg viewBox="0 0 540 340" role="img" aria-label="Floor plan of a protected site with five alarm zones">
      {zones.map(({ name, x, y, w, h }) => <g key={name} className={name === zone.name && status !== "armed" ? "alarm__zone is-hit" : "alarm__zone"}>
        <rect x={x} y={y} width={w} height={h}/>
        <text x={x + 16} y={y + 30}>{name}</text>
        <circle className="alarm__ring" cx={x + w / 2} cy={y + h / 2 + 12} r="12"/>
        <circle className="alarm__sensor" cx={x + w / 2} cy={y + h / 2 + 12} r="7"/>
      </g>)}
    </svg>
    <div className="alarm__bar">
      <p><b>{message}</b><span>{status === "alert" ? "SMS and email sent" : status === "acknowledged" ? "Ready to reset" : "Listening for events"}</span></p>
      <button type="button" className="button button--signal" onClick={() => { setManual(true); advance(); }}>{action[status]}</button>
    </div>
  </div>;
}
