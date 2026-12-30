"use client";

import { useId } from "react";

const RINGS = [
  { cx: 320, cy: 208, rx: 292, ry: 86, rot: -16 },
  { cx: 318, cy: 220, rx: 308, ry: 104, rot: 11 },
  { cx: 322, cy: 202, rx: 258, ry: 72, rot: -4 },
] as const;

const DOTS = [
  { cx: 52, cy: 186, r: 3.1 },
  { cx: 578, cy: 246, r: 2.6 },
  { cx: 518, cy: 136, r: 2.2 },
] as const;

function RingSet({ filterId }: { filterId: string }) {
  return (
    <>
      <g className="projects-orbits__glow" filter={`url(#${filterId})`}>
        {RINGS.map((ring) => (
          <ellipse
            key={`glow-${ring.rot}`}
            cx={ring.cx}
            cy={ring.cy}
            rx={ring.rx}
            ry={ring.ry}
            transform={`rotate(${ring.rot} ${ring.cx} ${ring.cy})`}
          />
        ))}
      </g>
      <g className="projects-orbits__core">
        {RINGS.map((ring) => (
          <ellipse
            key={`core-${ring.rot}`}
            cx={ring.cx}
            cy={ring.cy}
            rx={ring.rx}
            ry={ring.ry}
            transform={`rotate(${ring.rot} ${ring.cx} ${ring.cy})`}
          />
        ))}
      </g>
      {DOTS.map((dot) => (
        <circle key={`${dot.cx}-${dot.cy}`} cx={dot.cx} cy={dot.cy} r={dot.r} />
      ))}
    </>
  );
}

export function OrbitRings({
  tone = "violet",
}: {
  tone?: "violet" | "lilac" | "blue";
  reducedMotion?: boolean;
}) {
  const uid = useId().replace(/:/g, "");
  const glowId = `orbit-glow-${uid}`;
  const frontId = `orbit-front-${uid}`;

  return (
    <>
      <svg
        className={`projects-orbits projects-orbits--back projects-orbits--${tone}`}
        viewBox="0 0 640 420"
        aria-hidden="true"
      >
        <defs>
          <filter id={glowId} x="-20%" y="-40%" width="140%" height="180%">
            <feGaussianBlur stdDeviation="1.6" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>
        <RingSet filterId={glowId} />
      </svg>
      <svg
        className={`projects-orbits projects-orbits--front projects-orbits--${tone}`}
        viewBox="0 0 640 420"
        aria-hidden="true"
      >
        <defs>
          <filter id={frontId} x="-20%" y="-40%" width="140%" height="180%">
            <feGaussianBlur stdDeviation="1.6" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>
        <RingSet filterId={frontId} />
      </svg>
    </>
  );
}
