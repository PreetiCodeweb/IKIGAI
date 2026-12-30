"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { atmosphereFragment, atmosphereVertex } from "@/components/three/shaders/atmosphere";
import type { Palette } from "@/components/three/palette";

export function Atmosphere({
  palette,
  reducedMotion,
}: {
  palette: Palette;
  reducedMotion: boolean;
}) {
  const material = useRef<THREE.ShaderMaterial>(null);
  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uTop: { value: new THREE.Color(palette.top) },
      uHorizon: { value: new THREE.Color(palette.horizon) },
      uBottom: { value: new THREE.Color(palette.bottom) },
      uGlow: { value: new THREE.Color(palette.glow) },
    }),
    // Initial palette only; later values lerp in the frame loop.
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [],
  );
  const targets = useMemo(
    () => ({
      top: new THREE.Color(),
      horizon: new THREE.Color(),
      bottom: new THREE.Color(),
      glow: new THREE.Color(),
    }),
    [],
  );

  useFrame(({ clock }, delta) => {
    if (!material.current) return;
    const mix = reducedMotion ? 1 : 1 - Math.exp(-delta * 2.4);
    targets.top.set(palette.top);
    targets.horizon.set(palette.horizon);
    targets.bottom.set(palette.bottom);
    targets.glow.set(palette.glow);
    material.current.uniforms.uTime.value = reducedMotion ? 0 : clock.elapsedTime;
    material.current.uniforms.uTop.value.lerp(targets.top, mix);
    material.current.uniforms.uHorizon.value.lerp(targets.horizon, mix);
    material.current.uniforms.uBottom.value.lerp(targets.bottom, mix);
    material.current.uniforms.uGlow.value.lerp(targets.glow, mix);
  });

  return (
    <mesh scale={80}>
      <sphereGeometry args={[1, 48, 48]} />
      <shaderMaterial
        ref={material}
        vertexShader={atmosphereVertex}
        fragmentShader={atmosphereFragment}
        uniforms={uniforms}
        side={THREE.BackSide}
        depthWrite={false}
      />
    </mesh>
  );
}
