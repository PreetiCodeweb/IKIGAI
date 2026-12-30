"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

export function SkyLife({
  reducedMotion,
  compact = false,
}: {
  reducedMotion: boolean;
  compact?: boolean;
}) {
  const birds = useRef<THREE.Group>(null);
  const flies = useRef<THREE.Group>(null);
  const birdSeeds = useMemo(
    () =>
      Array.from({ length: compact ? 4 : 7 }, (_, index) => ({
        radius: 6.5 + (index % 3) * 1.4,
        height: 2.4 + (index % 4) * 0.45,
        speed: 0.12 + (index % 3) * 0.03,
        phase: index * 0.9,
        size: 0.08 + (index % 3) * 0.02,
      })),
    [compact],
  );
  const butterflySeeds = useMemo(
    () =>
      Array.from({ length: compact ? 3 : 6 }, (_, index) => ({
        origin: [1.2 + (index % 3) * 0.7, 0.4 + (index % 2) * 0.35, 2.2 - index * 0.4] as [
          number,
          number,
          number,
        ],
        speed: 0.6 + index * 0.08,
        phase: index * 1.1,
      })),
    [compact],
  );

  useFrame(({ clock }) => {
    const t = reducedMotion ? 0 : clock.elapsedTime;
    birds.current?.children.forEach((child, index) => {
      const bird = birdSeeds[index];
      if (!bird) return;
      const angle = t * bird.speed + bird.phase;
      child.position.set(
        Math.cos(angle) * bird.radius + 1.4,
        bird.height + Math.sin(t * 0.7 + bird.phase) * 0.18,
        Math.sin(angle) * bird.radius * 0.45 - 8,
      );
      child.rotation.y = -angle + Math.PI / 2;
      child.rotation.z = Math.sin(t * 6 + bird.phase) * 0.25;
    });
    flies.current?.children.forEach((child, index) => {
      const fly = butterflySeeds[index];
      if (!fly) return;
      child.position.set(
        fly.origin[0] + Math.sin(t * fly.speed + fly.phase) * 0.45,
        fly.origin[1] + Math.sin(t * 1.4 + fly.phase) * 0.22,
        fly.origin[2] + Math.cos(t * fly.speed * 0.8 + fly.phase) * 0.3,
      );
      child.rotation.z = Math.sin(t * 8 + fly.phase) * 0.4;
    });
  });

  return (
    <group>
      <group ref={birds}>
        {birdSeeds.map((bird, index) => (
          <group key={index} scale={bird.size * 8}>
            <mesh rotation={[0, 0, 0.5]} position={[-0.04, 0, 0]}>
              <coneGeometry args={[0.035, 0.16, 4]} />
              <meshBasicMaterial color="#f7efe6" />
            </mesh>
            <mesh rotation={[0, 0, -0.5]} position={[0.04, 0, 0]}>
              <coneGeometry args={[0.035, 0.16, 4]} />
              <meshBasicMaterial color="#f7efe6" />
            </mesh>
          </group>
        ))}
      </group>
      <group ref={flies}>
        {butterflySeeds.map((_, index) => (
          <group key={index}>
            <mesh position={[-0.04, 0, 0]} rotation={[0.2, 0.4, 0.3]}>
              <circleGeometry args={[0.055, 8]} />
              <meshBasicMaterial color="#f7d7e2" transparent opacity={0.9} side={THREE.DoubleSide} />
            </mesh>
            <mesh position={[0.04, 0, 0]} rotation={[0.2, -0.4, -0.3]}>
              <circleGeometry args={[0.055, 8]} />
              <meshBasicMaterial color="#e9ddf5" transparent opacity={0.9} side={THREE.DoubleSide} />
            </mesh>
          </group>
        ))}
      </group>
    </group>
  );
}
