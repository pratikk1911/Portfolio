"use client";

import React, { useEffect, useRef } from "react";
import { prefersReducedMotion, useLoop } from "../hooks/useLoop";

const SPOKES = 26;
const RINGS = 13;
// Fixed irregularity, so the web looks spun rather than plotted.
const jitter = (n) => (Math.sin(n * 127.1) * 43758.5453) % 1;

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

/** One web, fixed behind the whole page. It bends towards the cursor and rests when nothing moves. */
export default function WebCanvas() {
  const canvasRef = useRef(null);
  const scene = useRef(null);

  const draw = (time, delta) => {
    const s = scene.current;
    if (!s?.nodes) return;
    const { ctx, w, h, nodes, center, pointer } = s;
    const visible = (1 - (1 - Math.min(time / 1.5, 1)) ** 3) * RINGS;

    let motion = 0;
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
      motion = Math.max(motion, Math.abs(node.vx) + Math.abs(node.vy));
    });
    // Nothing has visibly moved since the last drawing, so keep it.
    if (s.drawn && time > 1.6 && motion < 1.5) return;
    s.drawn = true;

    ctx.clearRect(0, 0, w, h);
    ctx.strokeStyle = s.color;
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
  };

  useLoop(canvasRef, draw);

  useEffect(() => {
    const canvas = canvasRef.current;
    const s = scene.current = {
      ctx: canvas.getContext("2d"),
      color: getComputedStyle(canvas).getPropertyValue("--web").trim(),
      pointer: { x: 0, y: 0, on: false },
    };

    const layout = () => {
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      s.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      // Spun around the portrait's face where the layout has it beside the text.
      const figure = document.querySelector("[data-figure] img");
      const frame = figure?.offsetParent.getBoundingClientRect();
      s.center = figure && w > 860
        ? {
          x: frame.left + frame.width / 2 - figure.offsetWidth * 0.03,
          y: frame.top + window.scrollY + figure.offsetTop + figure.offsetHeight * 0.13,
        }
        : { x: w * 0.82, y: h * 0.2 };
      Object.assign(s, { w, h, nodes: spin(w, h, s.center), drawn: false });
      if (prefersReducedMotion()) draw(10, 0);
    };
    const observer = new ResizeObserver(layout);
    observer.observe(canvas);

    const move = (event) => {
      if (event.pointerType !== "touch") Object.assign(s.pointer, { x: event.clientX, y: event.clientY, on: true });
    };
    const leave = () => { s.pointer.on = false; };
    window.addEventListener("pointermove", move);
    document.documentElement.addEventListener("pointerleave", leave);
    return () => {
      observer.disconnect();
      window.removeEventListener("pointermove", move);
      document.documentElement.removeEventListener("pointerleave", leave);
    };
  }, []);

  return <canvas ref={canvasRef} className="web" aria-hidden="true"/>;
}
