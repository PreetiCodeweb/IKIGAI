export const atmosphereVertex = /* glsl */ `
varying vec3 vWorldPosition;
void main() {
  vec4 world = modelMatrix * vec4(position, 1.0);
  vWorldPosition = world.xyz;
  gl_Position = projectionMatrix * viewMatrix * world;
}
`;

export const atmosphereFragment = /* glsl */ `
varying vec3 vWorldPosition;
uniform float uTime;
uniform vec3 uTop;
uniform vec3 uHorizon;
uniform vec3 uBottom;
uniform vec3 uGlow;

float hash(vec2 p) {
  return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
}

float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  float a = hash(i);
  float b = hash(i + vec2(1.0, 0.0));
  float c = hash(i + vec2(0.0, 1.0));
  float d = hash(i + vec2(1.0, 1.0));
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(a, b, u.x) + (c - a) * u.y * (1.0 - u.x) + (d - b) * u.x * u.y;
}

void main() {
  vec3 dir = normalize(vWorldPosition);
  float h = dir.y * 0.5 + 0.5;
  vec3 color = mix(uBottom, uHorizon, smoothstep(0.0, 0.48, h));
  color = mix(color, uTop, smoothstep(0.4, 1.0, h));

  float moon = pow(max(dot(dir, normalize(vec3(0.58, 0.34, -0.72))), 0.0), 28.0);
  color += uGlow * moon * 0.62;
  float dawn = pow(max(1.0 - abs(dir.y + 0.02), 0.0), 3.2);
  color += vec3(0.08, 0.03, 0.05) * dawn;

  float n = noise(dir.xz * 3.4 + vec2(uTime * 0.008, -uTime * 0.005));
  float band = smoothstep(0.18, 0.62, h) * (1.0 - smoothstep(0.62, 0.95, h));
  color = mix(color, color + vec3(0.05, 0.03, 0.04), n * band * 0.35);

  gl_FragColor = vec4(color, 1.0);
}
`;
