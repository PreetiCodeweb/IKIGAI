"use client";

import { useMemo, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import type { Palette } from "@/components/three/palette";

export function WorldLights({
  palette,
  shadows,
  reducedMotion,
}: {
  palette: Palette;
  shadows: boolean;
  reducedMotion: boolean;
}) {
  const fog = useRef<THREE.Fog>(null);
  const hemi = useRef<THREE.HemisphereLight>(null);
  const scene = useThree((state) => state.scene);
  const fogTarget = useMemo(() => new THREE.Color(), []);
  const skyTarget = useMemo(() => new THREE.Color(), []);
  const groundTarget = useMemo(() => new THREE.Color(), []);

  useFrame((_, delta) => {
    const mix = reducedMotion ? 1 : 1 - Math.exp(-delta * 2.2);
    fogTarget.set(palette.fog);
    skyTarget.set(palette.top);
    groundTarget.set(palette.horizon);
    fog.current?.color.lerp(fogTarget, mix);
    hemi.current?.color.lerp(skyTarget, mix);
    hemi.current?.groundColor.lerp(groundTarget, mix);
    if (scene.fog && "color" in scene.fog) {
      scene.fog.color.lerp(fogTarget, mix);
    }
  });

  return (
    <>
      <fog ref={fog} attach="fog" args={[palette.fog, 22, 64]} />
      <ambientLight intensity={0.78} color="#fff4ea" />
      <directionalLight
        position={[6.5, 10, 6]}
        intensity={1.35}
        color="#ffe4c4"
        castShadow={shadows}
      />
      <directionalLight position={[-6, 4, -4]} intensity={0.42} color="#d4c6ee" />
      <hemisphereLight ref={hemi} args={[palette.top, palette.horizon, 0.62]} />
    </>
  );
}
