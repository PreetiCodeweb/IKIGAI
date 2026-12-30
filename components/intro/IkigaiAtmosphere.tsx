"use client";

import { useEffect, useRef } from "react";

type Star = { x: number; y: number; r: number; a: number; tw: number; p: number };
type Petal = {
  x: number;
  y: number;
  s: number;
  rot: number;
  vr: number;
  vx: number;
  vy: number;
  hue: number;
};
type Spark = { x: number; y: number; tx: number; ty: number; r: number; a: number };

type AtmosphereProps = {
  gatherRef: React.MutableRefObject<number>;
  orbitRef: React.MutableRefObject<number>;
  reduced?: boolean;
};

function rand(seed: number) {
  const value = Math.sin(seed * 12.9898) * 43758.5453;
  return value - Math.floor(value);
}

export function IkigaiAtmosphere({ gatherRef, orbitRef, reduced = false }: AtmosphereProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    let frame = 0;
    let width = 0;
    let height = 0;
    let stars: Star[] = [];
    let petals: Petal[] = [];
    let sparks: Spark[] = [];
    const dpr = Math.min(window.devicePixelRatio || 1, 1.6);

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const starCount = width < 720 ? 70 : 120;
      const petalCount = width < 720 ? 12 : 20;
      const sparkCount = width < 720 ? 48 : 86;

      stars = Array.from({ length: starCount }, (_, i) => ({
        x: rand(i + 1) * width,
        y: rand(i + 11) * height,
        r: 0.4 + rand(i + 21) * 1.3,
        a: 0.25 + rand(i + 31) * 0.7,
        tw: 0.6 + rand(i + 41) * 1.8,
        p: rand(i + 51) * Math.PI * 2,
      }));

      petals = Array.from({ length: petalCount }, (_, i) => ({
        x: rand(i + 61) * width,
        y: rand(i + 71) * height,
        s: 6 + rand(i + 81) * 9,
        rot: rand(i + 91) * Math.PI * 2,
        vr: (rand(i + 101) - 0.5) * 0.02,
        vx: 0.12 + rand(i + 111) * 0.28,
        vy: 0.18 + rand(i + 121) * 0.32,
        hue: rand(i + 131),
      }));

      sparks = Array.from({ length: sparkCount }, (_, i) => ({
        x: rand(i + 141) * width,
        y: rand(i + 151) * height,
        tx: width * 0.5 + (rand(i + 161) - 0.5) * 40,
        ty: height * 0.5 + (rand(i + 171) - 0.5) * 40,
        r: 0.7 + rand(i + 181) * 1.5,
        a: 0.35 + rand(i + 191) * 0.55,
      }));
    };

    const drawPetal = (petal: Petal) => {
      ctx.save();
      ctx.translate(petal.x, petal.y);
      ctx.rotate(petal.rot);
      ctx.scale(petal.s / 10, petal.s / 10);
      const fill =
        petal.hue > 0.5
          ? "rgba(242, 201, 216, 0.82)"
          : "rgba(233, 196, 222, 0.78)";
      ctx.fillStyle = fill;
      ctx.beginPath();
      ctx.moveTo(0, -8);
      ctx.bezierCurveTo(6, -6, 7, 2, 0, 8);
      ctx.bezierCurveTo(-7, 2, -6, -6, 0, -8);
      ctx.fill();
      ctx.restore();
    };

    const tick = (time: number) => {
      const t = time * 0.001;
      ctx.clearRect(0, 0, width, height);

      for (const star of stars) {
        const twinkle = reduced ? star.a : star.a * (0.45 + 0.55 * Math.sin(t * star.tw + star.p));
        ctx.beginPath();
        ctx.fillStyle = `rgba(255, 246, 252, ${twinkle})`;
        ctx.arc(star.x, star.y, star.r, 0, Math.PI * 2);
        ctx.fill();
      }

      const gather = gatherRef.current;
      const orbit = orbitRef.current;
      const cx = width * 0.5;
      const cy = height * 0.5;

      for (const spark of sparks) {
        const x = spark.x + (spark.tx - spark.x) * gather;
        const y = spark.y + (spark.ty - spark.y) * gather;
        ctx.beginPath();
        ctx.fillStyle = `rgba(214, 186, 240, ${spark.a * (0.35 + gather * 0.65)})`;
        ctx.arc(x, y, spark.r, 0, Math.PI * 2);
        ctx.fill();
      }

      for (const petal of petals) {
        if (!reduced) {
          if (orbit > 0.02) {
            const angle = petal.rot + t * (0.22 + orbit * 0.18);
            const radius = Math.min(width, height) * (0.2 + (1 - orbit) * 0.16);
            petal.x += (cx + Math.cos(angle) * radius - petal.x) * 0.035;
            petal.y += (cy + Math.sin(angle) * radius * 0.72 - petal.y) * 0.035;
            petal.rot += 0.012;
          } else {
            petal.x += petal.vx;
            petal.y += petal.vy;
            petal.rot += petal.vr;
            if (petal.y > height + 20) petal.y = -16;
            if (petal.x > width + 20) petal.x = -16;
          }
        }
        drawPetal(petal);
      }

      frame = requestAnimationFrame(tick);
    };

    resize();
    window.addEventListener("resize", resize);
    frame = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
    };
  }, [gatherRef, orbitRef, reduced]);

  return <canvas ref={canvasRef} className="ikigai-intro__canvas" aria-hidden="true" />;
}
