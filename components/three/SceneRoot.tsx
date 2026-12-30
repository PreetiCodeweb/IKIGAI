"use client";

import { Atmosphere } from "@/components/three/objects/Atmosphere";
import { Stars } from "@/components/three/objects/Stars";
import { WorldLights } from "@/components/three/objects/WorldLights";
import { CameraRig } from "@/components/three/CameraRig";
import { HomeWorld } from "@/components/three/scenes/HomeWorld";
import { PageScenes } from "@/components/three/scenes/PageScenes";
import { useWorld } from "@/components/three/WorldProvider";
import { interpolateHomePalette, paletteFor } from "@/components/three/palette";
import { qualityBudgets } from "@/lib/utils/quality";

export function SceneRoot({
  onSelectProject,
}: {
  onSelectProject?: (slug: string) => void;
}) {
  const world = useWorld();
  const palette =
    world.sceneId === "hero"
      ? interpolateHomePalette(world.reducedMotion ? 0 : world.scrollProgress)
      : paletteFor(world.sceneId, world.chapter);
  const mobile = world.quality === "low" || world.quality === "fallback";
  const budget = qualityBudgets[world.quality];

  return (
    <>
      <Atmosphere palette={palette} reducedMotion={world.reducedMotion} />
      <Stars count={world.quality === "low" ? 80 : 180} />
      <WorldLights palette={palette} shadows={budget.shadows} reducedMotion={world.reducedMotion} />
      <CameraRig
        sceneId={world.sceneId}
        progress={world.scrollProgress}
        pointerRef={world.pointerRef}
        reducedMotion={world.reducedMotion}
        mobile={mobile}
      />
      {world.sceneId === "hero" ? (
        <HomeWorld
          progress={world.reducedMotion ? 0 : world.scrollProgress}
          quality={world.quality}
          reducedMotion={world.reducedMotion}
          interestId={world.interestId}
          projectSlug={world.projectSlug}
          toolkitName={world.toolkitName}
        />
      ) : (
        <PageScenes
          sceneId={world.sceneId}
          quality={world.quality}
          reducedMotion={world.reducedMotion}
          projectSlug={world.projectSlug}
          toolkitName={world.toolkitName}
          onSelectProject={onSelectProject}
        />
      )}
    </>
  );
}
