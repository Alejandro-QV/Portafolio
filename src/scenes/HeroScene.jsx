import { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";

const BLUE = "#62b8ff";
const CYAN = "#5ce1dc";
const ORANGE = "#ff9b5c";

function InstancedBoxes({ items, color, roughness = 0.72, metalness = 0.12 }) {
  const mesh = useRef(null);
  useLayoutEffect(() => {
    if (!mesh.current) return;
    const dummy = new THREE.Object3D();
    items.forEach((item, index) => {
      dummy.position.set(...item.position);
      dummy.rotation.set(...(item.rotation || [0, 0, 0]));
      dummy.scale.set(...item.scale);
      dummy.updateMatrix();
      mesh.current.setMatrixAt(index, dummy.matrix);
    });
    mesh.current.instanceMatrix.needsUpdate = true;
  }, [items]);
  return (
    <instancedMesh ref={mesh} args={[undefined, undefined, items.length]} castShadow receiveShadow>
      <boxGeometry args={[1, 1, 1]} />
      <meshStandardMaterial color={color} roughness={roughness} metalness={metalness} />
    </instancedMesh>
  );
}

function Warehouse({ position, scale = [1, 1, 1], accent = BLUE, label }) {
  return (
    <group position={position} scale={scale}>
      <mesh position={[0, 1.45, 0]} castShadow receiveShadow>
        <boxGeometry args={[5.8, 2.9, 4.4]} />
        <meshStandardMaterial color="#18263a" metalness={0.42} roughness={0.58} />
      </mesh>
      <mesh position={[0, 2.95, 0]} rotation={[0, 0, Math.PI / 2]}>
        <boxGeometry args={[4.6, 5.95, 0.12]} />
        <meshStandardMaterial color="#263d56" metalness={0.5} roughness={0.45} />
      </mesh>
      {[-1.8, 0, 1.8].map((x) => (
        <mesh key={x} position={[x, 1.2, 2.23]}>
          <boxGeometry args={[1.35, 2.15, 0.035]} />
          <meshBasicMaterial color={accent} transparent opacity={0.58} />
        </mesh>
      ))}
      <mesh position={[0, 0.62, 2.27]}>
        <boxGeometry args={[2.1, 1.22, 0.06]} />
        <meshStandardMaterial color="#09121f" metalness={0.25} roughness={0.35} />
      </mesh>
      <mesh position={[0, 0.18, 2.32]}>
        <boxGeometry args={[2.1, 0.035, 0.04]} />
        <meshBasicMaterial color={accent} />
      </mesh>
      <mesh position={[0, 3.05, 0]}>
        <boxGeometry args={[6.05, 0.12, 4.65]} />
        <meshStandardMaterial color="#38516a" metalness={0.65} roughness={0.36} />
      </mesh>
      <mesh position={[0, 0.06, 0]}>
        <boxGeometry args={[6.2, 0.12, 4.8]} />
        <meshStandardMaterial color="#26394c" metalness={0.35} roughness={0.7} />
      </mesh>
    </group>
  );
}

function ControlTower() {
  return (
    <group position={[5.1, 0, -2.2]}>
      <mesh position={[0, 2.15, 0]} castShadow>
        <boxGeometry args={[1.25, 4.3, 1.35]} />
        <meshStandardMaterial color="#263a50" metalness={0.55} roughness={0.42} />
      </mesh>
      <mesh position={[0, 4.45, 0]}>
        <boxGeometry args={[1.65, 0.48, 1.7]} />
        <meshStandardMaterial color="#405d77" metalness={0.62} roughness={0.3} />
      </mesh>
      <mesh position={[0, 4.45, 0.88]}>
        <boxGeometry args={[1.25, 0.23, 0.025]} />
        <meshBasicMaterial color={CYAN} />
      </mesh>
      <mesh position={[0, 4.95, 0]}>
        <cylinderGeometry args={[0.035, 0.035, 0.8, 8]} />
        <meshStandardMaterial color="#9bb5ca" metalness={0.8} />
      </mesh>
      <pointLight position={[0, 4.6, 1.1]} color={CYAN} intensity={3} distance={5} />
    </group>
  );
}

function Conveyor() {
  const belt = useRef(null);
  useFrame(({ clock }) => {
    if (belt.current) belt.current.position.x = Math.sin(clock.elapsedTime * 0.5) * 0.13;
  });
  return (
    <group position={[-2.8, 0.42, -1.8]} rotation={[0, -0.18, 0]}>
      <mesh position={[0, 0, 0]} castShadow>
        <boxGeometry args={[5.2, 0.18, 0.62]} />
        <meshStandardMaterial color="#26384a" metalness={0.55} roughness={0.5} />
      </mesh>
      <mesh ref={belt} position={[0, 0.12, 0]}>
        <boxGeometry args={[4.85, 0.035, 0.48]} />
        <meshStandardMaterial color="#0d1724" metalness={0.15} roughness={0.82} />
      </mesh>
      {[-2.35, 2.35].map((x) => (
        <mesh key={x} position={[x, -0.2, 0]}>
          <cylinderGeometry args={[0.09, 0.09, 0.78, 10]} />
          <meshStandardMaterial color="#7790a7" metalness={0.75} roughness={0.32} />
        </mesh>
      ))}
    </group>
  );
}

function Vehicle({ lane, offset, color = ORANGE, speed = 1 }) {
  const root = useRef(null);
  const wheels = useRef([]);
  useFrame(({ clock }) => {
    const t = (clock.elapsedTime * speed * 0.22 + offset) % 1;
    if (root.current) {
      root.current.position.set(-10 + t * 20, 0.2, lane);
      root.current.rotation.y = 0;
    }
    wheels.current.forEach((wheel) => {
      if (wheel) wheel.rotation.x = clock.elapsedTime * speed * 2.8;
    });
  });
  return (
    <group ref={root}>
      <mesh position={[0, 0.45, 0]} castShadow>
        <boxGeometry args={[1.55, 0.58, 0.76]} />
        <meshStandardMaterial color={color} metalness={0.42} roughness={0.35} />
      </mesh>
      <mesh position={[-0.48, 0.88, 0]} castShadow>
        <boxGeometry args={[0.55, 0.42, 0.7]} />
        <meshStandardMaterial color="#9bb8ca" metalness={0.45} roughness={0.22} />
      </mesh>
      <mesh position={[-0.48, 0.9, 0.36]}>
        <boxGeometry args={[0.36, 0.24, 0.018]} />
        <meshBasicMaterial color="#76d9ed" />
      </mesh>
      {[-0.48, 0.48].map((x, i) => [-0.4, 0.4].map((z, j) => (
        <mesh key={`${i}-${j}`} ref={(el) => { wheels.current[i * 2 + j] = el; }} position={[x, 0.2, z]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.19, 0.19, 0.13, 12]} />
          <meshStandardMaterial color="#111820" roughness={0.9} />
        </mesh>
      )))}
      <mesh position={[0.79, 0.47, 0]}>
        <boxGeometry args={[0.035, 0.13, 0.38]} />
        <meshBasicMaterial color="#ffcf9f" />
      </mesh>
    </group>
  );
}

function LogisticsEnvironment() {
  const rackItems = useMemo(() => {
    const items = [];
    for (let row = 0; row < 4; row++) {
      for (let bay = 0; bay < 5; bay++) {
        const x = -7.2 + bay * 0.72;
        const z = -3.1 + row * 0.82;
        items.push({ position: [x, 0.72, z], scale: [0.08, 1.45, 0.08] });
        items.push({ position: [x + 0.56, 0.72, z], scale: [0.08, 1.45, 0.08] });
        for (let level = 0; level < 3; level++) {
          items.push({ position: [x + 0.28, 0.28 + level * 0.45, z], scale: [0.64, 0.055, 0.08] });
        }
      }
    }
    return items;
  }, []);
  const cargoItems = useMemo(() => {
    const items = [];
    for (let row = 0; row < 3; row++) {
      for (let col = 0; col < 4; col++) {
        items.push({
          position: [2.2 + col * 0.9, 0.48, -4.4 + row * 0.92],
          scale: [0.82, 0.92, 0.82],
        });
      }
    }
    return items;
  }, []);
  const laneMarks = useMemo(() => Array.from({ length: 22 }, (_, i) => ({
    position: [-10 + i * 0.95, 0.035, 2.55],
    scale: [0.48, 0.012, 0.045],
  })), []);
  return (
    <group>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.04, 0]} receiveShadow>
        <planeGeometry args={[40, 24]} />
        <meshStandardMaterial color="#0b1420" roughness={0.96} metalness={0.08} />
      </mesh>
      <gridHelper args={[40, 40, "#1d3850", "#122538"]} position={[0, 0.005, 0]} />
      <mesh position={[0, 0.02, 2.35]}>
        <boxGeometry args={[24, 0.045, 2.15]} />
        <meshStandardMaterial color="#202b36" roughness={0.9} />
      </mesh>
      <InstancedBoxes items={laneMarks} color="#c5a477" roughness={0.8} />
      <Warehouse position={[-7.8, 0, -5.2]} scale={[0.88, 0.9, 0.9]} accent={BLUE} />
      <Warehouse position={[-0.5, 0, -6.6]} scale={[1.05, 1.08, 0.9]} accent={CYAN} />
      <Warehouse position={[7.6, 0, -5.5]} scale={[0.82, 0.86, 0.85]} accent={ORANGE} />
      <ControlTower />
      <InstancedBoxes items={rackItems} color="#57748d" roughness={0.58} metalness={0.45} />
      <InstancedBoxes items={cargoItems} color="#a66e49" roughness={0.78} />
      <Conveyor />
      <Vehicle lane={1.85} offset={0.04} color={ORANGE} speed={1.15} />
      <Vehicle lane={2.95} offset={0.53} color="#4d8db7" speed={0.8} />
      <Vehicle lane={-0.1} offset={0.78} color="#7c9c79" speed={0.65} />
      <mesh position={[0, 0.04, -1.1]}>
        <boxGeometry args={[0.025, 0.018, 10]} />
        <meshBasicMaterial color={CYAN} transparent opacity={0.7} />
      </mesh>
    </group>
  );
}

function CameraRig({ motionEnabled }) {
  const { camera, pointer } = useThree();
  useFrame(() => {
    if (!motionEnabled) return;
    camera.position.x = THREE.MathUtils.lerp(camera.position.x, pointer.x * 0.55, 0.025);
    camera.position.y = THREE.MathUtils.lerp(camera.position.y, 10.4 + pointer.y * 0.28, 0.025);
    camera.lookAt(0, 0.6, -1.4);
  });
  return null;
}

function Atmosphere({ motionEnabled }) {
  const light = useRef(null);
  useFrame(({ clock }) => {
    if (!motionEnabled || !light.current) return;
    const t = clock.elapsedTime;
    light.current.position.x = Math.sin(t * 0.18) * 7;
    light.current.intensity = 18 + Math.sin(t * 0.32) * 2;
  });
  return (
    <>
      <ambientLight intensity={0.72} />
      <directionalLight position={[-5, 10, 6]} intensity={2.1} color="#a9d5ff" />
      <pointLight position={[-6, 4, -2]} intensity={12} distance={18} color={BLUE} />
      <pointLight position={[6, 3, -4]} intensity={10} distance={16} color={ORANGE} />
      <pointLight ref={light} position={[0, 5, 4]} intensity={18} distance={22} color={CYAN} />
    </>
  );
}

export function HeroScene() {
  const [active, setActive] = useState(true);
  const [motionEnabled, setMotionEnabled] = useState(true);
  const [pixelRatio, setPixelRatio] = useState(1.15);
  const section = useRef(null);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updateMotion = () => setMotionEnabled(!reduced.matches);
    updateMotion();
    reduced.addEventListener?.("change", updateMotion);
    const compact = window.matchMedia("(max-width: 700px)").matches;
    setPixelRatio(compact ? 1 : Math.min(window.devicePixelRatio || 1, 1.35));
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
          camera={{ position: [0, 10.4, 19], fov: 43 }}
          dpr={pixelRatio}
          frameloop={active ? "always" : "never"}
          gl={{ antialias: false, alpha: false, powerPreference: "high-performance", stencil: false, depth: true }}
          shadows={false}
        >
          <color attach="background" args={["#07111d"]} />
          <fog attach="fog" args={["#07111d", 15, 34]} />
          <Atmosphere motionEnabled={motionEnabled} />
          <CameraRig motionEnabled={motionEnabled} />
          <LogisticsEnvironment />
        </Canvas>
      </div>
      <div className="hero-content">
        <span className="eyebrow">PORTAFOLIO / 2026 · LIMA, PERÚ</span>
        <h1>Gabriel<br /><span>Alejandro.</span></h1>
        <p>Ingeniería de Sistemas · Supply Chain · Tecnología</p>
        <div className="hero-tags">
          <span>PLANNER TMS</span><span>DATA & AUTOMATION</span><span>SYSTEMS ENGINEERING</span>
        </div>
        <a href="#about" className="scroll-cue">EXPLORAR EL SISTEMA <span>↓</span></a>
      </div>
      <div className="hero-index"><span className="live-dot" /> OPERACIÓN DIGITAL / SISTEMA ACTIVO</div>
      <div className="hero-hud hero-hud-left"><span>NETWORK STATUS</span><strong>ONLINE</strong><small>TRANSPORT · DATA · SYSTEMS</small></div>
      <div className="hero-hud hero-hud-right"><span>CONTROL TOWER / 001</span><strong>LOGISTICS ECOSYSTEM</strong><small>INTEGRATED OPERATIONS</small></div>
      <div className="hero-vignette" />
    </section>
  );
}
