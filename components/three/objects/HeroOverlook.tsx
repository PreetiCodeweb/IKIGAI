"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { useTexture } from "@react-three/drei";
import * as THREE from "three";
import { fbm } from "@/lib/utils/noise";

function prepareTexture(texture: THREE.Texture | THREE.Texture[]) {
  const maps = Array.isArray(texture) ? texture : [texture];
  maps.forEach((map) => {
    map.colorSpace = THREE.SRGBColorSpace;
    map.anisotropy = 8;
  });
}

function makeLedge() {
  const geometry = new THREE.CylinderGeometry(2.35, 2.55, 0.78, 28, 5);
  const position = geometry.attributes.position;
  const colors = new Float32Array(position.count * 3);
  const vertex = new THREE.Vector3();
  const stone = new THREE.Color("#8a7b74");
  const shade = new THREE.Color("#5c514c");
  const top = new THREE.Color("#a89890");
  const mixed = new THREE.Color();

  for (let i = 0; i < position.count; i += 1) {
    vertex.fromBufferAttribute(position, i);
    const n = fbm(vertex.x * 0.7, vertex.y * 0.9, vertex.z * 0.7, 4);
    vertex.x *= 1.18;
    vertex.z *= 0.78;
    if (vertex.y > 0.18) {
      vertex.y = 0.34 + n * 0.05;
    } else {
      vertex.x += (n - 0.5) * 0.22;
      vertex.z += (n - 0.5) * 0.16;
      vertex.y -= 0.04 + n * 0.12;
    }
    position.setXYZ(i, vertex.x, vertex.y, vertex.z);
    if (vertex.y > 0.3) mixed.copy(top).lerp(stone, n * 0.35);
    else mixed.copy(stone).lerp(shade, 0.35 + n * 0.3);
    colors[i * 3] = mixed.r;
    colors[i * 3 + 1] = mixed.g;
    colors[i * 3 + 2] = mixed.b;
  }
  geometry.setAttribute("color", new THREE.BufferAttribute(colors, 3));
  geometry.computeVertexNormals();
  return geometry;
}

export function HeroOverlook({
  reducedMotion,
  compact = false,
}: {
  reducedMotion: boolean;
  compact?: boolean;
}) {
  const group = useRef<THREE.Group>(null);
  const figureMesh = useRef<THREE.Mesh>(null);
  const catMesh = useRef<THREE.Mesh>(null);
  const blossomA = useRef<THREE.Mesh>(null);
  const blossomB = useRef<THREE.Mesh>(null);
  const figure = useTexture("/images/hero/figure-rear.png", prepareTexture);
  const cat = useTexture("/images/hero/cat.png", prepareTexture);
  const blossom = useTexture("/images/hero/blossom-branch.png", prepareTexture);
  const ledge = useMemo(() => makeLedge(), []);

  useFrame(({ clock, camera }) => {
    if (!group.current) return;
    if (!reducedMotion) {
      group.current.position.y =
        (compact ? -1.05 : -0.62) + Math.sin(clock.elapsedTime * 0.28) * 0.018;
    }
    figureMesh.current?.quaternion.copy(camera.quaternion);
    catMesh.current?.quaternion.copy(camera.quaternion);
    blossomA.current?.quaternion.copy(camera.quaternion);
    blossomB.current?.quaternion.copy(camera.quaternion);
  });

  const scale = compact ? 0.3 : 1.12;

  return (
    <group
      ref={group}
      position={compact ? [1.45, -1.05, 7.0] : [2.55, -0.62, 5.85]}
      scale={scale}
      rotation={[0.02, -0.18, 0]}
    >
      <mesh geometry={ledge} receiveShadow castShadow position={[0.15, 0, 0]}>
        <meshStandardMaterial vertexColors roughness={0.88} metalness={0.04} />
      </mesh>
      <mesh position={[0.2, -0.62, 0.02]} scale={[1.22, 0.7, 0.82]} receiveShadow>
        <cylinderGeometry args={[2.45, 2.7, 0.7, 24]} />
        <meshStandardMaterial color="#655953" roughness={0.95} />
      </mesh>
      <mesh position={[1.55, 0.52, 0.55]} rotation={[-0.08, 0.2, 0.04]} castShadow>
        <boxGeometry args={[0.42, 0.08, 0.32]} />
        <meshStandardMaterial color="#efe4d4" roughness={0.55} />
      </mesh>
      <mesh position={[1.55, 0.61, 0.55]} rotation={[-0.08, 0.2, 0.04]}>
        <boxGeometry args={[0.4, 0.07, 0.3]} />
        <meshStandardMaterial color="#e7d3c4" roughness={0.55} />
      </mesh>
      <mesh position={[1.92, 0.78, 0.42]}>
        <sphereGeometry args={[0.22, 20, 16]} />
        <meshPhysicalMaterial
          color="#f7efe6"
          transparent
          opacity={0.38}
          roughness={0.08}
          transmission={0.7}
          thickness={0.4}
        />
      </mesh>
      <mesh position={[1.92, 0.78, 0.42]}>
        <sphereGeometry args={[0.08, 12, 12]} />
        <meshStandardMaterial color="#f7d7e2" emissive="#f2c9d8" emissiveIntensity={0.7} />
      </mesh>
      <mesh ref={figureMesh} position={[-0.18, 1.38, 0.18]}>
        <planeGeometry args={[1.92, 2.06]} />
        <meshBasicMaterial
          map={figure}
          transparent
          alphaTest={0.08}
          depthWrite={false}
          toneMapped={false}
          side={THREE.DoubleSide}
        />
      </mesh>
      <mesh ref={catMesh} position={[0.98, 0.92, 0.28]}>
        <planeGeometry args={[0.58, 1.04]} />
        <meshBasicMaterial
          map={cat}
          transparent
          alphaTest={0.1}
          depthWrite={false}
          toneMapped={false}
          side={THREE.DoubleSide}
        />
      </mesh>
      <mesh ref={blossomA} position={[-1.85, 0.82, 0.95]} scale={0.92}>
        <planeGeometry args={[1.7, 1.62]} />
        <meshBasicMaterial
          map={blossom}
          transparent
          alphaTest={0.12}
          depthWrite={false}
          toneMapped={false}
          side={THREE.DoubleSide}
        />
      </mesh>
      <mesh ref={blossomB} position={[2.05, 0.62, 1.05]} rotation={[0, 0, 0.4]} scale={0.7}>
        <planeGeometry args={[1.55, 1.48]} />
        <meshBasicMaterial
          map={blossom}
          transparent
          alphaTest={0.12}
          depthWrite={false}
          toneMapped={false}
          side={THREE.DoubleSide}
        />
      </mesh>
      {[
        [-1.7, 0.48, 0.7],
        [-1.35, 0.46, 0.95],
        [1.45, 0.47, 0.88],
        [0.35, 0.46, 1.05],
        [-0.55, 0.46, 1.1],
      ].map((pos, index) => (
        <mesh key={index} position={pos as [number, number, number]} scale={[1.2, 0.45, 1]}>
          <sphereGeometry args={[0.07, 8, 6]} />
          <meshStandardMaterial color={index % 2 ? "#f7d7e2" : "#f2c9d8"} roughness={0.42} />
        </mesh>
      ))}
    </group>
  );
}
