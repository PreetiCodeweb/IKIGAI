"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

export function Staircase({ reducedMotion }: { reducedMotion: boolean }) {
  const group = useRef<THREE.Group>(null);
  useFrame(({ clock }) => {
    if (!group.current || reducedMotion) return;
    group.current.position.y = -1.15 + Math.sin(clock.elapsedTime * 0.28) * 0.06;
  });

  return (
    <group ref={group} position={[0, -1.15, -7]}>
      {Array.from({ length: 11 }, (_, index) => (
        <group key={index} position={[index * 0.52 - 2.5, index * 0.34, -index * 0.32]}>
          <mesh receiveShadow>
            <boxGeometry args={[1.45, 0.1, 0.78]} />
            <meshStandardMaterial color={index % 2 === 0 ? "#efe4d4" : "#e7d3c4"} roughness={0.72} />
          </mesh>
          <mesh position={[0.62, 0.12, 0.28]} scale={[1.2, 0.4, 1]}>
            <sphereGeometry args={[0.07, 8, 6]} />
            <meshStandardMaterial color="#f2c9d8" roughness={0.45} />
          </mesh>
          {index % 2 === 0 ? (
            <mesh position={[-0.58, 0.1, -0.22]} scale={[1.1, 0.4, 1]}>
              <sphereGeometry args={[0.06, 8, 6]} />
              <meshStandardMaterial color="#f7d7e2" roughness={0.45} />
            </mesh>
          ) : null}
        </group>
      ))}
      <mesh position={[-2.7, 0.7, 0.2]}>
        <cylinderGeometry args={[0.04, 0.05, 1.6, 8]} />
        <meshStandardMaterial color="#d9c4b0" />
      </mesh>
    </group>
  );
}
