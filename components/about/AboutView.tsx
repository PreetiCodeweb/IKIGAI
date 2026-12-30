"use client";

import { useEffect, useRef, useSyncExternalStore } from "react";
import { ArrowRight, Brain, Code2, FlaskConical, Palette } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { AboutDecor } from "@/components/about/AboutDecor";
import { useWorld } from "@/components/three/WorldProvider";
import { education, interests, introductions, person, taglines } from "@/lib/data/person";
import { cn } from "@/lib/utils/cn";

gsap.registerPlugin(ScrollTrigger);

const ABOUT_QUOTE = "Dream big, code deeper, and keep exploring.";
const BEYOND_CODE = "I find joy in poetry, beautiful ideas, and the little things in life.";

const interestIcons = {
  "ai-ml": Brain,
  software: Code2,
  research: FlaskConical,
  creativity: Palette,
} as const;

function subscribeScroll(onStoreChange: () => void) {
  window.addEventListener("scroll", onStoreChange, { passive: true });
  return () => window.removeEventListener("scroll", onStoreChange);
}

function getScrollY() {
  return window.scrollY || document.documentElement.scrollTop || 0;
}

function MarkedCopy({ text }: { text: string }) {
  const marks = ["Preeti Sasmal", "Haldia Institute of Technology"];
  const pattern = new RegExp(`(${marks.map((mark) => mark.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|")})`, "g");
  const parts = text.split(pattern);
  return (
    <>
      {parts.map((part, index) =>
        marks.includes(part) ? (
          <strong key={`${part}-${index}`} className="about-mark">
            {part}
          </strong>
        ) : (
          <span key={`${part}-${index}`}>{part}</span>
        ),
      )}
    </>
  );
}

function InterestCard({
  interest,
  reducedMotion,
  active,
  onActivate,
}: {
  interest: (typeof interests)[number];
  reducedMotion: boolean;
  active: boolean;
  onActivate: (id: string | null) => void;
}) {
  const ref = useRef<HTMLButtonElement>(null);
  const Icon = interestIcons[interest.id];

  function onMove(event: React.MouseEvent<HTMLButtonElement>) {
    if (reducedMotion) return;
    const node = ref.current;
    if (!node) return;
    const rect = node.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    node.style.transform = `perspective(720px) rotateX(${(-y * 10).toFixed(2)}deg) rotateY(${(x * 12).toFixed(2)}deg) translateZ(8px)`;
  }

  function onLeave() {
    if (ref.current) ref.current.style.transform = "";
    onActivate(null);
  }

  return (
    <button
      ref={ref}
      type="button"
      className={cn("about-interest", active && "is-active")}
      onMouseMove={onMove}
      onMouseEnter={() => onActivate(interest.id)}
      onMouseLeave={onLeave}
      onFocus={() => onActivate(interest.id)}
      onBlur={() => onActivate(null)}
      onClick={() => onActivate(interest.id)}
    >
      <span className="about-interest__icon">
        <Icon size={22} strokeWidth={1.6} />
      </span>
      <span className="about-interest__title">{interest.title}</span>
      <span className="about-interest__summary">{interest.summary}</span>
    </button>
  );
}

export function AboutView() {
  const rootRef = useRef<HTMLDivElement>(null);
  const { reducedMotion, interestId, setInterestId } = useWorld();
  const scrollY = useSyncExternalStore(subscribeScroll, getScrollY, () => 0);
  const scrolled = scrollY > 36;

  useEffect(() => {
    const root = document.documentElement;
    const progress = Math.min(1, scrollY / Math.max(window.innerHeight, 1));
    root.style.setProperty("--about-scroll", String(scrollY));
    root.style.setProperty("--about-progress", progress.toFixed(4));
    return () => {
      root.style.removeProperty("--about-scroll");
      root.style.removeProperty("--about-progress");
    };
  }, [scrollY]);

  useEffect(() => {
    const root = rootRef.current;
    if (!root || reducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.from(".about-bio, .about-cta", {
        y: 22,
        opacity: 0,
        duration: 0.85,
        stagger: 0.08,
        delay: 0.18,
        ease: "power3.out",
      });
      gsap.from(".about-interests", {
        x: 36,
        opacity: 0,
        duration: 1,
        delay: 0.18,
        ease: "power3.out",
      });
      gsap.from(".about-quote, .about-beyond", {
        y: 28,
        opacity: 0,
        duration: 0.9,
        delay: 0.32,
        stagger: 0.1,
        ease: "power3.out",
      });

      gsap.to(".about-hero__stage", {
        y: 48,
        ease: "none",
        scrollTrigger: {
          trigger: ".about-hero",
          start: "top top",
          end: "bottom top",
          scrub: 0.6,
        },
      });

      gsap.utils.toArray<HTMLElement>(".about-more__card, .about-more__note").forEach((node, index) => {
        gsap.from(node, {
          y: 36,
          opacity: 0,
          duration: 0.8,
          delay: index * 0.05,
          ease: "power3.out",
          scrollTrigger: {
            trigger: node,
            start: "top 88%",
            toggleActions: "play none none reverse",
          },
        });
      });
    }, root);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <div ref={rootRef} className={cn("about-dream", reducedMotion && "is-reduced", scrolled && "is-scrolled")}>
      <AboutDecor reducedMotion={reducedMotion} scrollY={scrollY} />

      <section className="about-hero" aria-labelledby="about-heading">
        <div className="about-hero__stage">
          <div className="about-copy">
            <p className="about-eyebrow">
              <span aria-hidden="true">/</span> About Me <span aria-hidden="true">+</span>
            </p>
            <h1 id="about-heading" className="about-headline">
              <span className="about-line">
                <span>A curious mind,</span>
              </span>
              <span className="about-line">
                <span>on a mission to build</span>
              </span>
              <span className="about-line about-line--em">
                <span>
                  <em>intelligent systems.</em>
                </span>
              </span>
            </h1>
            <p className="about-bio">
              <MarkedCopy text={introductions.short} />
            </p>
            <p className="about-bio">{introductions.about}</p>
            <a
              className="about-cta"
              href="#about-more"
              onClick={(event) => {
                const target = document.getElementById("about-more");
                if (!target) return;
                event.preventDefault();
                target.scrollIntoView({
                  behavior: reducedMotion ? "auto" : "smooth",
                  block: "start",
                });
                window.history.pushState(null, "", "#about-more");
              }}
            >
              More About Me
              <ArrowRight size={16} />
            </a>
          </div>

          <aside className="about-interests" aria-labelledby="about-interests-heading">
            <h2 id="about-interests-heading" className="about-interests__label">
              <span aria-hidden="true">✦</span> My Interests
            </h2>
            <div className="about-interests__grid">
              {interests.map((interest) => (
                <InterestCard
                  key={interest.id}
                  interest={interest}
                  reducedMotion={reducedMotion}
                  active={interestId === interest.id}
                  onActivate={setInterestId}
                />
              ))}
            </div>
          </aside>

          <blockquote className="about-quote">
            <span className="about-quote__mark" aria-hidden="true">
              “
            </span>
            <p>
              {ABOUT_QUOTE} <span aria-hidden="true">♡</span>
            </p>
          </blockquote>

          <aside className="about-beyond">
            <h2>Beyond Code...</h2>
            <p>{BEYOND_CODE}</p>
          </aside>
        </div>

        <p className="about-scroll" aria-hidden="true">
          <span className="about-scroll__dot" />
          Scroll to explore
        </p>
      </section>

      <section id="about-more" className="about-more">
        <p className="about-more__kicker">Education</p>
        <ul className="about-more__list">
          {education.map((item) => (
            <li key={item.school} className="about-more__card">
              <h2>{item.school}</h2>
              <p>{item.place}</p>
              <p>{item.detail}</p>
              <p className="about-more__period">{item.period}</p>
            </li>
          ))}
        </ul>
        <p className="about-more__note">{taglines.supporting}</p>
        <p className="about-more__note">{person.locationNote}</p>
      </section>
    </div>
  );
}
