"use client";

import { useEffect, useRef } from "react";

const PETALS = [
  { left: "7%", top: "16%", delay: "0s", duration: "12s", size: 13 },
  { left: "16%", top: "38%", delay: "1.6s", duration: "14s", size: 10 },
  { left: "24%", top: "11%", delay: "2.4s", duration: "11s", size: 15 },
  { left: "33%", top: "64%", delay: "0.8s", duration: "15s", size: 11 },
  { left: "49%", top: "20%", delay: "3.1s", duration: "13s", size: 9 },
  { left: "61%", top: "54%", delay: "1.9s", duration: "16s", size: 12 },
  { left: "72%", top: "13%", delay: "0.5s", duration: "12.4s", size: 14 },
  { left: "81%", top: "34%", delay: "2.8s", duration: "13.8s", size: 10 },
  { left: "88%", top: "68%", delay: "1.2s", duration: "12.8s", size: 13 },
  { left: "12%", top: "78%", delay: "2.2s", duration: "14.6s", size: 9 },
  { left: "54%", top: "82%", delay: "0.4s", duration: "13.2s", size: 11 },
  { left: "76%", top: "84%", delay: "3.4s", duration: "15.2s", size: 12 },
];

export function AboutDecor({
  reducedMotion,
  scrollY,
}: {
  reducedMotion: boolean;
  scrollY: number;
}) {
  const petalsRef = useRef<HTMLDivElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (reducedMotion) return;

    const onMove = (event: PointerEvent) => {
      const x = (event.clientX / window.innerWidth - 0.5) * 2;
      const y = (event.clientY / window.innerHeight - 0.5) * 2;
      if (petalsRef.current) {
        petalsRef.current.style.transform = `translate3d(${x * 18}px, ${y * -14}px, 0)`;
      }
      if (glowRef.current) {
        glowRef.current.style.transform = `translate3d(${x * -10}px, ${y * 8}px, 0)`;
      }
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [reducedMotion]);

  const drift = reducedMotion ? 0 : Math.min(scrollY, 640);

  return (
    <div className="about-decor" aria-hidden="true">
      <div
        ref={glowRef}
        className="about-glow"
        style={{ transform: `translate3d(0, ${drift * -0.08}px, 0)` }}
      />
      <div
        ref={petalsRef}
        className="about-petals"
        style={{ transform: `translate3d(0, ${drift * 0.18}px, 0)` }}
      >
        {PETALS.map((petal, index) => (
          <span
            key={index}
            className="about-petal"
            style={{
              left: petal.left,
              top: petal.top,
              width: petal.size,
              height: petal.size * 0.62,
              animationDelay: petal.delay,
              animationDuration: petal.duration,
            }}
          />
        ))}
      </div>
    </div>
  );
}
