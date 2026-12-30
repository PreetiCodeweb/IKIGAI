"use client";

import { useEffect, useRef } from "react";

const EQUATIONS = [
  { text: "∂V/∂t + ½σ²S² ∂²V/∂S² + rS ∂V/∂S − rV = 0", left: "8%", top: "22%" },
  { text: "σ(z) = 1 / (1 + e^(−z))", left: "62%", top: "18%" },
  { text: "L(θ) = ‖y − ŷ‖² + λ‖θ‖²", left: "14%", top: "58%" },
  { text: "dS = μS dt + σS dW", left: "70%", top: "52%" },
  { text: "∇·E = ρ / ε₀", left: "42%", top: "34%" },
  { text: "PINN: û_t + N[û] = 0", left: "48%", top: "72%" },
];

const NODES = [
  [50, 18],
  [28, 32],
  [72, 32],
  [18, 52],
  [50, 48],
  [82, 52],
  [32, 70],
  [68, 70],
  [50, 84],
];

const EDGES = [
  [0, 1],
  [0, 2],
  [1, 3],
  [1, 4],
  [2, 4],
  [2, 5],
  [3, 6],
  [4, 6],
  [4, 7],
  [5, 7],
  [6, 8],
  [7, 8],
  [3, 4],
  [4, 5],
];

export function ResearchDecor({
  reducedMotion,
  scrollY,
}: {
  reducedMotion: boolean;
  scrollY: number;
}) {
  const layerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (reducedMotion) return;
    const onMove = (event: PointerEvent) => {
      const node = layerRef.current;
      if (!node) return;
      const x = (event.clientX / window.innerWidth - 0.5) * 18;
      const y = (event.clientY / window.innerHeight - 0.5) * 12;
      node.style.transform = `translate3d(${x}px, ${y}px, 0)`;
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [reducedMotion]);

  return (
    <div className="research-decor" aria-hidden="true">
      <div className="research-stars" />
      <svg className="research-orbits" viewBox="0 0 1440 900" preserveAspectRatio="none">
        <ellipse cx="980" cy="210" rx="280" ry="78" />
        <ellipse cx="420" cy="520" rx="360" ry="92" />
        <ellipse cx="1100" cy="640" rx="220" ry="64" />
      </svg>

      <div className="research-holo" ref={layerRef}>
        <svg className="research-holo__net" viewBox="0 0 100 100">
          {EDGES.map(([a, b]) => (
            <line
              key={`${a}-${b}`}
              x1={NODES[a][0]}
              y1={NODES[a][1]}
              x2={NODES[b][0]}
              y2={NODES[b][1]}
            />
          ))}
          {NODES.map(([x, y], index) => (
            <circle key={`${x}-${y}`} cx={x} cy={y} r={index % 3 === 0 ? 2.4 : 1.7} />
          ))}
        </svg>
      </div>

      <div className="research-float research-float--crystal" />
      <div className="research-float research-float--atom">
        <span />
        <span />
        <span />
      </div>
      <div className="research-float research-float--cube" />

      {EQUATIONS.map((equation, index) => {
        const reveal = Math.min(1, Math.max(0, (scrollY - index * 70) / 180));
        return (
          <p
            key={equation.text}
            className="research-equation"
            style={{
              left: equation.left,
              top: equation.top,
              opacity: reducedMotion ? 0.42 : 0.12 + reveal * 0.5,
              transform: `translate3d(0, ${(1 - reveal) * 16}px, 0)`,
            }}
          >
            {equation.text}
          </p>
        );
      })}
    </div>
  );
}
