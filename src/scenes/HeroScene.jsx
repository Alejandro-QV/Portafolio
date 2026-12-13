import { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";

const COLORS = {
  ink: "#050914",
  blue: "#438dff",
  cyan: "#65f0df",
  violet: "#9c7cff",
  amber: "#ffad75",
  pale: "#d8edff",
};

function OrganicForm({ position, scale, color, seed = 1, speed = 0.12 }) {
  const mesh = useRef(null);
  const geometry = useMemo(() => {
    const geo = new THREE.IcosahedronGeometry(1, 5);
    const p = geo.attributes.position;
    const v = new THREE.Vector3();
    for (let i = 0; i < p.count; i++) {
      v.fromBufferAttribute(p, i);
      const n =
        Math.sin(v.x * 3.1 + seed) * Math.cos(v.y * 2.4 - seed) * 0.075 +
        Math.sin(v.z * 4.2 + seed * 2) * 0.045 +
        Math.cos((v.x + v.y) * 5.2) * 0.025;
      v.normalize().multiplyScalar(1 + n);
      p.setXYZ(i, v.x, v.y, v.z);
    }
    geo.computeVertexNormals();
    return geo;
  }, [seed]);

  useFrame(({ clock }) => {
    if (!mesh.current) return;
    const t = clock.elapsedTime;
    mesh.current.rotation.x = Math.sin(t * speed + seed) * 0.13;
    mesh.current.rotation.y += 0.0009 + speed * 0.002;
    mesh.current.position.y = position[1] + Math.sin(t * speed * 1.8 + seed) * 0.12;
  });

  return (
    <mesh ref={mesh} geometry={geometry} position={position} scale={scale}>
      <meshPhysicalMaterial color={color} roughness={0.32} metalness={0.3} clearcoat={0.8} clearcoatRoughness={0.2} />
    </mesh>
  );
}

function FlowingRibbon({ points, color, radius = 0.025, opacity = 0.8, speed = 0.12, phase = 0 }) {
  const ref = useRef(null);
  const curve = useMemo(() => new THREE.CatmullRomCurve3(points.map((p) => new THREE.Vector3(...p))), [points]);
  const geometry = useMemo(() => new THREE.TubeGeometry(curve, 180, radius, 8, false), [curve, radius]);
  useFrame(({ clock }) => {
    if (!ref.current) return;
    ref.current.material.emissiveIntensity = 0.7 + Math.sin(clock.elapsedTime * speed + phase) * 0.35;
  });
  return (
    <mesh ref={ref} geometry={geometry}>
      <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.8} roughness={0.38} metalness={0.25} transparent opacity={opacity} />
    </mesh>
  );
}

function ShardField({ count = 150 }) {
  const points = useRef(null);
  const positions = useMemo(() => {
    const values = new Float32Array(count * 3);
    let seed = 17;
    const random = () => {
      seed = (seed * 16807) % 2147483647;
      return (seed - 1) / 2147483646;
    };
    for (let i = 0; i < count; i++) {
      const radius = 5 + random() * 13;
      const angle = random() * Math.PI * 2;
      values[i * 3] = Math.cos(angle) * radius * 1.35;
      values[i * 3 + 1] = (random() - 0.5) * 11;
      values[i * 3 + 2] = Math.sin(angle) * radius - 5;
    }
    return values;
  }, [count]);
  useFrame(({ clock }) => {
    if (points.current) {
      points.current.rotation.y = clock.elapsedTime * 0.008;
      points.current.rotation.x = Math.sin(clock.elapsedTime * 0.04) * 0.025;
    }
  });
  return (
    <points ref={points} rotation={[0.12, 0, -0.08]}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial color="#a9d9ff" size={0.025} sizeAttenuation transparent opacity={0.72} depthWrite={false} />
    </points>
  );
}

function NebulaCloud({ position, color, scale = 1 }) {
  const ref = useRef(null);
  useFrame(({ clock }) => {
    if (ref.current) {
      ref.current.rotation.z = Math.sin(clock.elapsedTime * 0.08 + position[0]) * 0.08;
      ref.current.rotation.y += 0.00035;
    }
  });
  return (
    <group ref={ref} position={position} scale={scale}>
      <OrganicForm position={[0, 0, 0]} scale={[1.7, 0.62, 0.82]} color={color} seed={2.3} speed={0.08} />
      <OrganicForm position={[-1.1, 0.24, 0.3]} scale={[0.82, 0.48, 0.64]} color="#263e78" seed={5.1} speed={0.11} />
      <OrganicForm position={[1.15, -0.16, -0.18]} scale={[0.94, 0.42, 0.72]} color="#255d78" seed={8.2} speed={0.09} />
    </group>
  );
}

function Landscape() {
  const terrain = useMemo(() => {
    const geometry = new THREE.PlaneGeometry(42, 34, 90, 72);
    const p = geometry.attributes.position;
    for (let i = 0; i < p.count; i++) {
      const x = p.getX(i);
      const y = p.getY(i);
      const ridge = Math.sin(x * 0.18 + Math.cos(y * 0.16)) * 0.42;
      const folds = Math.sin(x * 0.43 + y * 0.24) * 0.13 + Math.cos(y * 0.38 - x * 0.12) * 0.12;
      p.setZ(i, ridge + folds - 1.1);
    }
    geometry.computeVertexNormals();
    return geometry;
  }, []);
  return (
    <mesh geometry={terrain} rotation={[-Math.PI / 2, 0, 0]} position={[0, -3.6, -6]}>
      <meshStandardMaterial color="#0b1830" roughness={0.88} metalness={0.12} wireframe={false} />
    </mesh>
  );
}

function World() {
  const drift = useRef(null);
  useFrame(({ clock }) => {
    if (drift.current) {
      drift.current.rotation.y = Math.sin(clock.elapsedTime * 0.035) * 0.035;
      drift.current.position.y = Math.sin(clock.elapsedTime * 0.12) * 0.08;
    }
  });

  return (
    <>
      <color attach="background" args={[COLORS.ink]} />
      <fog attach="fog" args={[COLORS.ink, 13, 38]} />
      <ambientLight intensity={0.52} />
      <directionalLight position={[-7, 8, 5]} intensity={1.4} color="#b6d7ff" />
      <pointLight position={[5, 2, -3]} intensity={28} distance={20} color={COLORS.violet} />
      <pointLight position={[-6, -1, 2]} intensity={22} distance={18} color={COLORS.cyan} />
      <pointLight position={[1, 5, -10]} intensity={24} distance={22} color={COLORS.blue} />
      <group ref={drift}>
        <Landscape />
        <NebulaCloud position={[5.8, 1.5, -7]} color="#1e4774" scale={1.45} />
        <NebulaCloud position={[-6.8, -0.6, -9]} color="#29366d" scale={1.15} />
        <OrganicForm position={[5.6, 0.3, -3.6]} scale={[1.9, 2.6, 1.45]} color="#203f70" seed={4.4} speed={0.09} />
        <OrganicForm position={[8.3, -1.5, -8]} scale={[1.2, 1.65, 1.05]} color="#285d73" seed={7.8} speed={0.07} />
        <OrganicForm position={[-7.3, 1.2, -5.5]} scale={[1.2, 1.8, 1.3]} color="#273b70" seed={9.2} speed={0.1} />
        <OrganicForm position={[1.8, -2.1, -10]} scale={[2.4, 0.75, 1.3]} color="#182b4d" seed={11.4} speed={0.06} />
        <FlowingRibbon color={COLORS.cyan} radius={0.018} points={[[-11, -1.5, -4], [-7, -0.7, -2.4], [-3.5, 0.1, -4.3], [0, 1.4, -6], [4, 1.1, -5], [8, 2.2, -8], [12, 1.2, -10]]} speed={0.18} />
        <FlowingRibbon color={COLORS.violet} radius={0.026} opacity={0.7} points={[[-9, 3, -11], [-5, 2.1, -8], [-1, 2.8, -7], [3, 1.5, -8], [7, 0.1, -5], [11, -0.3, -4]]} speed={0.14} phase={2} />
        <FlowingRibbon color={COLORS.amber} radius={0.012} opacity={0.72} points={[[-10, -2.8, -9], [-6, -1.8, -6], [-2, -2.1, -5], [2, -1.2, -7], [6, -1.8, -10], [10, -0.7, -12]]} speed={0.2} phase={4} />
      </group>
      <ShardField count={190} />
    </>
  );
}

function CameraMotion({ enabled }) {
  const { camera, pointer } = useThree();
  useFrame(() => {
    if (!enabled) return;
    camera.position.x = THREE.MathUtils.lerp(camera.position.x, pointer.x * 0.9, 0.018);
    camera.position.y = THREE.MathUtils.lerp(camera.position.y, 1.2 + pointer.y * 0.42, 0.018);
    camera.lookAt(0.7, 0, -5);
  });
  return null;
}

export function HeroScene() {
  const [active, setActive] = useState(true);
  const [motionEnabled, setMotionEnabled] = useState(true);
  const [pixelRatio, setPixelRatio] = useState(1.1);
  const section = useRef(null);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updateMotion = () => setMotionEnabled(!reduced.matches);
    updateMotion();
    reduced.addEventListener?.("change", updateMotion);
    setPixelRatio(window.matchMedia("(max-width: 700px)").matches ? 0.85 : Math.min(window.devicePixelRatio || 1, 1.2));
    const observer = new IntersectionObserver(([entry]) => setActive(entry.isIntersecting), { threshold: 0.01 });
    if (section.current) observer.observe(section.current);
    return () => {
      observer.disconnect();
      reduced.removeEventListener?.("change", updateMotion);
    };
  }, []);

  return (
    <section className="hero-scene" id="top" ref={section}>
      <div className="scene-canvas" aria-hidden="true">
        <Canvas
          camera={{ position: [0, 1.3, 15], fov: 43 }}
          dpr={pixelRatio}
          frameloop={active && motionEnabled ? "always" : "demand"}
          gl={{ antialias: false, alpha: false, powerPreference: "high-performance", stencil: false, depth: true }}
        >
          <CameraMotion enabled={motionEnabled} />
          <World />
        </Canvas>
      </div>
      <div className="hero-content">
        <span className="eyebrow">GABRIEL ALEJANDRO QUISPE VASQUEZ · 2026</span>
        <h1>Ideas que<br /><span>se vuelven</span><br />sistemas.</h1>
        <p>Ingeniería de Sistemas · Automatización · Desarrollo · Creatividad digital</p>
        <div className="hero-tags">
          <span>AUTOMATION</span><span>WEB & 3D</span><span>DATA SYSTEMS</span><span>GAME DEV</span>
        </div>
        <a href="#about" className="scroll-cue">EXPLORAR MI UNIVERSO <span>↓</span></a>
      </div>
      <div className="hero-index"><span className="live-dot" /> PORTAFOLIO INTERACTIVO / LIMA, PERÚ</div>
      <div className="hero-hud hero-hud-left"><span>CREATIVE ENGINEERING</span><strong>BUILD · TEST · EVOLVE</strong><small>CODE / DATA / EXPERIENCE</small></div>
      <div className="hero-hud hero-hud-right"><span>PERSONAL ARCHIVE / 001</span><strong>EXPLORING POSSIBILITIES</strong><small>INDEPENDENT PROJECTS & SYSTEMS</small></div>
      <div className="hero-vignette" />
    </section>
  );
}
