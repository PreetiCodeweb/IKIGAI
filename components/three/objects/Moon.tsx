"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

export function Moon({
  position = [6.4, 5.4, -15],
  reducedMotion,
  scale = 1,
}: {
  position?: [number, number, number];
  reducedMotion: boolean;
  scale?: number;
}) {
  const group = useRef<THREE.Group>(null);
  const rings = useRef<THREE.Group>(null);

  useFrame(({ clock }) => {
    if (!group.current) return;
    const t = reducedMotion ? 0 : clock.elapsedTime;
    group.current.position.y = position[1] + Math.sin(t * 0.16) * 0.06;
    if (rings.current) {
      rings.current.rotation.z = t * 0.05;
      rings.current.rotation.y = t * 0.03;
    }
  });

  return (
    <group ref={group} position={position} scale={scale}>
      <mesh>
        <sphereGeometry args={[2.35, 48, 48]} />
        <meshStandardMaterial
          color="#f4e8f4"
          emissive="#e8d4ea"
          emissiveIntensity={0.48}
          roughness={0.82}
        />
      </mesh>
      <mesh scale={1.22}>
        <sphereGeometry args={[2.35, 32, 32]} />
        <meshBasicMaterial color="#f3e0ee" transparent opacity={0.18} depthWrite={false} />
      </mesh>
      <mesh scale={1.62}>
        <sphereGeometry args={[2.35, 24, 24]} />
        <meshBasicMaterial color="#f2c9d8" transparent opacity={0.12} depthWrite={false} />
      </mesh>
      <group ref={rings} rotation={[0.42, 0.18, 0.55]}>
        <mesh>
          <torusGeometry args={[3.35, 0.018, 10, 128]} />
          <meshBasicMaterial color="#f7efe6" transparent opacity={0.72} depthWrite={false} />
        </mesh>
        <mesh rotation={[0.35, 0.2, 0.4]}>
          <torusGeometry args={[3.85, 0.012, 8, 128]} />
          <meshBasicMaterial color="#f2c9d8" transparent opacity={0.5} depthWrite={false} />
        </mesh>
        <mesh rotation={[-0.25, 0.45, -0.2]}>
          <torusGeometry args={[4.25, 0.01, 8, 128]} />
          <meshBasicMaterial color="#e9ddf5" transparent opacity={0.38} depthWrite={false} />
        </mesh>
      </group>
    </group>
  );
}
