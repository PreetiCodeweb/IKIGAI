"use client";
/* eslint-disable react-hooks/immutability -- Three.js cameras are mutated in the render loop. */

import { useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import type { SceneId } from "@/lib/constants/scenes";

type Keyframe = {
  t: number;
  position: [number, number, number];
  target: [number, number, number];
  fov: number;
};

const homeKeys: Keyframe[] = [
  { t: 0, position: [-0.55, 1.72, 11.35], target: [1.95, -0.05, -2.1], fov: 41 },
  { t: 0.16, position: [-0.15, 1.55, 9.4], target: [1.75, 0.25, -2.8], fov: 40 },
  { t: 0.3, position: [0.15, 1.48, 7.1], target: [0.35, 0.72, -4.8], fov: 41 },
  { t: 0.48, position: [0, 1.35, 5.6], target: [0, 0.55, -4], fov: 40 },
  { t: 0.62, position: [1.1, 2.15, 6.8], target: [0, 1.05, -6], fov: 42 },
  { t: 0.76, position: [0, 2.5, 9.2], target: [0, 0.55, -6], fov: 48 },
  { t: 0.88, position: [0.3, 1.7, 9.6], target: [0, 0.4, -6], fov: 46 },
  { t: 1, position: [0, 1.45, 10.4], target: [0.4, 0.35, -4.5], fov: 44 },
];

const pageKeys: Record<Exclude<SceneId, "hero" | "toolkit">, Keyframe> = {
  about: { t: 0, position: [0.35, 1.55, 10.4], target: [1.6, -0.55, -10], fov: 40 },
  projects: { t: 0, position: [0, 1.6, 9], target: [0, 0.6, -6], fov: 44 },
  ledgermind: { t: 0, position: [0.4, 1.4, 7], target: [0, 0.5, -4], fov: 40 },
  polyglot: { t: 0, position: [-0.4, 1.5, 7.2], target: [0, 0.6, -4], fov: 40 },
  options: { t: 0, position: [0, 1.7, 7.4], target: [0, 0.5, -4], fov: 42 },
  research: { t: 0, position: [0, 1.4, 7], target: [0, 0.5, -4], fov: 40 },
  journey: { t: 0, position: [1.4, 2.2, 8], target: [0, 1, -6], fov: 44 },
  writing: { t: 0, position: [0.3, 1.3, 6.5], target: [0, 0.4, -3], fov: 40 },
  contact: { t: 0, position: [0, 1.6, 10], target: [0, 0.4, -5], fov: 45 },
};

function lerpKey(progress: number) {
  const t = Math.min(1, Math.max(0, progress));
  let index = 0;
  while (index < homeKeys.length - 2 && homeKeys[index + 1].t < t) index += 1;
  const a = homeKeys[index];
  const b = homeKeys[index + 1];
  const span = b.t - a.t || 1;
  const local = (t - a.t) / span;
  const smooth = local * local * (3 - 2 * local);
  return {
    position: a.position.map((value, i) => THREE.MathUtils.lerp(value, b.position[i], smooth)) as [
      number,
      number,
      number,
    ],
    target: a.target.map((value, i) => THREE.MathUtils.lerp(value, b.target[i], smooth)) as [
      number,
      number,
      number,
    ],
    fov: THREE.MathUtils.lerp(a.fov, b.fov, smooth),
  };
}

const desired = new THREE.Vector3();
const look = new THREE.Vector3();
const currentLook = new THREE.Vector3();

export function CameraRig({
  sceneId,
  progress,
  pointerRef,
  reducedMotion,
  mobile,
}: {
  sceneId: SceneId;
  progress: number;
  pointerRef: React.MutableRefObject<{ x: number; y: number }>;
  reducedMotion: boolean;
  mobile: boolean;
}) {
  const camera = useThree((state) => state.camera);
  const primed = useRef(false);

  useFrame((_, delta) => {
    const key =
      sceneId === "hero" || sceneId === "toolkit"
        ? lerpKey(reducedMotion ? 0 : progress)
        : pageKeys[sceneId];

    if (mobile && (sceneId === "hero" || sceneId === "toolkit") && (reducedMotion || progress < 0.16)) {
      desired.set(-0.55, 2.85, 14.6);
      look.set(1.55, 1.35, -5.2);
    } else {
      const travel = mobile ? 0.55 : 1;
      desired.set(key.position[0] * travel, key.position[1], key.position[2]);
      look.set(key.target[0], key.target[1], key.target[2]);
    }

    if (!reducedMotion && !mobile) {
      desired.x += pointerRef.current.x * 0.18;
      desired.y += -pointerRef.current.y * 0.1;
    }

    const follow = reducedMotion ? 1 : 1 - Math.exp(-delta * 3.4);
    if (!primed.current) {
      camera.position.copy(desired);
      currentLook.copy(look);
      primed.current = true;
    }
    camera.position.lerp(desired, follow);
    currentLook.lerp(look, follow);
    camera.lookAt(currentLook);
    if (camera instanceof THREE.PerspectiveCamera) {
      const fov = mobile && progress < 0.16 ? 46 : key.fov;
      camera.fov = THREE.MathUtils.lerp(camera.fov, fov, follow);
      camera.updateProjectionMatrix();
    }
  });

  return null;
}
