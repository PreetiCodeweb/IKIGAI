import type { SceneQuality } from "@/lib/constants/scenes";

export type QualityBudget = {
  dpr: number;
  particles: number;
  shadows: boolean;
  post: boolean;
  complexity: "full" | "simplified" | "hero" | "none";
};

export const qualityBudgets: Record<SceneQuality, QualityBudget> = {
  high: { dpr: 1.75, particles: 420, shadows: true, post: true, complexity: "full" },
  medium: { dpr: 1.35, particles: 220, shadows: false, post: false, complexity: "simplified" },
  low: { dpr: 1, particles: 90, shadows: false, post: false, complexity: "hero" },
  fallback: { dpr: 1, particles: 0, shadows: false, post: false, complexity: "none" },
};

let cachedQuality: SceneQuality | null = null;

export function detectQuality(): SceneQuality {
  if (cachedQuality) return cachedQuality;
  if (typeof window === "undefined") return "medium";

  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const canvas = document.createElement("canvas");
  const gl = canvas.getContext("webgl2") || canvas.getContext("webgl");
  if (!gl) {
    cachedQuality = "fallback";
    return cachedQuality;
  }

  const memory = (navigator as Navigator & { deviceMemory?: number }).deviceMemory;
  const cores = navigator.hardwareConcurrency ?? 4;
  const width = window.innerWidth;
  const coarse = window.matchMedia("(pointer: coarse)").matches;

  if (reduced && (width < 900 || (memory !== undefined && memory <= 4))) {
    cachedQuality = "fallback";
  } else if (width < 768 || (coarse && width < 900)) {
    cachedQuality = "low";
  } else if (width < 1100 || cores <= 4 || (memory !== undefined && memory <= 4)) {
    cachedQuality = "medium";
  } else {
    cachedQuality = "high";
  }
  return cachedQuality;
}
