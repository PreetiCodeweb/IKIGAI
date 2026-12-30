"use client";

import { CloudSea } from "@/components/three/objects/CloudSea";
import { Island } from "@/components/three/objects/Island";
import { Moon } from "@/components/three/objects/Moon";
import { Particles } from "@/components/three/objects/Particles";
import { Botanicals } from "@/components/three/objects/Botanicals";
import { GlassVitrine } from "@/components/three/objects/GlassVitrine";
import { ProjectArtefacts } from "@/components/three/objects/ProjectArtefacts";
import { Staircase } from "@/components/three/objects/Staircase";
import { Constellation } from "@/components/three/objects/Constellation";
import { HeroOverlook } from "@/components/three/objects/HeroOverlook";
import { SkyLife } from "@/components/three/objects/SkyLife";
import { FadeGroup } from "@/components/three/objects/FadeGroup";
import { chapterWeight } from "@/components/three/palette";
import type { SceneQuality } from "@/lib/constants/scenes";
import { qualityBudgets } from "@/lib/utils/quality";

export function HomeWorld({
  progress,
  quality,
  reducedMotion,
  interestId,
  projectSlug,
  toolkitName,
}: {
  progress: number;
  quality: SceneQuality;
  reducedMotion: boolean;
  interestId: string | null;
  projectSlug: string | null;
  toolkitName: string | null;
}) {
  const budget = qualityBudgets[quality];
  const cloudCount = budget.complexity === "full" ? 32 : budget.complexity === "simplified" ? 20 : 12;
  const petalCount = budget.complexity === "full" ? 64 : budget.complexity === "simplified" ? 36 : 18;
  const overlookWeight = Math.max(chapterWeight(progress, "dream"), chapterWeight(progress, "person") * 0.85);
  const compact = quality === "low";

  return (
    <>
      <Moon
        reducedMotion={reducedMotion}
        position={compact ? [2.6, 5.9, -15.8] : [6.35, 5.35, -15.6]}
        scale={compact ? 0.58 : 1.02}
      />
      <Island
        reducedMotion={reducedMotion}
        quality={quality}
        position={compact ? [3.55, 1.45, -12.0] : [4.55, 0.78, -8.7]}
        scale={compact ? 0.3 : 1.12}
      />
      {!compact ? (
        <>
          <Island
            reducedMotion={reducedMotion}
            quality={quality}
            crown={false}
            position={[-2.8, 2.05, -16.8]}
            scale={0.32}
          />
          <Island
            reducedMotion={reducedMotion}
            quality={quality}
            crown={false}
            position={[0.35, 2.35, -19.6]}
            scale={0.22}
          />
        </>
      ) : (
        <Island
          reducedMotion={reducedMotion}
          quality={quality}
          crown={false}
          position={[-2.6, 2.55, -16.4]}
          scale={0.16}
        />
      )}
      {!compact ? (
        <Island
          reducedMotion={reducedMotion}
          quality={quality}
          crown={false}
          position={[7.8, 1.85, -13.8]}
          scale={0.24}
        />
      ) : null}
      <CloudSea count={cloudCount} reducedMotion={reducedMotion} />
      <Particles count={budget.particles} reducedMotion={reducedMotion} />
      <SkyLife reducedMotion={reducedMotion} compact={compact} />
      <FadeGroup weight={overlookWeight} drift={0.35}>
        <HeroOverlook reducedMotion={reducedMotion} compact={compact} />
      </FadeGroup>
      <FadeGroup
        weight={Math.max(chapterWeight(progress, "dream") * 0.9, chapterWeight(progress, "person"))}
      >
        <Botanicals
          reducedMotion={reducedMotion}
          count={petalCount}
          tint={interestId === "creativity" ? "#f2c9d8" : "#d9a9be"}
        />
      </FadeGroup>
      <FadeGroup
        weight={Math.max(chapterWeight(progress, "ideas"), chapterWeight(progress, "person") * 0.35)}
      >
        <ProjectArtefacts reducedMotion={reducedMotion} activeSlug={projectSlug} />
      </FadeGroup>
      <FadeGroup
        weight={Math.max(chapterWeight(progress, "lab"), chapterWeight(progress, "ideas") * 0.4)}
      >
        <GlassVitrine reducedMotion={reducedMotion} transmission={quality === "high"} />
      </FadeGroup>
      <FadeGroup
        weight={Math.max(chapterWeight(progress, "path"), chapterWeight(progress, "lab") * 0.35)}
      >
        <Staircase reducedMotion={reducedMotion} />
      </FadeGroup>
      <FadeGroup
        weight={Math.max(
          chapterWeight(progress, "toolkit"),
          chapterWeight(progress, "path") * 0.3,
          chapterWeight(progress, "contact") * 0.55,
        )}
      >
        <Constellation reducedMotion={reducedMotion} activeName={toolkitName} />
      </FadeGroup>
    </>
  );
}
