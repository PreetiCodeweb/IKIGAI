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
import { AboutGarden } from "@/components/three/objects/AboutGarden";
import type { SceneId, SceneQuality } from "@/lib/constants/scenes";
import { qualityBudgets } from "@/lib/utils/quality";
import { useTexture } from "@react-three/drei";
import * as THREE from "three";

function ScreenshotCard({
  src,
  position,
  rotation = [0, 0, 0],
}: {
  src: string;
  position: [number, number, number];
  rotation?: [number, number, number];
}) {
  const texture = useTexture(src, (loaded) => {
    const maps = Array.isArray(loaded) ? loaded : [loaded];
    maps.forEach((map) => {
      map.colorSpace = THREE.SRGBColorSpace;
    });
  });
  return (
    <group position={position} rotation={rotation}>
      <mesh>
        <boxGeometry args={[1.35, 0.9, 0.05]} />
        <meshPhysicalMaterial color="#e9ddf5" transparent opacity={0.3} roughness={0.08} transmission={0.5} />
      </mesh>
      <mesh position={[0, 0, 0.03]}>
        <planeGeometry args={[1.26, 0.8]} />
        <meshBasicMaterial map={texture} toneMapped={false} />
      </mesh>
    </group>
  );
}

export function PageScenes({
  sceneId,
  quality,
  reducedMotion,
  projectSlug,
  toolkitName,
  onSelectProject,
}: {
  sceneId: SceneId;
  quality: SceneQuality;
  reducedMotion: boolean;
  projectSlug: string | null;
  toolkitName: string | null;
  onSelectProject?: (slug: string) => void;
}) {
  const budget = qualityBudgets[quality];
  const clouds =
    sceneId === "about"
      ? budget.complexity === "hero"
        ? 10
        : 18
      : budget.complexity === "hero"
        ? 8
        : 16;
  const transmission = quality === "high";

  return (
    <>
      <Particles count={Math.round(budget.particles * 0.55)} reducedMotion={reducedMotion} />
      <CloudSea count={clouds} reducedMotion={reducedMotion} />

      {sceneId === "about" ? <AboutGarden quality={quality} /> : null}

      {sceneId === "projects" ? (
        <ProjectArtefacts
          reducedMotion={reducedMotion}
          activeSlug={projectSlug}
          onSelect={onSelectProject}
        />
      ) : null}

      {sceneId === "ledgermind" ? (
        <>
          <ScreenshotCard src="/images/projects/ledgermind/dashboard.png" position={[-1.5, 0.85, -4]} />
          <ScreenshotCard src="/images/projects/ledgermind/risk.png" position={[0.1, 0.7, -4.2]} rotation={[0, 0.08, 0]} />
          <ScreenshotCard src="/images/projects/ledgermind/assistant.png" position={[1.6, 0.9, -4]} rotation={[0, -0.1, 0]} />
          <mesh position={[0, -0.25, -3.2]} rotation={[-Math.PI / 2.4, 0, 0]}>
            <torusGeometry args={[1.5, 0.018, 8, 64]} />
            <meshStandardMaterial color="#d9a9be" emissive="#d9a9be" emissiveIntensity={0.22} />
          </mesh>
        </>
      ) : null}

      {sceneId === "polyglot" ? (
        <>
          <ScreenshotCard src="/images/projects/polyglot-scholar/library.png" position={[-1.6, 0.7, -4]} />
          <ScreenshotCard
            src="/images/projects/polyglot-scholar/research-answer.png"
            position={[0, 0.95, -4.3]}
            rotation={[0.04, 0.1, 0]}
          />
          <ScreenshotCard
            src="/images/projects/polyglot-scholar/reading-guide.png"
            position={[1.6, 0.75, -4]}
            rotation={[0, -0.12, 0]}
          />
        </>
      ) : null}

      {sceneId === "options" ? (
        <>
          <mesh position={[0, 0.45, -4]} rotation={[0.5, 0.2, 0]}>
            <torusGeometry args={[0.95, 0.03, 12, 72]} />
            <meshStandardMaterial color="#c9b6e8" emissive="#c9b6e8" emissiveIntensity={0.2} />
          </mesh>
          <mesh position={[0, 0.45, -4]} rotation={[1.1, 0.5, 0.2]}>
            <torusGeometry args={[0.62, 0.018, 10, 64]} />
            <meshPhysicalMaterial color="#e9ddf5" transparent opacity={0.45} roughness={0.1} />
          </mesh>
          <mesh position={[0, -0.55, -3.5]} rotation={[-Math.PI / 2.2, 0, 0]}>
            <ringGeometry args={[1.2, 1.26, 64]} />
            <meshStandardMaterial color="#80618f" />
          </mesh>
        </>
      ) : null}

      {sceneId === "research" ? (
        <GlassVitrine reducedMotion={reducedMotion} transmission={transmission} />
      ) : null}

      {sceneId === "journey" ? (
        <>
          <Staircase reducedMotion={reducedMotion} />
          <Island reducedMotion={reducedMotion} position={[5, 1.4, -12]} crown={false} quality={quality} scale={0.55} />
          <Botanicals reducedMotion={reducedMotion} count={quality === "low" ? 20 : 50} />
        </>
      ) : null}

      {sceneId === "writing" ? (
        <>
          <mesh position={[0, 0.1, -3.2]} rotation={[-Math.PI / 2.3, 0, 0]}>
            <planeGeometry args={[3.4, 2.2]} />
            <meshStandardMaterial color="#f5ebdd" roughness={0.7} />
          </mesh>
          <mesh position={[1.4, 1.6, -3]}>
            <sphereGeometry args={[0.16, 16, 16]} />
            <meshStandardMaterial color="#fff6ea" emissive="#f2c9d8" emissiveIntensity={0.45} />
          </mesh>
          <Moon reducedMotion={reducedMotion} position={[6.5, 5.8, -16]} />
        </>
      ) : null}

      {sceneId === "contact" ? (
        <>
          <Moon reducedMotion={reducedMotion} position={[6, 5.5, -16]} />
          <Island reducedMotion={reducedMotion} position={[-6.4, 0.1, -13]} quality={quality} scale={0.48} />
          <Botanicals reducedMotion={reducedMotion} tint="#c9b6e8" count={quality === "low" ? 24 : 70} />
          <mesh position={[0, 0.45, -3.6]}>
            <boxGeometry args={[2.3, 1.45, 0.1]} />
            <meshPhysicalMaterial color="#e9ddf5" transparent opacity={0.28} roughness={0.1} transmission={transmission ? 0.45 : 0} />
          </mesh>
          <mesh position={[0, 0.45, -3.52]}>
            <boxGeometry args={[2.05, 1.2, 0.04]} />
            <meshStandardMaterial color="#46364f" roughness={0.4} />
          </mesh>
        </>
      ) : null}

      {sceneId === "toolkit" ? (
        <Constellation reducedMotion={reducedMotion} activeName={toolkitName} />
      ) : null}
    </>
  );
}
