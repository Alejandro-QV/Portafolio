import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";
import { ExperienceEngine } from "./ExperienceEngine.jsx";
import { FrameDriver } from "./FrameDriver.jsx";

const C = { cyan: "#72f4e5", blue: "#4b9cff", ice: "#d9f4ff", violet: "#9d83ff", gold: "#ffbd7b" };

function seeded(seed) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

// Textura de brillo radial (se crea una sola vez y se comparte): da el efecto "bloom" sin postprocesado.
let _glowTex;
function glowTexture() {
  if (_glowTex) return _glowTex;
  const c = document.createElement("canvas");
  c.width = c.height = 128;
  const g = c.getContext("2d");
  const grad = g.createRadialGradient(64, 64, 0, 64, 64, 64);
  grad.addColorStop(0, "rgba(255,255,255,1)");
  grad.addColorStop(0.18, "rgba(255,255,255,.55)");
  grad.addColorStop(0.5, "rgba(255,255,255,.12)");
  grad.addColorStop(1, "rgba(255,255,255,0)");
  g.fillStyle = grad;
  g.fillRect(0, 0, 128, 128);
  _glowTex = new THREE.CanvasTexture(c);
  _glowTex.colorSpace = THREE.SRGBColorSpace;
  return _glowTex;
}

function Glow({ position = [0, 0, 0], color = C.cyan, size = 4, opacity = 0.5, pulse = 0.12, speed = 1, phase = 0 }) {
  const ref = useRef();
  const tex = useMemo(() => glowTexture(), []);
  useFrame(({ clock }) => {
    const s = ref.current;
    if (!s) return;
    const k = 1 + Math.sin(clock.elapsedTime * speed + phase) * pulse;
    s.scale.set(size * k, size * k, 1);
    s.material.opacity = opacity * (0.85 + Math.sin(clock.elapsedTime * speed * 1.3 + phase) * 0.15);
  });
  return (
    <sprite ref={ref} position={position} scale={[size, size, 1]}>
      <spriteMaterial map={tex} color={color} transparent opacity={opacity} depthWrite={false} blending={THREE.AdditiveBlending} />
    </sprite>
  );
}

// Campo de estrellas: 1 sola malla de puntos con parpadeo en el shader (1 draw call).
const starVert = `
attribute float aSize; attribute float aPhase; attribute vec3 aTint;
uniform float uTime; uniform float uScale;
varying float vTw; varying vec3 vTint;
void main(){
  vec4 mv = modelViewMatrix * vec4(position,1.0);
  vTw = 0.45 + 0.55 * sin(uTime * (0.6 + aPhase * 0.5) + aPhase * 40.0);
  vTint = aTint;
  gl_PointSize = aSize * uScale * (24.0 / -mv.z);
  gl_Position = projectionMatrix * mv;
}`;
const starFrag = `
varying float vTw; varying vec3 vTint;
void main(){
  float d = length(gl_PointCoord - 0.5);
  float a = smoothstep(0.5, 0.0, d);
  gl_FragColor = vec4(vTint, a * a * vTw);
}`;
function Starfield({ count = 700 }) {
  const mat = useRef();
  const geo = useMemo(() => {
    const rand = seeded(2026);
    const pos = new Float32Array(count * 3), size = new Float32Array(count), phase = new Float32Array(count), tint = new Float32Array(count * 3);
    const cols = [new THREE.Color(C.ice), new THREE.Color(C.cyan), new THREE.Color(C.violet), new THREE.Color(C.gold)];
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (rand() - 0.5) * 56;
      pos[i * 3 + 1] = -1 + rand() * 16;
      pos[i * 3 + 2] = -14 - rand() * 22;
      size[i] = 0.35 + rand() * rand() * 1.6;
      phase[i] = rand();
      const c = cols[rand() < 0.6 ? 0 : 1 + Math.floor(rand() * 3)];
      tint.set([c.r, c.g, c.b], i * 3);
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    g.setAttribute("aSize", new THREE.BufferAttribute(size, 1));
    g.setAttribute("aPhase", new THREE.BufferAttribute(phase, 1));
    g.setAttribute("aTint", new THREE.BufferAttribute(tint, 3));
    return g;
  }, [count]);
  useEffect(() => () => geo.dispose(), [geo]);
  const uniforms = useMemo(() => ({ uTime: { value: 0 }, uScale: { value: 1 } }), []);
  useFrame(({ clock, size }) => {
    uniforms.uTime.value = clock.elapsedTime;
    uniforms.uScale.value = size.height / 720;
  });
  return (
    <points geometry={geo} frustumCulled={false}>
      <shaderMaterial ref={mat} vertexShader={starVert} fragmentShader={starFrag} uniforms={uniforms} transparent depthWrite={false} blending={THREE.AdditiveBlending} fog={false} />
    </points>
  );
}

// Ondas de energía que salen del núcleo cada pocos segundos.
function Shockwave({ color = C.cyan, period = 5.5, offset = 0, max = 7 }) {
  const ref = useRef();
  useFrame(({ clock }) => {
    const m = ref.current;
    if (!m) return;
    const k = ((clock.elapsedTime + offset) % period) / period;
    const e = 1 - Math.pow(1 - k, 3);
    m.scale.setScalar(0.6 + e * max);
    m.material.opacity = (1 - k) * (1 - k) * 0.42;
  });
  return (
    <mesh ref={ref} rotation={[Math.PI / 2.35, 0.1, 0]}>
      <ringGeometry args={[0.96, 1, 96]} />
      <meshBasicMaterial color={color} transparent opacity={0} depthWrite={false} blending={THREE.AdditiveBlending} side={THREE.DoubleSide} />
    </mesh>
  );
}

// Objetos temporales compartidos: evitan crear basura en cada cuadro.
const _obj = new THREE.Object3D();
const _vec = new THREE.Vector3();
const _col = new THREE.Color();

/* ------------------------------------------------------------------ *
 * TRAZOS (circuitos y fibras)
 * Antes: cada trazo = 2 mallas + 1 useFrame (72 mallas en total).
 * Ahora: los tubos se fusionan por color en 1 geometría y las "cuentas" luminosas
 * van en un único InstancedMesh -> ~14 draw calls y 1 useFrame por conjunto.
 * ------------------------------------------------------------------ */
function TraceSet({ traces, position = [0, 0, 0], sway = false, seed = 0 }) {
  const group = useRef();
  const beads = useRef();
  const halo = useRef();
  const mats = useRef([]);

  const curves = useMemo(
    () => traces.map((t) => new THREE.CatmullRomCurve3(t.points.map((p) => new THREE.Vector3(...p)), false, "catmullrom", 0.35)),
    [traces]
  );

  const tints = useMemo(() => traces.map((t) => new THREE.Color(t.color)), [traces]);

  const layers = useMemo(() => {
    const byColor = new Map();
    traces.forEach((t, i) => {
      const geo = new THREE.TubeGeometry(curves[i], 28, t.radius, 4, false);
      if (!byColor.has(t.color)) byColor.set(t.color, { color: t.color, pulse: t.pulse, speed: t.speed, offset: t.offset, geos: [] });
      byColor.get(t.color).geos.push(geo);
    });
    return [...byColor.values()].map(({ geos, ...layer }) => {
      const geometry = mergeGeometries(geos);
      geos.forEach((g) => g.dispose());
      return { ...layer, geometry };
    });
  }, [traces, curves]);

  useEffect(() => () => layers.forEach((l) => l.geometry.dispose()), [layers]);

  useFrame(({ clock }) => {
    const time = clock.elapsedTime;
    if (sway && group.current) {
      group.current.rotation.y = Math.sin(time * 0.11 + seed) * 0.035;
      group.current.rotation.z = Math.sin(time * 0.08 + seed) * 0.018;
    }
    layers.forEach((l, i) => {
      const m = mats.current[i];
      if (m) m.emissiveIntensity = l.pulse + (Math.sin((time * l.speed + l.offset) * 2) + 1) * 0.35;
    });
    const mesh = beads.current;
    if (!mesh) return;
    for (let i = 0; i < curves.length; i++) {
      const t = time * traces[i].speed + traces[i].offset;
      curves[i].getPoint((t * 0.075) % 1, _vec);
      _obj.position.copy(_vec);
      _obj.scale.setScalar(traces[i].radius * 3.8);
      _obj.updateMatrix();
      mesh.setMatrixAt(i, _obj.matrix);
      const glow = 0.35 + (Math.sin(t * 4) + 1) * 0.28;
      mesh.setColorAt(i, _col.setScalar(glow));
      const h = halo.current;
      if (h) {
        _obj.scale.setScalar(traces[i].radius * 11);
        _obj.updateMatrix();
        h.setMatrixAt(i, _obj.matrix);
        h.setColorAt(i, _col.copy(tints[i]).multiplyScalar(glow * 0.55));
      }
    }
    mesh.instanceMatrix.needsUpdate = true;
    if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
    const h = halo.current;
    if (h) { h.instanceMatrix.needsUpdate = true; if (h.instanceColor) h.instanceColor.needsUpdate = true; }
  });

  return (
    <group ref={group} position={position}>
      {layers.map((l, i) => (
        <mesh key={l.color} geometry={l.geometry}>
          <meshStandardMaterial ref={(el) => { mats.current[i] = el; }} color={l.color} emissive={l.color} emissiveIntensity={l.pulse} roughness={0.28} metalness={0.5} />
        </mesh>
      ))}
      <instancedMesh ref={beads} args={[undefined, undefined, traces.length]} frustumCulled={false}>
        <sphereGeometry args={[1, 8, 6]} />
        <meshBasicMaterial color={C.ice} />
      </instancedMesh>
      <instancedMesh ref={halo} args={[undefined, undefined, traces.length]} frustumCulled={false}>
        <sphereGeometry args={[1, 8, 6]} />
        <meshBasicMaterial transparent depthWrite={false} blending={THREE.AdditiveBlending} />
      </instancedMesh>
    </group>
  );
}

function FiberBundle({ seed = 1, origin = [0, 0, -4], count = 12, color = C.blue }) {
  const traces = useMemo(() => {
    const rand = seeded(seed);
    return Array.from({ length: count }, (_, i) => {
      const angle = (i / count) * Math.PI * 2 + (rand() - 0.5) * 0.22;
      const reach = 2.4 + rand() * 4.5;
      const lift = (rand() - 0.5) * 3.8;
      const bend = (rand() - 0.5) * 2.1;
      return {
        points: [
          [0, 0, 0],
          [Math.cos(angle) * 0.7, lift * 0.25, Math.sin(angle) * 0.6],
          [Math.cos(angle) * reach * 0.48 + bend, lift, Math.sin(angle) * reach * 0.48 - 0.4],
          [Math.cos(angle) * reach + bend * 0.4, lift * 0.65 + (rand() - 0.5), Math.sin(angle) * reach - 1.2]
        ],
        color: i % 5 === 0 ? C.cyan : color,
        radius: i % 4 === 0 ? 0.018 : 0.009,
        speed: 0.65 + (i % 5) * 0.13,
        offset: i * 0.7,
        pulse: 0.45
      };
    });
  }, [seed, count, color]);
  return <TraceSet traces={traces} position={origin} sway seed={seed} />;
}

const ROUTES = [
  [[-10, -1.6, -4], [-7, -1.1, -3], [-5, 0.2, -4], [-3, 0.7, -6], [-1, 0.4, -7]],
  [[-9, 2.5, -9], [-6, 1.8, -7], [-4, 2.1, -5], [-1, 1.4, -4], [2, 1.9, -5]],
  [[-7, -2.2, -11], [-4, -1.7, -9], [-1, -1.1, -8], [2, -0.3, -8], [5, 0.6, -7], [8, 1.1, -9]],
  [[1, 3, -12], [2, 2.2, -9], [4, 2.5, -7], [6, 1.7, -5], [9, 1.8, -4], [11, 2.8, -7]],
  [[-11, 0.2, -13], [-8, 0.6, -11], [-5, 0.1, -10], [-3, -0.7, -8], [0, -1, -7]]
];
const ROUTE_COLORS = [C.cyan, C.blue, C.violet, C.gold, C.cyan];
const ROUTE_TRACES = ROUTES.map((points, i) => ({
  points, color: ROUTE_COLORS[i], radius: i === 3 ? 0.021 : 0.012, speed: 0.55 + i * 0.12, offset: i * 1.4, pulse: 0.65
}));

/* ------------------------------------------------------------------ *
 * PUNTOS DECORATIVOS en un solo InstancedMesh
 * Antes: 24 (DataSpines) + 64 (NeuralCore) + 64 (átomos) mallas sueltas.
 * Ahora: 3 draw calls en total. Sin transparencia: se atenúan con el color.
 * ------------------------------------------------------------------ */
function Dots({ items, position, scale = 1, bob = false }) {
  const ref = useRef();
  useEffect(() => {
    const mesh = ref.current;
    items.forEach((d, i) => {
      _obj.position.set(...d.position);
      _obj.scale.setScalar(d.size);
      _obj.updateMatrix();
      mesh.setMatrixAt(i, _obj.matrix);
      mesh.setColorAt(i, _col.set(d.color).multiplyScalar(d.dim ?? 0.6));
    });
    mesh.instanceMatrix.needsUpdate = true;
    mesh.instanceColor.needsUpdate = true;
  }, [items]);
  useFrame(({ clock }) => {
    if (!bob || !ref.current) return;
    const mesh = ref.current;
    for (let i = 0; i < items.length; i++) {
      const d = items[i];
      _obj.position.set(d.position[0], d.position[1] + Math.sin(clock.elapsedTime * 0.5 + d.phase) * 0.08, d.position[2]);
      _obj.scale.setScalar(d.size);
      _obj.updateMatrix();
      mesh.setMatrixAt(i, _obj.matrix);
      mesh.setColorAt(i, _col.set(d.color).multiplyScalar(0.28 + (Math.sin(clock.elapsedTime * 1.4 + d.phase) + 1) * 0.24));
    }
    mesh.instanceMatrix.needsUpdate = true;
    mesh.instanceColor.needsUpdate = true;
  });
  return (
    <instancedMesh ref={ref} args={[undefined, undefined, items.length]} position={position} scale={scale} frustumCulled={false}>
      <icosahedronGeometry args={[1, 0]} />
      <meshBasicMaterial />
    </instancedMesh>
  );
}

function DataSpines() {
  const items = useMemo(() => {
    const rand = seeded(32);
    return Array.from({ length: 24 }, (_, i) => ({
      position: [(rand() - 0.5) * 18, (rand() - 0.5) * 9, -2 - rand() * 12],
      size: 0.025 + rand() * 0.055,
      phase: rand() * Math.PI * 2,
      color: i % 7 === 0 ? C.gold : C.ice
    }));
  }, []);
  return <Dots items={items} bob />;
}

/* ------------------------------------------------------------------ *
 * ÁTOMOS DE FONDO
 * Se reubicaron: antes 3 de los 8 quedaban bajo el degradado oscuro del texto
 * (93% de opacidad) y 2 más medio enterrados en el terreno. Ahora son 5, repartidos por la zona visible.
 * Los electrones se mueven desde un solo useFrame por átomo (antes 1 cada uno).
 * ------------------------------------------------------------------ */
const ATOMS = [
  { position: [4.2, 5.5, -9.5], scale: 0.84, color: C.blue, speed: 0.72, seed: 3 },
  { position: [9.2, 4.6, -3.2], scale: 0.94, color: C.violet, speed: 0.58, seed: 7 },
  { position: [11.8, -2.6, -8], scale: 0.9, color: C.cyan, speed: 0.9, seed: 11 },
  // y por encima de la superficie del terreno (-5.0 a -4.0): antes dos átomos quedaban medio enterrados
  { position: [7.4, -3.3, -4.5], scale: 0.96, color: C.violet, speed: 0.64, seed: 15 },
  { position: [1.2, -3.2, -5.8], scale: 0.8, color: C.cyan, speed: 0.56, seed: 37 }
];

function placeElectron(mesh, t, radius, speed, phase) {
  if (!mesh) return;
  const a = t * speed + phase;
  mesh.position.set(Math.cos(a) * radius, Math.sin(a) * radius * 0.58, Math.sin(a) * radius * 0.34);
}

function BackgroundAtom({ position, scale = 0.7, color = C.cyan, speed = 1, seed = 1 }) {
  const group = useRef(), orbitA = useRef(), orbitB = useRef(), orbitC = useRef();
  const e = useRef([]);
  useFrame(({ clock }) => {
    const t = clock.elapsedTime * speed;
    if (group.current) {
      group.current.rotation.y = Math.sin(t * 0.22 + seed) * 0.16;
      group.current.rotation.x = Math.cos(t * 0.17 + seed) * 0.1;
      group.current.position.y = position[1] + Math.sin(t * 0.48 + seed) * 0.12;
    }
    if (orbitA.current) orbitA.current.rotation.z = t * 0.12;
    if (orbitB.current) orbitB.current.rotation.x = 0.85 + Math.sin(t * 0.18) * 0.12;
    if (orbitC.current) orbitC.current.rotation.y = -t * 0.1;
    const g = clock.elapsedTime;
    placeElectron(e.current[0], g, 1.05, 0.8, seed * 0.7);
    placeElectron(e.current[1], g, 1.25, -0.56, seed * 1.4);
    placeElectron(e.current[2], g, 0.88, 0.94, seed * 2.1);
  });
  const electron = (i, tilt, col, size) => (
    <group rotation={[tilt, tilt * 0.42, tilt * 0.2]}>
      <mesh ref={(el) => { e.current[i] = el; }}><sphereGeometry args={[size, 8, 6]} /><meshBasicMaterial color={col} /></mesh>
    </group>
  );
  return (
    <group ref={group} position={position} scale={scale}>
      <mesh><icosahedronGeometry args={[0.3, 1]} /><meshBasicMaterial color={color} wireframe transparent opacity={0.42} /></mesh>
      <mesh><icosahedronGeometry args={[0.19, 1]} /><meshBasicMaterial color={C.ice} transparent opacity={0.48} /></mesh>
      <group ref={orbitA}>
        <mesh rotation={[Math.PI / 2.8, 0.2, 0]}><torusGeometry args={[1.05, 0.009, 3, 40]} /><meshBasicMaterial color={color} transparent opacity={0.62} /></mesh>
        {electron(0, 0.48, C.ice, 0.045)}
      </group>
      <group ref={orbitB}>
        <mesh rotation={[0.4, 0.2, Math.PI / 2.7]} scale={[1, 0.72, 1]}><torusGeometry args={[1.25, 0.008, 3, 40]} /><meshBasicMaterial color={C.violet} transparent opacity={0.52} /></mesh>
        {electron(1, 1.08, C.violet, 0.04)}
      </group>
      <group ref={orbitC}>
        <mesh rotation={[0.2, Math.PI / 2.4, 0]} scale={[1, 0.66, 1]}><torusGeometry args={[0.88, 0.007, 3, 40]} /><meshBasicMaterial color={C.blue} transparent opacity={0.48} /></mesh>
        {electron(2, -0.72, color, 0.035)}
      </group>
    </group>
  );
}

// Polvo alrededor de cada átomo: 48 puntos en 1 sola malla instanciada.
function AtomDust() {
  const items = useMemo(() => {
    const list = [];
    ATOMS.forEach((a) => {
      const rand = seeded(a.seed * 91 + 17);
      for (let i = 0; i < 8; i++) {
        const ang = rand() * Math.PI * 2;
        const r = 0.9 + rand() * 0.8;
        const local = [Math.cos(ang) * r, (rand() - 0.5) * 1.25, Math.sin(ang) * r * 0.55];
        list.push({
          position: [a.position[0] + local[0] * a.scale, a.position[1] + local[1] * a.scale, a.position[2] + local[2] * a.scale],
          size: (0.018 + (i % 3) * 0.006) * a.scale,
          color: i % 5 === 0 ? C.gold : a.color,
          dim: 0.7
        });
      }
    });
    return list;
  }, []);
  return <Dots items={items} />;
}

/* ------------------------------------------------------------------ *
 * NÚCLEO NEURONAL
 * Se quitó MeshPhysicalMaterial con "transmission": obliga a renderizar la escena
 * una segunda vez a un buffer intermedio en cada cuadro. Con emisivo alto se ve igual.
 * ------------------------------------------------------------------ */
function NeuralCore() {
  const core = useRef(), orbitA = useRef(), orbitB = useRef(), orbitC = useRef();
  const e = useRef([]);
  const particles = useMemo(() => {
    const rand = seeded(820);
    return Array.from({ length: 64 }, (_, i) => {
      const angle = rand() * Math.PI * 2, radius = 2.25 + rand() * 1.35;
      return { position: [Math.cos(angle) * radius, (rand() - 0.5) * 2.4, Math.sin(angle) * radius * 0.48], size: 0.018 + rand() * 0.035, color: i % 9 === 0 ? C.gold : i % 3 === 0 ? C.violet : C.cyan };
    });
  }, []);
  useFrame(({ clock }) => {
    const t = clock.elapsedTime;
    if (core.current) { core.current.rotation.y = t * 0.18; core.current.rotation.x = Math.sin(t * 0.24) * 0.12; core.current.scale.setScalar(1 + Math.sin(t * 1.4) * 0.035); }
    if (orbitA.current) orbitA.current.rotation.z = t * 0.16;
    if (orbitB.current) orbitB.current.rotation.x = 0.9 + Math.sin(t * 0.22) * 0.16;
    if (orbitC.current) orbitC.current.rotation.y = t * -0.12;
    placeElectron(e.current[0], t, 2.55, 0.72, 0.2);
    placeElectron(e.current[1], t, 2.55, 0.72, Math.PI);
    placeElectron(e.current[2], t, 2.95, -0.48, 1.8);
    placeElectron(e.current[3], t, 2.25, 0.9, 3.5);
  });
  const electron = (i, tilt, col, size) => (
    <group rotation={[tilt, tilt * 0.42, tilt * 0.2]}>
      <mesh ref={(el) => { e.current[i] = el; }}><sphereGeometry args={[size, 10, 8]} /><meshBasicMaterial color={col} /></mesh>
    </group>
  );
  return <group position={[4.8, 0.15, -6]} scale={1.24}>
    <pointLight color={C.cyan} intensity={34} distance={13} />
    <Glow size={9.5} color={C.cyan} opacity={0.5} speed={1.4} />
    <Glow size={5} color="#ffffff" opacity={0.42} pulse={0.08} speed={2.1} phase={1} />
    <Glow size={16} color={C.violet} opacity={0.16} pulse={0.05} speed={0.6} phase={2} />
    <Shockwave color={C.cyan} period={5.5} />
    <Shockwave color={C.violet} period={5.5} offset={2.75} max={9} />
    <mesh><sphereGeometry args={[1.28, 24, 24]} /><meshBasicMaterial color={C.blue} transparent opacity={0.055} depthWrite={false} /></mesh>
    <mesh ref={core}><icosahedronGeometry args={[0.72, 3]} /><meshStandardMaterial color="#b8faff" emissive="#36d9d2" emissiveIntensity={2.4} roughness={0.12} metalness={0.28} /></mesh>
    <mesh scale={1.13}><icosahedronGeometry args={[0.72, 2]} /><meshBasicMaterial color={C.cyan} wireframe transparent opacity={0.3} /></mesh>
    <group ref={orbitA}>
      <mesh rotation={[Math.PI / 2.8, 0.18, 0]}><torusGeometry args={[2.55, 0.012, 6, 120]} /><meshBasicMaterial color={C.cyan} transparent opacity={0.72} /></mesh>
      {electron(0, 0.48, C.ice, 0.105)}
      {electron(1, 0.48, C.gold, 0.07)}
    </group>
    <group ref={orbitB}>
      <mesh rotation={[0.4, 0.2, Math.PI / 2.7]} scale={[1, 0.72, 1]}><torusGeometry args={[2.95, 0.01, 6, 120]} /><meshBasicMaterial color={C.violet} transparent opacity={0.68} /></mesh>
      {electron(2, 1.08, C.violet, 0.09)}
    </group>
    <group ref={orbitC}>
      <mesh rotation={[0.2, Math.PI / 2.4, 0]} scale={[1, 0.66, 1]}><torusGeometry args={[2.25, 0.009, 6, 120]} /><meshBasicMaterial color={C.blue} transparent opacity={0.58} /></mesh>
      {electron(3, -0.72, C.cyan, 0.065)}
    </group>
    <Dots items={particles} />
  </group>;
}

/* Paneles de interfaz: las 10 marcas de cada panel se fusionan en 1 geometría con color por vértice. */
function InterfaceSlab({ position, rotation, scale, accent = C.cyan, seed = 1 }) {
  const ref = useRef();
  const marks = useMemo(() => {
    const rand = seeded(seed);
    const geos = [];
    const paint = (g, hex) => {
      const c = new THREE.Color(hex);
      const n = g.attributes.position.count;
      const arr = new Float32Array(n * 3);
      for (let i = 0; i < n; i++) { arr[i * 3] = c.r; arr[i * 3 + 1] = c.g; arr[i * 3 + 2] = c.b; }
      g.setAttribute("color", new THREE.BufferAttribute(arr, 3));
      return g;
    };
    for (let i = 0; i < 9; i++) {
      const x = (rand() - 0.5) * 1.5, y = (rand() - 0.5) * 0.8, length = 0.08 + rand() * 0.5;
      geos.push(paint(new THREE.PlaneGeometry(length, 0.012).translate(x, y, 0.025), i % 3 === 0 ? C.gold : accent));
    }
    geos.push(paint(new THREE.PlaneGeometry(0.18, 0.025).translate(-0.82, 0.43, 0.025), accent));
    const merged = mergeGeometries(geos);
    geos.forEach((g) => g.dispose());
    return merged;
  }, [seed, accent]);
  useEffect(() => () => marks.dispose(), [marks]);
  useFrame(({ clock }) => {
    if (ref.current) ref.current.position.y = position[1] + Math.sin(clock.elapsedTime * 0.3 + seed) * 0.09;
  });
  return <group ref={ref} position={position} rotation={rotation} scale={scale}>
    <mesh>
      <planeGeometry args={[2.2, 1.25]} />
      <meshBasicMaterial color="#0a1b2b" transparent opacity={0.24} side={THREE.DoubleSide} depthWrite={false} />
    </mesh>
    <mesh position={[0, 0, 0.012]}>
      <planeGeometry args={[2.2, 1.25]} />
      <meshBasicMaterial color={accent} wireframe transparent opacity={0.14} />
    </mesh>
    <mesh geometry={marks}>
      <meshBasicMaterial vertexColors transparent opacity={0.8} />
    </mesh>
  </group>;
}

// 48x36 segmentos (antes 80x60): la ondulación es suave y no necesita 9.600 triángulos.
function CircuitTerrain() {
  const geometry = useMemo(() => {
    const g = new THREE.PlaneGeometry(34, 25, 56, 42);
    const p = g.attributes.position;
    for (let i = 0; i < p.count; i++) {
      const x = p.getX(i), y = p.getY(i);
      const wave = Math.sin(x * 0.21 + Math.cos(y * 0.17)) * 0.32 + Math.sin(y * 0.42 + x * 0.13) * 0.12;
      const tear = Math.max(0, Math.sin(x * 0.65 + y * 0.3)) * 0.16;
      p.setZ(i, wave + tear - 1.4);
    }
    g.computeVertexNormals();
    return g;
  }, []);
  useEffect(() => () => geometry.dispose(), [geometry]);
  return <group rotation={[-Math.PI / 2, 0, 0]} position={[0, -3.1, -6]}>
    <mesh geometry={geometry}>
      <meshStandardMaterial color="#081729" emissive="#052035" emissiveIntensity={0.55} roughness={0.52} metalness={0.55} />
    </mesh>
    <mesh geometry={geometry} position={[0, 0, 0.03]}>
      <meshBasicMaterial color={C.cyan} wireframe transparent opacity={0.085} depthWrite={false} blending={THREE.AdditiveBlending} />
    </mesh>
  </group>;
}

function World({ low = false }) {
  const world = useRef();
  useFrame(({ clock }) => {
    if (world.current) {
      world.current.rotation.y = Math.sin(clock.elapsedTime * 0.06) * 0.025;
      world.current.position.y = Math.sin(clock.elapsedTime * 0.14) * 0.035;
    }
  });
  return <>
    <color attach="background" args={["#030812"]} />
    <fog attach="fog" args={["#030812", 16, 34]} />
    <ambientLight intensity={0.5} />
    <directionalLight position={[-5, 8, 4]} intensity={1.25} color="#b9ddff" />
    {/* 5 luces puntuales -> 2 (+1 del núcleo). La que iluminaba el costado izquierdo quedaba bajo el velo oscuro del texto. */}
    <pointLight position={[5, 3, -4]} intensity={40} distance={19} color={C.blue} />
    <pointLight position={[0, 5, -12]} intensity={24} distance={20} color={C.violet} />
    <group ref={world}>
      <Starfield count={low ? 320 : 760} />
      <CircuitTerrain />
      <NeuralCore />
      {ATOMS.map((a) => <BackgroundAtom key={a.seed} {...a} />)}
      {ATOMS.map((a) => <Glow key={`g${a.seed}`} position={a.position} color={a.color} size={3.6 * a.scale} opacity={0.3} speed={a.speed * 1.6} phase={a.seed} />)}
      <AtomDust />
      {!low && <FiberBundle seed={19} origin={[1.8, 0.6, -10]} count={8} color={C.blue} />}
      <FiberBundle seed={27} origin={[8, -0.6, -9]} count={low ? 5 : 9} color={C.violet} />
      <TraceSet traces={ROUTE_TRACES} />
      <InterfaceSlab position={[7.3, 2.3, -4.8]} rotation={[0.1, -0.42, 0.08]} scale={[1.1, 1.1, 1]} seed={4} />
      {!low && <InterfaceSlab position={[3.4, 3.6, -9]} rotation={[-0.12, 0.34, -0.08]} scale={[0.8, 0.8, 1]} accent={C.violet} seed={9} />}
      {!low && <InterfaceSlab position={[9, -1.2, -10]} rotation={[0.18, -0.2, 0.05]} scale={[0.72, 0.72, 1]} accent={C.gold} seed={12} />}
    </group>
    <DataSpines />
  </>;
}

function CameraRig({ enabled }) {
  const { camera, pointer } = useThree();
  const scroll = useRef(0);
  useFrame(({ clock }, delta) => {
    if (!enabled) return;
    const t = clock.elapsedTime;
    // El progreso del recorrido horizontal mueve la cámara: el fondo reacciona al scroll (parallax).
    const raw = Number.parseFloat(document.documentElement.style.getPropertyValue("--journey-progress"));
    scroll.current = THREE.MathUtils.damp(scroll.current, Number.isFinite(raw) ? Math.min(raw * 4, 1) : 0, 3, delta);
    const s = scroll.current;
    // damp() es independiente de la frecuencia de cuadros (30 o 60 fps se mueven igual de suave)
    const tx = pointer.x * 0.7 + Math.sin(t * 0.21) * 0.22 + s * 2.4;
    const ty = 0.25 + pointer.y * 0.34 + Math.cos(t * 0.17) * 0.12 - s * 0.5;
    camera.position.x = THREE.MathUtils.damp(camera.position.x, tx, 2.6, delta);
    camera.position.y = THREE.MathUtils.damp(camera.position.y, ty, 2.6, delta);
    camera.position.z = 15 - s * 3.2 + Math.sin(t * 0.13) * 0.18;
    camera.lookAt(1.5 + s * 1.5, 0, -6);
  });
  return null;
}

export function HeroScene() {
  const [active, setActive] = useState(true);
  const [motionEnabled, setMotionEnabled] = useState(true);
  const [pixelRatio, setPixelRatio] = useState(1);
  // Equipos modestos (<=4 núcleos / <=4 GB) o móviles arrancan en calidad baja; el resto baja solo si no sostiene 30 fps.
  const [low, setLow] = useState(() => {
    if (typeof navigator === "undefined") return false;
    return (navigator.hardwareConcurrency || 8) <= 4 || (navigator.deviceMemory || 8) <= 4;
  });
  const section = useRef(null);
  const onSlow = useCallback(() => setLow(true), []);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updateMotion = () => setMotionEnabled(!reduced.matches);
    updateMotion();
    reduced.addEventListener?.("change", updateMotion);
    const mobile = window.matchMedia("(max-width: 700px)").matches;
    if (mobile) setLow(true);
    setPixelRatio(mobile ? 0.8 : Math.min(window.devicePixelRatio || 1, 1.5));
    const observer = new IntersectionObserver(([entry]) => setActive(entry.isIntersecting), { threshold: 0.01 });
    if (section.current) observer.observe(section.current);
    return () => { observer.disconnect(); reduced.removeEventListener?.("change", updateMotion); };
  }, []);

  const running = active && motionEnabled;
  return <section className="hero-scene" ref={section}>
    <div className="scene-canvas" aria-hidden="true">
      <Canvas camera={{ position: [0, 0.25, 15], fov: 46 }} dpr={low ? Math.min(pixelRatio, 0.75) : pixelRatio}
        frameloop={motionEnabled ? "never" : "demand"}
        gl={{ antialias: !low, alpha: false, powerPreference: "default", stencil: false, depth: true }}>
        <FrameDriver active={running} fps={low ? 30 : 60} onSlow={onSlow} />
        <CameraRig enabled={motionEnabled} />
        <World low={low} />
      </Canvas>
    </div>
    <ExperienceEngine active={running} low={low} />
    <div className="hero-content reveal">
      <span className="eyebrow">PORTAFOLIO PERSONAL · 2026</span>
      <h1 className="hero-name"><span>GABRIEL ALEJANDRO</span><span>QUISPE <em>VASQUEZ</em></span></h1>
      <h2 className="hero-statement">Ideas que se vuelven sistemas.</h2>
      <p>Estudiante de Ingeniería de Sistemas · Planner TMS · Automatización y experiencias digitales.</p>
      <div className="hero-tags"><span>AUTOMATION</span><span>WEB & 3D</span><span>DATA SYSTEMS</span><span>GAME DEV</span></div>
      <a href="#about" className="scroll-cue">EXPLORAR MI UNIVERSO <span>↓</span></a>
    </div>
    <div className="hero-index"><span className="live-dot" /> PORTAFOLIO INTERACTIVO / LIMA, PERÚ</div>
    <div className="hero-hud hero-hud-left"><span>CREATIVE ENGINEERING</span><strong>BUILD · TEST · EVOLVE</strong><small>CODE / DATA / EXPERIENCE</small></div>
    <div className="hero-hud hero-hud-right"><span>PERSONAL ARCHIVE / 001</span><strong>EXPLORING POSSIBILITIES</strong><small>INDEPENDENT PROJECTS & SYSTEMS</small></div>
    <div className="hero-vignette" />
  </section>;
}
