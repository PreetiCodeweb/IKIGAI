export type SceneId =
  | "hero"
  | "about"
  | "projects"
  | "ledgermind"
  | "polyglot"
  | "options"
  | "research"
  | "journey"
  | "toolkit"
  | "writing"
  | "contact";

export type SceneQuality = "high" | "medium" | "low" | "fallback";

export type ChapterId =
  | "dream"
  | "person"
  | "ideas"
  | "lab"
  | "path"
  | "toolkit"
  | "contact";

export const homepageBeats: {
  id: ChapterId;
  start: number;
  end: number;
}[] = [
  { id: "dream", start: 0, end: 0.16 },
  { id: "person", start: 0.16, end: 0.3 },
  { id: "ideas", start: 0.3, end: 0.48 },
  { id: "lab", start: 0.48, end: 0.62 },
  { id: "path", start: 0.62, end: 0.76 },
  { id: "toolkit", start: 0.76, end: 0.88 },
  { id: "contact", start: 0.88, end: 1 },
];

export function sceneFromPath(pathname: string): SceneId {
  if (pathname.startsWith("/projects/ledgermind")) return "ledgermind";
  if (pathname.startsWith("/projects/polyglot-scholar")) return "polyglot";
  if (pathname.startsWith("/projects/options-research-engine")) return "options";
  if (pathname.startsWith("/projects")) return "projects";
  if (pathname.startsWith("/about")) return "about";
  if (pathname.startsWith("/research")) return "research";
  if (pathname.startsWith("/journey")) return "journey";
  if (pathname.startsWith("/writing")) return "writing";
  if (pathname.startsWith("/contact")) return "contact";
  return "hero";
}

export function chapterFromProgress(progress: number): ChapterId {
  const clamped = Math.min(1, Math.max(0, progress));
  const beat = homepageBeats.find((item) => clamped >= item.start && clamped < item.end);
  return beat?.id ?? "contact";
}
