import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

export const alt = "Pratik Kulkarni, Senior Full-Stack Developer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpenGraphImage() {
  const portrait = await readFile(join(process.cwd(), "public/images/pratik-avatar-portrait.png"), "base64");
  const center = { x: 900, y: 190 };
  const spokes = Array.from({ length: 22 }, (_, i) => (i / 22) * Math.PI * 2);
  const point = (angle, radius) => `${(center.x + Math.cos(angle) * radius).toFixed(1)} ${(center.y + Math.sin(angle) * radius).toFixed(1)}`;
  const web = spokes.map((angle, i) => {
    const next = spokes[(i + 1) % spokes.length] + (i === spokes.length - 1 ? Math.PI * 2 : 0);
    const threads = [60, 120, 190, 275, 375, 495, 635, 800, 990].map((r) => `M${point(angle, r)}Q${point((angle + next) / 2, r * 0.87)} ${point(next, r)}`);
    return `M${point(angle, 0)}L${point(angle, 1100)}${threads.join("")}`;
  }).join("");

  return new ImageResponse(
    <div style={{ display: "flex", width: "100%", height: "100%", background: "#08080d", color: "#ffffff", position: "relative" }}>
      <svg width="1200" height="630" viewBox="0 0 1200 630" style={{ position: "absolute", top: 0, left: 0 }}>
        <path d={web} fill="none" stroke="#a80f28" strokeWidth="3"/>
      </svg>
      <div style={{ display: "flex", flexDirection: "column", padding: "76px 72px" }}>
        <div style={{ display: "flex", flexDirection: "column", fontSize: 92, lineHeight: 1.02, letterSpacing: -4 }}>
          <span>Pratik</span><span>Kulkarni</span>
        </div>
        <div style={{ marginTop: 28, fontSize: 36, color: "#cfd1de" }}>Senior Full-Stack Developer</div>
      </div>
      <img alt="" src={`data:image/png;base64,${portrait}`} width={420} height={912} style={{ position: "absolute", right: 60, top: 28 }}/>
    </div>,
    size,
  );
}
