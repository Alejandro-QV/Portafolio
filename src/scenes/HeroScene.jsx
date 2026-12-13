import { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { ExperienceEngine } from "./ExperienceEngine.jsx";

const C = { cyan: "#72f4e5", blue: "#4b9cff", ice: "#d9f4ff", violet: "#9d83ff", gold: "#ffbd7b" };

function seeded(seed) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

function CircuitTrace({ points, color = C.cyan, radius = 0.012, pulse = 0.8, speed = 1, offset = 0 }) {
  const line = useRef();
  const bead = useRef();
  const curve = useMemo(() => new THREE.CatmullRomCurve3(points.map(p => new THREE.Vector3(...p)), false, "catmullrom", 0.35), [points]);
  const tube = useMemo(() => new THREE.TubeGeometry(curve, 96, radius, 5, false), [curve, radius]);
  useFrame(({ clock }) => {
    const t = clock.elapsedTime * speed + offset;
    if (line.current) line.current.material.emissiveIntensity = pulse + (Math.sin(t * 2) + 1) * 0.35;
    if (bead.current) {
      const p = curve.getPoint((t * 0.075) % 1);
      bead.current.position.copy(p);
      bead.current.material.opacity = 0.35 + (Math.sin(t * 4) + 1) * 0.28;
    }
  });
  return (
    <group>
      <mesh geometry={tube} ref={line}>
        <meshStandardMaterial color={color} emissive={color} emissiveIntensity={pulse} roughness={0.28} metalness={0.5} />
      </mesh>
      <mesh ref={bead}>
        <sphereGeometry args={[radius * 3.8, 8, 8]} />
        <meshBasicMaterial color={C.ice} transparent opacity={0.7} />
      </mesh>
    </group>
  );
}

function FiberBundle({ seed = 1, origin = [0, 0, -4], count = 22, color = C.blue }) {
  const group = useRef();
  const paths = useMemo(() => {
    const rand = seeded(seed);
    return Array.from({ length: count }, (_, i) => {
      const angle = (i / count) * Math.PI * 2 + (rand() - 0.5) * 0.22;
      const reach = 2.4 + rand() * 4.5;
      const lift = (rand() - 0.5) * 3.8;
      const bend = (rand() - 0.5) * 2.1;
      return [
        [0, 0, 0],
        [Math.cos(angle) * 0.7, lift * 0.25, Math.sin(angle) * 0.6],
        [Math.cos(angle) * reach * 0.48 + bend, lift, Math.sin(angle) * reach * 0.48 - 0.4],
        [Math.cos(angle) * reach + bend * 0.4, lift * 0.65 + (rand() - 0.5), Math.sin(angle) * reach - 1.2]
      ];
    });
  }, [seed, count]);
  useFrame(({ clock }) => {
    if (group.current) {
      group.current.rotation.y = Math.sin(clock.elapsedTime * 0.11 + seed) * 0.035;
      group.current.rotation.z = Math.sin(clock.elapsedTime * 0.08 + seed) * 0.018;
    }
  });
  return <group ref={group} position={origin}>
    {paths.map((p, i) => <CircuitTrace key={i} points={p} color={i % 5 === 0 ? C.cyan : color} radius={i % 4 === 0 ? 0.018 : 0.009} speed={0.65 + (i % 5) * 0.13} offset={i * 0.7} pulse={0.45} />)}
  </group>;
}

function DataSpines() {
  const group = useRef();
  const nodes = useMemo(() => {
    const rand = seeded(32);
    return Array.from({ length: 48 }, (_, i) => ({
      position: [(rand() - 0.5) * 18, (rand() - 0.5) * 9, -2 - rand() * 12],
      scale: 0.025 + rand() * 0.055,
      phase: rand() * Math.PI * 2
    }));
  }, []);
  useFrame(({ clock }) => {
    if (!group.current) return;
    group.current.children.forEach((node, i) => {
      const n = nodes[i];
      node.position.y = n.position[1] + Math.sin(clock.elapsedTime * 0.5 + n.phase) * 0.08;
      node.material.opacity = 0.28 + (Math.sin(clock.elapsedTime * 1.4 + n.phase) + 1) * 0.24;
    });
  });
  return <group ref={group}>
    {nodes.map((n, i) => <mesh key={i} position={n.position}>
      <icosahedronGeometry args={[n.scale, 1]} />
      <meshBasicMaterial color={i % 7 === 0 ? C.gold : C.ice} transparent opacity={0.5} />
    </mesh>)}
  </group>;
}

function OrbitalElectron({ radius, speed, phase, tilt, color = C.ice, size = 0.075 }) {
  const ref = useRef();
  useFrame(({ clock }) => {
    if (!ref.current) return;
    const angle = clock.elapsedTime * speed + phase;
    ref.current.position.set(Math.cos(angle) * radius, Math.sin(angle) * radius * 0.58, Math.sin(angle) * radius * 0.34);
  });
  return <group rotation={[tilt, tilt * 0.42, tilt * 0.2]}>
    <mesh ref={ref}><sphereGeometry args={[size, 18, 18]} /><meshBasicMaterial color={color} /><pointLight color={color} intensity={1.8} distance={1.4} /></mesh>
  </group>;
}

function BackgroundAtom({ position, scale = 0.7, color = C.cyan, speed = 1, seed = 1 }) {
  const group = useRef();
  const orbitA = useRef();
  const orbitB = useRef();
  const orbitC = useRef();
  const particles = useMemo(() => {
    const rand = seeded(seed * 91 + 17);
    return Array.from({ length: 14 }, () => {
      const a = rand() * Math.PI * 2;
      const r = 0.9 + rand() * 0.8;
      return [Math.cos(a) * r, (rand() - 0.5) * 1.25, Math.sin(a) * r * 0.55];
    });
  }, [seed]);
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
  });
  return (
    <group ref={group} position={position} scale={scale}>
      <mesh>
        <icosahedronGeometry args={[0.3, 2]} />
        <meshBasicMaterial color={color} wireframe transparent opacity={0.26} />
      </mesh>
      <mesh>
        <icosahedronGeometry args={[0.19, 1]} />
        <meshBasicMaterial color={C.ice} transparent opacity={0.32} />
      </mesh>
      <group ref={orbitA}>
        <mesh rotation={[Math.PI / 2.8, 0.2, 0]}>
          <torusGeometry args={[1.05, 0.009, 6, 100]} />
          <meshBasicMaterial color={color} transparent opacity={0.42} />
        </mesh>
        <OrbitalElectron radius={1.05} speed={0.8} phase={seed * 0.7} tilt={0.48} color={C.ice} size={0.045} />
      </group>
      <group ref={orbitB}>
        <mesh rotation={[0.4, 0.2, Math.PI / 2.7]} scale={[1, 0.72, 1]}>
          <torusGeometry args={[1.25, 0.008, 6, 100]} />
          <meshBasicMaterial color={C.violet} transparent opacity={0.34} />
        </mesh>
        <OrbitalElectron radius={1.25} speed={-0.56} phase={seed * 1.4} tilt={1.08} color={C.violet} size={0.04} />
      </group>
      <group ref={orbitC}>
        <mesh rotation={[0.2, Math.PI / 2.4, 0]} scale={[1, 0.66, 1]}>
          <torusGeometry args={[0.88, 0.007, 6, 100]} />
          <meshBasicMaterial color={C.blue} transparent opacity={0.3} />
        </mesh>
        <OrbitalElectron radius={0.88} speed={0.94} phase={seed * 2.1} tilt={-0.72} color={color} size={0.035} />
      </group>
      {particles.map((p, i) => (
        <mesh key={i} position={p}>
          <sphereGeometry args={[0.018 + (i % 3) * 0.006, 7, 7]} />
          <meshBasicMaterial color={i % 5 === 0 ? C.gold : color} transparent opacity={0.38} />
        </mesh>
      ))}
    </group>
  );
}

function NeuralCore() {
  const core = useRef(), orbitA = useRef(), orbitB = useRef(), orbitC = useRef();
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
  });
  return <group position={[4.8, 0.15, -6]} scale={1.24}>
    <pointLight color={C.cyan} intensity={34} distance={13} /><pointLight color={C.violet} intensity={18} distance={10} position={[0, 1.2, -1]} />
    <mesh><sphereGeometry args={[1.28, 32, 32]} /><meshBasicMaterial color={C.blue} transparent opacity={0.055} /></mesh>
    <mesh ref={core}><icosahedronGeometry args={[0.72, 3]} /><meshPhysicalMaterial color="#b8faff" emissive="#36d9d2" emissiveIntensity={2.4} roughness={0.12} metalness={0.28} transmission={0.12} thickness={1.1} clearcoat={1} /></mesh>
    <mesh scale={1.13}><icosahedronGeometry args={[0.72, 2]} /><meshBasicMaterial color={C.cyan} wireframe transparent opacity={0.3} /></mesh>
    <group ref={orbitA}>
      <mesh rotation={[Math.PI / 2.8, 0.18, 0]}><torusGeometry args={[2.55, 0.012, 8, 180]} /><meshBasicMaterial color={C.cyan} transparent opacity={0.72} /></mesh>
      <OrbitalElectron radius={2.55} speed={0.72} phase={0.2} tilt={0.48} color={C.ice} size={0.105} />
      <OrbitalElectron radius={2.55} speed={0.72} phase={Math.PI} tilt={0.48} color={C.gold} size={0.07} />
    </group>
    <group ref={orbitB}>
      <mesh rotation={[0.4, 0.2, Math.PI / 2.7]} scale={[1, 0.72, 1]}><torusGeometry args={[2.95, 0.01, 8, 180]} /><meshBasicMaterial color={C.violet} transparent opacity={0.68} /></mesh>
      <OrbitalElectron radius={2.95} speed={-0.48} phase={1.8} tilt={1.08} color={C.violet} size={0.09} />
    </group>
    <group ref={orbitC}>
      <mesh rotation={[0.2, Math.PI / 2.4, 0]} scale={[1, 0.66, 1]}><torusGeometry args={[2.25, 0.009, 8, 180]} /><meshBasicMaterial color={C.blue} transparent opacity={0.58} /></mesh>
      <OrbitalElectron radius={2.25} speed={0.9} phase={3.5} tilt={-0.72} color={C.cyan} size={0.065} />
    </group>
    {particles.map((p, i) => <mesh key={i} position={p.position}><sphereGeometry args={[p.size, 8, 8]} /><meshBasicMaterial color={p.color} transparent opacity={0.58} /></mesh>)}
    <FiberBundle seed={8} origin={[0, 0, 0]} count={22} />
  </group>;
}
function InterfaceSlab({ position, rotation, scale, accent = C.cyan, seed = 1 }) {
  const ref = useRef();
  const rand = useMemo(() => seeded(seed), [seed]);
  const marks = useMemo(() => Array.from({ length: 9 }, () => ({
    x: (rand() - 0.5) * 1.5, y: (rand() - 0.5) * 0.8, length: 0.08 + rand() * 0.5
  })), [rand]);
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
    {marks.map((m, i) => <mesh key={i} position={[m.x, m.y, 0.025]}>
      <planeGeometry args={[m.length, 0.012]} />
      <meshBasicMaterial color={i % 3 === 0 ? C.gold : accent} transparent opacity={0.8} />
    </mesh>)}
    <mesh position={[-0.82, 0.43, 0.025]}>
      <planeGeometry args={[0.18, 0.025]} />
      <meshBasicMaterial color={accent} />
    </mesh>
  </group>;
}

function CircuitTerrain() {
  const geometry = useMemo(() => {
    const g = new THREE.PlaneGeometry(34, 25, 80, 60);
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
  return <mesh geometry={geometry} rotation={[-Math.PI / 2, 0, 0]} position={[0, -3.1, -6]}>
    <meshStandardMaterial color="#081729" roughness={0.52} metalness={0.55} />
  </mesh>;
}

function World() {
  const world = useRef();
  useFrame(({ clock }) => {
    if (world.current) {
      world.current.rotation.y = Math.sin(clock.elapsedTime * 0.06) * 0.025;
      world.current.position.y = Math.sin(clock.elapsedTime * 0.14) * 0.035;
    }
  });
  const routes = [
    [[-10,-1.6,-4],[-7,-1.1,-3],[-5,0.2,-4],[-3,0.7,-6],[-1,0.4,-7]],
    [[-9,2.5,-9],[-6,1.8,-7],[-4,2.1,-5],[-1,1.4,-4],[2,1.9,-5]],
    [[-7,-2.2,-11],[-4,-1.7,-9],[-1,-1.1,-8],[2,-0.3,-8],[5,0.6,-7],[8,1.1,-9]],
    [[1,3,-12],[2,2.2,-9],[4,2.5,-7],[6,1.7,-5],[9,1.8,-4],[11,2.8,-7]],
    [[-11,0.2,-13],[-8,0.6,-11],[-5,0.1,-10],[-3,-0.7,-8],[0,-1,-7]]
  ];
  return <>
    <color attach="background" args={["#030812"]} />
    <fog attach="fog" args={["#030812", 16, 34]} />
    <ambientLight intensity={0.5} />
    <directionalLight position={[-5, 8, 4]} intensity={1.25} color="#b9ddff" />
    <pointLight position={[5, 3, -4]} intensity={40} distance={19} color={C.blue} />
    <pointLight position={[-5, -1, -3]} intensity={28} distance={17} color={C.cyan} />
    <pointLight position={[0, 5, -12]} intensity={24} distance={20} color={C.violet} />
    <group ref={world}>
      <CircuitTerrain />
      <NeuralCore />
      <BackgroundAtom position={[-9.2, -1.8, -10.5]} scale={0.72} color={C.blue} speed={0.72} seed={3} />
      <BackgroundAtom position={[10.2, 2.7, -12.5]} scale={0.82} color={C.violet} speed={0.58} seed={7} />
      <BackgroundAtom position={[-1.8, 4.4, -16]} scale={0.48} color={C.cyan} speed={0.9} seed={11} />
      <BackgroundAtom position={[-15.2, 4.1, -13]} scale={0.62} color={C.violet} speed={0.64} seed={15} />
      <BackgroundAtom position={[15.1, -3.5, -14]} scale={0.68} color={C.cyan} speed={0.76} seed={19} />
      <BackgroundAtom position={[-13.2, -4.2, -8.5]} scale={0.46} color={C.gold} speed={0.82} seed={23} />
      <BackgroundAtom position={[2.5, -5.1, -17]} scale={0.58} color={C.blue} speed={0.68} seed={29} />
      <BackgroundAtom position={[13.3, 5.1, -18]} scale={0.5} color={C.violet} speed={0.92} seed={31} />
      <BackgroundAtom position={[-5.8, 0.2, -20]} scale={0.38} color={C.cyan} speed={0.56} seed={37} />
      <FiberBundle seed={19} origin={[-4.5, 0.5, -7]} count={25} color={C.blue} />
      <FiberBundle seed={27} origin={[8, -0.6, -9]} count={18} color={C.violet} />
      {routes.map((points, i) => <CircuitTrace key={i} points={points} color={[C.cyan,C.blue,C.violet,C.gold,C.cyan][i]} radius={i === 3 ? 0.021 : 0.012} speed={0.55 + i * 0.12} offset={i * 1.4} pulse={0.65} />)}
      <InterfaceSlab position={[7.3, 2.3, -4.8]} rotation={[0.1, -0.42, 0.08]} scale={[1.1, 1.1, 1]} seed={4} />
      <InterfaceSlab position={[-3.7, 2.5, -8]} rotation={[-0.12, 0.34, -0.08]} scale={[0.8, 0.8, 1]} accent={C.violet} seed={9} />
      <InterfaceSlab position={[9, -1.2, -10]} rotation={[0.18, -0.2, 0.05]} scale={[0.72, 0.72, 1]} accent={C.gold} seed={12} />
    </group>
    <DataSpines />
  </>;
}

function CameraRig({ enabled }) {
  const { camera, pointer } = useThree();
  useFrame(() => {
    if (!enabled) return;
    camera.position.x = THREE.MathUtils.lerp(camera.position.x, pointer.x * 0.58, 0.025);
    camera.position.y = THREE.MathUtils.lerp(camera.position.y, 0.25 + pointer.y * 0.28, 0.025);
    camera.lookAt(1.5, 0, -6);
  });
  return null;
}

export function HeroScene() {
  const [active, setActive] = useState(true);
  const [motionEnabled, setMotionEnabled] = useState(true);
  const [pixelRatio, setPixelRatio] = useState(1);
  const section = useRef(null);
  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updateMotion = () => setMotionEnabled(!reduced.matches);
    updateMotion();
    reduced.addEventListener?.("change", updateMotion);
    setPixelRatio(window.matchMedia("(max-width: 700px)").matches ? 0.8 : Math.min(window.devicePixelRatio || 1, 1.15));
    const observer = new IntersectionObserver(([entry]) => setActive(entry.isIntersecting), { threshold: 0.01 });
    if (section.current) observer.observe(section.current);
    return () => { observer.disconnect(); reduced.removeEventListener?.("change", updateMotion); };
  }, []);
  return <section className="hero-scene" id="top" ref={section}>
    <div className="scene-canvas" aria-hidden="true">
      <Canvas camera={{ position: [0, 0.25, 15], fov: 46 }} dpr={pixelRatio} frameloop={active && motionEnabled ? "always" : "demand"} gl={{ antialias: false, alpha: false, powerPreference: "high-performance", stencil: false, depth: true }}>
        <CameraRig enabled={motionEnabled} />
        <World />
      </Canvas>
    </div>
    <ExperienceEngine/>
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
