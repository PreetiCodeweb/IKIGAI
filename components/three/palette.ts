import * as THREE from "three";
import type { ChapterId, SceneId } from "@/lib/constants/scenes";
import { homepageBeats } from "@/lib/constants/scenes";

export type Palette = {
  top: string;
  horizon: string;
  bottom: string;
  glow: string;
  fog: string;
};

export const palettes: Record<string, Palette> = {
  dream: { top: "#d8c6ee", horizon: "#f3c4d2", bottom: "#c5d4ee", glow: "#fff3e6", fog: "#e8d4e4" },
  person: { top: "#f6ecdf", horizon: "#eadcf3", bottom: "#f7f1ea", glow: "#f7d7e2", fog: "#f3e7ee" },
  ideas: { top: "#f4e4d8", horizon: "#e0b7c8", bottom: "#cbbce4", glow: "#fff1e4", fog: "#ead7e0" },
  lab: { top: "#dce8f5", horizon: "#e6dcf4", bottom: "#c5d8ee", glow: "#faf5ee", fog: "#e4e6f3" },
  path: { top: "#faf3ea", horizon: "#f2c9d8", bottom: "#f3e6d8", glow: "#fff6ea", fog: "#f6e6ea" },
  toolkit: { top: "#ebe3f6", horizon: "#d2c2ea", bottom: "#d5e3f2", glow: "#faf5ee", fog: "#e6def2" },
  contact: { top: "#f4eadf", horizon: "#d9a9be", bottom: "#8d7398", glow: "#f2c9d8", fog: "#e4d0d8" },
  about: { top: "#efe6f8", horizon: "#f6d5e6", bottom: "#d5e6f8", glow: "#fff7f1", fog: "#eadcf4" },
  projects: { top: "#f4e4d8", horizon: "#e0b7c8", bottom: "#cbbce4", glow: "#fff1e4", fog: "#ead7e0" },
  ledgermind: { top: "#f6ecdf", horizon: "#e0b7c8", bottom: "#f7f1ea", glow: "#fff6ea", fog: "#f3e6e4" },
  polyglot: { top: "#dce8f5", horizon: "#c5d8ee", bottom: "#e6dcf4", glow: "#faf5ee", fog: "#e4eaf4" },
  options: { top: "#ebe3f6", horizon: "#d2c2ea", bottom: "#d5e3f2", glow: "#faf5ee", fog: "#e6def2" },
  research: { top: "#dce8f5", horizon: "#e6dcf4", bottom: "#c5d8ee", glow: "#faf5ee", fog: "#e4e6f3" },
  journey: { top: "#faf3ea", horizon: "#f2c9d8", bottom: "#f3e6d8", glow: "#fff6ea", fog: "#f6e6ea" },
  writing: { top: "#f6ecdf", horizon: "#faf5ee", bottom: "#ebe3f6", glow: "#fff6ea", fog: "#f4eee8" },
};

const colorA = new THREE.Color();
const colorB = new THREE.Color();

export function paletteFor(sceneId: SceneId, chapter: ChapterId) {
  if (sceneId === "hero") return palettes[chapter];
  return palettes[sceneId] ?? palettes.dream;
}

export function interpolateHomePalette(progress: number): Palette {
  const t = Math.min(1, Math.max(0, progress));
  let index = 0;
  while (index < homepageBeats.length - 2 && homepageBeats[index + 1].start < t) index += 1;
  const current = homepageBeats[index];
  const next = homepageBeats[Math.min(index + 1, homepageBeats.length - 1)];
  const a = palettes[current.id];
  const b = palettes[next.id];
  const span = Math.max(0.0001, next.start - current.start);
  const local = THREE.MathUtils.clamp((t - current.start) / span, 0, 1);
  const mix = local * local * (3 - 2 * local);
  const blend = (key: keyof Palette) =>
    `#${colorA.set(a[key]).lerp(colorB.set(b[key]), mix).getHexString()}`;
  return {
    top: blend("top"),
    horizon: blend("horizon"),
    bottom: blend("bottom"),
    glow: blend("glow"),
    fog: blend("fog"),
  };
}

export function chapterWeight(progress: number, id: ChapterId) {
  const beat = homepageBeats.find((item) => item.id === id);
  if (!beat) return 0;
  const fade = 0.08;
  if (progress <= beat.start - fade || progress >= beat.end + fade) return 0;
  if (progress < beat.start) return (progress - (beat.start - fade)) / fade;
  if (progress > beat.end) return 1 - (progress - beat.end) / fade;
  return 1;
}
