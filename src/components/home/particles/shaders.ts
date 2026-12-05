export const vertexShader = /* glsl */ `
uniform float uTime;
uniform float uAssemble;   // 0 = scattered, 1 = name formed
uniform float uMorph;      // 0 = name, 1 = galaxy (scroll driven)
uniform float uSize;
uniform float uPR;
uniform float uAspect;
uniform float uHover;
uniform vec2  uMouse;      // pointer on the z=0 plane (world units)
uniform vec2  uMouseNdc;   // pointer in NDC for screen-space "retrieval" glow

attribute vec3  aText;
attribute vec3  aGalaxy;
attribute vec3  aScatter;
attribute float aRand;

varying float vGlow;
varying float vRand;
varying float vAlpha;

mat2 rot(float a) { float c = cos(a), s = sin(a); return mat2(c, -s, s, c); }

void main() {
  // staggered assemble: each particle arrives at its own time
  float a = clamp(uAssemble * 1.7 - aRand * 0.7, 0.0, 1.0);
  a = a * a * (3.0 - 2.0 * a);
  vec3 p = mix(aScatter, aText, a);

  // idle shimmer
  p.xy += vec2(sin(uTime * 1.3 + aRand * 40.0), cos(uTime * 1.1 + aRand * 31.0)) * 0.012;

  // pointer repulsion while the name is formed
  vec2 d = p.xy - uMouse;
  float dist = length(d);
  float force = (1.0 - smoothstep(0.0, 1.5, dist)) * uHover * (1.0 - uMorph);
  p.xy += normalize(d + 1e-4) * force * 0.85;
  p.z += force * (aRand - 0.5) * 4.0;

  // galaxy: spinning, tilted spiral
  vec3 g = aGalaxy;
  float r = length(g.xz);
  g.xz *= rot(uTime * 0.12 + 1.6 / (r + 0.6) * uTime * 0.04);
  g.yz *= rot(1.05);
  g.xy *= rot(-0.35);

  float m = clamp(uMorph * 1.5 - aRand * 0.5, 0.0, 1.0);
  m = m * m * (3.0 - 2.0 * m);
  // swirl on the way between states
  vec3 mid = mix(p, g, m);
  mid.xy *= rot(sin(m * 3.14159) * (aRand - 0.5) * 2.2);
  p = mid;

  vec4 mv = modelViewMatrix * vec4(p, 1.0);
  gl_Position = projectionMatrix * mv;

  vec2 ndc = gl_Position.xy / gl_Position.w;
  float sd = length((ndc - uMouseNdc) * vec2(uAspect, 1.0));
  vGlow = (1.0 - smoothstep(0.0, 0.22, sd)) * uHover;

  gl_PointSize = uSize * uPR * (0.55 + aRand * 0.9) * (1.0 + vGlow * 1.6) / -mv.z;
  vRand = aRand;
  vAlpha = mix(0.25, 1.0, a);
}
`;

export const fragmentShader = /* glsl */ `
uniform vec3 uBone;
uniform vec3 uAcid;
varying float vGlow;
varying float vRand;
varying float vAlpha;

void main() {
  vec2 c = gl_PointCoord - 0.5;
  float r = length(c);
  if (r > 0.5) discard;
  float soft = smoothstep(0.5, 0.0, r);
  vec3 col = mix(uBone, uAcid, step(0.88, vRand));
  col = mix(col, uAcid, vGlow);
  gl_FragColor = vec4(col, soft * vAlpha * (0.7 + vGlow * 0.3));
}
`;
