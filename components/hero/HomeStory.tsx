"use client";

import Link from "next/link";
import { useEffect, useId, useState } from "react";
import { Mail, Play } from "lucide-react";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { interests, introductions, person, taglines } from "@/lib/data/person";
import { projects } from "@/lib/data/projects";
import { researchAreas } from "@/lib/data/research";
import { milestones } from "@/lib/data/journey";
import { toolkit } from "@/lib/data/toolkit";
import { Terminal } from "@/components/terminal/Terminal";
import { requestIkigaiReplay } from "@/lib/intro/ikigai";

function GithubIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 2C6.48 2 2 6.58 2 12.26c0 4.52 2.87 8.35 6.84 9.7.5.1.68-.22.68-.49 0-.24-.01-.87-.01-1.71-2.78.62-3.37-1.37-3.37-1.37-.45-1.18-1.11-1.5-1.11-1.5-.91-.64.07-.63.07-.63 1 .07 1.53 1.06 1.53 1.06.9 1.57 2.36 1.12 2.94.86.09-.67.35-1.12.63-1.38-2.22-.26-4.56-1.14-4.56-5.07 0-1.12.39-2.03 1.03-2.75-.1-.26-.45-1.3.1-2.7 0 0 .84-.27 2.75 1.05A9.3 9.3 0 0 1 12 6.84c.85 0 1.71.12 2.51.35 1.9-1.32 2.74-1.05 2.74-1.05.55 1.4.2 2.44.1 2.7.64.72 1.03 1.63 1.03 2.75 0 3.94-2.34 4.8-4.57 5.06.36.32.68.94.68 1.9 0 1.37-.01 2.47-.01 2.81 0 .27.18.6.69.49A10.05 10.05 0 0 0 22 12.26C22 6.58 17.52 2 12 2Z" />
    </svg>
  );
}

function LinkedinIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M6.54 8.75H3.56V20.5h2.98V8.75ZM5.05 3.5A1.73 1.73 0 1 0 5.06 7a1.73 1.73 0 0 0 0-3.5ZM20.44 13.3c0-3.16-1.69-4.63-3.94-4.63-1.82 0-2.63 1-3.08 1.7V8.75H10.5c.04.86 0 11.75 0 11.75h2.92v-6.56c0-.35.03-.7.13-.95.28-.7.91-1.42 1.97-1.42 1.39 0 1.95 1.08 1.95 2.66v6.27h2.97V13.3Z" />
    </svg>
  );
}

function MouseIcon() {
  return (
    <svg className="hero-scroll__mouse" viewBox="0 0 24 36" aria-hidden="true">
      <rect x="4.5" y="1.5" width="15" height="24" rx="7.5" fill="none" stroke="currentColor" strokeWidth="1.4" />
      <circle cx="12" cy="8.2" r="1.3" fill="currentColor" />
      <path d="M12 29.2v4.2M9.4 31.6 12 34.2 14.6 31.6" fill="none" stroke="currentColor" strokeWidth="1.4" />
    </svg>
  );
}

export function HomeStory() {
  const [introOpen, setIntroOpen] = useState(false);
  const introTitleId = useId();

  useEffect(() => {
    if (!introOpen) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIntroOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [introOpen]);

  return (
    <div className="home-dream">
      <section id="dream" className="hero-dream" aria-labelledby="hero-heading">
        <div className="hero-copy">
          <p className="hero-kicker">
            <span aria-hidden="true">+</span>
            Portfolio / 2026
            <span className="hero-kicker__line" aria-hidden="true" />
          </p>
          <h1 id="hero-heading" className="hero-title">
            <span className="hero-title__spark" aria-hidden="true">
              ✦
            </span>
            <span className="hero-title__serif">Dream.</span>
            <span className="hero-title__serif">Build.</span>
            <span className="hero-title__script">Innovate.</span>
          </h1>
          <p className="hero-role">{person.roleLine.replaceAll(" · ", " • ")}</p>
          <p className="hero-lede">{taglines.heroDescription}</p>
          <div className="hero-ctas">
            <a href="#person" className="hero-cta hero-cta--solid">
              <span aria-hidden="true">✦</span>
              Explore My Universe
              <span aria-hidden="true">↗</span>
            </a>
            <button type="button" className="hero-cta hero-cta--ghost" onClick={() => setIntroOpen(true)}>
              <span className="hero-cta__play" aria-hidden="true">
                <Play size={12} fill="currentColor" />
              </span>
              Watch Intro
            </button>
            <button type="button" className="hero-replay" onClick={() => requestIkigaiReplay()}>
              Replay intro
            </button>
          </div>
        </div>

        <nav className="hero-social" aria-label="Social links">
          <a href={person.github} target="_blank" rel="noreferrer" aria-label="GitHub">
            <GithubIcon />
          </a>
          <a href={person.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn">
            <LinkedinIcon />
          </a>
          <a href={`mailto:${person.email}`} aria-label="Email">
            <Mail size={16} />
          </a>
        </nav>

        <a href="#person" className="hero-scroll">
          <MouseIcon />
          Scroll to Discover
        </a>
        <a href="#person" className="hero-more">
          Scroll for more
          <span aria-hidden="true">+</span>
        </a>
      </section>

      {introOpen ? (
        <div className="intro-overlay" role="presentation" onClick={() => setIntroOpen(false)}>
          <div
            className="intro-dialog"
            role="dialog"
            aria-modal="true"
            aria-labelledby={introTitleId}
            onClick={(event) => event.stopPropagation()}
          >
            <p className="hero-kicker">
              <span aria-hidden="true">+</span> Intro
            </p>
            <h2 id={introTitleId} className="intro-dialog__title">
              Dream. Build. <em>Innovate.</em>
            </h2>
            <p>{introductions.short}</p>
            <p>{taglines.heroDescription}</p>
            <div className="hero-ctas">
              <Link href="/about" className="hero-cta hero-cta--solid" onClick={() => setIntroOpen(false)}>
                More about Preeti
              </Link>
              <button type="button" className="hero-cta hero-cta--ghost" onClick={() => setIntroOpen(false)}>
                Close
              </button>
            </div>
          </div>
        </div>
      ) : null}

      <section id="person" className="home-section">
        <div className="home-section__grid">
          <div className="panel rounded-[2rem] p-8">
            <SectionLabel>Person</SectionLabel>
            <h2 className="mt-4 font-serif text-4xl leading-tight text-deep md:text-5xl">
              A curious mind, on a mission to build <em className="italic">intelligent systems</em>.
            </h2>
            <p className="mt-5">{introductions.short}</p>
            <div className="mt-8">
              <MagneticButton href="/about" variant="ghost">
                More about Preeti
              </MagneticButton>
            </div>
          </div>
          <div className="grid gap-3">
            {interests.map((interest) => (
              <article key={interest.id} className="panel min-h-11 rounded-2xl px-5 py-4">
                <p className="font-serif text-2xl text-deep">{interest.title}</p>
                <p className="text-sm text-charcoal/80">{interest.summary}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="ideas" className="home-section">
        <div className="home-section__inner">
          <SectionLabel>Ideas</SectionLabel>
          <h2 className="mt-3 font-serif text-4xl text-deep md:text-5xl">
            Projects become <em className="italic">artefacts</em>.
          </h2>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {projects.map((project) => (
              <article key={project.slug} className="panel rounded-[1.6rem] p-6">
                <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-plum">{project.status}</p>
                <h3 className="mt-3 font-serif text-3xl text-deep">{project.title}</h3>
                <p className="mt-3 text-sm">{project.oneLiner}</p>
                <Link href={`/projects/${project.slug}`} className="mt-5 inline-block text-plum underline">
                  Open case study
                </Link>
              </article>
            ))}
          </div>
          <div className="mt-8">
            <MagneticButton href="/projects" variant="ghost">
              Enter the project universe
            </MagneticButton>
          </div>
        </div>
      </section>

      <section id="lab" className="home-section">
        <div className="home-section__inner">
          <SectionLabel>Lab</SectionLabel>
          <h2 className="mt-3 font-serif text-4xl text-deep md:text-5xl">
            Explore. Experiment. <em className="italic">Evolve.</em>
          </h2>
          <ul className="mt-8 grid gap-3 md:grid-cols-2">
            {researchAreas.map((area) => (
              <li key={area.id} className="panel rounded-2xl px-5 py-4">
                <p className="font-serif text-2xl text-deep">{area.title}</p>
                <p className="text-sm text-plum">{area.status}</p>
              </li>
            ))}
          </ul>
          <div className="mt-8">
            <MagneticButton href="/research" variant="ghost">
              Visit the research lab
            </MagneticButton>
          </div>
        </div>
      </section>

      <section id="path" className="home-section">
        <div className="home-section__inner">
          <SectionLabel>Path</SectionLabel>
          <h2 className="mt-3 font-serif text-4xl text-deep md:text-5xl">
            Learning as a <em className="italic">floating ascent</em>.
          </h2>
          <ol className="mt-10 grid gap-4 md:grid-cols-3">
            {milestones.map((item) => (
              <li key={item.year} className="panel rounded-[1.6rem] p-6">
                <p className="font-mono text-sm text-plum">{item.year}</p>
                <p className="mt-3 font-serif text-2xl text-deep">{item.sentence}</p>
              </li>
            ))}
          </ol>
          <div className="mt-8">
            <MagneticButton href="/journey" variant="ghost">
              Follow the journey
            </MagneticButton>
          </div>
        </div>
      </section>

      <section id="toolkit" className="home-section">
        <div className="home-section__inner">
          <SectionLabel>Toolkit</SectionLabel>
          <h2 className="mt-3 font-serif text-4xl text-deep md:text-5xl">
            Technologies as a <em className="italic">constellation</em>.
          </h2>
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {toolkit.map((group) => (
              <div key={group.group} className="panel rounded-[1.6rem] p-6">
                <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-plum">{group.group}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <span key={item} className="inline-flex min-h-11 items-center rounded-full border border-plum/20 px-4 text-sm">
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className="home-section">
        <div className="home-section__grid">
          <div>
            <SectionLabel>Contact</SectionLabel>
            <h2 className="mt-3 font-serif text-4xl text-deep md:text-5xl">
              Let&apos;s create something <em className="italic">extraordinary</em> together.
            </h2>
            <p className="mt-4">
              Whether it&apos;s a collaboration, an opportunity or simply an interesting idea, I&apos;d love to
              connect.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <MagneticButton href="/contact">Open contact</MagneticButton>
              <MagneticButton href="/resume/Preeti_Sasmal_resume.pdf" variant="ghost" external>
                Download Resume
              </MagneticButton>
            </div>
          </div>
          <Terminal />
        </div>
      </section>
    </div>
  );
}
