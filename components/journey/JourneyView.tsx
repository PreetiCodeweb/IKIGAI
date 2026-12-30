"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { JourneyDecor } from "@/components/journey/JourneyDecor";
import { useWorld } from "@/components/three/WorldProvider";
import { journeyChapters } from "@/lib/data/journey";
import { cn } from "@/lib/utils/cn";

type Point = { x: number; y: number };

function clamp(value: number, min = 0, max = 1) {
  return Math.min(max, Math.max(min, value));
}

function buildPath(points: Point[]) {
  if (points.length < 2) return "";
  let d = `M ${points[0].x} ${points[0].y}`;
  for (let i = 0; i < points.length - 1; i += 1) {
    const from = points[i];
    const to = points[i + 1];
    const dx = to.x - from.x;
    const dy = to.y - from.y;
    const swing = (i % 2 === 0 ? 1 : -1) * Math.max(90, Math.min(210, Math.abs(dx) * 0.38 + 70));
    const c1x = from.x + dx * 0.28 + swing;
    const c1y = from.y + dy * 0.18;
    const c2x = to.x - dx * 0.28 + swing;
    const c2y = to.y - dy * 0.18;
    d += ` C ${c1x} ${c1y}, ${c2x} ${c2y}, ${to.x} ${to.y}`;
  }
  return d;
}

export function JourneyView() {
  const { reducedMotion } = useWorld();
  const sceneRef = useRef<HTMLDivElement>(null);
  const nodeRefs = useRef<Array<HTMLSpanElement | null>>([]);
  const pathRef = useRef<SVGPathElement>(null);
  const glowRef = useRef<SVGPathElement>(null);
  const haloRef = useRef<SVGPathElement>(null);
  const [pathD, setPathD] = useState("");
  const [pathLength, setPathLength] = useState(0);
  const [sceneSize, setSceneSize] = useState({ width: 1, height: 1 });
  const [progress, setProgress] = useState(reducedMotion ? 1 : 0);
  const [activeIndex, setActiveIndex] = useState(0);
  const [visible, setVisible] = useState<boolean[]>(() => journeyChapters.map(() => reducedMotion));
  const [openId, setOpenId] = useState<string | null>(null);
  const [hintVisible, setHintVisible] = useState(true);
  const shownProgress = reducedMotion ? 1 : progress;
  const shownVisible = reducedMotion ? journeyChapters.map(() => true) : visible;

  useEffect(() => {
    const node = pathRef.current;
    if (!node || !pathD) {
      setPathLength(0);
      return;
    }
    setPathLength(node.getTotalLength());
  }, [pathD, sceneSize]);

  useEffect(() => {
    const scene = sceneRef.current;
    if (!scene) return;

    const measure = () => {
      const box = scene.getBoundingClientRect();
      const points = nodeRefs.current
        .map((node) => {
          if (!node) return null;
          const rect = node.getBoundingClientRect();
          return {
            x: rect.left - box.left + rect.width / 2,
            y: rect.top - box.top + rect.height / 2,
          };
        })
        .filter((point): point is Point => point !== null);

      setSceneSize({ width: Math.max(1, box.width), height: Math.max(1, box.height) });
      setPathD(buildPath(points));
    };

    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(scene);
    window.addEventListener("resize", measure);
    const timeout = window.setTimeout(measure, 700);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", measure);
      window.clearTimeout(timeout);
    };
  }, [visible, openId]);

  useEffect(() => {
    const update = () => {
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      const next = reducedMotion ? 1 : scrollable > 8 ? clamp(window.scrollY / Math.max(scrollable, 1)) : 1;
      setProgress((current) => Math.max(current, next));
      setHintVisible(window.scrollY < 48);

      const midpoint = window.innerHeight * 0.48;
      let closest = 0;
      let best = Number.POSITIVE_INFINITY;
      nodeRefs.current.forEach((node, index) => {
        if (!node) return;
        const distance = Math.abs(node.getBoundingClientRect().top - midpoint);
        if (distance < best) {
          best = distance;
          closest = index;
        }
      });
      setActiveIndex(closest);
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [reducedMotion, pathD]);

  useEffect(() => {
    if (reducedMotion) return;

    const started = performance.now();
    let frame = 0;
    const draw = (now: number) => {
      const timed = clamp((now - started) / 2800);
      setProgress((current) => Math.max(current, timed * 0.42));
      if (timed < 1) frame = requestAnimationFrame(draw);
    };
    frame = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(frame);
  }, [reducedMotion]);

  useEffect(() => {
    if (reducedMotion) return;

    const observer = new IntersectionObserver(
      (entries) => {
        setVisible((current) => {
          const next = [...current];
          entries.forEach((entry) => {
            const index = Number((entry.target as HTMLElement).dataset.index);
            if (Number.isNaN(index)) return;
            if (entry.isIntersecting) next[index] = true;
          });
          return next;
        });
      },
      { threshold: 0.18, rootMargin: "0px 0px -6% 0px" },
    );

    const stops = sceneRef.current?.querySelectorAll<HTMLElement>("[data-journey-stop]");
    stops?.forEach((stop) => observer.observe(stop));
    return () => observer.disconnect();
  }, [reducedMotion]);

  useEffect(() => {
    const drawn = pathLength * shownProgress;
    const remaining = Math.max(0, pathLength - drawn);
    [pathRef.current, glowRef.current, haloRef.current].forEach((node) => {
      if (!node) return;
      node.style.strokeDasharray = `${pathLength}`;
      node.style.strokeDashoffset = `${remaining}`;
    });
  }, [pathLength, shownProgress]);

  return (
    <div className={cn("journey-dream", reducedMotion && "is-reduced")}>
      <JourneyDecor reducedMotion={reducedMotion} />

      <div className="journey-scene" ref={sceneRef}>
        <section className="journey-hero" aria-labelledby="journey-heading">
          <p className="journey-pill">
            <span aria-hidden="true">✦</span> My Journey <span aria-hidden="true">✦</span>
          </p>
          <h1 id="journey-heading" className="journey-title">
            A Journey of
            <em>Dreams &amp; Discovery</em>
          </h1>
          <p className="journey-lede">
            From a curious mind to a builder, learner and dreamer — this is my journey so far… and
            beyond.
          </p>
          <span className="journey-hero-rule" aria-hidden="true" />
        </section>

        <svg
          className="journey-path"
          viewBox={`0 0 ${sceneSize.width} ${sceneSize.height}`}
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="journey-ribbon" x1="0" y1="1" x2="1" y2="0">
              <stop offset="0%" stopColor="#fff8fc" />
              <stop offset="48%" stopColor="#f6c0e0" />
              <stop offset="100%" stopColor="#d7b8ff" />
            </linearGradient>
            <filter id="journey-path-glow" x="-30%" y="-30%" width="160%" height="160%">
              <feGaussianBlur stdDeviation="8" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>
          <path className="journey-path__track" d={pathD} />
          <path ref={haloRef} className="journey-path__halo" d={pathD} filter="url(#journey-path-glow)" />
          <path ref={glowRef} className="journey-path__glow" d={pathD} />
          <path ref={pathRef} className="journey-path__draw" d={pathD} />
          <path className="journey-path__spark" d={pathD} />
          {pathD && !reducedMotion
            ? [0, 1, 2, 3, 4, 5, 6].map((index) => (
                <circle key={index} className="journey-path__bead" r={index % 2 === 0 ? 3.6 : 2.3} fill="#fff">
                  <animateMotion
                    dur={`${8.4 + index * 0.55}s`}
                    repeatCount="indefinite"
                    begin={`${index * 0.85}s`}
                    path={pathD}
                  />
                </circle>
              ))
            : null}
        </svg>

        <ol className="journey-stops">
          {journeyChapters.map((chapter, index) => {
            const open = openId === chapter.id;
            return (
              <li
                key={chapter.id}
                className={cn(
                  "journey-stop",
                  `journey-stop--${index + 1}`,
                  index % 2 === 0 ? "journey-stop--left" : "journey-stop--right",
                  shownVisible[index] && "is-in",
                  open && "is-open",
                  activeIndex === index && "is-active",
                )}
                data-journey-stop
                data-index={index}
                id={chapter.id}
              >
                <span
                  className="journey-node"
                  ref={(node) => {
                    nodeRefs.current[index] = node;
                  }}
                  aria-hidden="true"
                />

                <div className="journey-island">
                  <div className="journey-island__float">
                    <Image
                      src={chapter.island}
                      alt=""
                      width={chapter.islandWidth}
                      height={chapter.islandHeight}
                      className="journey-island__art"
                      sizes="(max-width: 979px) 180px, 250px"
                    />
                  </div>
                </div>

                <article className="journey-card">
                  <p className="journey-card__date">{chapter.date}</p>
                  <h2 className="journey-card__title">
                    {chapter.title}
                    <span aria-hidden="true"> ✦</span>
                  </h2>
                  <p className="journey-card__summary">{chapter.summary}</p>
                  <ul className="journey-card__tags">
                    {chapter.tags.map((tag) => (
                      <li key={tag}>{tag}</li>
                    ))}
                  </ul>
                  <button
                    type="button"
                    className="journey-card__more"
                    aria-expanded={open}
                    aria-controls={`${chapter.id}-details`}
                    onClick={() => setOpenId(open ? null : chapter.id)}
                    onMouseEnter={() => {
                      if (window.matchMedia("(hover: hover)").matches) setOpenId(chapter.id);
                    }}
                  >
                    {open ? "Hide details" : "Reveal details"}
                  </button>
                  <div
                    id={`${chapter.id}-details`}
                    className="journey-card__details"
                    onMouseLeave={() => {
                      if (window.matchMedia("(hover: hover)").matches) {
                        setOpenId((current) => (current === chapter.id ? null : current));
                      }
                    }}
                  >
                    <ul>
                      {chapter.details.map((detail) => (
                        <li key={detail}>{detail}</li>
                      ))}
                    </ul>
                  </div>
                </article>
              </li>
            );
          })}
        </ol>

        <section className="journey-ending" aria-labelledby="journey-ending-heading">
          <p className="journey-ending__aside">
            And this is just the beginning… <span aria-hidden="true">♡</span>
          </p>
          <h2 id="journey-ending-heading" className="journey-ending__quote">
            Still learning. Still building. Still dreaming beyond the horizon.
          </h2>
        </section>
      </div>

      <aside className="journey-rail" aria-label="Journey progress">
        <span className="journey-rail__line" />
        <span className="journey-rail__fill" style={{ transform: `scaleY(${shownProgress})` }} />
        {journeyChapters.map((chapter, index) => (
          <a
            key={chapter.id}
            href={`#${chapter.id}`}
            className={cn("journey-rail__dot", activeIndex === index && "is-active")}
            aria-label={chapter.title}
            aria-current={activeIndex === index ? "step" : undefined}
          />
        ))}
      </aside>

      <p className={cn("journey-hint", !hintVisible && "is-hidden")}>Scroll to explore ↓</p>
    </div>
  );
}
