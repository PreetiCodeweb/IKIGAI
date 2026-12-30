"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { FloweringTree } from "@/components/three/objects/Botanicals";

export function GlassVitrine({
  reducedMotion,
  transmission = true,
}: {
  reducedMotion: boolean;
  transmission?: boolean;
}) {
  const shards = useRef<THREE.Group>(null);
  const rings = useRef<THREE.Group>(null);

  useFrame(({ clock }) => {
    const t = reducedMotion ? 0 : clock.elapsedTime;
    if (shards.current) {
      shards.current.children.forEach((child, index) => {
        child.position.y = Math.sin(t * 0.4 + index) * 0.08;
        child.rotation.y = t * 0.12 + index;
      });
    }
    if (rings.current) rings.current.rotation.y = t * 0.16;
  });

  const glass = transmission
    ? {
        color: "#e9ddf5",
        transparent: true,
        opacity: 0.28,
        roughness: 0.06,
        metalness: 0.04,
        transmission: 0.82,
        thickness: 0.45,
        ior: 1.2,
      }
    : {
        color: "#e9ddf5",
        transparent: true,
        opacity: 0.22,
        roughness: 0.12,
        metalness: 0.02,
      };

  return (
    <group position={[0, 0.15, -4]}>
      <mesh>
        <boxGeometry args={[2.5, 2.9, 2.5]} />
        <meshPhysicalMaterial {...glass} />
      </mesh>
      <mesh>
        <boxGeometry args={[2.54, 2.94, 2.54]} />
        <meshBasicMaterial color="#f7efe6" transparent opacity={0.08} wireframe />
      </mesh>
      <FloweringTree reducedMotion={reducedMotion} />
      <group ref={rings}>
        <mesh rotation={[Math.PI / 2.3, 0.2, 0]}>
          <torusGeometry args={[0.95, 0.012, 8, 72]} />
          <meshStandardMaterial color="#dce8f5" emissive="#c9b6e8" emissiveIntensity={0.25} />
        </mesh>
        <mesh rotation={[Math.PI / 1.8, 0.6, 0.2]}>
          <torusGeometry args={[1.15, 0.01, 8, 72]} />
          <meshStandardMaterial color="#f2c9d8" emissive="#f2c9d8" emissiveIntensity={0.18} />
        </mesh>
      </group>
      <group ref={shards}>
        {[
          [-1.5, 0.8, 0.4],
          [1.45, 0.3, -0.3],
          [0.8, 1.3, 0.9],
          [-0.9, -0.2, 1.2],
        ].map((pos, index) => (
          <mesh key={index} position={pos as [number, number, number]} rotation={[0.4, index, 0.2]}>
            <octahedronGeometry args={[0.12, 0]} />
            <meshPhysicalMaterial
              color="#f7efe6"
              transparent
              opacity={0.55}
              roughness={0.08}
              transmission={transmission ? 0.6 : 0}
            />
          </mesh>
        ))}
      </group>
    </group>
  );
}
