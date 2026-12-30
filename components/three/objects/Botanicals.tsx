"use client";

import { useLayoutEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

export function Botanicals({
  reducedMotion,
  tint = "#f2c9d8",
  count = 80,
}: {
  reducedMotion: boolean;
  tint?: string;
  count?: number;
}) {
  const mesh = useRef<THREE.InstancedMesh>(null);
  const dummy = useMemo(() => new THREE.Object3D(), []);
  const petals = useMemo(
    () =>
      Array.from({ length: count }, (_, i) => {
        const seed = (i + 1) * 17.13;
        const rand = (offset: number) => {
          const value = Math.sin(seed + offset) * 43758.5453;
          return value - Math.floor(value);
        };
        return {
          position: [
            (rand(1) - 0.15) * 12,
            rand(2) * 3.2 - 0.2,
            -4 - rand(3) * 8,
          ] as [number, number, number],
          scale: 0.035 + rand(4) * 0.04,
          spin: rand(5) * Math.PI,
          drift: 0.12 + rand(6) * 0.2,
        };
      }),
    [count],
  );

  useLayoutEffect(() => {
    if (!mesh.current) return;
    petals.forEach((petal, index) => {
      dummy.position.set(...petal.position);
      dummy.rotation.set(petal.spin, petal.spin * 0.4, petal.spin * 0.2);
      dummy.scale.set(petal.scale * 1.4, petal.scale * 0.55, petal.scale);
      dummy.updateMatrix();
      mesh.current?.setMatrixAt(index, dummy.matrix);
    });
    mesh.current.instanceMatrix.needsUpdate = true;
  }, [dummy, petals]);

  useFrame(({ clock }) => {
    if (!mesh.current || reducedMotion) return;
    const t = clock.elapsedTime;
    petals.forEach((petal, index) => {
      dummy.position.set(
        petal.position[0] + Math.sin(t * petal.drift + index) * 0.35,
        petal.position[1] + Math.sin(t * 0.4 + index) * 0.12,
        petal.position[2] + Math.cos(t * petal.drift * 0.7 + index) * 0.2,
      );
      dummy.rotation.set(petal.spin + t * 0.2, petal.spin, t * 0.15);
      dummy.scale.set(petal.scale * 1.4, petal.scale * 0.55, petal.scale);
      dummy.updateMatrix();
      mesh.current?.setMatrixAt(index, dummy.matrix);
    });
    mesh.current.instanceMatrix.needsUpdate = true;
  });

  return (
    <instancedMesh ref={mesh} args={[undefined, undefined, count]}>
      <sphereGeometry args={[1, 8, 6]} />
      <meshStandardMaterial color={tint} roughness={0.48} transparent opacity={0.88} />
    </instancedMesh>
  );
}

export function FloweringTree({
  reducedMotion,
  position = [0, -0.7, 0],
}: {
  reducedMotion: boolean;
  position?: [number, number, number];
}) {
  const group = useRef<THREE.Group>(null);
  useFrame(({ clock }) => {
    if (!group.current || reducedMotion) return;
    group.current.rotation.z = Math.sin(clock.elapsedTime * 0.5) * 0.035;
  });

  return (
    <group ref={group} position={position}>
      <mesh position={[0, 0.55, 0]}>
        <cylinderGeometry args={[0.035, 0.06, 1.15, 8]} />
        <meshStandardMaterial color="#6d5340" roughness={0.9} />
      </mesh>
      {[0, 1, 2, 3, 4, 5, 6].map((index) => {
        const angle = (index / 7) * Math.PI * 2;
        return (
          <group key={index} position={[Math.cos(angle) * 0.22, 1.05 + (index % 3) * 0.08, Math.sin(angle) * 0.22]}>
            <mesh rotation={[0.4, angle, 0.2]}>
              <cylinderGeometry args={[0.012, 0.02, 0.38, 6]} />
              <meshStandardMaterial color="#7a5a44" />
            </mesh>
            {[0, 1, 2].map((petal) => (
              <mesh
                key={petal}
                position={[
                  Math.cos(angle + petal) * 0.08,
                  0.2,
                  Math.sin(angle + petal) * 0.08,
                ]}
                scale={[1.3, 0.45, 1]}
              >
                <sphereGeometry args={[0.07, 8, 6]} />
                <meshStandardMaterial color={petal === 1 ? "#f7d7e2" : "#f2c9d8"} roughness={0.42} />
              </mesh>
            ))}
          </group>
        );
      })}
    </group>
  );
}
