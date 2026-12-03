// src/components/TornEdge.tsx
// Soft, organic torn-paper edge (SVG). Deterministic, so it is identical on server and client.
// Use inside any `position: relative` section. `position="bottom"` puts paper BELOW the tear,
// `position="top"` puts paper ABOVE it (flipped).
import React from "react";

export function makeSoftTear(
  seed: number,
  base = 62,
  W = 1440,
  H = 100,
): { fill: string; edge: string } {
  const modulus = 2147483647;
  let s = ((Math.trunc(seed) % modulus) + modulus) % modulus;
  if (s === 0) s = 1;
  const rnd = () => {
    s = (s * 16807) % modulus;
    return (s - 1) / 2147483646;
  };
  const ph = [rnd() * 6.28, rnd() * 6.28, rnd() * 6.28, rnd() * 6.28];
  const bumps = Array.from({ length: 14 }, () => ({
    c: rnd() * W,
    w: 18 + rnd() * 80,
    h: (rnd() - 0.5) * 2 * (8 + rnd() * 18),
  }));

  const pts: Array<[number, number]> = [];
  for (let x = 0; x <= W; x += 5 + rnd() * 8) {
    let y =
      base +
      9 * Math.sin(x * 0.011 + ph[0]) +
      6 * Math.sin(x * 0.027 + ph[1]) +
      3.5 * Math.sin(x * 0.063 + ph[2]) +
      2 * Math.sin(x * 0.19 + ph[3]) +
      (rnd() - 0.5) * 7;
    for (const b of bumps) y += b.h * Math.exp(-(((x - b.c) / b.w) ** 2));
    pts.push([x, Math.max(6, Math.min(H - 4, y))]);
  }

  const f = (n: number) => n.toFixed(1);
  let edge = `M${f(pts[0][0])},${f(pts[0][1])}`;
  for (let i = 1; i < pts.length - 1; i++) {
    const mx = (pts[i][0] + pts[i + 1][0]) / 2;
    const my = (pts[i][1] + pts[i + 1][1]) / 2;
    edge += ` Q${f(pts[i][0])},${f(pts[i][1])} ${f(mx)},${f(my)}`;
  }
  const last = pts[pts.length - 1];
  edge += ` L${f(last[0])},${f(last[1])}`;
  const fill = `M0,${H} L${edge.slice(1)} L${W},${H} Z`;
  return { fill, edge };
}

type TornEdgeProps = {
  /** unique per instance (used for the SVG filter id) */
  id: string;
  seed?: number;
  position?: "top" | "bottom";
  /** colour of the paper that is "torn away" (normally the page background) */
  paper?: string;
  /** shadow strength 0..1 */
  shadow?: number;
};

export function TornEdge({
  id,
  seed = 11,
  position = "bottom",
  paper = "var(--color-surface, var(--color-bg))",
  shadow = 0.3,
}: TornEdgeProps) {
  const tear = React.useMemo(() => makeSoftTear(seed), [seed]);
  const isTop = position === "top";
  const safeShadow = Math.max(0, Math.min(1, shadow));
  const filterId = `tear-rough-${id.replace(/[^a-zA-Z0-9_-]/g, "-") || "edge"}`;
  const shadowDirection = isTop ? 1 : -1;

  return (
    <svg
      viewBox="0 0 1440 100"
      preserveAspectRatio="none"
      aria-hidden="true"
      style={{
        position: "absolute",
        left: 0,
        right: 0,
        [isTop ? "top" : "bottom"]: -1,
        width: "100%",
        height: "clamp(40px, 6vw, 84px)",
        zIndex: 5,
        pointerEvents: "none",
        display: "block",
        transform: isTop ? "scaleY(-1)" : undefined,
        filter: `drop-shadow(0 ${shadowDirection * 2}px 5px rgba(40, 10, 15, ${safeShadow})) drop-shadow(0 ${shadowDirection * 6}px 14px rgba(40, 10, 15, ${safeShadow * 0.45}))`,
      }}
    >
      <defs>
        <filter id={filterId} x="-2%" y="-30%" width="104%" height="160%">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.045 0.11"
            numOctaves="3"
            seed={seed % 50}
            result="n"
          />
          <feDisplacementMap
            in="SourceGraphic"
            in2="n"
            scale="9"
            xChannelSelector="R"
            yChannelSelector="G"
          />
        </filter>
      </defs>
      <g filter={`url(#${filterId})`}>
        {/* pale exposed-fibre rim along the tear */}
        <path
          d={tear.edge}
          fill="none"
          stroke="var(--color-surface)"
          strokeOpacity="0.85"
          strokeWidth="5"
          strokeLinejoin="round"
          vectorEffect="non-scaling-stroke"
        />
        <path
          d={tear.edge}
          fill="none"
          stroke="var(--color-surface)"
          strokeOpacity="0.7"
          strokeWidth="2"
          strokeDasharray="16 6 4 11"
          transform="translate(0 -3)"
          vectorEffect="non-scaling-stroke"
        />
        <path d={tear.fill} fill={paper} />
      </g>
    </svg>
  );
}

export default TornEdge;
