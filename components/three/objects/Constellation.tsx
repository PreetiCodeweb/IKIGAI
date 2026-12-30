"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { toolkitFlat } from "@/lib/data/toolkit";

export function Constellation({
  reducedMotion,
  activeName,
}: {
  reducedMotion: boolean;
  activeName: string | null;
}) {
  const group = useRef<THREE.Group>(null);
  const nodes = useMemo(
    () =>
      toolkitFlat.map((item, index) => {
        const angle = (index / toolkitFlat.length) * Math.PI * 2;
        const radius = 3.2 + (index % 3) * 0.45;
        return {
          ...item,
          position: [
            Math.cos(angle) * radius,
            Math.sin(index * 0.7) * 1.1,
            Math.sin(angle) * radius - 6,
          ] as [number, number, number],
        };
      }),
    [],
  );

  useFrame(({ clock }) => {
    if (!group.current || reducedMotion) return;
    group.current.rotation.y = clock.elapsedTime * 0.04;
  });

  return (
    <group ref={group}>
      {nodes.map((node) => (
        <mesh key={node.name} position={node.position} scale={activeName === node.name ? 1.55 : 1}>
          <sphereGeometry args={[0.07, 16, 16]} />
          <meshStandardMaterial
            color={activeName === node.name ? "#80618f" : "#e9ddf5"}
            emissive="#f2c9d8"
            emissiveIntensity={0.4}
            roughness={0.25}
          />
        </mesh>
      ))}
    </group>
  );
}
