"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

function applyOpacity(object: THREE.Object3D, weight: number) {
  object.traverse((child) => {
    const mesh = child as THREE.Mesh;
    if (!mesh.material) return;
    const materials = Array.isArray(mesh.material) ? mesh.material : [mesh.material];
    materials.forEach((material) => {
      if (!("opacity" in material)) return;
      if (material.userData.baseOpacity === undefined) {
        material.userData.baseOpacity = material.opacity ?? 1;
        material.userData.baseTransparent = material.transparent;
      }
      material.transparent = true;
      material.opacity = material.userData.baseOpacity * weight;
      material.depthWrite = material.opacity > 0.92 && !material.userData.keepDepthWriteOff;
    });
  });
}

export function FadeGroup({
  weight,
  children,
  drift = 0.55,
}: {
  weight: number;
  children: React.ReactNode;
  drift?: number;
}) {
  const group = useRef<THREE.Group>(null);
  const current = useRef(weight);

  useFrame((_, delta) => {
    if (!group.current) return;
    current.current = THREE.MathUtils.damp(current.current, weight, 3.2, delta);
    const value = current.current;
    group.current.visible = value > 0.02;
    group.current.position.y = (1 - value) * drift;
    applyOpacity(group.current, value);
  });

  return <group ref={group}>{children}</group>;
}
