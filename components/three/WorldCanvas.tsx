"use client";

import { Suspense, useEffect, useState } from "react";
import { Canvas } from "@react-three/fiber";
import { Bloom, EffectComposer, Vignette } from "@react-three/postprocessing";
import { usePathname, useRouter } from "next/navigation";
import { SceneRoot } from "@/components/three/SceneRoot";
import { WorldFallback } from "@/components/three/WorldFallback";
import { useWorld } from "@/components/three/WorldProvider";
import { qualityBudgets } from "@/lib/utils/quality";

export function WorldCanvas() {
  const world = useWorld();
  const pathname = usePathname();
  const router = useRouter();
  const [hidden, setHidden] = useState(false);
  const budget = qualityBudgets[world.quality];
  const interactive = pathname === "/projects";

  useEffect(() => {
    const onVis = () => setHidden(document.hidden);
    document.addEventListener("visibilitychange", onVis);
    return () => document.removeEventListener("visibilitychange", onVis);
  }, []);

  if (world.quality === "fallback") {
    return <WorldFallback />;
  }

  return (
    <>
      {world.canvasReady ? null : <WorldFallback />}
      <div
        className="world-canvas fixed inset-0 z-0 bg-[#e4d0ea]"
        style={{ pointerEvents: interactive ? "auto" : "none" }}
        aria-hidden="true"
      >
        <Canvas
          dpr={[1, budget.dpr]}
          frameloop={hidden ? "never" : "always"}
          camera={{ position: [-0.55, 1.72, 11.35], fov: 41, near: 0.1, far: 120 }}
          gl={{
            antialias: world.quality === "high",
            alpha: false,
            powerPreference: "high-performance",
          }}
          onCreated={({ gl }) => {
            gl.setClearColor("#e4d0ea", 1);
            world.setCanvasReady(true);
          }}
          shadows={budget.shadows}
        >
          <Suspense fallback={null}>
            <SceneRoot
              onSelectProject={(slug) => {
                world.setProjectSlug(slug);
                router.push(`/projects/${slug}`);
              }}
            />
            {budget.post ? (
              <EffectComposer>
                <Bloom intensity={0.26} luminanceThreshold={0.72} mipmapBlur />
                <Vignette eskil={false} offset={0.22} darkness={0.22} />
              </EffectComposer>
            ) : null}
          </Suspense>
        </Canvas>
      </div>
    </>
  );
}
