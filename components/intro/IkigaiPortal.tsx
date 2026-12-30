"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

type PortalProps = {
  progressRef: React.MutableRefObject<number>;
  travelRef: React.MutableRefObject<number>;
};

const RING_VERT = `
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`;

const RING_FRAG = `
varying vec2 vUv;
uniform float uOpacity;
uniform float uInner;
uniform float uOuter;
uniform float uSoft;
uniform vec3 uColor;
uniform vec3 uGlow;
void main() {
  vec2 p = vUv * 2.0 - 1.0;
  float r = length(p);
    float core = smoothstep(uInner - uSoft, uInner, r) * (1.0 - smoothstep(uOuter, uOuter + uSoft, r));
  float halo = smoothstep(uInner - uSoft * 2.2, uInner, r) * (1.0 - smoothstep(uOuter, uOuter + uSoft * 2.6, r));
  float alpha = (core * 0.7 + halo * 0.16) * uOpacity;
  vec3 color = mix(uGlow, uColor, core);
  gl_FragColor = vec4(color, alpha);
}
`;

function makeRingMaterial(color: string, glow: string, inner: number, outer: number, soft: number) {
  return new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    blending: THREE.NormalBlending,
    side: THREE.DoubleSide,
    uniforms: {
      uOpacity: { value: 0 },
      uInner: { value: inner },
      uOuter: { value: outer },
      uSoft: { value: soft },
      uColor: { value: new THREE.Color(color) },
      uGlow: { value: new THREE.Color(glow) },
    },
    vertexShader: RING_VERT,
    fragmentShader: RING_FRAG,
  });
}

export function IkigaiPortal({ progressRef, travelRef }: PortalProps) {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      });
    } catch {
      return;
    }

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 80);
    camera.position.set(0, 0.08, 6.8);

    renderer.setClearColor(0x000000, 0);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
    mount.appendChild(renderer.domElement);

    const outerMat = makeRingMaterial("#efe4fb", "#d4c2ea", 0.968, 0.982, 0.01);
    const midMat = makeRingMaterial("#f3d5e2", "#e4bfd0", 0.888, 0.9, 0.009);
    const innerMat = makeRingMaterial("#f7f0fb", "#ddd0ee", 0.812, 0.822, 0.008);

    const outer = new THREE.Mesh(new THREE.CircleGeometry(1.92, 160), outerMat);
    const mid = new THREE.Mesh(new THREE.CircleGeometry(1.92, 160), midMat);
    const inner = new THREE.Mesh(new THREE.CircleGeometry(1.92, 160), innerMat);

    const orbit = new THREE.Group();
    outer.rotation.x = 0.62;
    mid.rotation.x = 0.74;
    inner.rotation.x = 0.5;
    mid.rotation.z = 0.22;
    inner.rotation.z = -0.16;
    orbit.add(outer, mid, inner);
    scene.add(orbit);

    const particleCount = window.innerWidth < 720 ? 70 : 120;
    const positions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i += 1) {
      const seed = (i + 1) * 17.13;
      const rand = (offset: number) => {
        const value = Math.sin(seed + offset) * 43758.5453;
        return value - Math.floor(value);
      };
      const radius = 1.55 + rand(1) * 1.7;
      const theta = rand(2) * Math.PI * 2;
      positions[i * 3] = Math.cos(theta) * radius;
      positions[i * 3 + 1] = (rand(3) - 0.5) * 0.22;
      positions[i * 3 + 2] = Math.sin(theta) * radius * 0.42;
    }
    const particleGeo = new THREE.BufferGeometry();
    particleGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    const particleMat = new THREE.PointsMaterial({
      color: "#f8f1ff",
      size: 0.022,
      transparent: true,
      opacity: 0,
      depthWrite: false,
      blending: THREE.NormalBlending,
    });
    const particles = new THREE.Points(particleGeo, particleMat);
    scene.add(particles);

    const resize = () => {
      const width = mount.clientWidth || window.innerWidth;
      const height = mount.clientHeight || window.innerHeight;
      camera.aspect = width / Math.max(height, 1);
      camera.updateProjectionMatrix();
      renderer.setSize(width, height, false);
    };
    resize();
    window.addEventListener("resize", resize);

    let frame = 0;
    const tick = (time: number) => {
      const t = time * 0.001;
      const progress = progressRef.current;
      const travel = travelRef.current;
      const appear = THREE.MathUtils.smoothstep(progress, 0, 0.55);
      const breathe = 1 + Math.sin(t * 0.7) * 0.012 * appear;

      orbit.rotation.z = t * 0.08 * appear;
      orbit.rotation.y = Math.sin(t * 0.18) * 0.06 * appear;
      mid.rotation.z = 0.22 + t * 0.05;
      inner.rotation.z = -0.12 - t * 0.035;
      particles.rotation.y = t * 0.06;

      const scale = (0.72 + appear * 0.34 + travel * 2.6) * breathe;
      orbit.scale.setScalar(scale);
      particles.scale.setScalar(0.85 + appear * 0.2 + travel * 1.8);

      outerMat.uniforms.uOpacity.value = appear * 0.4;
      midMat.uniforms.uOpacity.value = appear * 0.3;
      innerMat.uniforms.uOpacity.value = appear * 0.24;
      particleMat.opacity = appear * 0.38 * (1 - travel * 0.35);

      camera.position.z = 6.8 - travel * 5.1;
      camera.lookAt(0, 0, 0);

      renderer.render(scene, camera);
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
      outer.geometry.dispose();
      mid.geometry.dispose();
      inner.geometry.dispose();
      particleGeo.dispose();
      outerMat.dispose();
      midMat.dispose();
      innerMat.dispose();
      particleMat.dispose();
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, [progressRef, travelRef]);

  return <div ref={mountRef} className="ikigai-intro__portal" aria-hidden="true" />;
}
