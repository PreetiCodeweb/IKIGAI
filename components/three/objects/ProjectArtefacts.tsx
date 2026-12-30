"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { useTexture } from "@react-three/drei";
import * as THREE from "three";
import { projects } from "@/lib/data/projects";

function GlassFrame({
  width,
  height,
  children,
}: {
  width: number;
  height: number;
  children?: React.ReactNode;
}) {
  return (
    <group>
      <mesh>
        <boxGeometry args={[width + 0.12, height + 0.12, 0.06]} />
        <meshPhysicalMaterial
          color="#e9ddf5"
          transparent
          opacity={0.32}
          roughness={0.08}
          transmission={0.55}
          thickness={0.3}
        />
      </mesh>
      {children}
    </group>
  );
}

function prepareTexture(texture: THREE.Texture | THREE.Texture[]) {
  const maps = Array.isArray(texture) ? texture : [texture];
  maps.forEach((map) => {
    map.colorSpace = THREE.SRGBColorSpace;
  });
}

function ScreenshotPlate({ src, width, height }: { src: string; width: number; height: number }) {
  const texture = useTexture(src, prepareTexture);
  return (
    <mesh position={[0, 0, 0.04]}>
      <planeGeometry args={[width, height]} />
      <meshBasicMaterial map={texture} toneMapped={false} />
    </mesh>
  );
}

export function ProjectArtefacts({
  reducedMotion,
  activeSlug,
  onSelect,
}: {
  reducedMotion: boolean;
  activeSlug: string | null;
  onSelect?: (slug: string) => void;
}) {
  const group = useRef<THREE.Group>(null);
  useFrame(({ clock }) => {
    if (!group.current || reducedMotion) return;
    group.current.children.forEach((child, index) => {
      child.position.y = Math.sin(clock.elapsedTime * 0.42 + index) * 0.1;
      child.rotation.y = Math.sin(clock.elapsedTime * 0.18 + index) * 0.08;
    });
  });

  return (
    <group ref={group} position={[0, 0.45, -6]}>
      {projects.map((project, index) => {
        const x = (index - 1) * 2.7;
        const active = activeSlug === project.slug;
        const shot = project.screenshots[0]?.src;
        return (
          <group
            key={project.slug}
            position={[x, 0, 0]}
            scale={active ? 1.1 : 1}
            onClick={(event) => {
              event.stopPropagation();
              onSelect?.(project.slug);
            }}
          >
            {shot ? (
              <GlassFrame width={1.55} height={0.98}>
                <ScreenshotPlate src={shot} width={1.48} height={0.9} />
              </GlassFrame>
            ) : (
              <group>
                <mesh rotation={[0.4, 0.3, 0]}>
                  <torusGeometry args={[0.62, 0.035, 12, 64]} />
                  <meshStandardMaterial
                    color={project.colorCue}
                    emissive={project.colorCue}
                    emissiveIntensity={0.22}
                  />
                </mesh>
                <mesh rotation={[1.1, 0.2, 0.4]}>
                  <torusGeometry args={[0.42, 0.02, 10, 48]} />
                  <meshPhysicalMaterial color="#e9ddf5" transparent opacity={0.5} roughness={0.1} />
                </mesh>
              </group>
            )}
          </group>
        );
      })}
    </group>
  );
}
