import { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";

const vertexShader = `
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`;

const fragmentShader = `
precision highp float;
uniform float uTime;
uniform float uProgress;
uniform vec2 uPointer;
uniform vec2 uResolution;
varying vec2 vUv;

float hash(vec2 p) {
  return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
}
float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x),
             mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x), f.y);
}
float fbm(vec2 p) {
  float v = 0.0;
  float a = 0.5;
  for (int i = 0; i < 5; i++) {
    v += noise(p) * a;
    p = p * 2.03 + 17.1;
    a *= 0.5;
  }
  return v;
}
void main() {
  vec2 uv = vUv;
  vec2 p = (uv - 0.5) * vec2(uResolution.x / max(uResolution.y, 1.0), 1.0);
  vec2 pointer = (uPointer - 0.5) * vec2(uResolution.x / max(uResolution.y, 1.0), 1.0);
  float t = uTime * 0.12;
  float progress = uProgress;

  vec2 q = p;
  q.x += sin(q.y * 2.8 + t) * 0.12;
  q.y += cos(q.x * 2.1 - t * 1.3) * 0.10;
  q += (pointer - p) * 0.075 / (0.22 + dot(pointer - p, pointer - p));
  float field = fbm(q * 2.2 + vec2(t, -t * 0.7));
  float warp = fbm(q * 3.4 + field * 1.7);
  float ribbonA = exp(-abs(q.y - sin(q.x * 2.4 + t + progress * 5.0) * 0.22 - (warp - 0.5) * 0.36) * 17.0);
  float ribbonB = exp(-abs(q.y - cos(q.x * 1.55 - t * 1.4 + progress * 3.0) * 0.34 + (field - 0.5) * 0.42) * 23.0);
  float filament = max(ribbonA, ribbonB * 0.72);
  float ribbonC = exp(-abs(q.y - sin(q.x * 3.2 - t * 1.7 + progress * 7.0) * 0.43 + (warp - 0.5) * 0.28) * 30.0);
  float filamentWide = max(filament, ribbonC * 0.56);
  float edge = 0.42 + 0.58 * (1.0 - smoothstep(0.12, 1.55, length(p)));
  float cursorGlow = exp(-length(p - pointer) * 3.2);
  float pulse = 0.68 + 0.32 * sin(t * 5.0 + progress * 12.0 + field * 8.0);
  float scan = (1.0 - smoothstep(0.0, 0.018, abs(fract((uv.y + t * 0.025) * 22.0) - 0.5) - 0.46));
  float grain = noise(uv * vec2(260.0, 180.0) + t * 2.0);

  vec3 cyan = vec3(0.18, 0.92, 0.88);
  vec3 blue = vec3(0.22, 0.46, 1.0);
  vec3 violet = vec3(0.62, 0.38, 1.0);
  vec3 gold = vec3(1.0, 0.66, 0.38);
  vec3 color = mix(cyan, blue, smoothstep(-0.8, 0.8, sin(q.x * 1.7 + progress * 6.0)));
  color = mix(color, violet, smoothstep(0.25, 0.9, field) * 0.65);
  color = mix(color, gold, smoothstep(0.88, 1.0, progress) * 0.22);

  color = mix(color, gold, smoothstep(0.72, 1.0, field) * 0.18);
  float alpha = filamentWide * edge * pulse * 0.34 + cursorGlow * 0.10;
  alpha += pow(max(0.0, filamentWide), 3.0) * 0.24;
  alpha += scan * grain * 0.018;
  gl_FragColor = vec4(color * (0.82 + filamentWide * 2.0 + cursorGlow * 0.28), alpha);
}
`;

function FluidField() {
  const material = useRef();
  const { size, pointer } = useThree();
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(query.matches);
    update();
    query.addEventListener?.("change", update);
    return () => query.removeEventListener?.("change", update);
  }, []);

  useFrame(({ clock }) => {
    if (!material.current || reduced) return;
    const raw = getComputedStyle(document.documentElement).getPropertyValue("--journey-progress");
    const scrollProgress = Number.parseFloat(raw);
    material.current.uniforms.uTime.value = clock.elapsedTime;
    material.current.uniforms.uPointer.value.set(pointer.x * 0.5 + 0.5, pointer.y * 0.5 + 0.5);
    material.current.uniforms.uProgress.value = Number.isFinite(scrollProgress)
      ? scrollProgress
      : window.scrollY / Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
  });

  const uniforms = useMemo(() => ({
    uTime: { value: 0 },
    uProgress: { value: 0 },
    uPointer: { value: new THREE.Vector2(0.5, 0.5) },
    uResolution: { value: new THREE.Vector2(size.width, size.height) }
  }), []);

  useEffect(() => {
    uniforms.uResolution.value.set(size.width, size.height);
  }, [size, uniforms]);

  return <mesh>
    <planeGeometry args={[2, 2]} />
    <shaderMaterial
      ref={material}
      vertexShader={vertexShader}
      fragmentShader={fragmentShader}
      uniforms={uniforms}
      transparent
      depthWrite={false}
      blending={THREE.AdditiveBlending}
    />
  </mesh>;
}

export function ExperienceEngine() {
  const [enabled, setEnabled] = useState(true);
  const [dpr, setDpr] = useState(1);

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setEnabled(!query.matches);
    update();
    query.addEventListener?.("change", update);
    setDpr(window.matchMedia("(max-width: 700px)").matches ? 0.7 : Math.min(window.devicePixelRatio || 1, 1.25));
    return () => query.removeEventListener?.("change", update);
  }, []);

  if (!enabled) return null;

  return <div className="experience-engine" aria-hidden="true">
    <Canvas
      orthographic
      camera={{ position: [0, 0, 5], left: -1, right: 1, top: 1, bottom: -1, near: 0.1, far: 10 }}
      dpr={dpr}
      gl={{ alpha: true, antialias: false, powerPreference: "low-power", stencil: false, depth: false }}
    >
      <FluidField />
    </Canvas>
  </div>;
}
