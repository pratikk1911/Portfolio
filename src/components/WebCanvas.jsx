"use client";

import React, { useEffect, useRef } from "react";
import { prefersReducedMotion, useLoop } from "../hooks/useLoop";

const SPOKES = 26;
const RINGS = 13;
// Fixed irregularity, so the web looks spun rather than plotted.
const jitter = (n) => (Math.sin(n * 127.1) * 43758.5453) % 1;
// Position of the watch on the wrist, as a fraction of the portrait.
const WRIST = { x: 0.54, y: 0.352 };

function spin(w, h, center) {
  const size = Math.max(
    Math.hypot(center.x, center.y), Math.hypot(w - center.x, center.y),
    Math.hypot(center.x, h - center.y), Math.hypot(w - center.x, h - center.y),
  ) * 1.12;
  const nodes = [];
  for (let s = 0; s < SPOKES; s++) {
    const angle = ((s + jitter(s + 1) * 0.3) / SPOKES) * Math.PI * 2;
    for (let r = 1; r <= RINGS; r++) {
      const distance = size * ((r + jitter(s * 31 + r) * 0.16) / RINGS) ** 1.45;
      const x = center.x + Math.cos(angle) * distance;
      const y = center.y + Math.sin(angle) * distance;
      nodes.push({ homeX: x, homeY: y, x, y, vx: 0, vy: 0 });
    }
  }
  return nodes;
}

/** A web that reacts to the cursor. With `shoot`, clicking the parent fires a line from the figure's wrist. */
export default function WebCanvas({ anchor, shoot = false }) {
  const backRef = useRef(null);
  const frontRef = useRef(null);
  const scene = useRef(null);

  const draw = (time, delta) => {
    const s = scene.current;
    if (!s?.nodes) return;
    const { ctx, front, w, h, nodes, center, pointer, shots } = s;
    const grown = 1 - (1 - Math.min(time / 1.5, 1)) ** 3;
    const visible = grown * RINGS;

    nodes.forEach((node) => {
      let fx = (node.homeX - node.x) * 95;
      let fy = (node.homeY - node.y) * 95;
      if (pointer.on) {
        const dx = pointer.x - node.x;
        const dy = pointer.y - node.y;
        const pull = Math.exp(-(dx * dx + dy * dy) / 17000) * 48;
        fx += dx * pull;
        fy += dy * pull;
      }
      node.vx = (node.vx + fx * delta) * Math.exp(-delta * 3.6);
      node.vy = (node.vy + fy * delta) * Math.exp(-delta * 3.6);
      node.x += node.vx * delta;
      node.y += node.vy * delta;
    });

    ctx.clearRect(0, 0, w, h);
    ctx.strokeStyle = s.ink;
    ctx.lineCap = "round";
    const at = (spoke, ring) => (ring === 0 ? center : nodes[(spoke % SPOKES) * RINGS + ring - 1]);
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    for (let k = 0; k < SPOKES; k++) {
      ctx.moveTo(center.x, center.y);
      for (let r = 1; r <= visible; r++) ctx.lineTo(at(k, r).x, at(k, r).y);
    }
    ctx.stroke();
    ctx.lineWidth = 1.7;
    ctx.beginPath();
    for (let r = 1; r <= visible; r++) {
      for (let k = 0; k < SPOKES; k++) {
        const a = at(k, r);
        const b = at(k + 1, r);
        const mx = (a.x + b.x) / 2;
        const my = (a.y + b.y) / 2;
        ctx.moveTo(a.x, a.y);
        ctx.quadraticCurveTo(mx + (center.x - mx) * 0.13, my + (center.y - my) * 0.13, b.x, b.y);
      }
    }
    ctx.stroke();

    if (!front) return;
    if (time > 1.5 && s.greet) {
      s.greet();
      s.greet = null;
    }
    if (!shots.length) return;
    front.clearRect(0, 0, w, h);
    front.strokeStyle = "#ffffff";
    front.lineCap = "round";
    s.shots = shots.filter((shot) => time - shot.born < 2.6);
    s.shots.forEach(({ born, to, seed }) => {
      const age = time - born;
      const flight = Math.min(age / 0.17, 1);
      const from = s.wrist;
      const tipX = from.x + (to.x - from.x) * flight;
      const tipY = from.y + (to.y - from.y) * flight;
      const length = Math.hypot(tipX - from.x, tipY - from.y) || 1;
      const nx = -(tipY - from.y) / length;
      const ny = (tipX - from.x) / length;
      const slack = Math.max(age - 1.5, 0) ** 2 * 160;
      front.globalAlpha = Math.min(1, Math.max(0, (2.6 - age) / 0.8));

      // Two strands twisting around each other, settling as the line goes taut.
      const swing = 13 * Math.exp(-age * 5) + 2.2;
      [0, Math.PI].forEach((offset) => {
        front.lineWidth = 2.6;
        front.beginPath();
        for (let i = 0; i <= 40; i++) {
          const t = i / 40;
          const twist = Math.sin(t * Math.PI * 9 + offset + age * 9) * swing * Math.sin(t * Math.PI);
          front.lineTo(
            from.x + (tipX - from.x) * t + nx * twist,
            from.y + (tipY - from.y) * t + ny * twist + Math.sin(t * Math.PI) * slack,
          );
        }
        front.stroke();
      });

      if (flight < 1) return;
      const open = 1 - Math.exp(-(age - 0.17) * 16);
      const arms = Array.from({ length: 9 }, (_, i) => {
        const angle = ((i + jitter(seed + i) * 0.5) / 9) * Math.PI * 2;
        const reach = (46 + jitter(seed * 3 + i) * 20) * open;
        return [Math.cos(angle) * reach, Math.sin(angle) * reach];
      });
      front.lineWidth = 2.8;
      front.beginPath();
      arms.forEach(([x, y]) => { front.moveTo(to.x, to.y); front.lineTo(to.x + x, to.y + y); });
      [0.38, 0.7].forEach((ring) => arms.forEach(([x, y], i) => {
        const [x2, y2] = arms[(i + 1) % arms.length];
        front.moveTo(to.x + x * ring, to.y + y * ring);
        front.quadraticCurveTo(to.x + (x + x2) * ring * 0.36, to.y + (y + y2) * ring * 0.36, to.x + x2 * ring, to.y + y2 * ring);
      }));
      front.stroke();
    });
    front.globalAlpha = 1;
  };

  const now = useRef(0);
  useLoop(backRef, (time, delta) => { now.current = time; draw(time, delta); });

  useEffect(() => {
    const host = backRef.current.parentElement;
    const s = scene.current = {
      host,
      ctx: backRef.current.getContext("2d"),
      front: frontRef.current?.getContext("2d"),
      color: getComputedStyle(host).getPropertyValue("--web").trim(),
      pointer: { x: 0, y: 0, on: false },
      shots: [],
    };
    const reduced = prefersReducedMotion();

    const layout = () => {
      const w = host.clientWidth;
      const h = host.clientHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      [backRef.current, frontRef.current].filter(Boolean).forEach((canvas) => {
        canvas.width = w * dpr;
        canvas.height = h * dpr;
        canvas.getContext("2d").setTransform(dpr, 0, 0, dpr, 0, 0);
      });
      const origin = host.getBoundingClientRect();
      const figure = host.querySelector("[data-figure] img");
      if (anchor === "figure" && figure) {
        const box = figure.getBoundingClientRect();
        // offsetTop ignores the entrance animation, which getBoundingClientRect would include.
        const top = figure.offsetParent.getBoundingClientRect().top - origin.top + figure.offsetTop;
        s.center = { x: box.left - origin.left + box.width * 0.47, y: top + box.height * 0.13 };
        s.wrist = { x: box.left - origin.left + box.width * WRIST.x, y: top + box.height * WRIST.y };
      } else {
        s.center = { x: w * 0.93, y: h * 0.1 };
      }
      s.w = w;
      s.h = h;
      s.nodes = spin(w, h, s.center);
      // Behind the hero text the web is fainter. Done in the ink, as a CSS mask is slow to animate.
      s.ink = s.color;
      if (anchor === "figure") {
        s.ink = s.ctx.createLinearGradient(w * 0.36, 0, w * 0.58, 0);
        s.ink.addColorStop(0, `${s.color.slice(0, 7)}46`);
        s.ink.addColorStop(1, s.color);
      }
      if (reduced) draw(10, 0);
    };
    const observer = new ResizeObserver(layout);
    observer.observe(host);

    const local = (event) => {
      const origin = host.getBoundingClientRect();
      return { x: event.clientX - origin.left, y: event.clientY - origin.top };
    };
    const move = (event) => {
      if (event.pointerType !== "touch") Object.assign(s.pointer, local(event), { on: true });
    };
    const leave = () => { s.pointer.on = false; };
    const fire = (to) => {
      if (!s.nodes) return;
      s.shots = [...s.shots.slice(-5), { to, born: now.current, seed: now.current * 10 }];
      // The impact shakes the big web too.
      s.nodes.forEach((node) => {
        const dx = node.x - to.x;
        const dy = node.y - to.y;
        const force = Math.exp(-(dx * dx + dy * dy) / 30000) * 420;
        const distance = Math.hypot(dx, dy) || 1;
        node.vx += (dx / distance) * force;
        node.vy += (dy / distance) * force;
      });
    };
    const click = (event) => {
      if (!event.target.closest("a, button") && window.getSelection()?.isCollapsed !== false) fire(local(event));
    };

    host.addEventListener("pointermove", move);
    host.addEventListener("pointerleave", leave);
    if (shoot && !reduced) {
      host.addEventListener("click", click);
      // Fired by the drawing loop, so it waits until the page is laid out and actually visible.
      s.greet = () => fire(s.w < 860
        ? { x: s.w * 0.86, y: s.center.y }
        : { x: s.w * 0.95, y: s.center.y * 0.55 });
    }
    return () => {
      observer.disconnect();
      host.removeEventListener("pointermove", move);
      host.removeEventListener("pointerleave", leave);
      host.removeEventListener("click", click);
    };
  }, [anchor, shoot]);

  return <>
    <canvas ref={backRef} className="web" aria-hidden="true"/>
    {shoot && <canvas ref={frontRef} className="web web--front" aria-hidden="true"/>}
  </>;
}
