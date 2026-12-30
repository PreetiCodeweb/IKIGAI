"use client";

import { FormEvent, useMemo, useState } from "react";
import Link from "next/link";
import { person, introductions } from "@/lib/data/person";
import { projects } from "@/lib/data/projects";
import { researchAreas } from "@/lib/data/research";

type Line = { kind: "in" | "out"; text: string };

const help = [
  "help — list commands",
  "about — short bio",
  "projects — list projects",
  "research — list areas",
  "contact — email and socials",
];

export function Terminal() {
  const [value, setValue] = useState("");
  const [lines, setLines] = useState<Line[]>([
    { kind: "out", text: "PREETI.EXE terminal. Type help." },
  ]);

  const commands = useMemo(
    () => ({
      help: help.join("\n"),
      about: `${introductions.short}\nOpen /about for the longer note.`,
      projects: projects.map((project) => `${project.title} — /projects/${project.slug}`).join("\n"),
      research: researchAreas.map((area) => `${area.title} (${area.status})`).join("\n"),
      contact: `${person.email}\n${person.github}\n${person.linkedin}`,
    }),
    [],
  );

  function onSubmit(event: FormEvent) {
    event.preventDefault();
    const command = value.trim().toLowerCase();
    const output =
      command in commands
        ? commands[command as keyof typeof commands]
        : `Unknown command: ${command || "(empty)"}. Type help.`;
    setLines((current) => [...current, { kind: "in", text: value }, { kind: "out", text: output }]);
    setValue("");
  }

  return (
    <div className="rounded-[1.4rem] bg-deep p-4 text-ivory shadow-xl">
      <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-lavender">Terminal</p>
      <div className="mt-3 max-h-64 overflow-auto font-mono text-sm" aria-live="polite">
        {lines.map((line, index) => (
          <pre key={`${line.text}-${index}`} className="whitespace-pre-wrap">
            {line.kind === "in" ? `> ${line.text}` : line.text}
          </pre>
        ))}
      </div>
      <form onSubmit={onSubmit} className="mt-3 flex gap-2">
        <label className="sr-only" htmlFor="terminal-input">
          Terminal command
        </label>
        <input
          id="terminal-input"
          value={value}
          onChange={(event) => setValue(event.target.value)}
          className="min-h-11 flex-1 rounded-full bg-ivory/10 px-4 font-mono text-sm text-ivory outline-none"
          autoComplete="off"
        />
        <button type="submit" className="min-h-11 rounded-full bg-lavender px-4 text-deep">
          Run
        </button>
      </form>
      <p className="mt-3 text-xs text-lilac">
        Prefer pages? <Link href="/about">About</Link>, <Link href="/projects">Projects</Link>,{" "}
        <Link href="/contact">Contact</Link>.
      </p>
    </div>
  );
}
