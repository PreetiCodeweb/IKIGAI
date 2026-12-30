"use client";

import { useMemo } from "react";
import * as THREE from "three";

export function Stars({ count = 180 }: { count?: number }) {
  const geometry = useMemo(() => {
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i += 1) {
      const seed = (i + 1) * 19.173;
      const rand = (offset: number) => {
        const value = Math.sin(seed + offset) * 43758.5453;
        return value - Math.floor(value);
      };
      const theta = rand(1) * Math.PI * 2;
      const phi = rand(2) * 0.55;
      const radius = 42 + rand(3) * 8;
      positions[i * 3] = Math.cos(theta) * Math.sin(phi + 0.35) * radius;
      positions[i * 3 + 1] = Math.cos(phi) * radius * 0.55 + 8;
      positions[i * 3 + 2] = Math.sin(theta) * Math.sin(phi + 0.35) * radius;
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    return geo;
  }, [count]);

  return (
    <points geometry={geometry}>
      <pointsMaterial
        color="#fff8ee"
        size={0.08}
        sizeAttenuation
        transparent
        opacity={0.55}
        depthWrite={false}
      />
    </points>
  );
}
