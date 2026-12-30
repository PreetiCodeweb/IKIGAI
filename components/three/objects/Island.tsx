"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { useTexture } from "@react-three/drei";
import * as THREE from "three";
import { fbm } from "@/lib/utils/noise";
import { waterfallFragment, waterfallVertex } from "@/components/three/shaders/waterfall";

function prepareTexture(texture: THREE.Texture | THREE.Texture[]) {
  const maps = Array.isArray(texture) ? texture : [texture];
  maps.forEach((map) => {
    map.colorSpace = THREE.SRGBColorSpace;
    map.anisotropy = 8;
  });
}

function makeIslandRock(detail: number) {
  const radial = detail >= 5 ? 56 : 32;
  const heightSegs = detail >= 5 ? 28 : 16;
  const geometry = new THREE.CylinderGeometry(2.62, 0.38, 3.35, radial, heightSegs, false);
  const position = geometry.attributes.position;
  const colors = new Float32Array(position.count * 3);
  const vertex = new THREE.Vector3();
  const rock = new THREE.Color("#8d7364");
  const cliff = new THREE.Color("#6f5a4e");
  const moss = new THREE.Color("#7f8d64");
  const soil = new THREE.Color("#c4a882");
  const mixed = new THREE.Color();

  for (let i = 0; i < position.count; i += 1) {
    vertex.fromBufferAttribute(position, i);
    const n = fbm(vertex.x * 0.55, vertex.y * 0.7, vertex.z * 0.55, 5);
    const ridge = fbm(vertex.x * 1.7 + 4, vertex.y * 1.4, vertex.z * 1.7, 3);
    const grit = fbm(vertex.x * 4.2, vertex.y * 3.8, vertex.z * 4.2, 2);
    const top = vertex.y > 1.35;
    const rim = vertex.y > 1.05 && vertex.y <= 1.35;

    if (top) {
      vertex.y = 1.48 + n * 0.05;
      vertex.x *= 0.98 + n * 0.04;
      vertex.z *= 0.98 + n * 0.04;
    } else {
      const taper = THREE.MathUtils.clamp((1.2 - vertex.y) / 2.9, 0, 1);
      const swell = 1 + n * 0.22 + ridge * 0.12 + grit * 0.05;
      vertex.x *= swell;
      vertex.z *= swell;
      vertex.y -= taper * (0.18 + n * 0.42);
      if (rim) {
        vertex.x *= 1.04;
        vertex.z *= 1.04;
      }
      if (vertex.y < -1.35) {
        vertex.x *= 0.72 + n * 0.1;
        vertex.z *= 0.72 + n * 0.1;
      }
    }

    position.setXYZ(i, vertex.x, vertex.y, vertex.z);

    if (vertex.y > 1.28) mixed.copy(moss).lerp(soil, 0.22 + n * 0.2);
    else if (vertex.y > 0.85) mixed.copy(soil).lerp(rock, 0.4);
    else mixed.copy(cliff).lerp(rock, 0.35 + n * 0.3).offsetHSL(0, 0, (n - 0.5) * 0.07);
    colors[i * 3] = mixed.r;
    colors[i * 3 + 1] = mixed.g;
    colors[i * 3 + 2] = mixed.b;
  }

  geometry.setAttribute("color", new THREE.BufferAttribute(colors, 3));
  geometry.computeVertexNormals();
  return geometry;
}

function Citadel({ reducedMotion }: { reducedMotion: boolean }) {
  const glow = useRef<THREE.Group>(null);
  useFrame(({ clock }) => {
    if (!glow.current || reducedMotion) return;
    glow.current.children.forEach((child, index) => {
      const mesh = child as THREE.Mesh;
      const material = mesh.material as THREE.MeshStandardMaterial;
      if (material?.emissiveIntensity !== undefined) {
        material.emissiveIntensity = 0.55 + Math.sin(clock.elapsedTime * 1.1 + index) * 0.12;
      }
    });
  });

  const stone = "#efe4d6";
  const roof = "#d9c4ea";
  const windowMat = {
    color: "#f7e7c8",
    emissive: "#f2c9d8",
    emissiveIntensity: 0.62,
    roughness: 0.28,
  };

  return (
    <group position={[0, 1.5, 0]}>
      <mesh position={[0, 0.06, 0]} receiveShadow>
        <cylinderGeometry args={[1.42, 1.52, 0.12, 28]} />
        <meshStandardMaterial color="#e7d8c8" roughness={0.62} />
      </mesh>
      <mesh position={[0, 0.28, 0.18]} receiveShadow>
        <boxGeometry args={[1.7, 0.32, 0.55]} />
        <meshStandardMaterial color="#eadccb" roughness={0.52} />
      </mesh>
      {[
        [-0.72, 0.42, 0.18, 0.84],
        [-0.28, 0.5, 0.22, 1.02],
        [0.22, 0.58, 0.24, 1.18],
        [0.68, 0.46, 0.18, 0.92],
        [0.08, 0.92, -0.42, 1.85],
        [-0.46, 0.7, -0.38, 1.38],
        [0.52, 0.78, -0.28, 1.55],
      ].map(([x, , r, height], index) => (
        <group key={index} position={[x, 0, 0.12 - index * 0.04]}>
          <mesh position={[0, height / 2, 0]} castShadow>
            <cylinderGeometry args={[r * 0.86, r, height, 10]} />
            <meshStandardMaterial color={stone} roughness={0.48} />
          </mesh>
          <mesh position={[0, height + 0.16, 0]} castShadow>
            <coneGeometry args={[r * 1.15, 0.38, 10]} />
            <meshStandardMaterial color={roof} roughness={0.4} />
          </mesh>
          <mesh position={[0, height * 0.62, r * 0.92]}>
            <boxGeometry args={[0.08, 0.14, 0.03]} />
            <meshStandardMaterial {...windowMat} />
          </mesh>
        </group>
      ))}
      <mesh position={[0.02, 0.42, 0.62]} rotation={[0, 0, Math.PI / 2]}>
        <torusGeometry args={[0.28, 0.045, 8, 18, Math.PI]} />
        <meshStandardMaterial color="#eadccb" roughness={0.5} />
      </mesh>
      <mesh position={[-0.55, 0.28, 0.7]}>
        <boxGeometry args={[0.08, 0.56, 0.08]} />
        <meshStandardMaterial color="#eadccb" roughness={0.5} />
      </mesh>
      <mesh position={[0.58, 0.28, 0.7]}>
        <boxGeometry args={[0.08, 0.56, 0.08]} />
        <meshStandardMaterial color="#eadccb" roughness={0.5} />
      </mesh>
      <group ref={glow}>
        {[
          [0.08, 1.15, -0.18],
          [-0.46, 0.95, -0.16],
          [0.52, 1.05, -0.08],
          [0.22, 0.72, 0.42],
        ].map((pos, index) => (
          <mesh key={index} position={pos as [number, number, number]}>
            <sphereGeometry args={[0.045, 10, 10]} />
            <meshStandardMaterial
              color="#fff4e4"
              emissive="#f7d7e2"
              emissiveIntensity={0.7}
              roughness={0.2}
            />
          </mesh>
        ))}
      </group>
    </group>
  );
}

function IslandBlossoms() {
  const blossom = useTexture("/images/hero/blossom-branch.png", prepareTexture);
  return (
    <group>
      {[
        { p: [-1.35, 1.72, 0.85] as [number, number, number], r: -0.4, s: 1.15 },
        { p: [1.45, 1.68, 0.55] as [number, number, number], r: 0.55, s: 1.05 },
        { p: [0.15, 1.62, 1.35] as [number, number, number], r: 0.1, s: 0.82 },
      ].map((item, index) => (
        <mesh key={index} position={item.p} rotation={[0.1, item.r, 0.08]} scale={item.s}>
          <planeGeometry args={[1.35, 1.28]} />
          <meshBasicMaterial
            map={blossom}
            transparent
            alphaTest={0.12}
            depthWrite={false}
            toneMapped={false}
            side={THREE.DoubleSide}
          />
        </mesh>
      ))}
    </group>
  );
}

export function Island({
  position = [3.7, 0.45, -8.2],
  reducedMotion,
  crown = true,
  quality = "high",
  scale = 1,
}: {
  position?: [number, number, number];
  reducedMotion: boolean;
  crown?: boolean;
  quality?: "high" | "medium" | "low" | "fallback";
  scale?: number;
}) {
  const group = useRef<THREE.Group>(null);
  const rings = useRef<THREE.Group>(null);
  const waterA = useRef<THREE.ShaderMaterial>(null);
  const waterB = useRef<THREE.ShaderMaterial>(null);
  const rock = useMemo(() => makeIslandRock(quality === "low" ? 3 : 5), [quality]);
  const uniformsA = useMemo(() => ({ uTime: { value: 0 } }), []);
  const uniformsB = useMemo(() => ({ uTime: { value: 0 } }), []);
  const roots = useMemo(
    () =>
      Array.from({ length: quality === "low" ? 7 : 12 }, (_, index) => ({
        x: Math.cos(index * 0.92) * (1.15 + (index % 3) * 0.18),
        z: Math.sin(index * 0.92) * (1.05 + (index % 4) * 0.12),
        h: 1.15 + (index % 4) * 0.32,
        tilt: 0.28 + (index % 3) * 0.08,
      })),
    [quality],
  );

  useFrame(({ clock }) => {
    const t = reducedMotion ? 0 : clock.elapsedTime;
    if (group.current) {
      group.current.position.y = position[1] + Math.sin(t * 0.32) * 0.09;
      group.current.rotation.y = Math.sin(t * 0.07) * 0.04;
    }
    if (rings.current) rings.current.rotation.y = t * 0.16;
    if (waterA.current) waterA.current.uniforms.uTime.value = t;
    if (waterB.current) waterB.current.uniforms.uTime.value = t * 1.05;
  });

  return (
    <group ref={group} position={position} scale={scale}>
      <mesh geometry={rock} castShadow receiveShadow>
        <meshStandardMaterial vertexColors roughness={0.9} metalness={0.03} />
      </mesh>
      <mesh position={[0.02, 1.52, 0.02]} scale={[1.28, 0.1, 1.22]} receiveShadow>
        <sphereGeometry args={[1.62, 28, 16]} />
        <meshStandardMaterial color="#8b986c" roughness={0.86} />
      </mesh>
      {!crown ? (
        <mesh position={[0.1, 1.78, 0.05]}>
          <sphereGeometry args={[0.42, 12, 10]} />
          <meshStandardMaterial color="#8f9a70" roughness={0.8} />
        </mesh>
      ) : null}
      {roots.map((root, index) => (
        <mesh
          key={index}
          position={[root.x, -0.55 - root.h * 0.28, root.z]}
          rotation={[root.tilt, index * 0.4, 0.12]}
        >
          <cylinderGeometry args={[0.018, 0.05, root.h, 6]} />
          <meshStandardMaterial color="#6a4e3c" roughness={0.95} />
        </mesh>
      ))}
      {crown ? <Citadel reducedMotion={reducedMotion} /> : null}
      {crown && quality !== "low" ? <IslandBlossoms /> : null}
      {crown ? (
        <group ref={rings} position={[0.1, 2.15, 0]}>
          <mesh rotation={[Math.PI / 2.2, 0.18, 0.1]}>
            <torusGeometry args={[2.15, 0.018, 10, 96]} />
            <meshStandardMaterial
              color="#f3e6d4"
              emissive="#e9ddf5"
              emissiveIntensity={0.35}
              roughness={0.22}
              metalness={0.18}
              transparent
              opacity={0.85}
            />
          </mesh>
          <mesh rotation={[Math.PI / 2.05, -0.22, 0.35]}>
            <torusGeometry args={[2.55, 0.012, 8, 96]} />
            <meshStandardMaterial
              color="#f7efe6"
              emissive="#f2c9d8"
              emissiveIntensity={0.22}
              roughness={0.25}
              transparent
              opacity={0.7}
            />
          </mesh>
        </group>
      ) : null}
      {crown ? (
        <>
          <mesh position={[-0.35, -0.15, 2.15]} rotation={[0.06, -0.08, 0.02]}>
            <planeGeometry args={[0.26, 2.15]} />
            <shaderMaterial
              ref={waterA}
              vertexShader={waterfallVertex}
              fragmentShader={waterfallFragment}
              uniforms={uniformsA}
              transparent
              depthWrite={false}
              side={THREE.DoubleSide}
            />
          </mesh>
          <mesh position={[0.72, -0.28, 1.95]} rotation={[0.04, 0.18, -0.03]}>
            <planeGeometry args={[0.18, 1.9]} />
            <shaderMaterial
              ref={waterB}
              vertexShader={waterfallVertex}
              fragmentShader={waterfallFragment}
              uniforms={uniformsB}
              transparent
              depthWrite={false}
              side={THREE.DoubleSide}
            />
          </mesh>
        </>
      ) : null}
    </group>
  );
}
