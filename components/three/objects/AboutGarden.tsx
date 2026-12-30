"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { Botanicals } from "@/components/three/objects/Botanicals";
import { Island } from "@/components/three/objects/Island";
import { useWorld } from "@/components/three/WorldProvider";
import type { SceneQuality } from "@/lib/constants/scenes";

const interestTint: Record<string, string> = {
  "ai-ml": "#c9b6e8",
  software: "#bfd7f0",
  research: "#e7b7cf",
  creativity: "#f2c9d8",
};

function makeCloudTexture() {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 256;
  const ctx = canvas.getContext("2d");
  if (!ctx) return new THREE.CanvasTexture(canvas);
  const blobs = [
    [250, 148, 118],
    [160, 156, 84],
    [340, 150, 96],
    [210, 112, 68],
    [310, 118, 72],
    [120, 148, 54],
    [400, 146, 58],
  ];
  blobs.forEach(([x, y, r]) => {
    const gradient = ctx.createRadialGradient(x, y, 6, x, y, r);
    gradient.addColorStop(0, "rgba(255,252,248,0.86)");
    gradient.addColorStop(0.45, "rgba(244,228,240,0.32)");
    gradient.addColorStop(1, "rgba(244,228,240,0)");
    ctx.fillStyle = gradient;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  });
  const texture = new THREE.CanvasTexture(canvas);
  texture.needsUpdate = true;
  return texture;
}

function SkyClouds({ reducedMotion, count }: { reducedMotion: boolean; count: number }) {
  const group = useRef<THREE.Group>(null);
  const texture = useMemo(() => makeCloudTexture(), []);
  const clouds = useMemo(
    () =>
      Array.from({ length: count }, (_, index) => ({
        origin: [
          ((index * 23) % 34) - 16,
          1.4 + (index % 5) * 0.85,
          -6 - (index % 6) * 2.4,
        ] as [number, number, number],
        scale: 3.2 + (index % 4) * 1.1,
        speed: 0.035 + (index % 5) * 0.012,
        phase: index * 1.15,
      })),
    [count],
  );

  useFrame(({ clock, camera }) => {
    if (!group.current) return;
    const t = reducedMotion ? 0 : clock.elapsedTime;
    group.current.children.forEach((child, index) => {
      const cloud = clouds[index];
      if (!cloud) return;
      child.position.x = cloud.origin[0] + Math.sin(t * cloud.speed + cloud.phase) * 2.4;
      child.position.y = cloud.origin[1] + Math.sin(t * 0.12 + cloud.phase) * 0.08;
      child.quaternion.copy(camera.quaternion);
    });
  });

  return (
    <group ref={group}>
      {clouds.map((cloud, index) => (
        <mesh
          key={index}
          position={cloud.origin}
          scale={[cloud.scale * 2.1, cloud.scale * 0.72, 1]}
        >
          <planeGeometry args={[1, 1]} />
          <meshBasicMaterial
            map={texture}
            transparent
            opacity={0.62}
            depthWrite={false}
            toneMapped={false}
          />
        </mesh>
      ))}
    </group>
  );
}

function FloatingBook({
  position,
  rotation,
  color,
  phase,
  reducedMotion,
  open = false,
}: {
  position: [number, number, number];
  rotation: [number, number, number];
  color: string;
  phase: number;
  reducedMotion: boolean;
  open?: boolean;
}) {
  const group = useRef<THREE.Group>(null);

  useFrame(({ clock }) => {
    if (!group.current) return;
    const t = reducedMotion ? 0 : clock.elapsedTime;
    group.current.position.y = position[1] + Math.sin(t * (0.45 + phase * 0.08) + phase) * 0.16;
    group.current.position.x = position[0] + Math.cos(t * 0.22 + phase) * 0.12;
    group.current.rotation.z = rotation[2] + Math.sin(t * 0.35 + phase) * (reducedMotion ? 0 : 0.12);
    group.current.rotation.y = rotation[1] + Math.sin(t * 0.18 + phase) * (reducedMotion ? 0 : 0.08);
  });

  return (
    <group ref={group} position={position} rotation={rotation}>
      {open ? (
        <>
          <mesh position={[-0.16, 0, 0]} rotation={[0.15, 0.35, 0.08]}>
            <boxGeometry args={[0.34, 0.02, 0.42]} />
            <meshStandardMaterial color="#f7efe6" roughness={0.72} />
          </mesh>
          <mesh position={[0.16, 0, 0]} rotation={[0.12, -0.32, -0.06]}>
            <boxGeometry args={[0.34, 0.02, 0.42]} />
            <meshStandardMaterial color="#fffaf4" roughness={0.7} />
          </mesh>
        </>
      ) : (
        <mesh>
          <boxGeometry args={[0.42, 0.08, 0.56]} />
          <meshStandardMaterial color={color} roughness={0.55} />
        </mesh>
      )}
    </group>
  );
}

function Ribbon({
  position,
  rotation,
  reducedMotion,
  phase,
}: {
  position: [number, number, number];
  rotation: [number, number, number];
  reducedMotion: boolean;
  phase: number;
}) {
  const mesh = useRef<THREE.Mesh>(null);
  useFrame(({ clock }) => {
    if (!mesh.current || reducedMotion) return;
    const t = clock.elapsedTime;
    mesh.current.rotation.z = rotation[2] + Math.sin(t * 0.25 + phase) * 0.18;
    mesh.current.position.y = position[1] + Math.sin(t * 0.3 + phase) * 0.08;
  });
  return (
    <mesh ref={mesh} position={position} rotation={rotation}>
      <torusGeometry args={[1.15, 0.012, 8, 72, Math.PI * 1.15]} />
      <meshStandardMaterial
        color="#fff8fb"
        emissive="#f2c9d8"
        emissiveIntensity={0.25}
        transparent
        opacity={0.72}
        roughness={0.2}
      />
    </mesh>
  );
}

export function AboutGarden({ quality }: { quality: SceneQuality }) {
  const { reducedMotion, interestId } = useWorld();
  const petalTint = interestId ? interestTint[interestId] : "#f2c9d8";
  const petalCount = quality === "low" ? 28 : quality === "medium" ? 48 : 72;

  return (
    <group>
      <SkyClouds reducedMotion={reducedMotion} count={quality === "low" ? 6 : 10} />
      <group position={[2.6, -2.6, -18]} scale={0.42}>
        <Island position={[0, 0, 0]} reducedMotion={reducedMotion} quality={quality} crown />
      </group>
      {quality === "low" ? null : (
        <group position={[5.4, -1.8, -22]} scale={0.32}>
          <Island position={[0, 0, 0]} reducedMotion={reducedMotion} quality={quality} crown={false} />
        </group>
      )}
      <Botanicals reducedMotion={reducedMotion} count={petalCount} tint={petalTint} />
      <FloatingBook
        position={[3.8, 2.4, -3.2]}
        rotation={[0.2, 0.4, 0.35]}
        color="#d7c4ef"
        phase={0.4}
        reducedMotion={reducedMotion}
      />
      <FloatingBook
        position={[3.1, 0.4, -2.4]}
        rotation={[0.4, -0.2, -0.15]}
        color="#f7efe6"
        phase={1.7}
        reducedMotion={reducedMotion}
        open
      />
      <Ribbon position={[2.4, 1.6, -2.2]} rotation={[1.1, -0.4, 0.8]} reducedMotion={reducedMotion} phase={1.4} />
      <Ribbon position={[0.6, 0.4, -3.4]} rotation={[0.3, 0.8, -0.2]} reducedMotion={reducedMotion} phase={2.1} />
    </group>
  );
}
