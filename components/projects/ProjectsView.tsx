"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { BarChart3, ChevronDown, FlaskConical, Globe2, Languages, Wrench } from "lucide-react";
import { GenericArt } from "@/components/projects/art/GenericArt";
import { LedgerMindArt } from "@/components/projects/art/LedgerMindArt";
import { OptionsArt } from "@/components/projects/art/OptionsArt";
import { OrbitRings } from "@/components/projects/art/OrbitRings";
import { PolyglotArt } from "@/components/projects/art/PolyglotArt";
import { StarSpark } from "@/components/projects/StarSpark";
import { useWorld } from "@/components/three/WorldProvider";
import {
  getProjectShowcase,
  projects,
  type Project,
  type ProjectMetricIcon,
  type ProjectShowcase,
} from "@/lib/data/projects";
import { cn } from "@/lib/utils/cn";

const metricIcons: Record<ProjectMetricIcon, typeof BarChart3> = {
  chart: BarChart3,
  tools: Wrench,
  globe: Globe2,
  language: Languages,
  flask: FlaskConical,
};

function MetricList({ metrics }: { metrics: ProjectShowcase["metrics"] }) {
  if (metrics.length === 0) return <div className="projects-card__metrics" aria-hidden="true" />;

  return (
    <ul className="projects-card__metrics">
      {metrics.map((metric) => {
        const Icon = metricIcons[metric.icon];
        return (
          <li key={`${metric.value}-${metric.label}`}>
            <span className="projects-card__metric-icon" aria-hidden="true">
              <Icon size={15} />
            </span>
            <strong>{metric.value}</strong>
            <span>{metric.label}</span>
          </li>
        );
      })}
    </ul>
  );
}

function ProjectArt({
  project,
  showcase,
  reducedMotion,
  orbitTone,
}: {
  project: Project;
  showcase: ProjectShowcase;
  reducedMotion: boolean;
  orbitTone: "violet" | "lilac" | "blue";
}) {
  return (
    <div className={cn("projects-card__art", `projects-card__art--${showcase.visual}`)}>
      <OrbitRings tone={orbitTone} />
      {showcase.visual === "ledger" ? <LedgerMindArt reducedMotion={reducedMotion} /> : null}
      {showcase.visual === "polyglot" ? <PolyglotArt reducedMotion={reducedMotion} /> : null}
      {showcase.visual === "options" ? <OptionsArt reducedMotion={reducedMotion} /> : null}
      {showcase.visual === "generic" ? <GenericArt reducedMotion={reducedMotion} /> : null}
      <span className="sr-only">{showcase.illustrationAlt || `${project.title} visual`}</span>
    </div>
  );
}

function ProjectTitle({ project, showcase }: { project: Project; showcase: ProjectShowcase }) {
  const lines = showcase.displayTitle ?? [project.title];
  return (
    <h2 id={`${project.slug}-title`} className="projects-card__title">
      <span>
        {lines.map((line) => (
          <span key={line} className="projects-card__title-line">
            {line}
          </span>
        ))}
      </span>
      <StarSpark className="projects-card__spark" />
    </h2>
  );
}

function ProjectCard({
  project,
  index,
  reducedMotion,
}: {
  project: Project;
  index: number;
  reducedMotion: boolean;
}) {
  const showcase = getProjectShowcase(project);
  const cardRef = useRef<HTMLElement>(null);
  const [entered, setEntered] = useState(reducedMotion);
  const shown = reducedMotion || entered;

  useEffect(() => {
    if (reducedMotion) return;
    const node = cardRef.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) setEntered(true);
      },
      { threshold: 0.22, rootMargin: "0px 0px -6% 0px" },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [reducedMotion]);

  function onMove(event: React.MouseEvent<HTMLElement>) {
    if (reducedMotion) return;
    if (window.matchMedia("(pointer: coarse)").matches) return;
    const node = cardRef.current;
    if (!node) return;
    const rect = node.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    node.style.setProperty("--tilt-x", `${(-y * 6).toFixed(2)}deg`);
    node.style.setProperty("--tilt-y", `${(x * 8).toFixed(2)}deg`);
  }

  function onLeave() {
    const node = cardRef.current;
    if (!node) return;
    node.style.setProperty("--tilt-x", "0deg");
    node.style.setProperty("--tilt-y", "0deg");
  }

  const orbitTone = showcase.visual === "polyglot" ? "blue" : showcase.visual === "options" ? "lilac" : "violet";
  const art = (
    <ProjectArt
      project={project}
      showcase={showcase}
      reducedMotion={reducedMotion}
      orbitTone={orbitTone}
    />
  );
  const metrics = <MetricList metrics={showcase.metrics} />;

  return (
    <section
      id={project.slug}
      className={cn("projects-stage", index === 0 && "projects-stage--lead")}
      aria-labelledby={`${project.slug}-title`}
      data-project-index={index}
    >
      <article
        ref={cardRef}
        className={cn(
          "projects-card",
          `projects-card--${showcase.layout}`,
          `projects-card--${showcase.visual}`,
          shown && "is-in",
        )}
        onMouseMove={onMove}
        onMouseLeave={onLeave}
      >
        <Image
          src={
            showcase.visual === "polyglot"
              ? "/images/projects/showcase/blossom-cluster.png"
              : "/images/projects/showcase/crystal-cluster.png"
          }
          alt=""
          width={showcase.visual === "polyglot" ? 680 : 648}
          height={showcase.visual === "polyglot" ? 697 : 868}
          className="projects-card__overflow projects-card__overflow--a"
          sizes="120px"
        />
        <Image
          src="/images/projects/showcase/blossom-cluster.png"
          alt=""
          width={680}
          height={697}
          className="projects-card__overflow projects-card__overflow--b"
          sizes="90px"
        />
        <Image
          src={
            showcase.visual === "options"
              ? "/images/projects/showcase/crystal-cluster.png"
              : "/images/projects/showcase/blossom-cluster.png"
          }
          alt=""
          width={showcase.visual === "options" ? 648 : 680}
          height={showcase.visual === "options" ? 868 : 697}
          className="projects-card__overflow projects-card__overflow--c"
          sizes="80px"
        />
        {showcase.layout === "stats-left" ? metrics : art}
        <div className="projects-card__copy">
          <p className="projects-card__kicker">{showcase.kicker}</p>
          <ProjectTitle project={project} showcase={showcase} />
          <p className="projects-card__blurb">{showcase.blurb}</p>
          <ul className="projects-card__stack">
            {project.stack.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <Link href={`/projects/${project.slug}`} className="projects-card__cta">
            View Project
            <span aria-hidden="true">→</span>
          </Link>
        </div>
        {showcase.layout === "stats-left" ? art : metrics}
      </article>
    </section>
  );
}

export function ProjectsView() {
  const { reducedMotion } = useWorld();
  const [activeId, setActiveId] = useState("projects-hero");
  const sectionIds = useMemo(
    () => ["projects-hero", ...projects.map((project) => project.slug)],
    [],
  );

  useEffect(() => {
    document.body.classList.add("is-projects-dream");
    return () => document.body.classList.remove("is-projects-dream");
  }, []);

  useEffect(() => {
    const nodes = sectionIds
      .map((id) => document.getElementById(id))
      .filter((node): node is HTMLElement => Boolean(node));
    if (nodes.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible?.target.id) setActiveId(visible.target.id);
      },
      { threshold: [0.28, 0.48, 0.68], rootMargin: "-10% 0px -24% 0px" },
    );

    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, [sectionIds]);

  const activeIndex = Math.max(0, sectionIds.indexOf(activeId));
  const scene = activeIndex === 0 ? "hero" : projects[activeIndex - 1]?.showcase?.visual ?? "generic";

  return (
    <div className={cn("projects-dream", reducedMotion && "is-reduced")} data-scene={scene}>
      <div className="projects-dream__sky" aria-hidden="true">
        <Image
          src="/images/projects/showcase/hero-sky.jpg"
          alt=""
          width={1920}
          height={1080}
          preload
          fetchPriority="high"
          className="projects-dream__sky-image projects-dream__sky-image--light"
          sizes="100vw"
        />
        <Image
          src="/images/projects/showcase/hero-sky-dusk.jpg"
          alt=""
          width={1920}
          height={1080}
          loading="eager"
          className="projects-dream__sky-image projects-dream__sky-image--dusk"
          sizes="100vw"
        />
        <div className="projects-dream__veil" />
        <div className="projects-dream__scene-light" />
        <div className="projects-dream__sparkles" />
        <div className="projects-dream__floaters">
          <span />
          <span />
          <span />
        </div>
      </div>

      <section id="projects-hero" className="projects-hero" aria-labelledby="projects-heading">
        <p className="projects-hero__pill">
          <span aria-hidden="true">+</span> My Projects <span aria-hidden="true">+</span>
        </p>
        <h1 id="projects-heading" className="projects-hero__title">
          Projects
        </h1>
        <p className="projects-hero__script">
          Ideas. Innovation. <em>Impact.</em>
        </p>
        <p className="projects-hero__lede">
          A glimpse into the projects I&apos;ve built, explored and am currently working on.
        </p>
        <a href={`#${projects[0]?.slug ?? "projects-hero"}`} className="projects-hero__down">
          <ChevronDown size={22} />
          <span className="sr-only">Scroll to the first project</span>
        </a>
      </section>

      {projects.map((project, index) => (
        <ProjectCard
          key={project.slug}
          project={project}
          index={index}
          reducedMotion={reducedMotion}
        />
      ))}

      <nav className="projects-rail" aria-label="Project progress">
        <span className="projects-rail__line" aria-hidden="true" />
        {sectionIds.map((id, index) => {
          const label = index === 0 ? "Projects introduction" : projects[index - 1]?.title ?? id;
          const active = id === activeId;
          return (
            <a
              key={id}
              href={`#${id}`}
              className={cn("projects-rail__dot", active && "is-active")}
              aria-label={label}
              aria-current={active ? "true" : undefined}
            />
          );
        })}
      </nav>

      <a
        href={`#${projects[Math.min(Math.max(activeIndex, 1), projects.length) - 1]?.slug ?? projects[0]?.slug}`}
        className="projects-scroll-hint"
      >
        Scroll to explore
        <span aria-hidden="true">↓</span>
      </a>
    </div>
  );
}
