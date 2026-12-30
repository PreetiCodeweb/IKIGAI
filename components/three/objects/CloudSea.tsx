"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

function makeCloudTexture() {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 256;
  const ctx = canvas.getContext("2d");
  if (!ctx) return new THREE.Texture();
  ctx.clearRect(0, 0, 512, 256);
  const blobs = [
    [256, 150, 120],
    [170, 158, 86],
    [340, 156, 92],
    [220, 118, 70],
    [300, 122, 74],
    [130, 150, 58],
    [390, 148, 60],
  ];
  blobs.forEach(([x, y, r]) => {
    const gradient = ctx.createRadialGradient(x, y, 8, x, y, r);
    gradient.addColorStop(0, "rgba(255,248,250,0.82)");
    gradient.addColorStop(0.4, "rgba(242,214,228,0.38)");
    gradient.addColorStop(1, "rgba(232,210,232,0)");
    ctx.fillStyle = gradient;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  });
  const texture = new THREE.CanvasTexture(canvas);
  texture.needsUpdate = true;
  return texture;
}

export function CloudSea({
  count,
  reducedMotion,
}: {
  count: number;
  reducedMotion: boolean;
}) {
  const group = useRef<THREE.Group>(null);
  const texture = useMemo(() => makeCloudTexture(), []);
  const clouds = useMemo(
    () =>
      Array.from({ length: count }, (_, index) => ({
        origin: [
          ((index * 19) % 52) - 26,
          -2.35 + ((index * 7) % 6) * 0.18,
          -6 - ((index * 13) % 24),
        ] as [number, number, number],
        scale: 6.2 + (index % 5) * 1.25,
        speed: 0.028 + (index % 4) * 0.01,
        phase: index * 0.7,
      })),
    [count],
  );

  useFrame(({ clock, camera }) => {
    if (!group.current) return;
    const t = reducedMotion ? 0 : clock.elapsedTime;
    group.current.children.forEach((child, index) => {
      const cloud = clouds[index];
      if (!cloud) return;
      child.position.x = cloud.origin[0] + Math.sin(t * cloud.speed + cloud.phase) * 1.6;
      child.position.y = cloud.origin[1] + Math.sin(t * 0.16 + cloud.phase) * 0.07;
      child.position.z = cloud.origin[2];
      child.quaternion.copy(camera.quaternion);
    });
  });

  return (
    <group ref={group}>
      {clouds.map((cloud, index) => (
        <mesh key={index} position={cloud.origin} scale={[cloud.scale * 1.85, cloud.scale * 0.62, 1]}>
          <planeGeometry args={[1, 1]} />
          <meshBasicMaterial
            map={texture}
            transparent
            opacity={0.84}
            depthWrite={false}
            toneMapped={false}
          />
        </mesh>
      ))}
    </group>
  );
}
