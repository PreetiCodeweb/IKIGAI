export const waterfallVertex = /* glsl */ `
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`;

export const waterfallFragment = /* glsl */ `
varying vec2 vUv;
uniform float uTime;
void main() {
  float flow = fract(vUv.y * 4.2 - uTime * 0.62);
  float streak = smoothstep(0.0, 0.16, flow) * (1.0 - smoothstep(0.5, 1.0, flow));
  float edge = smoothstep(0.0, 0.16, vUv.x) * smoothstep(1.0, 0.84, vUv.x);
  float foam = smoothstep(0.0, 0.18, 1.0 - vUv.y) * 0.35;
  float alpha = (0.16 + streak * 0.5 + foam) * edge * (0.35 + vUv.y * 0.55);
  vec3 color = mix(vec3(0.62, 0.76, 0.9), vec3(0.86, 0.92, 0.98), streak + foam);
  gl_FragColor = vec4(color, alpha * 0.82);
}
`;
