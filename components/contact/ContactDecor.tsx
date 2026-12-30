"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";

const BUTTERFLIES = [
  { size: 54, lag: 0.08, ox: -70, oy: -36, rotate: -18 },
  { size: 38, lag: 0.05, ox: 48, oy: -58, rotate: 22 },
  { size: 46, lag: 0.035, ox: -24, oy: 52, rotate: -8 },
  { size: 30, lag: 0.022, ox: 78, oy: 28, rotate: 14 },
];

export function ContactDecor({ reducedMotion }: { reducedMotion: boolean }) {
  const flies = useRef<(HTMLDivElement | null)[]>([]);
  const pointer = useRef({ x: 0, y: 0 });
  const positions = useRef(BUTTERFLIES.map(() => ({ x: 0, y: 0 })));

  useEffect(() => {
    pointer.current = { x: window.innerWidth * 0.42, y: window.innerHeight * 0.48 };
    positions.current = BUTTERFLIES.map((fly) => ({
      x: pointer.current.x + fly.ox,
      y: pointer.current.y + fly.oy,
    }));

    const onMove = (event: PointerEvent) => {
      pointer.current = { x: event.clientX, y: event.clientY };
    };
    window.addEventListener("pointermove", onMove, { passive: true });

    if (reducedMotion) {
      return () => window.removeEventListener("pointermove", onMove);
    }

    let frame = 0;
    const tick = () => {
      BUTTERFLIES.forEach((fly, index) => {
        const node = flies.current[index];
        const current = positions.current[index];
        const targetX = pointer.current.x + fly.ox;
        const targetY = pointer.current.y + fly.oy;
        current.x += (targetX - current.x) * fly.lag;
        current.y += (targetY - current.y) * fly.lag;
        if (node) {
          node.style.transform = `translate3d(${current.x}px, ${current.y}px, 0) rotate(${fly.rotate}deg)`;
        }
      });
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", onMove);
    };
  }, [reducedMotion]);

  return (
    <div className="contact-decor" aria-hidden="true">
      <div className="contact-stars" />
      <svg className="contact-orbits" viewBox="0 0 1440 900" preserveAspectRatio="none">
        <ellipse cx="1120" cy="168" rx="210" ry="62" />
        <ellipse cx="1120" cy="168" rx="148" ry="44" />
        <ellipse cx="360" cy="620" rx="280" ry="80" />
      </svg>

      <div className="contact-envelope-orbit">
        <Image
          src="/assets/contact-envelope.png"
          alt=""
          width={180}
          height={180}
          className="contact-envelope"
        />
      </div>

      {BUTTERFLIES.map((fly, index) => (
        <div
          key={fly.size}
          className="contact-butterfly"
          ref={(node) => {
            flies.current[index] = node;
          }}
          style={{ width: fly.size, height: fly.size }}
        >
          <Image src="/assets/glow-butterfly.png" alt="" width={fly.size} height={fly.size} />
        </div>
      ))}
    </div>
  );
}
