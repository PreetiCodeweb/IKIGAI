"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useSyncExternalStore } from "react";
import {
  ArrowRight,
  Atom,
  BarChart3,
  Brain,
  Boxes,
  Database,
  FlaskConical,
  Gem,
  Sigma,
  Sparkles,
} from "lucide-react";
import { ResearchDecor } from "@/components/research/ResearchDecor";
import { useWorld } from "@/components/three/WorldProvider";
import { getProject } from "@/lib/data/projects";
import { researchAreas } from "@/lib/data/research";
import { cn } from "@/lib/utils/cn";

const INTERESTS = [
  { id: "ml", title: "Machine Learning & AI", icon: Brain, areaId: "classical-ml" },
  { id: "quant", title: "Quantitative Finance", icon: BarChart3, areaId: "quantitative-ml" },
  { id: "pinn", title: "Physics-Informed ML", icon: Atom, areaId: "quantitative-ml" },
  { id: "data", title: "Data Science & Analytics", icon: Database, areaId: "deep-learning" },
  { id: "algo", title: "Advanced Algorithms", icon: Boxes, areaId: "llm-engineering" },
] as const;

const GOALS = [
  { icon: Sigma, text: "Build accurate models for options pricing" },
  { icon: FlaskConical, text: "Explore uncertainty-aware ensembles" },
  { icon: Sparkles, text: "Advance towards real-world quantitative finance applications" },
];

function subscribeScroll(onStoreChange: () => void) {
  window.addEventListener("scroll", onStoreChange, { passive: true });
  return () => window.removeEventListener("scroll", onStoreChange);
}

function getScrollY() {
  return window.scrollY || document.documentElement.scrollTop || 0;
}

export function ResearchView() {
  const { reducedMotion, researchId, setResearchId } = useWorld();
  const scrollY = useSyncExternalStore(subscribeScroll, getScrollY, () => 0);
  const featured = getProject("options-research-engine");
  const active = useMemo(
    () => researchAreas.find((area) => area.id === researchId) ?? researchAreas[0],
    [researchId],
  );

  return (
    <div className={cn("research-dream", reducedMotion && "is-reduced")}>
      <ResearchDecor reducedMotion={reducedMotion} scrollY={scrollY} />

      <section className="research-hero" aria-labelledby="research-heading">
        <div className="research-copy">
          <p className="research-pill">
            <Sparkles size={13} /> My Research <Sparkles size={13} />
          </p>
          <h1 id="research-heading" className="research-title">
            Research.
          </h1>
          <p className="research-script">Explore. Innovate.</p>
          <p className="research-lede">
            Turning curiosity into knowledge,
            <br />
            and knowledge into impact.
          </p>
        </div>
      </section>

      <section
        className="research-featured is-visible"
        aria-labelledby="featured-research-heading"
      >
        <p className="research-kicker">
          <Sparkles size={13} /> Featured Research
        </p>
        <article className="research-glass">
          <div className="research-glass__visual">
            <Image
              src="/assets/research-brain-holo.png"
              alt="Holographic neural network used as a research visualisation"
              width={520}
              height={520}
              className="research-glass__brain"
            />
          </div>
          <div className="research-glass__copy">
            <p className="research-status">Research in Progress</p>
            <h2 id="featured-research-heading">
              Adaptive Physics-Informed
              <br />
              Options Research Engine <Sparkles size={16} />
            </h2>
            <p>
              Exploring physics-informed neural networks for implied-volatility residual dynamics
              using adaptive damped-oscillator equations.
            </p>
            <ul className="research-tags">
              {(featured?.stack ?? ["Python", "PyTorch", "SciPy", "Pandas"]).map((tag) => (
                <li key={tag}>{tag}</li>
              ))}
              <li>Quantitative ML</li>
            </ul>
            <Link href="/projects/options-research-engine" className="research-learn">
              Learn More <ArrowRight size={15} />
            </Link>
            <p className="research-honesty">
              Educational research in progress. No completed performance metrics are claimed.
            </p>
          </div>
          <aside className="research-glass__goals">
            <h3>Research Goals</h3>
            <ul>
              {GOALS.map((goal) => {
                const Icon = goal.icon;
                return (
                  <li key={goal.text}>
                    <Icon size={16} />
                    <span>{goal.text}</span>
                  </li>
                );
              })}
            </ul>
            <div className="research-crystal" aria-hidden="true">
              <Gem size={42} />
            </div>
          </aside>
        </article>
      </section>

      <section className="research-lower">
        <div>
          <h2 className="research-section-title">My Research Interests</h2>
          <div className="research-interests">
            {INTERESTS.map((interest) => {
              const Icon = interest.icon;
              const selected = active.id === interest.areaId;
              return (
                <button
                  key={interest.id}
                  type="button"
                  className={cn("research-interest", selected && "is-active")}
                  onClick={() => setResearchId(interest.areaId)}
                >
                  <Icon size={22} />
                  <span>{interest.title}</span>
                </button>
              );
            })}
          </div>
        </div>
        <aside className="research-beyond">
          <h2 className="research-section-title">Beyond Research</h2>
          <p>
            I aspire to contribute to cutting-edge research, pursue a Master&apos;s abroad, and build
            impactful solutions at the intersection of AI, finance and real-world systems.
          </p>
          <p className="research-quote">
            Research today… for a smarter tomorrow <span aria-hidden="true">♡</span>
          </p>
        </aside>
      </section>

      <p className="research-scroll">
        <span />
        Scroll to explore
      </p>

      <section className="research-orbit" aria-labelledby="orbit-heading">
        <h2 id="orbit-heading" className="research-section-title">
          Research explorations
        </h2>
        <div className="research-orbit__stage">
          <svg className="research-orbit__path" viewBox="0 0 900 280" aria-hidden="true">
            <ellipse cx="450" cy="140" rx="390" ry="92" />
          </svg>
          {researchAreas.map((area, index) => {
            const angle = (index / researchAreas.length) * Math.PI * 2 - Math.PI / 2;
            const left = 50 + Math.cos(angle) * 36;
            const top = 50 + Math.sin(angle) * 32;
            return (
              <button
                key={area.id}
                type="button"
                className={cn("research-orbit__node", active.id === area.id && "is-active")}
                style={{ left: `${left}%`, top: `${top}%` }}
                onClick={() => setResearchId(area.id)}
              >
                {area.title}
              </button>
            );
          })}
        </div>
        <article className="research-detail is-visible">
          <p className="research-status">{active.status}</p>
          <h3>{active.title}</h3>
          <p>{active.why}</p>
          <ul>
            {active.topics.map((topic) => (
              <li key={topic}>{topic}</li>
            ))}
          </ul>
        </article>
      </section>
    </div>
  );
}
