"use client";

import { useLayoutEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

export function Particles({
  count,
  reducedMotion,
  color = "#f7efe6",
}: {
  count: number;
  reducedMotion: boolean;
  color?: string;
}) {
  const mesh = useRef<THREE.InstancedMesh>(null);
  const dummy = useMemo(() => new THREE.Object3D(), []);
  const seeds = useMemo(
    () =>
      Array.from({ length: count }, (_, i) => {
        const seed = (i + 1) * 12.9898;
        const rand = (offset: number) => {
          const value = Math.sin(seed + offset) * 43758.5453;
          return value - Math.floor(value);
        };
        return {
          position: [(rand(1) - 0.5) * 36, rand(2) * 16 - 2, (rand(3) - 0.5) * 36] as [
            number,
            number,
            number,
          ],
          scale: 0.012 + rand(4) * 0.02,
        };
      }),
    [count],
  );

  useLayoutEffect(() => {
    if (!mesh.current) return;
    seeds.forEach((seed, index) => {
      dummy.position.set(...seed.position);
      dummy.scale.setScalar(seed.scale);
      dummy.updateMatrix();
      mesh.current?.setMatrixAt(index, dummy.matrix);
    });
    mesh.current.instanceMatrix.needsUpdate = true;
  }, [dummy, seeds]);

  useFrame(({ clock }) => {
    if (!mesh.current || reducedMotion) return;
    mesh.current.rotation.y = clock.elapsedTime * 0.012;
  });

  if (count <= 0) return null;

  return (
    <instancedMesh ref={mesh} args={[undefined, undefined, count]}>
      <sphereGeometry args={[1, 6, 6]} />
      <meshBasicMaterial color={color} transparent opacity={0.45} depthWrite={false} />
    </instancedMesh>
  );
}
